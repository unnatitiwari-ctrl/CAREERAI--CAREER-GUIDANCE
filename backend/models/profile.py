from pydantic import BaseModel
from typing import Optional, List


class ProfileResponse(BaseModel):
    user_id: str
    # Career basics
    current_skills: List[str] = []
    target_role: Optional[str] = ""
    education: Optional[str] = ""
    experience_level: Optional[str] = ""
    learning_style: Optional[str] = ""
    timeline_months: Optional[int] = 0
    blockers: Optional[str] = ""
    interests: List[str] = []
    # Personality
    personality_type: Optional[str] = ""       # analytical, creative, leader, collaborator
    work_style: Optional[str] = ""             # independent, team-oriented, hybrid
    communication_style: Optional[str] = ""    # direct, empathetic, detailed, big-picture
    stress_handling: Optional[str] = ""        # how they handle pressure
    motivation_drivers: List[str] = []         # money, impact, creativity, stability…
    # Problem-solving
    problem_solving_approach: Optional[str] = ""  # systematic, intuitive, creative, analytical
    decision_making_style: Optional[str] = ""     # data-driven, intuitive, collaborative
    adaptability: Optional[str] = ""              # low / medium / high with context
    # Values & environment
    work_values: List[str] = []                # work-life balance, growth, impact…
    preferred_work_environment: Optional[str] = ""  # remote/hybrid/office, startup/corp
    # Strengths
    strengths: List[str] = []
    areas_to_improve: List[str] = []
    # Meta
    profile_complete: bool = False
    completeness_score: int = 0
    # Resume ATS snapshot
    latest_ats_score: Optional[int] = None
    resume_analyzed_at: Optional[str] = None


class ProfileUpdate(BaseModel):
    field: str
    value: str | list | int | bool
