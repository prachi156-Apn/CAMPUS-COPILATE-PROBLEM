from fastapi import APIRouter, Depends, HTTPException, Query
from typing import Optional, List
from datetime import datetime
from app.models.schemas import ComplaintCreateRequest, ComplaintStatusUpdateRequest
from app.deps import get_current_user, require_admin
from app.db.firebase import get_db

router = APIRouter(prefix="/complaints", tags=["Complaints"])

@router.post("", status_code=201)
async def create_complaint(payload: ComplaintCreateRequest, user: dict = Depends(get_current_user)):
    db = get_db()
    cid = f"CMP-{datetime.utcnow().year}-{int(datetime.utcnow().timestamp()) % 10000}"
    now_iso = datetime.utcnow().isoformat() + "Z"
    
    complaint_data = {
        "id": cid,
        "userId": user["uid"],
        "userName": user["name"],
        "userEmail": user["email"],
        "title": payload.title,
        "description": payload.description,
        "category": payload.category,
        "priority": payload.priority,
        "location": payload.location,
        "imageUrl": payload.imageUrl,
        "status": "Pending",
        "assignedDepartment": payload.assignedDepartment or f"{payload.category} Maintenance",
        "createdAt": now_iso,
        "updatedAt": now_iso,
        "aiAnalysis": payload.aiAnalysis.dict() if payload.aiAnalysis else None,
        "timeline": [
            {
                "id": f"tl-1",
                "status": "Pending",
                "timestamp": now_iso,
                "note": "Complaint registered via Campus Copilot",
                "updatedBy": user["name"]
            }
        ]
    }
    
    if db:
        db.collection("complaints").document(cid).set(complaint_data)
    
    return complaint_data

@router.get("/mine")
async def get_my_complaints(user: dict = Depends(get_current_user)):
    db = get_db()
    if not db:
        return []
    docs = db.collection("complaints").where("userId", "==", user["uid"]).stream()
    return [d.to_dict() for d in docs]

@router.get("")
async def get_all_complaints(
    status: Optional[str] = None,
    category: Optional[str] = None,
    priority: Optional[str] = None,
    user: dict = Depends(get_current_user)
):
    db = get_db()
    if not db:
        return []
    query = db.collection("complaints")
    if status:
        query = query.where("status", "==", status)
    if category:
        query = query.where("category", "==", category)
    if priority:
        query = query.where("priority", "==", priority)
    return [d.to_dict() for d in query.stream()]

@router.get("/{id}")
async def get_complaint_by_id(id: str, user: dict = Depends(get_current_user)):
    db = get_db()
    if not db:
        raise HTTPException(status_code=404, detail="Complaint not found")
    doc = db.collection("complaints").document(id).get()
    if not doc.exists:
        raise HTTPException(status_code=404, detail="Complaint not found")
    data = doc.to_dict()
    if user["role"] != "ADMIN" and data.get("userId") != user["uid"]:
        raise HTTPException(status_code=403, detail="Access forbidden")
    return data

@router.patch("/{id}/status")
async def update_complaint_status(id: str, payload: ComplaintStatusUpdateRequest, admin: dict = Depends(require_admin)):
    db = get_db()
    if not db:
        raise HTTPException(status_code=404, detail="Complaint not found")
    doc_ref = db.collection("complaints").document(id)
    doc = doc_ref.get()
    if not doc.exists:
        raise HTTPException(status_code=404, detail="Complaint not found")
    
    now_iso = datetime.utcnow().isoformat() + "Z"
    update_dict = {
        "status": payload.status,
        "updatedAt": now_iso
    }
    if payload.resolutionNotes:
        update_dict["resolution"] = {
            "resolvedAt": now_iso,
            "resolvedBy": admin["name"],
            "resolutionNotes": payload.resolutionNotes
        }
    doc_ref.update(update_dict)
    return {"message": "Status updated", "status": payload.status}
