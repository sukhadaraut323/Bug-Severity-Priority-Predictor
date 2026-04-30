# Sprint 1 Log

**Sprint Goal:** Set up project foundation, role-based auth, and bug submission form.
**Duration:** Week 1–2
**Team Velocity:** 11 story points

## Tasks Completed
- Initialized FastAPI backend with SQLite database
- Created users and bugs tables
- Implemented login with role validation (tester / project_manager)
- Built React frontend with Vite + Tailwind
- Implemented Landing page with role selector cards
- Built Login page (role-aware)
- Built SubmitBug form (title, description, device, OS, frequency)
- Set up routing and ProtectedRoute component

## Sprint Review Notes
- Auth works correctly for both roles
- Bug form captures all required fields per SRS
- Backend returns 401 for wrong credentials — working as expected

## Retrospective
- What went well: Clean separation of frontend and backend
- What to improve: Add loading indicators on API calls (done in Sprint 2)
- Action items: Focus on LLM integration next sprint