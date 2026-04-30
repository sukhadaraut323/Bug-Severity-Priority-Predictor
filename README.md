# 🐛 BugSense — LLM-Based Bug Severity Analyzer

A web-based Agile support tool that uses a local LLM (Ollama + Llama3)
to analyze bug reports, assign severity/priority, and suggest fixes.

Built for: Software Engineering & Project Management (SEPM)
Methodology: Agile (3 Sprints)

---

## ⚙️ Setup Instructions

### Prerequisites
- Python 3.10+
- Node.js 18+
- [Ollama](https://ollama.com/) installed on your machine

### 1. Pull the LLM model (one time only)
```bash
ollama pull llama3
```

### 2. Backend Setup
```bash
cd backend
pip install -r requirements.txt
python seed.py        # creates DB + default users
uvicorn main:app --reload
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Open in browser