from fastapi import APIRouter, HTTPException, Depends
from datetime import datetime, timezone
from auth.middleware import get_current_user
from database import roadmaps_collection
from services.gemini import generate_roadmap_with_ai
from services.profile_builder import get_profile
from models.roadmap import ProgressUpdate

router = APIRouter(prefix="/roadmap", tags=["roadmap"])


@router.post("/generate")
async def generate_roadmap(current_user: dict = Depends(get_current_user)):
    """Generate a career roadmap from the user's profile."""
    user_id = current_user["user_id"]
    
    profile = await get_profile(user_id)
    profile.pop("_id", None)
    
    if profile.get("completeness_score", 0) < 40:
        raise HTTPException(
            status_code=400,
            detail="Your profile needs more information. Please continue chatting with the AI mentor."
        )
    
    # Generate roadmap with AI
    roadmap_data = await generate_roadmap_with_ai(profile)
    
    # Add completed field to each phase
    phases = roadmap_data.get("phases", [])
    for phase in phases:
        phase["completed"] = False
    
    roadmap_doc = {
        "user_id": user_id,
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "phases": phases,
        "overall_progress": 0,
    }
    
    await roadmaps_collection.update_one(
        {"user_id": user_id},
        {"$set": roadmap_doc},
        upsert=True
    )
    
    return roadmap_doc


@router.get("")
async def get_roadmap(current_user: dict = Depends(get_current_user)):
    """Get saved roadmap for current user."""
    user_id = current_user["user_id"]
    roadmap = await roadmaps_collection.find_one({"user_id": user_id})
    
    if not roadmap:
        return {"phases": [], "overall_progress": 0, "generated_at": None}
    
    roadmap.pop("_id", None)
    return roadmap


@router.patch("/progress")
async def update_progress(update: ProgressUpdate, current_user: dict = Depends(get_current_user)):
    """Update roadmap phase completion status."""
    user_id = current_user["user_id"]
    
    roadmap = await roadmaps_collection.find_one({"user_id": user_id})
    if not roadmap:
        raise HTTPException(status_code=404, detail="No roadmap found")
    
    phases = roadmap.get("phases", [])
    updated = False
    
    for phase in phases:
        if phase.get("phase_number") == update.phase_number:
            phase["completed"] = update.completed
            updated = True
            break
    
    if not updated:
        raise HTTPException(status_code=404, detail="Phase not found")
    
    # Calculate overall progress
    total = len(phases)
    completed = sum(1 for p in phases if p.get("completed"))
    overall_progress = int((completed / total) * 100) if total > 0 else 0
    
    await roadmaps_collection.update_one(
        {"user_id": user_id},
        {"$set": {"phases": phases, "overall_progress": overall_progress}}
    )
    
    return {"overall_progress": overall_progress, "phases": phases}
