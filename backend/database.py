import importlib
from typing import Any

import certifi
from config import MONGODB_URL, DB_NAME


def _get_async_mongo_client_class() -> Any:
    try:
        module = importlib.import_module("motor.motor_asyncio")
        return getattr(module, "AsyncIOMotorClient")
    except ImportError as exc:
        raise ImportError(
            "Missing dependency 'motor'. Install with `pip install motor` "
            "or add it to your project's dependencies."
        ) from exc


def _create_mongo_client(url: str) -> Any:
    """
    Create MongoDB client for Atlas or local MongoDB.
    """

    if not url:
        raise ValueError("MONGODB_URL is not configured")

    AsyncIOMotorClient = _get_async_mongo_client_class()

    # MongoDB Atlas connection
    if url.startswith("mongodb+srv://"):
        return AsyncIOMotorClient(
            url,
            tls=True,
            tlsCAFile=certifi.where(),
            serverSelectionTimeoutMS=30000,
            connectTimeoutMS=30000,
            socketTimeoutMS=30000,
            retryWrites=True,
        )

    # Local MongoDB connection
    return AsyncIOMotorClient(url)


# Create client
client = _create_mongo_client(MONGODB_URL)

# Database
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
    """
    Initialize database indexes.
    """

    try:
        await users_collection.create_index("email", unique=True)
        await users_collection.create_index("google_id", sparse=True)

        await profiles_collection.create_index("user_id", unique=True)

        await conversations_collection.create_index("user_id", unique=True)

        await roadmaps_collection.create_index("user_id", unique=True)

        await jobs_cache_collection.create_index(
            [("role", 1), ("country", 1)]
        )

        await jobs_cache_collection.create_index("fetched_at")

        await resumes_collection.create_index("user_id")

        print("[OK] Database indexes created successfully")

    except Exception as e:
        print(f"[WARN] Database initialization failed: {e}")
        print("[WARN] Database operations may fail until connection is fixed")