from fastapi import APIRouter, Depends, HTTPException
from auth.middleware import get_admin_user
from database import (
    users_collection, profiles_collection, roadmaps_collection,
    resumes_collection, conversations_collection,
)
from bson import ObjectId

router = APIRouter(prefix="/admin", tags=["admin"])


@router.get("/users")
async def get_all_users(admin: dict = Depends(get_admin_user)):
    """Get all registered users with enriched data (admin only)."""

    # Fetch all users, profiles, roadmaps in parallel-ish using cursor
    users_raw = []
    async for u in users_collection.find({}):
        users_raw.append(u)

    profiles_map = {}
    async for p in profiles_collection.find({}, {"_id": 0}):
        profiles_map[p["user_id"]] = p

    roadmaps_map = {}
    async for r in roadmaps_collection.find({}, {"_id": 0, "user_id": 1, "overall_progress": 1, "phases": 1}):
        roadmaps_map[r["user_id"]] = r

    # Per-user resume counts
    resume_counts = {}
    async for doc in resumes_collection.aggregate([
        {"$group": {"_id": "$user_id", "count": {"$sum": 1}}}
    ]):
        resume_counts[doc["_id"]] = doc["count"]

    # Per-user message counts
    msg_counts = {}
    async for doc in conversations_collection.aggregate([
        {"$project": {"user_id": 1, "msg_count": {"$size": {"$ifNull": ["$messages", []]}}}},
    ]):
        msg_counts[doc["user_id"]] = doc.get("msg_count", 0)

    users = []
    completeness_values = []

    for u in users_raw:
        uid = str(u["_id"])
        profile = profiles_map.get(uid, {})
        roadmap = roadmaps_map.get(uid, {})
        completeness = profile.get("completeness_score", 0)
        completeness_values.append(completeness)

        users.append({
            "id": uid,
            "email": u.get("email", ""),
            "name": u.get("name", ""),
            "auth_type": u.get("auth_type", ""),
            "created_at": u.get("created_at", ""),
            "last_active": u.get("last_active", ""),
            # Profile summary
            "completeness_score": completeness,
            "target_role": profile.get("target_role", ""),
            "experience_level": profile.get("experience_level", ""),
            "personality_type": profile.get("personality_type", ""),
            "latest_ats_score": profile.get("latest_ats_score"),
            "skills_count": len(profile.get("current_skills", [])),
            # Roadmap summary
            "has_roadmap": bool(roadmap),
            "roadmap_progress": roadmap.get("overall_progress", 0) if roadmap else 0,
            "roadmap_phases": len(roadmap.get("phases", [])) if roadmap else 0,
            # Activity
            "resume_count": resume_counts.get(uid, 0),
            "message_count": msg_counts.get(uid, 0),
        })

    avg_completeness = (
        round(sum(completeness_values) / len(completeness_values))
        if completeness_values else 0
    )

    total_resumes = await resumes_collection.count_documents({})
    profiles_complete = sum(1 for v in completeness_values if v >= 80)

    return {
        "users": users,
        "stats": {
            "total_users": len(users),
            "total_roadmaps": len(roadmaps_map),
            "profiles_complete": profiles_complete,
            "total_resumes": total_resumes,
            "avg_completeness": avg_completeness,
        },
    }


@router.get("/users/{user_id}")
async def get_user_detail(user_id: str, admin: dict = Depends(get_admin_user)):
    """Get specific user's full data (admin only)."""
    try:
        user = await users_collection.find_one({"_id": ObjectId(user_id)})
    except Exception:
        raise HTTPException(status_code=404, detail="User not found")

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    profile = await profiles_collection.find_one({"user_id": user_id})
    roadmap = await roadmaps_collection.find_one({"user_id": user_id})
    conv = await conversations_collection.find_one({"user_id": user_id})

    if profile:
        profile.pop("_id", None)
    if roadmap:
        roadmap.pop("_id", None)

    # Latest resume analysis
    latest_resume = None
    async for doc in resumes_collection.find(
        {"user_id": user_id},
        {"_id": 0, "analyzed_at": 1, "filename": 1,
         "overall_score": 1, "structural_score": 1, "content_score": 1,
         "strengths": 1, "improvements": 1, "missing_keywords": 1},
    ).sort("analyzed_at", -1).limit(1):
        latest_resume = doc

    resume_count = await resumes_collection.count_documents({"user_id": user_id})
    message_count = len(conv.get("messages", [])) if conv else 0

    return {
        "user": {
            "id": str(user["_id"]),
            "email": user.get("email", ""),
            "name": user.get("name", ""),
            "auth_type": user.get("auth_type", ""),
            "created_at": user.get("created_at", ""),
            "last_active": user.get("last_active", ""),
        },
        "profile": profile,
        "roadmap": roadmap,
        "latest_resume": latest_resume,
        "activity": {
            "resume_count": resume_count,
            "message_count": message_count,
        },
    }


@router.get("/stats")
async def get_stats(admin: dict = Depends(get_admin_user)):
    """Get platform-level stats (admin only)."""
    total_users = await users_collection.count_documents({})
    total_roadmaps = await roadmaps_collection.count_documents({})
    total_resumes = await resumes_collection.count_documents({})

    completeness_values = []
    async for p in profiles_collection.find({}, {"completeness_score": 1}):
        completeness_values.append(p.get("completeness_score", 0))

    avg_completeness = (
        round(sum(completeness_values) / len(completeness_values))
        if completeness_values else 0
    )
    profiles_complete = sum(1 for v in completeness_values if v >= 80)

    return {
        "total_users": total_users,
        "total_roadmaps": total_roadmaps,
        "total_resumes": total_resumes,
        "avg_completeness": avg_completeness,
        "profiles_complete": profiles_complete,
    }
