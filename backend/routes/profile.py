from fastapi import APIRouter, Depends
from auth.middleware import get_current_user
from services.profile_builder import get_profile

router = APIRouter(prefix="/profile", tags=["profile"])


@router.get("")
async def get_user_profile(current_user: dict = Depends(get_current_user)):
    """Get current user's AI-built profile."""
    user_id = current_user["user_id"]
    profile = await get_profile(user_id)
    profile.pop("_id", None)
    return profile
