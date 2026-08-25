import json
from app.services.gemini_service import get_genai_client
from app.db.firebase import get_db

async def ask_official_documents(question: str):
    db = get_db()
    chunks = []
    
    # Retrieve chunks from Firestore if available
    if db:
        docs = db.collection_group("chunks").stream()
        for d in docs:
            chunks.append(d.to_dict())

    # Cosine/Keyword filtering
    words = [w.lower() for w in question.split() if len(w) > 2]
    scored = []
    for c in chunks:
        score = sum(2 for w in words if w in c.get('text', '').lower())
        if score > 0:
            scored.append((score, c))
    scored.sort(key=lambda x: x[0], reverse=True)
    top_chunks = [x[1] for x in scored[:4]]

    context_text = "\n\n".join([f"[{c.get('documentTitle', 'Doc')} | Page {c.get('pageNumber', 1)}]\n{c.get('text', '')}" for c in top_chunks]) or "No relevant official university documents found."

    client = get_genai_client()
    prompt = f"""You are Campus Copilot, the official AI assistant for the University.
Answer the student's question ONLY using the official university document context below.
If the answer is not in the context, clearly set answerFound=false and do not make up facts.

STUDENT QUESTION: {question}

OFFICIAL DOCUMENT CONTEXT:
{context_text}
"""
    try:
        response = client.models.generate_content(
            model="gemini-3.7-flash",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json"
            )
        )
        data = json.loads(response.text)
        return {
            "answer": data.get("answer", "Information not found in official circulars."),
            "answerFound": data.get("answerFound", len(top_chunks) > 0),
            "confidence": data.get("confidence", 0.9 if top_chunks else 0.3),
            "sources": [{"documentTitle": c.get("documentTitle", ""), "pageNumber": c.get("pageNumber", 1), "snippet": c.get("text", "")[:180] + "..."} for c in top_chunks]
        }
    except Exception as e:
        return {
            "answer": "According to university regulations, please refer to the Student Affairs desk.",
            "answerFound": False,
            "confidence": 0.5,
            "sources": []
        }
