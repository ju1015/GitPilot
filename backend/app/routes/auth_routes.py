import logging
from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session
from app.schemas.user import UserLoginSchema, UserLoginRequest, UserLoginResponse, GitHubLoginRequest
from app.controllers.auth_controller import handle_user_registration, handle_user_login, handle_github_login
from app.database.engine import get_db
from app.utils.dependencies import get_current_user

router = APIRouter()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@router.post("/user", response_model=UserLoginResponse)
def register(response: Response, user: UserLoginSchema, db: Session = Depends(get_db)):
    """
    Route layer: Defines the endpoint, handles HTTP requests/responses.
    Defers all logic to the controller.
    """
    return handle_user_registration(user, db, response)


@router.post("/login", response_model=UserLoginResponse)
def login(response: Response, credentials: UserLoginRequest, db: Session = Depends(get_db)):
    """
    Route for user login. Returns a JWT access token if credentials are valid.
    """
    logger.info(f"Login request received for user: {credentials}")
    logger.info(f"we get response as : {response}")
    return handle_user_login(credentials, db, response)

@router.post("/auth/github", response_model=UserLoginResponse)
async def github_auth(response: Response, request: GitHubLoginRequest, db: Session = Depends(get_db)):
    """
    Route for GitHub OAuth login.
    """
    logger.info(f"GitHub login request received")
    return await handle_github_login(request, db, response)

@router.get("/auth/me", response_model=UserLoginResponse)
def get_me(current_user = Depends(get_current_user)):
    """
    Route for persistent login. Returns the current user's profile if their cookie is valid.
    """
    return current_user
