import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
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

# CORS — allow localhost for dev + deployed frontend URL from env
allowed_origins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
]

# Add the deployed frontend URL if set (e.g. https://careerai.vercel.app)
frontend_url = os.getenv("FRONTEND_URL")
if frontend_url:
    allowed_origins.append(frontend_url)
    # Also allow with/without trailing slash
    allowed_origins.append(frontend_url.rstrip("/"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_origin_regex=r"^https?://(localhost|127\.0\.0\.1)(:\d+)?$",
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
