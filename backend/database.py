import ssl
import certifi
from motor.motor_asyncio import AsyncIOMotorClient
from config import MONGODB_URL, DB_NAME

# Build a permissive SSL context for Windows + Python 3.13 + OpenSSL 3.0 compatibility
_ssl_ctx = ssl.create_default_context(cafile=certifi.where())
_ssl_ctx.check_hostname = False
_ssl_ctx.verify_mode = ssl.CERT_NONE


def _create_mongo_client(url: str) -> AsyncIOMotorClient:
    """Create an AsyncIOMotorClient suitable for SRV (Atlas) or local MongoDB.

    For `mongodb+srv` URLs we enable TLS with certifi; for local `mongodb://`
    use a simpler client to avoid unnecessary TLS options.
    """
    if not url:
        raise ValueError("MONGODB_URL is not configured")

    if url.startswith("mongodb+srv://"):
        return AsyncIOMotorClient(
            url,
            tls=True,
            tlsCAFile=certifi.where(),
            tlsAllowInvalidCertificates=True,
            tlsAllowInvalidHostnames=True,
        )
    # Assume local / standard connection
    return AsyncIOMotorClient(url)


client = _create_mongo_client(MONGODB_URL)
db = client[DB_NAME]

# Collections
users_collection = db["users"]
profiles_collection = db["profiles"]
conversations_collection = db["conversations"]
roadmaps_collection = db["roadmaps"]
jobs_cache_collection = db["jobs_cache"]
resumes_collection = db["resumes"]
exchange_rates_collection = db["exchange_rates"]


async def init_db():
    """Create indexes for collections."""
    try:
        await users_collection.create_index("email", unique=True)
        await users_collection.create_index("google_id", sparse=True)
        await profiles_collection.create_index("user_id", unique=True)
        await conversations_collection.create_index("user_id", unique=True)
        await roadmaps_collection.create_index("user_id", unique=True)
        await jobs_cache_collection.create_index([("role", 1), ("country", 1)])
        await jobs_cache_collection.create_index("fetched_at")
        await resumes_collection.create_index("user_id")
        print("[OK] Database indexes created")
    except Exception as e:
        print(f"[WARN] Database init failed: {e}")
        print("[WARN] DB operations may fail until connection is resolved.")
