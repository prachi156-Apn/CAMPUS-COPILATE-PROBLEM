export type UserRole = 'STUDENT' | 'ADMIN' | 'STAFF';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  studentId?: string;
  photoUrl?: string;
  createdAt: string;
}

export type ComplaintCategory =
  | 'Electrical'
  | 'Civil'
  | 'Cleaning'
  | 'IT'
  | 'Security'
  | 'Academic'
  | 'Administration';

export type ComplaintPriority = 'Low' | 'Medium' | 'High';

export type ComplaintStatus = 'Pending' | 'In Progress' | 'Resolved' | 'Rejected';

export interface AIAnalysisResult {
  problemType: string;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  department: string;
  description: string;
  suggestedTitle: string;
  confidence: number;
  needsReview: boolean;
  detectedHazards?: string[];
  recommendedAction?: string;
}

export interface ComplaintTimelineItem {
  id: string;
  status: ComplaintStatus;
  timestamp: string;
  note: string;
  updatedBy: string;
}

export interface Complaint {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  title: string;
  description: string;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  location: string;
  imageUrl?: string;
  status: ComplaintStatus;
  assignedDepartment: string;
  createdAt: string;
  updatedAt: string;
  aiAnalysis?: AIAnalysisResult;
  resolution?: {
    resolvedAt: string;
    resolvedBy: string;
    resolutionNotes: string;
  };
  timeline: ComplaintTimelineItem[];
}

export interface Department {
  id: string;
  name: string;
  code: string;
  headEmail: string;
  contactNumber: string;
  building: string;
  supportedCategories: ComplaintCategory[];
}

export type DocumentType = 'rulebook' | 'notice' | 'event_brochure' | 'syllabus' | 'circular';

export type DocumentProcessingStatus = 'processing' | 'ready' | 'failed';

export interface DocumentChunk {
  id: string;
  documentId: string;
  documentTitle: string;
  pageNumber: number;
  section: string;
  text: string;
  embedding?: number[];
}

export interface CollegeDocument {
  id: string;
  title: string;
  type: DocumentType;
  fileUrl?: string;
  uploadedBy: string;
  status: DocumentProcessingStatus;
  pageCount: number;
  chunkCount: number;
  createdAt: string;
  description?: string;
  downloadSize?: string;
}

export type EventCategory = 'Technical' | 'Cultural' | 'Sports' | 'Workshop' | 'Seminar';

export interface CollegeEvent {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  audience: string;
  startDate: string;
  endDate: string;
  location: string;
  registrationDeadline: string;
  registeredCount: number;
  maxCapacity?: number;
  organizer: string;
  linkedDocumentId?: string;
  bannerGradient?: string;
}

export interface RAGSourceCitation {
  documentId: string;
  documentTitle: string;
  pageNumber: number;
  snippet: string;
  confidenceScore: number;
}

export interface RAGAnswerResponse {
  answer: string;
  answerFound: boolean;
  confidence: number;
  sources: RAGSourceCitation[];
  suggestedFollowUps?: string[];
}

export interface InsightMetrics {
  totalComplaints: number;
  pendingComplaints: number;
  inProgressComplaints: number;
  resolvedComplaints: number;
  rejectedComplaints: number;
  highPriorityComplaints: number;
  avgResolutionTimeHours: number;
  categoryDistribution: Record<ComplaintCategory, number>;
  departmentDistribution: Record<string, number>;
  statusDistribution: Record<ComplaintStatus, number>;
  priorityDistribution: Record<ComplaintPriority, number>;
  recentComplaintsCountLast7Days: number;
  resolutionRatePercentage: number;
}

export interface AIInsightReport {
  timestamp: string;
  metrics: InsightMetrics;
  executiveSummary: string;
  criticalIssues: string[];
  trendAnalysis: string;
  recommendedDepartmentActions: {
    department: string;
    action: string;
    priority: 'Low' | 'Medium' | 'High';
  }[];
  generatedGroundedInRealData: boolean;
}
