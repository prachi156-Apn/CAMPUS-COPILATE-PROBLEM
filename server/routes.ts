import express, { Request, Response, Router } from 'express';
import { db } from './db.js';
import {
  askCampusDocuments,
  analyzeProblemImage,
  generateComplaintFromSpeech,
  generateAdminInsights,
  processVoiceAssistantMessage
} from './gemini.js';
import { ComplaintCategory, ComplaintPriority, ComplaintStatus, UserRole } from '../src/types/index.js';

export const apiRouter: Router = express.Router();

// Helper to extract or mock authenticated user from headers
function getReqUser(req: Request) {
  const uid = (req.headers['x-user-id'] as string) || 'std-101';
  const role = (req.headers['x-user-role'] as UserRole) || 'STUDENT';
  const name = (req.headers['x-user-name'] as string) || 'Alex Rivera';
  const email = (req.headers['x-user-email'] as string) || 'alex.rivera@student.campus.edu';

  return { uid, role, name, email };
}

// 1. Health check
apiRouter.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    service: 'Campus Copilot Fullstack API',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// 2. Auth Session upsert
apiRouter.post('/auth/session', (req: Request, res: Response) => {
  const { uid, name, email, role, department, studentId, photoUrl } = req.body;
  if (!uid || !email) {
    return res.status(400).json({ error: 'uid and email are required' });
  }

  const user = db.upsertUser({
    uid,
    name: name || email.split('@')[0],
    email,
    role: role || 'STUDENT',
    department: department || 'Engineering & Technology',
    studentId: studentId || `ID-${Math.floor(1000 + Math.random() * 9000)}`,
    photoUrl,
    createdAt: new Date().toISOString()
  });

  res.json({ user, status: 'authenticated' });
});

// 3. AI: Ask official documents (RAG)
apiRouter.post('/ai/ask', async (req: Request, res: Response) => {
  try {
    const { question } = req.body;
    if (!question || typeof question !== 'string') {
      return res.status(400).json({ error: 'Question string is required' });
    }

    const result = await askCampusDocuments(question);
    res.json(result);
  } catch (error) {
    console.error('Error in /api/ai/ask:', error);
    res.status(500).json({ error: 'Failed to process document Q&A request' });
  }
});

// 4. AI: Image Analysis
apiRouter.post('/ai/analyze-image', async (req: Request, res: Response) => {
  try {
    const { imageBase64, mimeType, userNotes, location } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: 'imageBase64 is required' });
    }

    const analysis = await analyzeProblemImage(imageBase64, mimeType || 'image/jpeg', userNotes, location);
    res.json(analysis);
  } catch (error) {
    console.error('Error in /api/ai/analyze-image:', error);
    res.status(500).json({ error: 'Failed to analyze infrastructure image' });
  }
});

// 5. AI: Generate Complaint from Natural Language / Voice input
apiRouter.post('/ai/generate-complaint', async (req: Request, res: Response) => {
  try {
    const { naturalInput, location } = req.body;
    if (!naturalInput) {
      return res.status(400).json({ error: 'naturalInput description is required' });
    }

    const draft = await generateComplaintFromSpeech(naturalInput, location);
    res.json(draft);
  } catch (error) {
    console.error('Error in /api/ai/generate-complaint:', error);
    res.status(500).json({ error: 'Failed to generate complaint draft' });
  }
});

// 6. AI: Voice Assistant Interaction
apiRouter.post('/ai/voice', async (req: Request, res: Response) => {
  try {
    const { message, conversationHistory } = req.body;
    const user = getReqUser(req);

    if (!message) {
      return res.status(400).json({ error: 'message is required' });
    }

    const voiceResponse = await processVoiceAssistantMessage(message, user, conversationHistory || []);
    res.json(voiceResponse);
  } catch (error) {
    console.error('Error in /api/ai/voice:', error);
    res.status(500).json({ error: 'Failed to process voice assistant command' });
  }
});

// 7. Complaints: Create
apiRouter.post('/complaints', (req: Request, res: Response) => {
  try {
    const user = getReqUser(req);
    const {
      title,
      description,
      category,
      priority,
      location,
      imageUrl,
      assignedDepartment,
      aiAnalysis
    } = req.body;

    if (!title || !description || !location) {
      return res.status(400).json({ error: 'title, description, and location are required' });
    }

    const safeCategory: ComplaintCategory = category || 'Civil';
    const dept = assignedDepartment || db.getDepartmentForCategory(safeCategory);

    const complaint = db.createComplaint({
      userId: user.uid,
      userName: user.name,
      userEmail: user.email,
      title,
      description,
      category: safeCategory,
      priority: priority || 'Medium',
      location,
      imageUrl,
      status: 'Pending',
      assignedDepartment: dept,
      aiAnalysis
    });

    res.status(201).json(complaint);
  } catch (error) {
    console.error('Error creating complaint:', error);
    res.status(500).json({ error: 'Failed to create complaint' });
  }
});

// 8. Complaints: Get Student's Own Complaints
apiRouter.get('/complaints/mine', (req: Request, res: Response) => {
  const user = getReqUser(req);
  const myComplaints = db.getComplaints({ userId: user.uid });
  res.json(myComplaints);
});

// 9. Complaints: Get All Complaints (Admin / Filtered)
apiRouter.get('/complaints', (req: Request, res: Response) => {
  const { status, category, priority, department, search, userId } = req.query;

  const complaints = db.getComplaints({
    userId: userId as string,
    status: status as ComplaintStatus,
    category: category as ComplaintCategory,
    priority: priority as ComplaintPriority,
    department: department as string,
    search: search as string
  });

  res.json(complaints);
});

