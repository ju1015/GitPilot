from pydantic import BaseModel, EmailStr, Field

class UserLoginSchema(BaseModel):
    name: str
    username: str
    email: EmailStr
    password: str = Field(..., min_length=4)

class UserLoginRequest(BaseModel):
    username: str
    password: str = Field(..., min_length=4)

class GitHubLoginRequest(BaseModel):
    code: str
    
class UserLoginResponse(BaseModel):
    id: int
    name: str
    username: str
    email: EmailStr

    class Config:
        orm_mode = True
        from_attributes = True
