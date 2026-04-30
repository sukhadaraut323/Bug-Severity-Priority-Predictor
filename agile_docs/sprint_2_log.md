# Sprint 2 Log

**Sprint Goal:** Integrate local LLM (Ollama/Llama3) for severity, priority, fix suggestion, and similar bug retrieval.
**Duration:** Week 3–4
**Team Velocity:** 23 story points

## Tasks Completed
- Integrated Ollama API (local LLM, no cost)
- Built prompt engineering for severity + priority + fix suggestion
- Built similar bug retrieval using LLM comparison
- BugResult page shows all 4 outputs (severity, priority, fix, similar)
- JSON parsing with fallback handling for LLM responses
- Error handling when Ollama is offline

## Sprint Review Notes
- LLM responses take 10–40 seconds depending on machine hardware
- JSON parsing occasionally fails — fallback returns raw text instead
- Similar bug retrieval works well when bug history is populated

## Retrospective
- What went well: Prompt structured as JSON makes parsing reliable
- What to improve: Add a loading spinner with status message
- Action items: Build PM dashboard in Sprint 3