// 10. Complaints: Get by ID
apiRouter.get('/complaints/:id', (req: Request, res: Response) => {
  const complaint = db.getComplaintById(req.params.id);
  if (!complaint) {
    return res.status(404).json({ error: 'Complaint not found' });
  }
  res.json(complaint);
});

// 11. Complaints: Admin Status Update
apiRouter.patch('/complaints/:id/status', (req: Request, res: Response) => {
  const { status, note, resolutionNotes } = req.body;
  const user = getReqUser(req);

  if (!status) {
    return res.status(400).json({ error: 'status is required' });
  }

  const updated = db.updateComplaintStatus(
    req.params.id,
    status as ComplaintStatus,
    note,
    user.name || 'Campus Administrator',
    resolutionNotes
  );

  if (!updated) {
    return res.status(404).json({ error: 'Complaint not found' });
  }

  res.json(updated);
});

// 12. Documents: List
apiRouter.get('/documents', (req: Request, res: Response) => {
  const documents = db.getDocuments();
  res.json(documents);
});

// 13. Documents: Upload / Ingest
apiRouter.post('/documents', (req: Request, res: Response) => {
  const user = getReqUser(req);
  const { title, type, description, chunks, pageCount, fileUrl, downloadSize } = req.body;

  if (!title || !type) {
    return res.status(400).json({ error: 'title and type are required' });
  }

  const generatedChunks: string[] = Array.isArray(chunks) && chunks.length > 0
    ? chunks
    : [
        `${title} Section 1: Overview of official university directives and procedural regulations for all registered departments and student bodies.`,
        `${title} Section 2: Operational guidelines, compliance verification schedules, and administrative contact channels.`
      ];

  const doc = db.addDocument(
    {
      title,
      type,
      description: description || 'Official institutional publication.',
      uploadedBy: user.name || 'Administrator',
      pageCount: pageCount || Math.max(1, Math.ceil(generatedChunks.length / 2)),
      fileUrl: fileUrl || '/documents/sample_document.pdf',
      downloadSize: downloadSize || '1.2 MB'
    },
    generatedChunks
  );

  res.status(201).json(doc);
});

// 14. Documents: Delete
apiRouter.delete('/documents/:id', (req: Request, res: Response) => {
  const success = db.deleteDocument(req.params.id);
  if (!success) {
    return res.status(404).json({ error: 'Document not found' });
  }
  res.json({ message: 'Document deleted successfully', id: req.params.id });
});

// 15. Events: List
apiRouter.get('/events', (req: Request, res: Response) => {
  const { category } = req.query;
  const events = db.getEvents(category as string);
  res.json(events);
});

// 16. Events: Register
apiRouter.post('/events/:id/register', (req: Request, res: Response) => {
  const updated = db.registerForEvent(req.params.id);
  if (!updated) {
    return res.status(404).json({ error: 'Event not found' });
  }
  res.json({ message: 'Registered successfully', event: updated });
});

// 17. Events: Admin Create
apiRouter.post('/events', (req: Request, res: Response) => {
  const {
    title,
    description,
    category,
    audience,
    startDate,
    endDate,
    location,
    registrationDeadline,
    maxCapacity,
    organizer,
    linkedDocumentId
  } = req.body;

  if (!title || !startDate || !location) {
    return res.status(400).json({ error: 'title, startDate, and location are required' });
  }

  const newEvent = db.createEvent({
    title,
    description: description || '',
    category: category || 'Technical',
    audience: audience || 'All Students',
    startDate,
    endDate: endDate || startDate,
    location,
    registrationDeadline: registrationDeadline || startDate,
    maxCapacity: maxCapacity || 200,
    organizer: organizer || 'Campus Student Affairs',
    linkedDocumentId
  });

  res.status(201).json(newEvent);
});

// 18. Events: Admin Update
apiRouter.patch('/events/:id', (req: Request, res: Response) => {
  const updated = db.updateEvent(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Event not found' });
  }
  res.json(updated);
});

// 19. Events: Admin Delete
apiRouter.delete('/events/:id', (req: Request, res: Response) => {
  const success = db.deleteEvent(req.params.id);
  if (!success) {
    return res.status(404).json({ error: 'Event not found' });
  }
  res.json({ message: 'Event deleted successfully', id: req.params.id });
});

// 20. Insights: Calculated Statistics
apiRouter.get('/insights/summary', (req: Request, res: Response) => {
  const metrics = db.calculateMetrics();
  res.json(metrics);
});

// 21. Insights: AI Grounded Report
apiRouter.get('/insights/ai', async (req: Request, res: Response) => {
  try {
    const metrics = db.calculateMetrics();
    const aiReport = await generateAdminInsights(metrics);
    res.json(aiReport);
  } catch (error) {
    console.error('Error generating AI insights report:', error);
    res.status(500).json({ error: 'Failed to generate AI insights' });
  }
});

// 22. Users & Roles
apiRouter.get('/users', (req: Request, res: Response) => {
  const users = db.getUsers();
  res.json(users);
});

apiRouter.patch('/users/:uid/role', (req: Request, res: Response) => {
  const { role } = req.body;
  if (!role || !['STUDENT', 'ADMIN', 'STAFF'].includes(role)) {
    return res.status(400).json({ error: 'Valid role is required (STUDENT, ADMIN, STAFF)' });
  }

  const updated = db.updateUserRole(req.params.uid, role);
  if (!updated) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(updated);
});

// 23. Departments
apiRouter.get('/departments', (req: Request, res: Response) => {
  const depts = db.getDepartments();
  res.json(depts);
});
