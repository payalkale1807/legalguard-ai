import requests
from .config import OPENROUTER_API_KEY, MODEL


def analyze_document(text):

    prompt = f"""
Analyze this legal document.

Return ONLY valid JSON in this format:

{{
"document_type": "",
"summary": "",
"clauses": [
{{"name":"", "risk":""}}
],
"risk_score": "",
"fraud_detection": "",
"strategy": [],
"insights": ""
}}

Document:

{text[:5000]}
"""

    response = requests.post(

        "https://openrouter.ai/api/v1/chat/completions",

        headers={
            "Authorization": f"Bearer {OPENROUTER_API_KEY}",
            "HTTP-Referer": "http://localhost",
            "X-Title": "LegalGuard AI",
            "Content-Type": "application/json"
        },

        json={
            "model": MODEL,
            "messages": [
                {"role": "user", "content": prompt}
            ]
        }

    )

    data = response.json()

    print("OpenRouter Response:", data)

    if "choices" not in data:

        raise Exception(data)

    return data["choices"][0]["message"]["content"]