from fastapi import APIRouter, Depends, HTTPException
from app.utils.dependencies import get_current_user
from app.models.user import User
from app.services.github_service import fetch_user_activity

router = APIRouter()

@router.get("/activity")
async def get_activity(current_user: User = Depends(get_current_user)):
    """
    Protected route. Fetches GitHub activity events for the connected account.
    """
    if not current_user.github_access_token or not current_user.github_username:
        raise HTTPException(
            status_code=400, 
            detail="GitHub token or username missing. Please log in with GitHub again."
        )
        
    activity = await fetch_user_activity(current_user.github_username, current_user.github_access_token)
    return activity
