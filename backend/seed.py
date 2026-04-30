# """
# Run this ONCE to create the database and seed default users.
# Usage: python seed.py
# """
# import hashlib
# import sqlite3
# from database import init_db, get_connection

# def hash_password(password: str) -> str:
#     return hashlib.sha256(password.encode()).hexdigest()

# def seed_users():
#     init_db()
#     conn = get_connection()
#     cursor = conn.cursor()

#     default_users = [
#         ("tester1",  hash_password("test123"), "tester"),
#         ("tester2",  hash_password("test123"), "tester"),
#         ("pm1",      hash_password("pm123"),   "project_manager"),
#     ]

#     for username, password, role in default_users:
#         try:
#             cursor.execute(
#                 "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
#                 (username, password, role)
#             )
#             print(f"✅ Created user: {username} ({role})")
#         except sqlite3.IntegrityError:
#             print(f"⚠️  User already exists: {username}")

#     conn.commit()
#     conn.close()
#     print("\n✅ Database seeded successfully!")
#     print("Default credentials:")
#     print("  Tester:          tester1 / test123")
#     print("  Tester:          tester2 / test123")
#     print("  Project Manager: pm1     / pm123")

# if __name__ == "__main__":
#     seed_users()

import hashlib
import sqlite3
from database import init_db, get_connection

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def seed_users():
    init_db()
    conn = get_connection()
    cursor = conn.cursor()

    default_users = [
        ("tester1",   hash_password("test123"), "tester"),
        ("tester2",   hash_password("test123"), "tester"),
        ("pm1",       hash_password("pm123"),   "project_manager"),
        ("dev1",      hash_password("dev123"),  "developer"),
        ("dev2",      hash_password("dev123"),  "developer"),
    ]

    for username, password, role in default_users:
        try:
            cursor.execute(
                "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
                (username, password, role)
            )
            print(f"✅ Created: {username} ({role})")
        except sqlite3.IntegrityError:
            print(f"⚠️  Already exists: {username}")

    conn.commit()
    conn.close()
    print("\n✅ Done!")
    print("  tester1 / test123")
    print("  tester2 / test123")
    print("  pm1     / pm123")
    print("  dev1    / dev123")
    print("  dev2    / dev123")

if __name__ == "__main__":
    seed_users()