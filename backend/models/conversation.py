from pydantic import BaseModel
from typing import List, Optional


class Message(BaseModel):
    role: str  # "user" or "assistant"
    content: str
    timestamp: Optional[str] = None


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    reply: str
    profile_updated: bool = False
    updated_fields: List[str] = []


class ConversationHistory(BaseModel):
    user_id: str
    messages: List[Message] = []
