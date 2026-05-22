import os
from dotenv import load_dotenv

load_dotenv()

# API keys and secrets — provide safe defaults for local development
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID", "")
GOOGLE_CLIENT_SECRET = os.getenv("GOOGLE_CLIENT_SECRET", "")
# Use a non-empty dev secret when JWT_SECRET not provided to avoid crashes
JWT_SECRET = os.getenv("JWT_SECRET", "dev-secret")
# Default to a local MongoDB instance for development
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
ADZUNA_APP_ID = os.getenv("ADZUNA_APP_ID", "")
ADZUNA_API_KEY = os.getenv("ADZUNA_API_KEY", "")
# Default admin password for dev only
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "admin")

# Database name
DB_NAME = "career_guidance"

# JWT settings
JWT_ALGORITHM = "HS256"
JWT_EXPIRY_HOURS = 72
