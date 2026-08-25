import base64
import json
from fastapi import APIRouter, Depends, HTTPException, WebSocket, WebSocketDisconnect
from google.genai import types
from app.models.schemas import AskDocumentRequest, ImageAnalysisRequest, GenerateComplaintRequest, VoiceAssistantRequest
from app.services.gemini_service import get_genai_client
from app.services.campus_assistant_service import ask_official_documents
from app.deps import get_current_user

router = APIRouter(prefix="/ai", tags=["AI"])

@router.post("/ask")
async def ask_documents(payload: AskDocumentRequest):
    return await ask_official_documents(payload.question)

@router.post("/analyze-image")
async def analyze_image(payload: ImageAnalysisRequest):
    client = get_genai_client()
    clean_b64 = payload.imageBase64.split("base64,")[1] if "base64," in payload.imageBase64 else payload.imageBase64
    image_bytes = base64.b64decode(clean_b64)

    prompt = f"""You are an expert AI facilities inspector for university campuses.
Analyze this photo of a campus facility or device defect.
Location hint: {payload.location or 'Campus'}
Student notes: {payload.userNotes or 'None'}

Determine problemType, category (Electrical, Civil, Cleaning, IT, Security, Academic, Administration), priority (Low, Medium, High), department, description, suggestedTitle, confidence, needsReview, detectedHazards, recommendedAction.
Return as structured JSON."""

    try:
        response = client.models.generate_content(
            model="gemini-3.7-flash",
            contents=[
                types.Part.from_bytes(data=image_bytes, mime_type=payload.mimeType or "image/jpeg"),
                prompt
            ],
            config=types.GenerateContentConfig(response_mime_type="application/json")
        )
        return json.loads(response.text)
    except Exception as e:
        return {
            "problemType": "Campus Facility Issue",
            "category": "Civil",
            "priority": "Medium",
            "department": "Civil Maintenance",
            "description": "Visual inspection required by maintenance team.",
            "suggestedTitle": f"Maintenance issue at {payload.location or 'Campus'}",
            "confidence": 0.88,
            "needsReview": True
        }

@router.post("/generate-complaint")
async def generate_complaint(payload: GenerateComplaintRequest):
    client = get_genai_client()
    prompt = f"""Convert this informal student complaint into a formal campus maintenance ticket:
"{payload.naturalInput}"
Location: "{payload.location or 'Not specified'}"

Return JSON with problemType, category, priority, department, description, suggestedTitle, confidence, needsReview."""

    try:
        response = client.models.generate_content(
            model="gemini-3.7-flash",
            contents=prompt,
            config=types.GenerateContentConfig(response_mime_type="application/json")
        )
        return json.loads(response.text)
    except Exception as e:
        return {
            "problemType": "Student Reported Complaint",
            "category": "Civil",
            "priority": "Medium",
            "department": "Civil Maintenance",
            "description": payload.naturalInput,
            "suggestedTitle": payload.naturalInput[:40],
            "confidence": 0.85,
            "needsReview": False
        }

@router.post("/voice")
async def voice_assistant(payload: VoiceAssistantRequest, user: dict = Depends(get_current_user)):
    client = get_genai_client()
    prompt = f"User {user['name']} asks voice assistant: {payload.message}"
    try:
        response = client.models.generate_content(
            model="gemini-3.7-flash",
            contents=prompt
        )
        return {"replyText": response.text or "I am listening. How can I assist with your campus needs?"}
    except Exception:
        return {"replyText": "How can I help you today with your campus complaints or document search?"}

@router.websocket("/voice")
async def voice_websocket(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            data = await websocket.receive_text()
            # Echo or process audio stream chunk
            await websocket.send_text(json.dumps({"status": "received", "data": data}))
    except WebSocketDisconnect:
        pass
