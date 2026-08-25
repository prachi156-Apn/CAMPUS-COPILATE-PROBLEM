import {
  Complaint,
  CollegeDocument,
  CollegeEvent,
  UserProfile,
  InsightMetrics,
  AIInsightReport,
  RAGAnswerResponse,
  AIAnalysisResult,
  Department,
  ComplaintStatus,
  UserRole
} from '../types/index.js';

const API_BASE = '/api';

export class ApiClient {
  private static user = {
    uid: 'std-101',
    role: 'STUDENT' as UserRole,
    name: 'Alex Rivera',
    email: 'alex.rivera@student.campus.edu'
  };

  public static setUser(user: { uid: string; role: UserRole; name: string; email: string }) {
    this.user = user;
  }

  private static getHeaders() {
    return {
      'Content-Type': 'application/json',
      'x-user-id': this.user.uid,
      'x-user-role': this.user.role,
      'x-user-name': this.user.name,
      'x-user-email': this.user.email
    };
  }

  // Auth
  public static async syncSession(profile: Partial<UserProfile>): Promise<{ user: UserProfile }> {
    const res = await fetch(`${API_BASE}/auth/session`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(profile)
    });
    return res.json();
  }

  // AI RAG Ask
  public static async askDocuments(question: string): Promise<RAGAnswerResponse> {
    const res = await fetch(`${API_BASE}/ai/ask`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ question })
    });
    if (!res.ok) throw new Error('Failed to ask AI Campus Assistant');
    return res.json();
  }

  // AI Image Detection
  public static async analyzeImage(
    imageBase64: string,
    mimeType: string = 'image/jpeg',
    userNotes?: string,
    location?: string
  ): Promise<AIAnalysisResult> {
    const res = await fetch(`${API_BASE}/ai/analyze-image`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ imageBase64, mimeType, userNotes, location })
    });
    if (!res.ok) throw new Error('Failed to analyze image');
    return res.json();
  }

  // AI Natural Language Complaint Draft
  public static async generateComplaint(naturalInput: string, location?: string): Promise<AIAnalysisResult> {
    const res = await fetch(`${API_BASE}/ai/generate-complaint`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ naturalInput, location })
    });
    if (!res.ok) throw new Error('Failed to generate complaint draft');
    return res.json();
  }

  // AI Voice Interaction
  public static async sendVoiceMessage(
    message: string,
    conversationHistory?: Array<{ role: 'user' | 'assistant'; content: string }>
  ): Promise<{ replyText: string; toolExecuted?: string; toolData?: any }> {
    const res = await fetch(`${API_BASE}/ai/voice`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ message, conversationHistory })
    });
    if (!res.ok) throw new Error('Failed to process voice command');
    return res.json();
  }

  // Complaints
  public static async createComplaint(payload: Partial<Complaint>): Promise<Complaint> {
    const res = await fetch(`${API_BASE}/complaints`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Failed to create complaint');
    return res.json();
  }

  public static async getMyComplaints(): Promise<Complaint[]> {
    const res = await fetch(`${API_BASE}/complaints/mine`, {
      headers: this.getHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch complaints');
    return res.json();
  }

  public static async getAllComplaints(filters?: {
    status?: string;
    category?: string;
    priority?: string;
    department?: string;
    search?: string;
  }): Promise<Complaint[]> {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.category) params.append('category', filters.category);
    if (filters?.priority) params.append('priority', filters.priority);
    if (filters?.department) params.append('department', filters.department);
    if (filters?.search) params.append('search', filters.search);

    const res = await fetch(`${API_BASE}/complaints?${params.toString()}`, {
      headers: this.getHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch complaints');
    return res.json();
  }

  public static async getComplaintById(id: string): Promise<Complaint> {
    const res = await fetch(`${API_BASE}/complaints/${id}`, {
      headers: this.getHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch complaint detail');
    return res.json();
  }

  public static async updateComplaintStatus(
    id: string,
    status: ComplaintStatus,
    note?: string,
    resolutionNotes?: string
  ): Promise<Complaint> {
    const res = await fetch(`${API_BASE}/complaints/${id}/status`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify({ status, note, resolutionNotes })
    });
    if (!res.ok) throw new Error('Failed to update complaint status');
    return res.json();
  }

  // Documents
  public static async getDocuments(): Promise<CollegeDocument[]> {
    const res = await fetch(`${API_BASE}/documents`, {
      headers: this.getHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch documents');
    return res.json();
  }

  public static async uploadDocument(payload: {
    title: string;
    type: string;
    description?: string;
    chunks?: string[];
    pageCount?: number;
  }): Promise<CollegeDocument> {
    const res = await fetch(`${API_BASE}/documents`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Failed to upload document');
    return res.json();
  }

  public static async deleteDocument(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/documents/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders()
    });
    if (!res.ok) throw new Error('Failed to delete document');
  }

  // Events
  public static async getEvents(category?: string): Promise<CollegeEvent[]> {
    const url = category && category !== 'All' ? `${API_BASE}/events?category=${encodeURIComponent(category)}` : `${API_BASE}/events`;
    const res = await fetch(url, {
      headers: this.getHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch events');
    return res.json();
  }

  public static async registerForEvent(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/events/${id}/register`, {
      method: 'POST',
      headers: this.getHeaders()
    });
    if (!res.ok) throw new Error('Failed to register for event');
  }

  public static async createEvent(payload: Partial<CollegeEvent>): Promise<CollegeEvent> {
    const res = await fetch(`${API_BASE}/events`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Failed to create event');
    return res.json();
  }

  public static async deleteEvent(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/events/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders()
    });
    if (!res.ok) throw new Error('Failed to delete event');
  }

  // Insights
  public static async getMetricsSummary(): Promise<InsightMetrics> {
    const res = await fetch(`${API_BASE}/insights/summary`, {
      headers: this.getHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch metrics summary');
    return res.json();
  }

  public static async getAIInsights(): Promise<AIInsightReport> {
    const res = await fetch(`${API_BASE}/insights/ai`, {
      headers: this.getHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch AI insights');
    return res.json();
  }

  // Users & Roles
  public static async getUsers(): Promise<UserProfile[]> {
    const res = await fetch(`${API_BASE}/users`, {
      headers: this.getHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch users');
    return res.json();
  }

  public static async updateUserRole(uid: string, role: UserRole): Promise<UserProfile> {
    const res = await fetch(`${API_BASE}/users/${uid}/role`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify({ role })
    });
    if (!res.ok) throw new Error('Failed to update user role');
    return res.json();
  }

  // Departments
  public static async getDepartments(): Promise<Department[]> {
    const res = await fetch(`${API_BASE}/departments`, {
      headers: this.getHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch departments');
    return res.json();
  }
}
