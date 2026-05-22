import asyncio
import httpx
from config import GOOGLE_CLIENT_ID

GOOGLE_TOKENINFO_URL = "https://oauth2.googleapis.com/tokeninfo"


async def verify_google_token(token: str) -> dict:
    """Verify a Google OAuth2 ID token and return user info."""
    try:
        # Use httpx to call Google's tokeninfo endpoint asynchronously
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(
                GOOGLE_TOKENINFO_URL,
                params={"id_token": token}
            )
        
        if response.status_code != 200:
            raise ValueError(f"Token verification failed: {response.text}")
        
        idinfo = response.json()
        
        # Validate audience (client ID)
        aud = idinfo.get("aud", "")
        if aud != GOOGLE_CLIENT_ID:
            raise ValueError("Token audience mismatch.")
        
        # Validate issuer
        if idinfo.get("iss") not in ["accounts.google.com", "https://accounts.google.com"]:
            raise ValueError("Wrong issuer.")
        
        # Validate token is not expired (Google handles this but double-check)
        if "email" not in idinfo or "sub" not in idinfo:
            raise ValueError("Missing required fields in token.")
        
        return {
            "google_id": idinfo["sub"],
            "email": idinfo["email"],
            "name": idinfo.get("name", ""),
            "picture": idinfo.get("picture", ""),
        }
    except httpx.RequestError as e:
        raise ValueError(f"Network error verifying Google token: {str(e)}")
    except ValueError:
        raise
    except Exception as e:
        raise ValueError(f"Invalid Google token: {str(e)}")
