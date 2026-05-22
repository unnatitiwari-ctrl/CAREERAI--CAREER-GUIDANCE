from database import profiles_collection


PROFILE_FIELDS = [
    # Career basics
    "current_skills", "target_role", "education", "experience_level",
    "learning_style", "timeline_months", "blockers", "interests",
    # Personality
    "personality_type", "work_style", "communication_style",
    "stress_handling", "motivation_drivers",
    # Problem-solving
    "problem_solving_approach", "decision_making_style", "adaptability",
    # Values & environment
    "work_values", "preferred_work_environment",
    # Strengths
    "strengths", "areas_to_improve",
    # Resume ATS snapshot
    "latest_ats_score", "resume_analyzed_at",
]

LIST_FIELDS = {
    "current_skills", "interests", "motivation_drivers",
    "work_values", "strengths", "areas_to_improve",
}

REQUIRED_FIELDS = ["current_skills", "target_role", "education", "experience_level"]


def calculate_completeness(profile: dict) -> int:
    """Calculate profile completeness score (0-100)."""
    score = 0

    weights = {
        # Career basics — 55 pts
        "current_skills": 15,
        "target_role": 15,
        "education": 10,
        "experience_level": 10,
        "timeline_months": 5,
        # Personality — 20 pts
        "personality_type": 5,
        "work_style": 5,
        "motivation_drivers": 5,
        "communication_style": 5,
        # Problem-solving — 15 pts
        "problem_solving_approach": 5,
        "decision_making_style": 5,
        "adaptability": 5,
        # Values & strengths — 10 pts
        "work_values": 5,
        "strengths": 5,
    }

    for field, weight in weights.items():
        value = profile.get(field)
        if value:
            if isinstance(value, list) and len(value) > 0:
                score += weight
            elif isinstance(value, str) and value.strip():
                score += weight
            elif isinstance(value, int) and value > 0:
                score += weight

    return min(score, 100)


async def update_profile_field(user_id: str, field: str, value) -> dict:
    """Update a single field in the user's profile."""
    if field not in PROFILE_FIELDS:
        return None
    
    update_data = {field: value}
    
    # Get current profile to recalculate completeness
    _doc = await profiles_collection.find_one({"user_id": user_id})

    if _doc is not None:
        profile: dict = _doc
    else:
        profile: dict = {
            "user_id": user_id,
            "current_skills": [],
            "target_role": "",
            "education": "",
            "experience_level": "",
            "learning_style": "",
            "timeline_months": 0,
            "blockers": "",
            "interests": [],
            "profile_complete": False,
            "completeness_score": 0,
        }

    # For list fields, merge instead of replace
    if field in LIST_FIELDS and isinstance(value, list):
        existing: list = profile.get(field) or []
        merged = list(set(existing + value))
        update_data[field] = merged
        profile[field] = merged
    else:
        profile[field] = value
    
    # Recalculate completeness
    completeness = calculate_completeness(profile)
    update_data["completeness_score"] = completeness
    update_data["profile_complete"] = completeness >= 80
    
    await profiles_collection.update_one(
        {"user_id": user_id},
        {"$set": update_data},
        upsert=True
    )
    
    return {
        "field": field,
        "value": update_data.get(field, value),
        "completeness_score": completeness,
        "profile_complete": completeness >= 80,
    }


async def create_default_profile(user_id: str) -> dict:
    """Create a default empty profile for a new user."""
    profile = {
        "user_id": user_id,
        # Career basics
        "current_skills": [],
        "target_role": "",
        "education": "",
        "experience_level": "",
        "learning_style": "",
        "timeline_months": 0,
        "blockers": "",
        "interests": [],
        # Personality
        "personality_type": "",
        "work_style": "",
        "communication_style": "",
        "stress_handling": "",
        "motivation_drivers": [],
        # Problem-solving
        "problem_solving_approach": "",
        "decision_making_style": "",
        "adaptability": "",
        # Values & environment
        "work_values": [],
        "preferred_work_environment": "",
        # Strengths
        "strengths": [],
        "areas_to_improve": [],
        # Meta
        "profile_complete": False,
        "completeness_score": 0,
        # Resume ATS snapshot
        "latest_ats_score": None,
        "resume_analyzed_at": None,
    }
    
    existing = await profiles_collection.find_one({"user_id": user_id})
    if not existing:
        await profiles_collection.insert_one(profile)
    
    return profile


async def get_profile(user_id: str) -> dict:
    """Get user profile or create default."""
    profile = await profiles_collection.find_one({"user_id": user_id})
    if not profile:
        profile = await create_default_profile(user_id)
    return profile
