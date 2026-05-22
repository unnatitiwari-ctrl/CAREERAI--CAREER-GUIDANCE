"""
Currency utilities for the Jobs feature.

- Maps Adzuna country codes to ISO currency codes
- Fetches live exchange rates (base = INR) from open.er-api.com with 24h MongoDB cache
- Formats native salaries and INR equivalents (Indian short form: 15L, 1.5Cr)
"""

import aiohttp
from datetime import datetime, timedelta, timezone
from database import exchange_rates_collection


# Adzuna supports these country codes. Each returns salaries in the listed currency.
COUNTRY_TO_CURRENCY = {
    "us": "USD", "gb": "GBP", "in": "INR", "ca": "CAD", "au": "AUD",
    "de": "EUR", "fr": "EUR", "it": "EUR", "es": "EUR", "nl": "EUR",
    "at": "EUR", "be": "EUR", "ch": "CHF", "br": "BRL", "mx": "MXN",
    "nz": "NZD", "pl": "PLN", "sg": "SGD", "za": "ZAR",
}

CURRENCY_SYMBOL = {
    "USD": "$", "GBP": "£", "EUR": "€", "CAD": "C$", "AUD": "A$",
    "CHF": "CHF ", "BRL": "R$", "MXN": "Mex$", "NZD": "NZ$",
    "PLN": "zł", "SGD": "S$", "ZAR": "R", "INR": "₹",
}

EXCHANGE_API_URL = "https://open.er-api.com/v6/latest/INR"
CACHE_DURATION_HOURS = 24


async def get_rates_to_inr() -> dict:
    """
    Return {currency_code: rate} where multiplying a foreign amount by
    (1 / rate) converts it to INR.

    open.er-api.com with base=INR gives "1 INR = X foreign", so the
    conversion is: inr_amount = foreign_amount / rate[foreign_currency].
    """
    cached = await exchange_rates_collection.find_one({
        "base": "INR",
        "fetched_at": {"$gte": datetime.now(timezone.utc) - timedelta(hours=CACHE_DURATION_HOURS)},
    })
    if cached:
        return cached.get("rates", {})

    try:
        async with aiohttp.ClientSession() as session:
            async with session.get(EXCHANGE_API_URL, timeout=aiohttp.ClientTimeout(total=8)) as resp:
                if resp.status != 200:
                    return _fallback_rates()
                data = await resp.json()
                rates = data.get("rates", {})
                if not rates:
                    return _fallback_rates()

                await exchange_rates_collection.update_one(
                    {"base": "INR"},
                    {"$set": {
                        "base": "INR",
                        "rates": rates,
                        "fetched_at": datetime.now(timezone.utc),
                    }},
                    upsert=True,
                )
                return rates
    except Exception as e:
        print(f"Exchange rate fetch failed, using fallback: {e}")
        return _fallback_rates()


def _fallback_rates() -> dict:
    """Approximate rates relative to INR (1 INR = X foreign). Drifts; only used if API is down."""
    return {
        "USD": 0.012, "GBP": 0.0095, "EUR": 0.011, "CAD": 0.016, "AUD": 0.018,
        "CHF": 0.011, "BRL": 0.065, "MXN": 0.22, "NZD": 0.020,
        "PLN": 0.049, "SGD": 0.016, "ZAR": 0.22, "INR": 1.0,
    }


def to_inr(amount: float, currency: str, rates: dict) -> float | None:
    """Convert a foreign amount to INR using the rates dict. Returns None if rate is missing."""
    if currency == "INR":
        return float(amount)
    rate = rates.get(currency)
    if not rate:
        return None
    return float(amount) / rate


def format_inr_short(amount: float) -> str:
    """
    Indian short-form formatting:
      - >= 1 crore (1e7): "1.5Cr"
      - >= 1 lakh  (1e5): "15L"
      - else: "₹85,000" with Indian comma grouping
    Always prefixed with ₹.
    """
    if amount is None:
        return ""
    a = float(amount)
    if a >= 1e7:
        val = a / 1e7
        return f"₹{val:.1f}Cr" if val < 10 else f"₹{int(round(val))}Cr"
    if a >= 1e5:
        val = a / 1e5
        return f"₹{val:.1f}L" if val < 10 else f"₹{int(round(val))}L"
    return f"₹{_indian_comma(int(round(a)))}"


def _indian_comma(n: int) -> str:
    """Indian-style comma grouping: 1500000 -> 15,00,000."""
    s = str(abs(n))
    if len(s) <= 3:
        return ("-" if n < 0 else "") + s
    last3 = s[-3:]
    rest = s[:-3]
    groups = []
    while len(rest) > 2:
        groups.insert(0, rest[-2:])
        rest = rest[:-2]
    if rest:
        groups.insert(0, rest)
    return ("-" if n < 0 else "") + ",".join(groups) + "," + last3


def format_native(amount: float, currency: str) -> str:
    """Format a salary amount in its native currency with western commas (e.g. $80,000, £50,000)."""
    if amount is None:
        return ""
    symbol = CURRENCY_SYMBOL.get(currency, f"{currency} ")
    if currency == "INR":
        return f"₹{_indian_comma(int(round(float(amount))))}"
    return f"{symbol}{int(round(float(amount))):,}"


def build_salary_payload(salary_min, salary_max, country: str, rates: dict) -> dict:
    """
    Return {
        "display": str,            # native currency (e.g. "$80,000 - $120,000")
        "inr_equivalent": str|None,# Indian short-form (e.g. "₹66L - ₹99L"), None if native is INR or unknown
        "currency": str,
        "has_value": bool,
    }
    """
    currency = COUNTRY_TO_CURRENCY.get(country, "USD")

    if not salary_min and not salary_max:
        return {
            "display": "Not specified",
            "inr_equivalent": None,
            "currency": currency,
            "has_value": False,
        }

    if salary_min and salary_max:
        display = f"{format_native(salary_min, currency)} - {format_native(salary_max, currency)}"
    elif salary_min:
        display = f"From {format_native(salary_min, currency)}"
    else:
        display = f"Up to {format_native(salary_max, currency)}"

    inr_equiv = None
    if currency != "INR":
        inr_min = to_inr(salary_min, currency, rates) if salary_min else None
        inr_max = to_inr(salary_max, currency, rates) if salary_max else None
        if inr_min and inr_max:
            inr_equiv = f"{format_inr_short(inr_min)} - {format_inr_short(inr_max)}"
        elif inr_min:
            inr_equiv = f"From {format_inr_short(inr_min)}"
        elif inr_max:
            inr_equiv = f"Up to {format_inr_short(inr_max)}"

    return {
        "display": display,
        "inr_equivalent": inr_equiv,
        "currency": currency,
        "has_value": True,
    }
