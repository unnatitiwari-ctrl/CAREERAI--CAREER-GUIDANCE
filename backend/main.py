import os
from fastapi import FastAPI  # type: ignore
from fastapi.middleware.cors import CORSMiddleware  # type: ignore
from contextlib import asynccontextmanager
from database import init_db
from routes import auth, chat, profile, roadmap, jobs, admin, resume

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup and shutdown events."""
    await init_db()
    print("[START] Career Guidance API started")
    yield
    print("[STOP] Career Guidance API shutting down")


app = FastAPI(
    title="AI Career Guidance API",
    description="AI-powered career mentorship platform",
    version="1.0.0",
    lifespan=lifespan,
)

# Allowed frontend origins
allowed_origins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "https://fantastic-space-adventure-5v7vvwv65792v9v7-5173.app.github.dev",
    "https://fantastic-space-adventure-5v7vvwv65792v9v7-5173.app.github.dev/login",
    "https://careerai-career-guidance.vercel.app",
    "https://careerai-career-guidance-git-main-unnatitiwari-ctrls-projects.vercel.app",
    "https://careerai-career-guidance-74rieke2t-unnatitiwari-ctrls-projects.vercel.app"
    
]

# Add frontend URL from environment variable
frontend_url = os.getenv("FRONTEND_URL")

if frontend_url:
    allowed_origins.append(frontend_url.rstrip("/"))

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(auth.router)
app.include_router(chat.router)
app.include_router(profile.router)
app.include_router(roadmap.router)
app.include_router(jobs.router)
app.include_router(admin.router)
app.include_router(resume.router)


@app.get("/")
async def root():
    return {
        "message": "AI Career Guidance API",
        "version": "1.0.0",
        "docs": "/docs",
    }


@app.get("/health")
async def health():
    return {"status": "healthy"}