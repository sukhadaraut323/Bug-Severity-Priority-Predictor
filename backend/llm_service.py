# import httpx
# import json

# OLLAMA_URL = "http://localhost:11434/api/generate"
# MODEL = "llama3"

# def query_ollama(prompt: str) -> str:
#     """Send a prompt to local Ollama and return the response text."""
#     payload = {
#         "model": MODEL,
#         "prompt": prompt,
#         "stream": False
#     }
#     try:
#         response = httpx.post(OLLAMA_URL, json=payload, timeout=60.0)
#         response.raise_for_status()
#         data = response.json()
#         return data.get("response", "").strip()
#     except Exception as e:
#         return f"LLM Error: {str(e)}"


# def analyze_bug(title: str, description: str, device: str, os: str, frequency: str) -> dict:
#     """
#     Ask the LLM to analyze the bug and return severity, priority, and fix suggestion.
#     This is the core LLM integration — Sprint 2 deliverable.
#     """

#     prompt = f"""
# You are an expert software bug analyst working in an Agile development team.

# A bug report has been submitted. Analyze it and respond ONLY in the following JSON format:

# {{
#   "severity": "<one of: Critical, High, Medium, Low>",
#   "priority": "<one of: Urgent, High, Normal, Low>",
#   "fix_suggestion": "<2-3 sentence suggestion on how to approach fixing this bug>",
#   "reasoning": "<1 sentence explaining your severity choice>"
# }}

# Bug Report:
# Title: {title}
# Description: {description}
# Device: {device}
# Operating System: {os}
# Frequency: {frequency}

# Respond ONLY with the JSON. No extra text.
# """

#     raw = query_ollama(prompt)

#     # Try to parse JSON from LLM response
#     try:
#         # Sometimes LLM wraps in ```json ... ``` — strip it
#         cleaned = raw.strip().strip("```json").strip("```").strip()
#         result = json.loads(cleaned)
#         return {
#             "severity": result.get("severity", "Medium"),
#             "priority": result.get("priority", "Normal"),
#             "fix_suggestion": result.get("fix_suggestion", "No suggestion available."),
#             "reasoning": result.get("reasoning", "")
#         }
#     except Exception:
#         # Fallback if JSON parsing fails
#         return {
#             "severity": "Medium",
#             "priority": "Normal",
#             "fix_suggestion": raw if raw else "Unable to generate suggestion.",
#             "reasoning": ""
#         }


# def find_similar_bugs(new_description: str, all_bugs: list) -> str:
#     """
#     Given a new bug description and list of past bugs,
#     ask LLM to find the most similar ones.
#     Sprint 2 — Similar Bug Retrieval feature.
#     """
#     if not all_bugs:
#         return "No historical bugs available."

#     bug_list_text = "\n".join([
#         f"Bug #{b['id']}: {b['title']} — {b['description'][:100]}"
#         for b in all_bugs[:20]  # Limit to last 20 to keep prompt short
#     ])

#     prompt = f"""
# You are a bug triage assistant.

# New Bug Description: "{new_description}"

# Past Bugs:
# {bug_list_text}

# Which past bug IDs (if any) are most similar to the new bug? 
# List up to 3 similar bug IDs and a one-line reason.
# Format: Bug #ID - reason
# If none are similar, say "No similar bugs found."
# """
#     return query_ollama(prompt)

# import httpx
# import json
# # Add this import at the top of llm_service.py
# from ml_service import predict_severity_priority

# OLLAMA_URL = "http://localhost:11434/api/generate"
# MODEL = "llama3"


# def query_ollama(prompt: str) -> str:
#     """Send a prompt to local Ollama and return the response text."""
#     payload = {
#         "model": MODEL,
#         "prompt": prompt,
#         "stream": False
#     }
#     try:
#         response = httpx.post(OLLAMA_URL, json=payload, timeout=90.0)
#         response.raise_for_status()
#         data = response.json()
#         return data.get("response", "").strip()
#     except Exception as e:
#         return f"LLM Error: {str(e)}"


# def get_severity_and_priority(title: str, description: str, device: str, os: str, frequency: str) -> dict:
#     """
#     Separate prompt ONLY for severity + priority.
#     Strict JSON format — easier for AI to follow when it's a small focused task.
#     """
#     prompt = f"""You are a software bug analyst. Classify this bug report.

