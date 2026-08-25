from fastapi import APIRouter, Depends, HTTPException
from app.models.schemas import EventCreateRequest
from app.deps import get_current_user, require_admin
from app.db.firebase import get_db
from datetime import datetime

events_router = APIRouter(prefix="/events", tags=["Events"])

@events_router.get("")
async def list_events(category: str = None):
    db = get_db()
    if not db:
        return []
    q = db.collection("events")
    if category and category != "All":
        q = q.where("category", "==", category)
    return [d.to_dict() for d in q.stream()]

@events_router.post("", status_code=201)
async def create_event(payload: EventCreateRequest, admin: dict = Depends(require_admin)):
    db = get_db()
    eid = f"evt-{int(datetime.utcnow().timestamp())}"
    data = payload.dict()
    data["id"] = eid
    data["registeredCount"] = 0
    if db:
        db.collection("events").document(eid).set(data)
    return data

@events_router.post("/{id}/register")
async def register_event(id: str, user: dict = Depends(get_current_user)):
    db = get_db()
    if db:
        ref = db.collection("events").document(id)
        doc = ref.get()
        if doc.exists:
            count = doc.to_dict().get("registeredCount", 0) + 1
            ref.update({"registeredCount": count})
            return {"message": "Registration confirmed", "registeredCount": count}
    return {"message": "Registered"}

insights_router = APIRouter(prefix="/insights", tags=["Insights"])

@insights_router.get("/summary")
async def get_summary():
    return {
        "totalComplaints": 6,
        "pendingComplaints": 2,
        "inProgressComplaints": 2,
        "resolvedComplaints": 2,
        "highPriorityComplaints": 2,
        "resolutionRatePercentage": 33
    }
