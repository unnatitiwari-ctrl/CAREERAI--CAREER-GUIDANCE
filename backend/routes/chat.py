from fastapi import APIRouter, HTTPException, Depends, UploadFile, File
from datetime import datetime, timezone
from auth.middleware import get_current_user
from database import conversations_collection
from services.gemini import get_ai_response, get_resume_analysis
from services.resume_parser import extract_text_from_pdf
from services.profile_builder import update_profile_field, get_profile
from models.conversation import ChatRequest, ChatResponse

router = APIRouter(prefix="/chat", tags=["chat"])


@router.post("/message", response_model=ChatResponse)
async def send_message(request: ChatRequest, current_user: dict = Depends(get_current_user)):
    """Send a message to the AI career mentor."""
    user_id = current_user["user_id"]
    
    # Get conversation history
    conv = await conversations_collection.find_one({"user_id": user_id})
    history = conv.get("messages", []) if conv else []
    
    # Get current profile for context
    profile = await get_profile(user_id)
    # Remove MongoDB _id for serialization
    profile.pop("_id", None)
    
    # Get AI response
    ai_result = await get_ai_response(request.message, history, profile)
    
    now = datetime.now(timezone.utc).isoformat()
    
    # Save user message and AI reply
    user_msg = {"role": "user", "content": request.message, "timestamp": now}
    ai_msg = {"role": "assistant", "content": ai_result["reply"], "timestamp": now}
    
    await conversations_collection.update_one(
        {"user_id": user_id},
        {"$push": {"messages": {"$each": [user_msg, ai_msg]}}},
        upsert=True
    )
    
    # Process profile updates from AI
    updated_fields = []
    for update in ai_result.get("profile_updates", []):
        field = update.get("field")
        value = update.get("value")
        if field and value:
            result = await update_profile_field(user_id, field, value)
            if result:
                updated_fields.append(field)
    
    return ChatResponse(
        reply=ai_result["reply"],
        profile_updated=len(updated_fields) > 0,
        updated_fields=updated_fields,
    )


@router.get("/history")
async def get_history(current_user: dict = Depends(get_current_user)):
    """Get full conversation history for current user."""
    user_id = current_user["user_id"]
    conv = await conversations_collection.find_one({"user_id": user_id})
    
    if not conv:
        return {"messages": []}
    
    return {"messages": conv.get("messages", [])}


@router.post("/upload-resume")
async def upload_resume(
    file: UploadFile = File(...),
    current_user: dict = Depends(get_current_user)
):
    """Upload and parse a resume PDF."""
    user_id = current_user["user_id"]
    
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
    
    # Read file content
    content = await file.read()
    if len(content) > 5 * 1024 * 1024:  # 5MB limit
        raise HTTPException(status_code=400, detail="File too large (max 5MB)")
    
    # Extract text from PDF
    try:
        extracted_text = await extract_text_from_pdf(content)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    
    # Analyze with AI
    analysis = await get_resume_analysis(extracted_text)
    
    # Update profile with extracted info
    updated_fields = []
    
    if analysis.get("current_skills"):
        await update_profile_field(user_id, "current_skills", analysis["current_skills"])
        updated_fields.append("current_skills")
    
    if analysis.get("education"):
        await update_profile_field(user_id, "education", analysis["education"])
        updated_fields.append("education")
    
    if analysis.get("experience_level"):
        await update_profile_field(user_id, "experience_level", analysis["experience_level"])
        updated_fields.append("experience_level")
    
    if analysis.get("interests"):
        await update_profile_field(user_id, "interests", analysis["interests"])
        updated_fields.append("interests")
    
    # Add AI message about the resume to conversation
    now = datetime.now(timezone.utc).isoformat()
    summary = analysis.get("summary", "I've reviewed your resume!")
    
    resume_msg = {
        "role": "assistant",
        "content": f"📄 I've analyzed your resume! Here's what I found:\n\n{summary}\n\n**Skills detected:** {', '.join(analysis.get('current_skills', []))}\n\nI've updated your profile with this information. Now let's talk about your career goals — what role are you aiming for?",
        "timestamp": now,
    }
    
    await conversations_collection.update_one(
        {"user_id": user_id},
        {"$push": {"messages": resume_msg}},
        upsert=True
    )
    
    return {
        "message": "Resume parsed successfully",
        "analysis": analysis,
        "updated_fields": updated_fields,
    }
