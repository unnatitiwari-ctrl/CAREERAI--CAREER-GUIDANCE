from fastapi import APIRouter, Depends
from auth.middleware import get_current_user
from services.jobs_fetcher import fetch_jobs, DEFAULT_COUNTRY
from services.currency import COUNTRY_TO_CURRENCY
from services.profile_builder import get_profile

router = APIRouter(prefix="/jobs", tags=["jobs"])


@router.get("")
async def get_jobs(
    role: str = None,
    country: str = None,
    current_user: dict = Depends(get_current_user),
):
    """Fetch jobs from Adzuna filtered by role + country (Adzuna country code)."""
    user_id = current_user["user_id"]

    if not role:
        profile = await get_profile(user_id)
        role = profile.get("target_role", "software developer")

    if not role:
        role = "software developer"

    country_code = (country or DEFAULT_COUNTRY).lower()
    if country_code not in COUNTRY_TO_CURRENCY:
        country_code = DEFAULT_COUNTRY

    jobs = await fetch_jobs(role, country_code)
    return {"jobs": jobs, "role": role, "country": country_code}


@router.get("/countries")
async def list_countries():
    """List supported Adzuna country codes and their currencies."""
    return {"countries": COUNTRY_TO_CURRENCY}
