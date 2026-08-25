from typing import List, Optional, Dict, Any, Literal
from pydantic import BaseModel, Field

UserRole = Literal['STUDENT', 'ADMIN', 'STAFF']
ComplaintCategory = Literal['Electrical', 'Civil', 'Cleaning', 'IT', 'Security', 'Academic', 'Administration']
ComplaintPriority = Literal['Low', 'Medium', 'High']
ComplaintStatus = Literal['Pending', 'In Progress', 'Resolved', 'Rejected']
DocumentType = Literal['rulebook', 'notice', 'event_brochure', 'syllabus', 'circular']
DocumentStatus = Literal['processing', 'ready', 'failed']
EventCategory = Literal['Technical', 'Cultural', 'Sports', 'Workshop', 'Seminar']

class UserProfile(BaseModel):
    uid: str
    name: str
    email: str
    role: UserRole = 'STUDENT'
    department: Optional[str] = None
    studentId: Optional[str] = None
    photoUrl: Optional[str] = None
    createdAt: Optional[str] = None

class AIAnalysisResult(BaseModel):
    problemType: str
    category: ComplaintCategory
    priority: ComplaintPriority
    department: str
    description: str
    suggestedTitle: str
    confidence: float
    needsReview: bool = False
    detectedHazards: Optional[List[str]] = []
    recommendedAction: Optional[str] = None

class ComplaintCreateRequest(BaseModel):
    title: str
    description: str
    category: ComplaintCategory = 'Civil'
    priority: ComplaintPriority = 'Medium'
    location: str
    imageUrl: Optional[str] = None
    assignedDepartment: Optional[str] = None
    aiAnalysis: Optional[AIAnalysisResult] = None

class ComplaintStatusUpdateRequest(BaseModel):
    status: ComplaintStatus
    note: Optional[str] = None
    resolutionNotes: Optional[str] = None

class AskDocumentRequest(BaseModel):
    question: str

class ImageAnalysisRequest(BaseModel):
    imageBase64: str
    mimeType: Optional[str] = "image/jpeg"
    userNotes: Optional[str] = None
    location: Optional[str] = None

class GenerateComplaintRequest(BaseModel):
    naturalInput: str
    location: Optional[str] = None

class VoiceAssistantRequest(BaseModel):
    message: str
    conversationHistory: Optional[List[Dict[str, str]]] = []

class EventCreateRequest(BaseModel):
    title: str
    description: str
    category: EventCategory
    audience: str
    startDate: str
    endDate: str
    location: str
    registrationDeadline: str
    maxCapacity: Optional[int] = 200
    organizer: str
    linkedDocumentId: Optional[str] = None

class RoleUpdateRequest(BaseModel):
    role: UserRole
