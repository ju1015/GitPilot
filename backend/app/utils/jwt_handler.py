import time
import jwt

JWT_SECRET = "fb5f2b8423403e0cd5ecaf85ccaa62a5b67afdaac49f2b80" # Secure pseudo-random key
JWT_ALGORITHM = "HS256"

def generate_access_token(email: str):
    """
    Generates a JWT access token for the given user email that expires in 2 hours.
    """
    payload = {
        "user_email": email,
        "expires": time.time() + 7200 # 2 hours
    }
    
    token = jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)
    return token

def decode_access_token(token: str):
    """
    Decodes the JWT payload to verify if the token is valid and returns the attached email.
    """
    try:
        decoded_token = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return decoded_token if decoded_token["expires"] >= time.time() else None
    except:
        return None
