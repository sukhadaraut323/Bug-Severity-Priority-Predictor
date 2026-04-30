# from pydantic import BaseModel
# from typing import Optional

# # Auth
# class LoginRequest(BaseModel):
#     username: str
#     password: str
#     role: str  # 'tester' or 'project_manager'

# class LoginResponse(BaseModel):
#     username: str
#     role: str
#     message: str

# # Bug
# class BugSubmitRequest(BaseModel):
#     title: str
#     description: str
#     device: Optional[str] = "Unknown"
#     os: Optional[str] = "Unknown"
#     frequency: Optional[str] = "Occasionally"
#     submitted_by: str

# class BugResponse(BaseModel):
#     id: int
#     title: str
#     description: str
#     device: Optional[str]
#     os: Optional[str]
#     frequency: Optional[str]
#     submitted_by: str
#     severity: Optional[str]
#     priority: Optional[str]
#     fix_suggestion: Optional[str]
#     similar_bugs: Optional[str]
#     created_at: str

from pydantic import BaseModel
from typing import Optional

class LoginRequest(BaseModel):
    username: str
    password: str
    role: str

class LoginResponse(BaseModel):
    username: str
    role: str
    message: str

class BugSubmitRequest(BaseModel):
    # Application info
    application_name: str
    application_version: Optional[str] = "1.0"
    application_module: Optional[str] = "General"

    # User complaint (raw, as received)
    user_complaint: str

    # Tester investigation
    title: str
    description: str
    steps_to_reproduce: Optional[str] = ""
    expected_behavior: Optional[str] = ""
    actual_behavior: Optional[str] = ""
    device: Optional[str] = "Unknown"
    os: Optional[str] = "Unknown"
    frequency: Optional[str] = "Occasionally"
    evidence_notes: Optional[str] = ""
    error_log: Optional[str] = ""
    test_environment: Optional[str] = ""
    testing_method: Optional[str] = ""
    reproduction_count: Optional[str] = "Every time"

    # Tester verdict
    is_valid_bug: str = "confirmed"
    rejection_reason: Optional[str] = ""

    submitted_by: str

class PMReviewRequest(BaseModel):
    bug_id: int
    pm_notes: Optional[str] = ""
    assigned_to: str
    action: str  # 'approve' or 'reject'
    rejection_reason: Optional[str] = ""

class DevUpdateRequest(BaseModel):
    bug_id: int
    dev_notes: str
    fix_description: str
    status: str  # 'in_progress' or 'fixed'
    developer: str

class RetestRequest(BaseModel):
    bug_id: int
    retest_result: str  # 'pass' or 'fail'
    retest_notes: str
    retested_by: str
