# from fastapi import APIRouter, HTTPException
# from database import get_connection
# from models import BugSubmitRequest, BugResponse
# from llm_service import analyze_bug, find_similar_bugs
# from typing import List

# router = APIRouter(prefix="/bugs", tags=["Bugs"])

# @router.post("/submit")
# def submit_bug(bug: BugSubmitRequest):
#     """
#     Sprint 1: Accept bug report
#     Sprint 2: Analyze with LLM, find similar bugs
#     """
#     conn = get_connection()
#     cursor = conn.cursor()

#     # Fetch past bugs for similarity check
#     cursor.execute("SELECT id, title, description FROM bugs ORDER BY created_at DESC")
#     past_bugs = [dict(row) for row in cursor.fetchall()]

#     # LLM Analysis (Sprint 2)
#     analysis = analyze_bug(
#         title=bug.title,
#         description=bug.description,
#         device=bug.device,
#         os=bug.os,
#         frequency=bug.frequency
#     )

#     # Similar bugs (Sprint 2)
#     similar = find_similar_bugs(bug.description, past_bugs)

#     # Save to DB
#     cursor.execute("""
#         INSERT INTO bugs (title, description, device, os, frequency, submitted_by,
#                           severity, priority, fix_suggestion, similar_bugs)
#         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
#     """, (
#         bug.title, bug.description, bug.device, bug.os, bug.frequency,
#         bug.submitted_by,
#         analysis["severity"], analysis["priority"],
#         analysis["fix_suggestion"], similar
#     ))

#     conn.commit()
#     new_id = cursor.lastrowid
#     conn.close()

#     return {
#         "id": new_id,
#         "severity": analysis["severity"],
#         "priority": analysis["priority"],
#         "fix_suggestion": analysis["fix_suggestion"],
#         "similar_bugs": similar,
#         "message": "Bug analyzed and saved successfully"
#     }

# @router.post("/submit")
# def submit_bug(bug: BugSubmitRequest):
#     conn = get_connection()
#     cursor = conn.cursor()

#     # Fetch past bugs for similarity check
#     cursor.execute("SELECT id, title, description FROM bugs ORDER BY created_at DESC")
#     past_bugs = [dict(row) for row in cursor.fetchall()]

#     # Call 1+2: Severity, Priority, Fix Suggestion
#     analysis = analyze_bug(
#         title=bug.title,
#         description=bug.description,
#         device=bug.device,
#         os=bug.os,
#         frequency=bug.frequency
#     )

#     # Call 3: Similar bugs — plain English paragraph
#     similar = find_similar_bugs(bug.description, past_bugs)

#     # Save to DB
#     cursor.execute("""
#         INSERT INTO bugs (title, description, device, os, frequency, submitted_by,
#                           severity, priority, fix_suggestion, similar_bugs)
#         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
#     """, (
#         bug.title, bug.description, bug.device, bug.os, bug.frequency,
#         bug.submitted_by,
#         analysis["severity"], analysis["priority"],
#         analysis["fix_suggestion"], similar
#     ))

#     conn.commit()
#     new_id = cursor.lastrowid
#     conn.close()

#     return {
#         "id": new_id,
#         "severity": analysis["severity"],
#         "priority": analysis["priority"],
#         "fix_suggestion": analysis["fix_suggestion"],
#         "similar_bugs": similar,
#         "message": "Bug analyzed and saved successfully"
#     }

# @router.get("/all", response_model=List[dict])
# def get_all_bugs():
#     """Sprint 3: PM Dashboard — get all bugs"""
#     conn = get_connection()
#     cursor = conn.cursor()
#     cursor.execute("SELECT * FROM bugs ORDER BY created_at DESC")
#     bugs = [dict(row) for row in cursor.fetchall()]
#     conn.close()
#     return bugs


# @router.get("/{bug_id}")
# def get_bug_by_id(bug_id: int):
#     """Sprint 3: PM Detail View"""
#     conn = get_connection()
#     cursor = conn.cursor()
#     cursor.execute("SELECT * FROM bugs WHERE id = ?", (bug_id,))
#     bug = cursor.fetchone()
#     conn.close()
#     if not bug:
#         raise HTTPException(status_code=404, detail="Bug not found")
#     return dict(bug)


