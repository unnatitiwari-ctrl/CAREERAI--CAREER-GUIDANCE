from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException, Depends, UploadFile, File
from auth.middleware import get_current_user
from database import resumes_collection
from services.resume_parser import extract_text_from_file, SUPPORTED_EXTENSIONS
from services.resume_scorer import score_resume
from services.gemini import get_resume_analysis
from services.profile_builder import update_profile_field

router = APIRouter(prefix="/resume", tags=["resume"])

ALLOWED_EXTENSIONS = SUPPORTED_EXTENSIONS  # {".pdf", ".docx", ".doc", ".txt"}


@router.post("/score")
async def score_resume_endpoint(
    file: UploadFile = File(...),
    current_user: dict = Depends(get_current_user),
):
    """Upload a resume: score it, persist to DB, and update user profile."""

    user_id = current_user["user_id"]
    filename = file.filename or ""
    ext_idx = filename.rfind(".")
    ext = filename[ext_idx:].lower() if ext_idx != -1 else ""

    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Allowed: PDF, DOCX, TXT",
        )

    content = await file.read()
    if len(content) > 5 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File too large (max 5MB)")

    try:
        extracted_text = await extract_text_from_file(content, filename)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    no_text_messages = {
        "No readable text found in the PDF.",
        "No readable text found in the document.",
        "No readable text found in the file.",
    }
    if not extracted_text or extracted_text.strip() in no_text_messages:
        raise HTTPException(
            status_code=400,
            detail="Could not extract readable text from the file.",
        )

    # Score the resume (spaCy structural + Gemini content)
    scoring_result = await score_resume(extracted_text)

    # Extract structured profile data from the same text via Gemini
    extracted_profile = await get_resume_analysis(extracted_text)

    analyzed_at = datetime.now(timezone.utc).isoformat()

    # Persist full analysis to resumes_collection
    resume_doc = {
        "user_id": user_id,
        "analyzed_at": analyzed_at,
        "filename": filename,
        **scoring_result,
        "extracted_profile": extracted_profile,
    }
    insert_result = await resumes_collection.insert_one(resume_doc)
    resume_id = str(insert_result.inserted_id)

    # Update profile with career data extracted from the resume
    updated_fields = []
    field_map = {
        "current_skills":   extracted_profile.get("current_skills"),
        "education":        extracted_profile.get("education"),
        "experience_level": extracted_profile.get("experience_level"),
        "interests":        extracted_profile.get("interests"),
    }
    for field, value in field_map.items():
        if value:
            await update_profile_field(user_id, field, value)
            updated_fields.append(field)

    # Sync ATS snapshot fields to profile
    await update_profile_field(user_id, "latest_ats_score", scoring_result["overall_score"])
    await update_profile_field(user_id, "resume_analyzed_at", analyzed_at)

    return {
        **scoring_result,
        "resume_id": resume_id,
        "analyzed_at": analyzed_at,
        "updated_profile_fields": updated_fields,
        "extracted_summary": extracted_profile.get("summary", ""),
    }


@router.get("/history")
async def get_resume_history(current_user: dict = Depends(get_current_user)):
    """Return all past resume analyses for the current user, newest first."""
    user_id = current_user["user_id"]

    cursor = resumes_collection.find(
        {"user_id": user_id},
        {
            "_id": 1,
            "analyzed_at": 1,
            "filename": 1,
            "overall_score": 1,
            "structural_score": 1,
            "content_score": 1,
        },
    ).sort("analyzed_at", -1)

    results = []
    async for doc in cursor:
        doc["resume_id"] = str(doc.pop("_id"))
        results.append(doc)

    return {"history": results}