# Bug Title: {title}
# Description: {description}
# Device: {device}
# OS: {os}
# Frequency: {frequency}

# Respond with ONLY this JSON, no other text, no explanation:
# {{"severity": "Critical", "priority": "Urgent"}}

# Rules:
# - severity must be one of: Critical, High, Medium, Low
# - priority must be one of: Urgent, High, Normal, Low
# - Critical = app crash or data loss, High = major feature broken, Medium = feature works but buggy, Low = cosmetic issue
# - Urgent = fix in current sprint, High = fix in next sprint, Normal = schedule it, Low = when time permits"""

#     raw = query_ollama(prompt)

#     try:
#         cleaned = raw.strip().strip("```json").strip("```").strip()
#         # Find the JSON object inside the response even if there's extra text
#         start = cleaned.find('{')
#         end = cleaned.rfind('}') + 1
#         if start != -1 and end > start:
#             result = json.loads(cleaned[start:end])
#             return {
#                 "severity": result.get("severity", "Medium"),
#                 "priority": result.get("priority", "Normal")
#             }
#     except Exception:
#         pass

#     return {"severity": "Medium", "priority": "Normal"}


# def get_fix_suggestion(title: str, description: str) -> str:
#     """
#     Separate prompt ONLY for fix suggestion.
#     Plain English prompt — tells AI to write a paragraph, not JSON.
#     """
#     prompt = f"""You are a senior software engineer helping a development team fix a bug.

# Bug Title: {title}
# Bug Description: {description}

# Write a helpful fix suggestion in plain English. Write exactly 2-3 sentences.
# Do NOT use JSON, bullet points, or lists. Write it as a natural paragraph that a developer can read and act on.
# Start directly with the suggestion, do not say "Fix suggestion:" or any label."""

#     result = query_ollama(prompt)

#     # Clean up any accidental JSON or formatting
#     result = result.strip()
#     if result.startswith('{') or result.startswith('['):
#         return "Please review the affected component, trace the error through logs, and apply a targeted fix while adding error handling to prevent recurrence."
    
#     # Remove any labels the AI might have added
#     for prefix in ["Fix suggestion:", "Suggestion:", "Fix:", "Answer:"]:
#         if result.lower().startswith(prefix.lower()):
#             result = result[len(prefix):].strip()

#     return result if result else "Review the relevant code module, trace the issue using logs, and apply a fix with appropriate error handling."


# def find_similar_bugs(new_description: str, all_bugs: list) -> str:
#     """
#     Separate prompt ONLY for similar bug retrieval.
#     Plain English response — no JSON.
#     """
#     if not all_bugs:
#         return "No historical bugs available for comparison yet."

#     bug_list_text = "\n".join([
#         f"Bug #{b['id']}: {b['title']} — {b['description'][:120]}"
#         for b in all_bugs[:15]
#     ])

#     prompt = f"""You are a bug triage assistant helping find related past bugs.

# New Bug: "{new_description}"

# Past bugs in the system:
# {bug_list_text}

# In 2-3 sentences of plain English, describe which past bug (if any) is most similar to the new bug and why.
# Do NOT use JSON, bullet points, or numbered lists. Write naturally as a paragraph.
# If no bugs are similar, write one sentence saying so.
# Start directly with your finding."""

#     result = query_ollama(prompt)

#     result = result.strip()
#     # If AI returned JSON accidentally, return a clean fallback
#     if result.startswith('{') or result.startswith('['):
#         return "No closely related bugs were found in the existing history."

#     return result if result else "No similar bugs found in the current history."


# # def analyze_bug(title: str, description: str, device: str, os: str, frequency: str) -> dict:
# #     """
# #     Master function that calls the three separate prompts.
# #     Each prompt is focused on ONE task — this gives consistent results.
# #     Called from bug_routes.py on every submission.
# #     """
# #     # Call 1: Get severity + priority (JSON format, small focused task)
# #     classification = get_severity_and_priority(title, description, device, os, frequency)

# #     # Call 2: Get fix suggestion (plain English paragraph)
# #     fix = get_fix_suggestion(title, description)