# @router.delete("/{bug_id}")
# def delete_bug(bug_id: int):
#     """Admin: Delete a bug record"""
#     conn = get_connection()
#     cursor = conn.cursor()
#     cursor.execute("DELETE FROM bugs WHERE id = ?", (bug_id,))
#     conn.commit()
#     conn.close()
#     return {"message": f"Bug #{bug_id} deleted"}


# @router.get("/stats/summary")
# def get_stats():
#     """Sprint 3: PM Dashboard stats"""
#     conn = get_connection()
#     cursor = conn.cursor()

#     cursor.execute("SELECT COUNT(*) as total FROM bugs")
#     total = cursor.fetchone()["total"]

#     cursor.execute("SELECT severity, COUNT(*) as count FROM bugs GROUP BY severity")
#     by_severity = {row["severity"]: row["count"] for row in cursor.fetchall()}

#     cursor.execute("SELECT priority, COUNT(*) as count FROM bugs GROUP BY priority")
#     by_priority = {row["priority"]: row["count"] for row in cursor.fetchall()}

#     conn.close()
#     return {
#         "total": total,
#         "by_severity": by_severity,
#         "by_priority": by_priority
#     }

from fastapi import APIRouter, HTTPException
from database import get_connection
from models import (BugSubmitRequest, PMReviewRequest,
                    DevUpdateRequest, RetestRequest)
from llm_service import analyze_bug, find_similar_bugs
from typing import List

router = APIRouter(prefix="/bugs", tags=["Bugs"])


# @router.post("/submit")
# def submit_bug(bug: BugSubmitRequest):
#     """
#     STEP 1 — TESTER submits bug report.
#     Includes application info, user complaint, tester investigation,
#     and tester verdict (is it a real bug or user error?)
#     """
#     conn = get_connection()
#     cursor = conn.cursor()

#     # If tester says not a bug — save and close immediately
#     if bug.is_valid_bug == "rejected":
#         cursor.execute("""
#             INSERT INTO bugs (
#                 error_log,application_name, application_version, application_module,
#                 user_complaint, title, description,
#                 steps_to_reproduce, expected_behavior, actual_behavior,
#                 device, os, frequency, evidence_notes,
#                 is_valid_bug, rejection_reason, submitted_by,
#                 severity, priority, fix_suggestion, similar_bugs,
#                 bug_status, ml_confidence
#             ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
#         """, (
#             bug.error_log, bug.application_name, bug.application_version, bug.application_module,
#             bug.user_complaint, bug.title, bug.description,
#             bug.steps_to_reproduce, bug.expected_behavior, bug.actual_behavior,
#             bug.device, bug.os, bug.frequency, bug.evidence_notes,
#             "rejected", bug.rejection_reason, bug.submitted_by,
#             "N/A", "N/A", "Not a bug - " + bug.rejection_reason, "N/A",
#             "rejected"
#         ))
#         conn.commit()
#         new_id = cursor.lastrowid
#         conn.close()
#         return {
#             "id": new_id,
#             "is_valid_bug": "rejected",
#             "message": "Marked as not a bug. Closed."
#         }

#     # It IS a bug — run AI analysis
#     cursor.execute(
#         "SELECT id, title, description FROM bugs ORDER BY created_at DESC"
#     )
#     past_bugs = [dict(row) for row in cursor.fetchall()]

#     analysis = analyze_bug(
#         title=bug.title,
#         description=bug.description,
#         device=bug.device,
#         os=bug.os,
#         frequency=bug.frequency
#     )

#     similar = find_similar_bugs(bug.description, past_bugs)

#     cursor.execute("""
#         INSERT INTO bugs (
#             error_log, application_name, application_version, application_module,
#             user_complaint, title, description,
#             steps_to_reproduce, expected_behavior, actual_behavior,
#             device, os, frequency, evidence_notes,
#             is_valid_bug, rejection_reason, submitted_by,
#             severity, priority, fix_suggestion, similar_bugs,
#             bug_status, ml_confidence
#         ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
#     """, (
#         bug.error_log, bug.application_name, bug.application_version, bug.application_module,
#         bug.user_complaint, bug.title, bug.description,
#         bug.steps_to_reproduce, bug.expected_behavior, bug.actual_behavior,
#         bug.device, bug.os, bug.frequency, bug.evidence_notes,
#         "confirmed", "", bug.submitted_by,
#         analysis["severity"], analysis["priority"],
#         analysis["fix_suggestion"], similar,
#         "open"
#     ))

