from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import init_db
from auth_routes import router as auth_router
from bug_routes import router as bug_router

app = FastAPI(
    title="BugSense API",
    description="LLM-powered Bug Severity Analyzer for Agile Teams",
    version="1.0.0"
)

# CORS — allow React frontend to talk to FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize DB on startup
@app.on_event("startup")
def startup():
    init_db()

# Register routes
app.include_router(auth_router)
app.include_router(bug_router)

@app.get("/")
def root():
    return {"message": "BugSense API is running"}