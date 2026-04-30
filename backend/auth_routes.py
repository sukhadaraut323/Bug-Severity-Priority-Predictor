from fastapi import APIRouter, HTTPException
from database import get_connection
from models import LoginRequest, LoginResponse
import hashlib

router = APIRouter(prefix="/auth", tags=["Auth"])

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

@router.post("/login", response_model=LoginResponse)
def login(request: LoginRequest):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT * FROM users WHERE username = ? AND role = ?",
        (request.username, request.role)
    )
    user = cursor.fetchone()
    conn.close()

    if not user:
        raise HTTPException(status_code=401, detail="User not found for this role")

    if user["password"] != hash_password(request.password):
        raise HTTPException(status_code=401, detail="Incorrect password")

    return LoginResponse(
        username=user["username"],
        role=user["role"],
        message="Login successful"
    )

@router.get("/developers")
def get_developers():
    """Get list of all developers for PM assignment dropdown"""
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "SELECT username FROM users WHERE role = 'developer'"
    )
    devs = [row["username"] for row in cursor.fetchall()]
    conn.close()
    return devs