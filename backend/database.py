# import sqlite3

# DB_PATH = "bugsense.db"

# def get_connection():
#     conn = sqlite3.connect(DB_PATH)
#     conn.row_factory = sqlite3.Row
#     return conn

# def init_db():
#     conn = get_connection()
#     cursor = conn.cursor()

#     cursor.execute("""
#         CREATE TABLE IF NOT EXISTS users (
#             id INTEGER PRIMARY KEY AUTOINCREMENT,
#             username TEXT UNIQUE NOT NULL,
#             password TEXT NOT NULL,
#             role TEXT NOT NULL CHECK(role IN ('tester', 'project_manager', 'developer')),
#             ml_confidence TEXT,
#             ml_method TEXT,
#         )
#     """)

#     cursor.execute("""
#         CREATE TABLE IF NOT EXISTS bugs (
#             id INTEGER PRIMARY KEY AUTOINCREMENT,

#             -- Which application the bug came from
#             application_name TEXT NOT NULL,
#             application_version TEXT,
#             application_module TEXT,

#             -- How user reported it
#             user_complaint TEXT NOT NULL,

#             -- Tester investigation
#             title TEXT NOT NULL,
#             description TEXT NOT NULL,
#             steps_to_reproduce TEXT,
#             expected_behavior TEXT,
#             actual_behavior TEXT,
#             device TEXT,
#             os TEXT,
#             frequency TEXT,
#             evidence_notes TEXT,
#             error_log TEXT,

#             -- Is it actually a bug?
#             is_valid_bug TEXT DEFAULT 'pending'
#                 CHECK(is_valid_bug IN ('pending', 'confirmed', 'rejected')),
#             rejection_reason TEXT,

#             -- Who submitted
#             submitted_by TEXT NOT NULL,

#             -- AI Analysis
#             severity TEXT,
#             priority TEXT,
#             fix_suggestion TEXT,
#             similar_bugs TEXT,

#             -- PM Review
#             pm_notes TEXT,
#             assigned_to TEXT,
#             pm_reviewed TEXT DEFAULT 'no',

#             -- Developer
#             dev_notes TEXT,
#             fix_description TEXT,
#             bug_status TEXT DEFAULT 'open'
#                 CHECK(bug_status IN (
#                     'open', 'confirmed', 'rejected',
#                     'assigned', 'in_progress', 'fixed',
#                     'retest', 'closed', 'reopened'
#                 )),

#             -- Retest
#             retest_result TEXT,
#             retest_notes TEXT,
#             retested_by TEXT,

#             created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#             updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
#         )
#     """)

#     conn.commit()
#     conn.close()

import sqlite3

DB_PATH = "bugsense.db"

def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role TEXT NOT NULL CHECK(role IN ('tester','project_manager','developer'))
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS bugs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            application_name TEXT NOT NULL,
            application_version TEXT,
            application_module TEXT,
            user_complaint TEXT NOT NULL,
            title TEXT NOT NULL,
            description TEXT NOT NULL,
            steps_to_reproduce TEXT,
            expected_behavior TEXT,
            actual_behavior TEXT,
            device TEXT,
            os TEXT,
            frequency TEXT,
            evidence_notes TEXT,
            test_environment TEXT,
            testing_method TEXT,
            reproduction_count TEXT,
            error_log TEXT,
            is_valid_bug TEXT DEFAULT 'pending',
            rejection_reason TEXT,
            submitted_by TEXT NOT NULL,
            severity TEXT,
            priority TEXT,
            fix_suggestion TEXT,
            similar_bugs TEXT,
            ml_confidence TEXT,
            ml_method TEXT,
            pm_notes TEXT,
            assigned_to TEXT,
            pm_reviewed TEXT DEFAULT 'no',
            dev_notes TEXT,
            fix_description TEXT,
            bug_status TEXT DEFAULT 'open',
            retest_result TEXT,
            retest_notes TEXT,
            retested_by TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    conn.commit()
    conn.close()