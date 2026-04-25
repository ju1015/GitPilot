from fastapi import APIRouter, Depends
from app.utils.dependencies import get_current_user
from app.models.user import User

router = APIRouter()

@router.get("/home")
def get_home_data(current_user: User = Depends(get_current_user)):
    """
    Protected route. Only accessible if a valid JWT token is provided.
    FastAPI will automatically block requests without the token.
    """
    return {
        "message": f"Welcome to the highly secure home page, {current_user.name}!",
        "user_details": {
            "email": current_user.email,
            "username": current_user.username
        }
    }
