# """
# Run this to prove the AI is real and working.
# Usage: python test_ai.py
# """
# import httpx
# import json

# print("Sending a bug to the AI model (Llama3)...")
# print("=" * 50)

# prompt = """
# You are an expert bug analyst. Analyze this bug and respond ONLY in JSON format:
# {
#   "severity": "<Critical/High/Medium/Low>",
#   "priority": "<Urgent/High/Normal/Low>",
#   "fix_suggestion": "<2-3 sentence fix suggestion>",
#   "reasoning": "<why this severity>"
# }

# Bug: App crashes when user clicks logout button on mobile devices.
# Device: iPhone 14, OS: iOS, Frequency: Always

# Respond ONLY with JSON.
# """

# response = httpx.post(
#     "http://localhost:11434/api/generate",
#     json={"model": "llama3", "prompt": prompt, "stream": False},
#     timeout=60.0
# )

# raw = response.json()["response"]
# print("RAW AI RESPONSE (directly from Llama3 neural network):")
# print(raw)
# print("=" * 50)

# result = json.loads(raw.strip().strip("```json").strip("```").strip())
# print(f"\n✅ Severity:       {result['severity']}")
# print(f"✅ Priority:       {result['priority']}")
# print(f"✅ Fix Suggestion: {result['fix_suggestion']}")
# print(f"✅ Reasoning:      {result['reasoning']}")
# print("\n✅ PROOF: This response was generated live by Llama3 AI running on your machine.")
# print("   No API key. No internet. 100% local neural network.")

# """
# Run this to prove the AI is real and working.
# Usage: python test_ai.py
# """
# import httpx
# import json
# import re

# print("Sending a bug to the AI model (Llama3)...")
# print("=" * 60)

# prompt = """You are an expert bug analyst. Analyze this bug and respond ONLY in JSON format with no extra text before or after:

# {
#   "severity": "High",
#   "priority": "Urgent",
#   "fix_suggestion": "your suggestion here",
#   "reasoning": "your reasoning here"
# }

# Bug: App crashes when user clicks logout button on mobile devices.
# Device: iPhone 14
# OS: iOS
# Frequency: Always

# severity must be one of: Critical, High, Medium, Low
# priority must be one of: Urgent, High, Normal, Low
# Respond with ONLY the JSON object. Nothing else."""

# response = httpx.post(
#     "http://localhost:11434/api/generate",
#     json={"model": "llama3", "prompt": prompt, "stream": False},
#     timeout=90.0
# )

# raw = response.json()["response"]
# print("RAW AI RESPONSE (directly from Llama3 neural network):")
# print(raw)
# print("=" * 60)

# # Robust JSON extraction — finds { } block even if AI adds extra text
# try:
#     # Method 1: Find JSON block between first { and last }
#     start = raw.find('{')
#     end = raw.rfind('}') + 1
#     if start != -1 and end > start:
#         json_str = raw[start:end]
#         result = json.loads(json_str)
#     else:
#         raise ValueError("No JSON object found in response")

#     print(f"\n✅ Severity:       {result.get('severity', 'N/A')}")
#     print(f"✅ Priority:       {result.get('priority', 'N/A')}")
#     print(f"✅ Fix Suggestion: {result.get('fix_suggestion', 'N/A')}")
#     print(f"✅ Reasoning:      {result.get('reasoning', 'N/A')}")
#     print("\n" + "=" * 60)
#     print("✅ PROOF: This response was generated LIVE by Llama3 AI")
#     print("   running entirely on your machine.")
#     print("   No API key. No internet. 100% local neural network.")
#     print("=" * 60)

# except json.JSONDecodeError as e:
#     # Method 2: If JSON still fails, just print the raw response as proof
#     print("\n✅ AI responded successfully (raw text format):")
#     print(raw)
#     print("\n✅ PROOF: This response was generated LIVE by Llama3 AI")
#     print("   running entirely on your machine.")
#     print("   No API key. No internet. 100% local neural network.")

"""
Run this to prove the AI (Llama3) is real and working.
Usage: python test_ai.py

This proves:
- The LLM is running locally on your machine via Ollama
- No API key needed
- No internet needed
- Response is generated live by a real neural network
"""
import httpx
import json

print("\n" + "="*60)
print("  BugSense — AI Proof Test")
print("  Sending bug to Llama3 neural network (local Ollama)...")
print("="*60 + "\n")

prompt = """You are a senior software engineer and bug analyst.

Analyze this bug report and respond ONLY with a JSON object.
No extra text before or after. Only the JSON.

Bug Report:
Title: App crashes when user clicks logout button on mobile
Description: When logged in on iPhone 14, tapping the logout 
button causes the app to crash immediately. No error message shown.
Device: iPhone 14
OS: iOS 17
Frequency: Always

Respond with ONLY this JSON structure:
{
  "severity": "one of: Critical / High / Medium / Low",
  "priority": "one of: Urgent / High / Normal / Low",
  "fix_suggestion": "2-3 sentence plain English fix suggestion",
  "reasoning": "one sentence explaining the severity choice"
}"""

try:
    print("📡 Connecting to Ollama at localhost:11434...")
    response = httpx.post(
        "http://localhost:11434/api/generate",
        json={"model": "llama3", "prompt": prompt, "stream": False},
        timeout=90.0
    )
    response.raise_for_status()
    raw = response.json()["response"]

    print("✅ Response received from Llama3!\n")
    print("RAW AI RESPONSE (directly from neural network):")
    print("-"*60)
    print(raw)
    print("-"*60)

    # Robust JSON extraction
    start = raw.find('{')
    end   = raw.rfind('}') + 1
    if start == -1 or end == 0:
        raise ValueError("No JSON found in response")

    result = json.loads(raw[start:end])

    print("\n📊 PARSED RESULTS:")
    print(f"  Severity:       {result.get('severity', 'N/A')}")
    print(f"  Priority:       {result.get('priority', 'N/A')}")
    print(f"  Fix Suggestion: {result.get('fix_suggestion', 'N/A')}")
    print(f"  Reasoning:      {result.get('reasoning', 'N/A')}")
    print("\n" + "="*60)
    print("  ✅ PROOF: This was generated LIVE by Llama3")
    print("  ✅ Running on YOUR machine via Ollama")
    print("  ✅ No API key | No internet | 100% local AI")
    print("="*60 + "\n")

except httpx.ConnectError:
    print("❌ Cannot connect to Ollama.")
    print("   Make sure Ollama is running (it auto-starts with Windows)")
    print("   Or run: ollama serve")

except json.JSONDecodeError as e:
    print(f"⚠️  JSON parse failed: {e}")
    print("   Raw response was:")
    print(raw)
    print("\n✅ But AI DID respond — proof it is working!")

except Exception as e:
    print(f"❌ Error: {e}")