#     conn.commit()
#     new_id = cursor.lastrowid
#     conn.close()

#     return {
#         "id": new_id,
#         "severity": analysis["severity"],
#         "priority": analysis["priority"],
#         "fix_suggestion": analysis["fix_suggestion"],
#         "similar_bugs": similar,
#         "message": "Bug confirmed and analyzed successfully"
#     }

@router.post("/submit")
def submit_bug(bug: BugSubmitRequest):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT id, title, description FROM bugs ORDER BY created_at DESC"
    )
    past_bugs = [dict(row) for row in cursor.fetchall()]

    if bug.is_valid_bug == "rejected":
        cursor.execute("""
            INSERT INTO bugs (
                application_name, application_version, application_module,
                user_complaint, title, description,
                steps_to_reproduce, expected_behavior, actual_behavior,
                device, os, frequency, evidence_notes,
                test_environment, testing_method, reproduction_count,
                error_log, is_valid_bug, rejection_reason, submitted_by,
                severity, priority, fix_suggestion, similar_bugs,
                ml_confidence, ml_method, bug_status
            ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
        """, (
            bug.application_name, bug.application_version, bug.application_module,
            bug.user_complaint, bug.title, bug.description,
            bug.steps_to_reproduce, bug.expected_behavior, bug.actual_behavior,
            bug.device, bug.os, bug.frequency, bug.evidence_notes,
            bug.test_environment, bug.testing_method, bug.reproduction_count,
            bug.error_log, "rejected", bug.rejection_reason, bug.submitted_by,
            "N/A", "N/A", "Not a bug - " + (bug.rejection_reason or ""),
            "N/A", "N/A", "N/A", "rejected"
        ))
        conn.commit()
        new_id = cursor.lastrowid
        conn.close()
        return {"id": new_id, "is_valid_bug": "rejected", "message": "Marked as not a bug."}

    # Real bug — analyze
    analysis = analyze_bug(
        title=bug.title,
        description=bug.description,
        device=bug.device,
        os=bug.os,
        frequency=bug.frequency
    )

    similar = find_similar_bugs(bug.description, past_bugs)

    cursor.execute("""
        INSERT INTO bugs (
            application_name, application_version, application_module,
            user_complaint, title, description,
            steps_to_reproduce, expected_behavior, actual_behavior,
            device, os, frequency, evidence_notes,
            test_environment, testing_method, reproduction_count,
            error_log, is_valid_bug, rejection_reason, submitted_by,
            severity, priority, fix_suggestion, similar_bugs,
            ml_confidence, ml_method, bug_status
        ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    """, (
        bug.application_name, bug.application_version, bug.application_module,
        bug.user_complaint, bug.title, bug.description,
        bug.steps_to_reproduce, bug.expected_behavior, bug.actual_behavior,
        bug.device, bug.os, bug.frequency, bug.evidence_notes,
        bug.test_environment, bug.testing_method, bug.reproduction_count,
        bug.error_log, "confirmed", "", bug.submitted_by,
        analysis["severity"], analysis["priority"],
        analysis["fix_suggestion"], similar,
        analysis.get("ml_confidence", "N/A"),
        analysis.get("ml_method", "N/A"),
        "open"
    ))

    conn.commit()
    new_id = cursor.lastrowid
    conn.close()

    return {
        "id":             new_id,
        "severity":       analysis["severity"],
        "priority":       analysis["priority"],
        "fix_suggestion": analysis["fix_suggestion"],
        "similar_bugs":   similar,
        "ml_confidence":  analysis.get("ml_confidence", "N/A"),
        "ml_method":      analysis.get("ml_method", "N/A"),
        "message":        "Bug analyzed successfully"
    }

