import os
import logging
from dotenv import load_dotenv
from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()
logging.basicConfig(level=logging.INFO)

# Import routers (we will create these later)
from app.routes import auth_routes, home_routes, repo_routes, activity_routes
from app.database.engine import engine
from app.models.user import Base

Base.metadata.create_all(bind=engine)

app=FastAPI()

origins=[
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)
app.include_router(auth_routes.router,prefix='/api',tags=["authentication"])
app.include_router(home_routes.router,prefix='/api',tags=["home"])
app.include_router(repo_routes.router,prefix='/api',tags=["repositories"])
app.include_router(activity_routes.router,prefix='/api',tags=["activity"])

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    # Log the full error details to the console!
    logging.error(f"Validation error on {request.url}: {exc.errors()}")
    logging.error(f"Bad Body Data: {exc.body}")
    
    # Still return the standard detailed 422 JSON response to the frontend
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={"detail": exc.errors(), "body": exc.body},
    )

#root endpoint
@app.get('/')
def root_endpoint():
    logging.info("Root endpoint accessed")
    return {"message":"GitPilot Backend Running 🚀"}