# #     return {
# #         "severity": classification["severity"],
# #         "priority": classification["priority"],
# #         "fix_suggestion": fix
# #     }

# def analyze_bug(title: str, description: str, device: str, os: str, frequency: str) -> dict:
#     """
#     Hybrid approach:
#     - Severity + Priority: Our own ML model (TF-IDF + Random Forest)
#     - Fix Suggestion: Ollama Llama3 (language generation)
#     This satisfies both requirements — our own ML + LLM for suggestions.
#     """

#     # Step 1: ML predicts severity and priority (OUR OWN MODEL)
#     ml_result = predict_severity_priority(title, description)

#     # Step 2: Ollama generates fix suggestion (language task)
#     fix = get_fix_suggestion(title, description)

#     return {
#         "severity":       ml_result["severity"],
#         "priority":       ml_result["priority"],
#         "fix_suggestion": fix,
#         "ml_confidence":  f"Severity: {ml_result['sev_confidence']}% | Priority: {ml_result['pri_confidence']}%",
#         "ml_method":      ml_result["method"]
#     }

import httpx
import json

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL = "llama3"


def query_ollama(prompt: str) -> str:
    payload = {"model": MODEL, "prompt": prompt, "stream": False}
    try:
        response = httpx.post(OLLAMA_URL, json=payload, timeout=90.0)
        response.raise_for_status()
        return response.json().get("response", "").strip()
    except Exception as e:
        return f"LLM Error: {str(e)}"


def get_fix_suggestion(title: str, description: str) -> str:
    prompt = f"""You are a senior software engineer helping fix a bug.

Bug Title: {title}
Bug Description: {description}

Write a helpful fix suggestion in plain English. Write exactly 2-3 sentences.
Do NOT use JSON, bullet points, or lists. Write as a natural paragraph.
Start directly with the suggestion."""

    result = query_ollama(prompt).strip()
    if result.startswith('{') or result.startswith('['):
        return "Review the affected component, trace the error through logs, and apply a targeted fix with proper error handling."
    for prefix in ["Fix suggestion:", "Suggestion:", "Fix:", "Answer:"]:
        if result.lower().startswith(prefix.lower()):
            result = result[len(prefix):].strip()
    return result or "Review the relevant module, trace the issue using logs, and apply a fix with appropriate error handling."


def find_similar_bugs(new_description: str, all_bugs: list) -> str:
    if not all_bugs:
        return "No historical bugs available for comparison yet."

    bug_list_text = "\n".join([
        f"Bug #{b['id']}: {b['title']} — {b['description'][:100]}"
        for b in all_bugs[:15]
    ])

    prompt = f"""You are a bug triage assistant.

New Bug: "{new_description}"

Past bugs:
{bug_list_text}

In 2-3 sentences of plain English, describe which past bug is most similar and why.
Do NOT use JSON or bullet points. Write as a paragraph.
If none are similar, say so in one sentence."""

    result = query_ollama(prompt).strip()
    if result.startswith('{') or result.startswith('['):
        return "No closely related bugs found in existing history."
    return result or "No similar bugs found."


def analyze_bug(title: str, description: str,
                device: str, os: str, frequency: str) -> dict:
    """
    Hybrid AI approach:
    - Severity + Priority: Our own ML model (TF-IDF + Random Forest)
    - Fix Suggestion: Ollama Llama3 (local LLM)
    """
    # Import ML service here to avoid circular imports
    try:
        from ml_service import predict_severity_priority
        ml_result = predict_severity_priority(title, description, "")
        severity       = ml_result["severity"]
        priority       = ml_result["priority"]
        ml_confidence  = ml_result.get("ml_confidence", "N/A")
        ml_method      = ml_result.get("method", "ML (TF-IDF + Random Forest)")
    except Exception as e:
        print(f"ML Error: {e} — falling back to defaults")
        severity      = "Medium"
        priority      = "Normal"
        ml_confidence = "N/A"
        ml_method     = "Fallback (ML unavailable)"

    # LLM for fix suggestion
    fix = get_fix_suggestion(title, description)

    return {
        "severity":      severity,
        "priority":      priority,
        "fix_suggestion": fix,
        "ml_confidence": ml_confidence,
        "ml_method":     ml_method
    }