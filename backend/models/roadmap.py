from pydantic import BaseModel
from typing import List, Optional


class Resource(BaseModel):
    name: str
    url: str


class Phase(BaseModel):
    phase_number: int
    title: str
    duration: str
    goal: str
    skills: List[str] = []
    resources: List[Resource] = []
    completed: bool = False


class RoadmapResponse(BaseModel):
    user_id: str
    generated_at: Optional[str] = None
    phases: List[Phase] = []
    overall_progress: int = 0


class ProgressUpdate(BaseModel):
    phase_number: int
    completed: bool
