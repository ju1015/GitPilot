from fastapi import Response
from sqlalchemy.orm import Session
from app.schemas.user import UserLoginSchema, UserLoginRequest, GitHubLoginRequest
from app.services.auth_service import register_user, login_user, github_login

def handle_user_registration(user: UserLoginSchema, db: Session, response: Response):
    """
    Controller layer: Coordinates between the route and the service layer.
    """
    response = register_user(user, db, response)
    return response


def handle_user_login(credentials: UserLoginRequest, db: Session, response: Response):
    """
    Passes login credentials down to the service layer.
    """
    return login_user(credentials, db, response)

async def handle_github_login(request: GitHubLoginRequest, db: Session, response: Response):
    """
    Passes GitHub login credentials down to the service layer.
    """
    return await github_login(request, db, response)
