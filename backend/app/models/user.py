from sqlalchemy import Column, Integer, String
from app.database.engine import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)  # Added to match schema
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    password = Column(String)
    github_access_token = Column(String, nullable=True)
    github_username = Column(String, nullable=True)