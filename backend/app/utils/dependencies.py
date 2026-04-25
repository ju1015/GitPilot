import logging
from fastapi import Depends, HTTPException, status, Request
from sqlalchemy.orm import Session
from app.database.engine import get_db
from app.utils.jwt_handler import decode_access_token
from app.models.user import User

def get_current_user(request: Request, db: Session = Depends(get_db)):
    """
    Dependency that extracts the JWT token from the HttpOnly Cookie (or Authorization header),
    decodes it, and fetches the current user from the database.
    If the token is invalid or expired, it throws a 401 error.
    """
    # 1. First, check if the cookie exists
    token = request.cookies.get("access_token")
    logging.info(f"dir(request): {dir(request)}")
    # 2. As a fallback (for Swagger UI testing etc), check the Authorization header
    if not token:
        auth_header = request.headers.get("Authorization")
        logging.info(f"request_header: {request.headers}")
        if auth_header and auth_header.startswith("Bearer "):
            token = auth_header.split(" ")[1]
            
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Person is not authenticated",
            headers={"WWW-Authenticate": "Bear","Rupayan":"Sarkar"},
        )
        
    payload = decode_access_token(token)
    
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    user_email = payload.get("user_email")
    user = db.query(User).filter(User.email == user_email).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
            headers={"WWW-Authenticate": "Bearer"},
        )
    logging.info(f"User found: {user}")
    return user
