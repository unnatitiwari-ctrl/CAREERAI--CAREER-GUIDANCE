import aiohttp
from datetime import datetime, timedelta, timezone
from config import ADZUNA_APP_ID, ADZUNA_API_KEY
from database import jobs_cache_collection
from services.currency import (
    COUNTRY_TO_CURRENCY,
    get_rates_to_inr,
    build_salary_payload,
)


ADZUNA_BASE_URL = "https://api.adzuna.com/v1/api/jobs"
CACHE_DURATION_HOURS = 6
DEFAULT_COUNTRY = "us"


async def fetch_jobs(role: str, country: str = DEFAULT_COUNTRY, page: int = 1) -> list:
    """Fetch jobs from Adzuna API with caching. Country is an Adzuna country code (us, gb, in, ...)."""

    role_key = role.lower().strip()
    country = (country or DEFAULT_COUNTRY).lower().strip()
    if country not in COUNTRY_TO_CURRENCY:
        country = DEFAULT_COUNTRY

    # Check cache (keyed by role + country)
    cached = await jobs_cache_collection.find_one({
        "role": role_key,
        "country": country,
        "fetched_at": {"$gte": datetime.now(timezone.utc) - timedelta(hours=CACHE_DURATION_HOURS)}
    })

    if cached:
        return cached.get("jobs", [])

    rates = await get_rates_to_inr()

    try:
        url = f"{ADZUNA_BASE_URL}/{country}/search/{page}"
        params = {
            "app_id": ADZUNA_APP_ID,
            "app_key": ADZUNA_API_KEY,
            "what": role,
            "results_per_page": 20,
            "content-type": "application/json",
        }

        async with aiohttp.ClientSession() as session:
            async with session.get(url, params=params) as response:
                if response.status != 200:
                    print(f"Adzuna API error: {response.status} (country={country})")
                    return []

                data = await response.json()
                results = data.get("results", [])

                jobs = []
                for item in results:
                    salary = build_salary_payload(
                        item.get("salary_min"),
                        item.get("salary_max"),
                        country,
                        rates,
                    )
                    job = {
                        "title": item.get("title", ""),
                        "company": item.get("company", {}).get("display_name", "Unknown"),
                        "location": item.get("location", {}).get("display_name", "Remote"),
                        "salary": salary,
                        "url": item.get("redirect_url", ""),
                        "description": item.get("description", "")[:300],
                    }
                    jobs.append(job)

                await jobs_cache_collection.update_one(
                    {"role": role_key, "country": country},
                    {
                        "$set": {
                            "role": role_key,
                            "country": country,
                            "fetched_at": datetime.now(timezone.utc),
                            "jobs": jobs,
                        }
                    },
                    upsert=True
                )

                return jobs
    except Exception as e:
        print(f"Adzuna fetch error: {e}")
        return []