@router.post("/pm-review")
def pm_review(data: PMReviewRequest):
    """
    STEP 2 — PROJECT MANAGER reviews the bug.
    PM can approve (assign to developer) or reject (close as invalid).
    """
    conn = get_connection()
    cursor = conn.cursor()

    if data.action == "reject":
        cursor.execute("""
            UPDATE bugs SET
                bug_status = 'rejected',
                pm_notes = ?,
                pm_reviewed = 'yes',
                rejection_reason = ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        """, (data.pm_notes, data.rejection_reason, data.bug_id))
    else:
        cursor.execute("""
            UPDATE bugs SET
                bug_status = 'assigned',
                pm_notes = ?,
                assigned_to = ?,
                pm_reviewed = 'yes',
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        """, (data.pm_notes, data.assigned_to, data.bug_id))

    conn.commit()
    conn.close()
    return {"message": f"Bug #{data.bug_id} updated by PM"}


@router.post("/dev-update")
def dev_update(data: DevUpdateRequest):
    """
    STEP 3 — DEVELOPER updates bug status.
    Developer can mark as in_progress or fixed.
    When marked fixed, bug goes to 'retest' status.
    """
    conn = get_connection()
    cursor = conn.cursor()

    new_status = "retest" if data.status == "fixed" else "in_progress"

    cursor.execute("""
        UPDATE bugs SET
            dev_notes = ?,
            fix_description = ?,
            bug_status = ?,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
    """, (data.dev_notes, data.fix_description, new_status, data.bug_id))

    conn.commit()
    conn.close()
    return {"message": f"Bug #{data.bug_id} updated by developer"}


@router.post("/retest")
def retest_bug(data: RetestRequest):
    """
    STEP 4 — TESTER re-tests the fix.
    Pass = bug closed forever.
    Fail = bug reopened, goes back to developer.
    """
    conn = get_connection()
    cursor = conn.cursor()

    new_status = "closed" if data.retest_result == "pass" else "reopened"

    cursor.execute("""
        UPDATE bugs SET
            retest_result = ?,
            retest_notes = ?,
            retested_by = ?,
            bug_status = ?,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
    """, (
        data.retest_result, data.retest_notes,
        data.retested_by, new_status, data.bug_id
    ))

    conn.commit()
    conn.close()
    return {
        "message": f"Bug #{data.bug_id} retest: {data.retest_result}. Status: {new_status}"
    }


@router.get("/all")
def get_all_bugs():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM bugs ORDER BY created_at DESC")
    bugs = [dict(row) for row in cursor.fetchall()]
    conn.close()
    return bugs


@router.get("/my-bugs/{developer}")
def get_dev_bugs(developer: str):
    """Get bugs assigned to a specific developer"""
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "SELECT * FROM bugs WHERE assigned_to = ? ORDER BY created_at DESC",
        (developer,)
    )
    bugs = [dict(row) for row in cursor.fetchall()]
    conn.close()
    return bugs


@router.get("/retest-queue")
def get_retest_queue():
    """Get bugs waiting for retest"""
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "SELECT * FROM bugs WHERE bug_status = 'retest' ORDER BY created_at DESC"
    )
    bugs = [dict(row) for row in cursor.fetchall()]
    conn.close()
    return bugs


@router.get("/{bug_id}")
def get_bug_by_id(bug_id: int):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM bugs WHERE id = ?", (bug_id,))
    bug = cursor.fetchone()
    conn.close()
    if not bug:
        raise HTTPException(status_code=404, detail="Bug not found")
    return dict(bug)


@router.delete("/{bug_id}")
def delete_bug(bug_id: int):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM bugs WHERE id = ?", (bug_id,))
    conn.commit()
    conn.close()
    return {"message": f"Bug #{bug_id} deleted"}


@router.get("/stats/summary")
def get_stats():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) as total FROM bugs")
    total = cursor.fetchone()["total"]

    cursor.execute(
        "SELECT severity, COUNT(*) as count FROM bugs GROUP BY severity"
    )
    by_severity = {row["severity"]: row["count"] for row in cursor.fetchall()}

    cursor.execute(
        "SELECT priority, COUNT(*) as count FROM bugs GROUP BY priority"
    )
    by_priority = {
        row["priority"]: row["count"] for row in cursor.fetchall()
    }

    cursor.execute(
        "SELECT bug_status, COUNT(*) as count FROM bugs GROUP BY bug_status"
    )
    by_status = {
        row["bug_status"]: row["count"] for row in cursor.fetchall()
    }

    conn.close()
    return {
        "total": total,
        "by_severity": by_severity,
        "by_priority": by_priority,
        "by_status": by_status
    }