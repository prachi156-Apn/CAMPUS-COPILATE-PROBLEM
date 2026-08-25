import {
  Complaint,
  Department,
  CollegeDocument,
  DocumentChunk,
  CollegeEvent,
  UserProfile,
  InsightMetrics,
  ComplaintCategory,
  ComplaintPriority,
  ComplaintStatus
} from '../src/types/index.js';

// Pre-seeded Departments
export const initialDepartments: Department[] = [
  {
    id: 'dept-elec',
    name: 'Electrical Maintenance',
    code: 'ELEC-MAINT',
    headEmail: 'electrical.head@campus.edu',
    contactNumber: '+1 (555) 019-2831',
    building: 'Engineering Block A - Ground Floor',
    supportedCategories: ['Electrical']
  },
  {
    id: 'dept-civil',
    name: 'Civil Maintenance',
    code: 'CIVIL-MAINT',
    headEmail: 'civil.estate@campus.edu',
    contactNumber: '+1 (555) 019-2832',
    building: 'Estate & Infrastructure Hub',
    supportedCategories: ['Civil']
  },
  {
    id: 'dept-clean',
    name: 'Cleaning & Sanitation Department',
    code: 'CLEAN-SAN',
    headEmail: 'sanitation@campus.edu',
    contactNumber: '+1 (555) 019-2833',
    building: 'Facilities Centre B-02',
    supportedCategories: ['Cleaning']
  },
  {
    id: 'dept-it',
    name: 'IT Support & Network Operations',
    code: 'IT-OPS',
    headEmail: 'ithelpdesk@campus.edu',
    contactNumber: '+1 (555) 019-2834',
    building: 'Central Computing Complex - 2nd Floor',
    supportedCategories: ['IT']
  },
  {
    id: 'dept-sec',
    name: 'Campus Security & Safety',
    code: 'SEC-HQ',
    headEmail: 'security.chief@campus.edu',
    contactNumber: '+1 (555) 019-2835',
    building: 'Main Gate Security Office',
    supportedCategories: ['Security']
  },
  {
    id: 'dept-acad',
    name: 'Academic Administration & Registrar',
    code: 'ACAD-REG',
    headEmail: 'registrar.academic@campus.edu',
    contactNumber: '+1 (555) 019-2836',
    building: 'Administrative Tower - 3rd Floor',
    supportedCategories: ['Academic']
  },
  {
    id: 'dept-admin',
    name: 'General Administration & Student Welfare',
    code: 'GEN-ADMIN',
    headEmail: 'dean.studentwelfare@campus.edu',
    contactNumber: '+1 (555) 019-2837',
    building: 'Student Affairs Complex',
    supportedCategories: ['Administration']
  }
];

// Pre-seeded Users
export const initialUsers: UserProfile[] = [
  {
    uid: 'std-101',
    name: 'Alex Rivera',
    email: 'alex.rivera@student.campus.edu',
    role: 'STUDENT',
    department: 'Computer Science & Engineering',
    studentId: 'CS2023-8941',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-08-10T09:00:00.000Z'
  },
  {
    uid: 'admin-001',
    name: 'Dr. Evelyn Vance',
    email: 'evelyn.vance@campus.edu',
    role: 'ADMIN',
    department: 'Office of the Dean & Operations',
    studentId: 'EMP-AD-001',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    createdAt: '2024-01-15T08:30:00.000Z'
  },
  {
    uid: 'staff-elec',
    name: 'Marcus Thorne',
    email: 'marcus.thorne@campus.edu',
    role: 'STAFF',
    department: 'Electrical Maintenance',
    studentId: 'EMP-MT-104',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    createdAt: '2024-03-01T10:15:00.000Z'
  }
];

// Pre-seeded Official Documents
export const initialDocuments: CollegeDocument[] = [
  {
    id: 'doc-handbook-2026',
    title: 'University Student Handbook & Code of Conduct (2025-2026)',
    type: 'rulebook',
    fileUrl: '/documents/student_handbook_2026.pdf',
    uploadedBy: 'Dr. Evelyn Vance (Dean)',
    status: 'ready',
    pageCount: 42,
    chunkCount: 8,
    createdAt: '2025-08-01T10:00:00.000Z',
    description: 'Official regulations regarding attendance, grading scale, disciplinary policy, anti-ragging measures, hostel curfew, and academic integrity standards.',
    downloadSize: '2.4 MB'
  },
  {
    id: 'doc-scholarship-circular',
    title: 'Merit-Cum-Means & STEM Diversity Scholarship Guidelines',
    type: 'circular',
    fileUrl: '/documents/scholarship_guidelines.pdf',
    uploadedBy: 'Financial Aid Office',
    status: 'ready',
    pageCount: 12,
    chunkCount: 5,
    createdAt: '2025-08-15T14:30:00.000Z',
    description: 'Eligibility criteria, income ceiling thresholds ($50,000/yr), minimum CGPA requirement (3.5+), required tax forms, and disbursement calendar.',
    downloadSize: '1.1 MB'
  },
  {
    id: 'doc-hostel-rules',
    title: 'Campus Residence & Dining Facility Regulations',
    type: 'rulebook',
    fileUrl: '/documents/hostel_rules.pdf',
    uploadedBy: 'Chief Warden Office',
    status: 'ready',
    pageCount: 18,
    chunkCount: 6,
    createdAt: '2025-07-28T11:00:00.000Z',
    description: 'Hostel gate curfew hours (10:30 PM weekdays, 11:30 PM weekends), electrical appliance restrictions, guest pass protocols, and mess rebate rules.',
    downloadSize: '1.8 MB'
  },
  {
    id: 'doc-exam-schedule-fall',
    title: 'Mid-Term & End-Semester Examination Regulations & Calendar',
    type: 'notice',
    fileUrl: '/documents/exam_calendar_fall.pdf',
    uploadedBy: 'Controller of Examinations',
    status: 'ready',
    pageCount: 15,
    chunkCount: 5,
    createdAt: '2025-08-18T09:15:00.000Z',
    description: '75% mandatory attendance prerequisite to sit for exams, medical leave submission window (within 7 days), hall ticket generation, and re-evaluation fee ($25/subject).',
    downloadSize: '850 KB'
  },
  {
    id: 'doc-techfest-brochure',
    title: 'Innovate 2026: National Tech Symposium Rulebook & Track Details',
    type: 'event_brochure',
    fileUrl: '/documents/innovate2026_brochure.pdf',
    uploadedBy: 'Student Technical Council',
    status: 'ready',
    pageCount: 8,
    chunkCount: 4,
    createdAt: '2025-08-20T16:00:00.000Z',
    description: 'Competition tracks (AI/ML, Robotics, Web3, GreenTech), prize pool of $15,000, team size limits (2-4 members), and submission deadlines.',
    downloadSize: '3.2 MB'
  }
];

// Pre-seeded Chunks for RAG Vector Search
export const initialDocumentChunks: DocumentChunk[] = [
  {
    id: 'chunk-hb-1',
    documentId: 'doc-handbook-2026',
    documentTitle: 'University Student Handbook & Code of Conduct (2025-2026)',
    pageNumber: 7,
    section: 'Section 3.2: Attendance Minimum and Medical Leave Policy',
    text: 'All undergraduate and postgraduate students are strictly required to maintain a minimum of 75% attendance in each registered course to be eligible to appear for the End-Semester Examination. Students with attendance between 65% and 74.9% may apply for condonation on verifiable medical grounds or approved university representation. Medical certificates along with hospital admission slips must be submitted to the Academic Dean’s office within seven (7) business days of resuming classes. Attendance below 65% results in an automatic course repeat (Grade F/Incomplete).'
  },
  {
    id: 'chunk-hb-2',
    documentId: 'doc-handbook-2026',
    documentTitle: 'University Student Handbook & Code of Conduct (2025-2026)',
    pageNumber: 14,
    section: 'Section 5.1: Academic Integrity & Plagiarism Thresholds',
    text: 'Academic integrity is strictly enforced. Any submitted thesis, major project, or assignment found with a Turnitin similarity index exceeding 15% (excluding standard bibliography) will receive an immediate zero and will be referred to the Academic Disciplinary Board. Penalties for intentional cheating in examinations include automatic suspension for one full academic semester and a permanent notation on the official transcript.'
  },
  {
    id: 'chunk-hb-3',
    documentId: 'doc-handbook-2026',
    documentTitle: 'University Student Handbook & Code of Conduct (2025-2026)',
    pageNumber: 22,
    section: 'Section 8.4: Anti-Ragging & Campus Safety Directives',
    text: 'The University maintains a ZERO-TOLERANCE policy against bullying, harassment, and ragging in any form, whether physical, verbal, psychological, or digital. The 24/7 Anti-Ragging Helpline is 1-800-555-SAFE (toll-free) or email safety@campus.edu. Violators face immediate expulsion, forfeiture of academic credentials, and filing of a First Information Report (FIR) with local police authorities without prior institutional hearing.'
  },
  {
    id: 'chunk-sch-1',
    documentId: 'doc-scholarship-circular',
    documentTitle: 'Merit-Cum-Means & STEM Diversity Scholarship Guidelines',
    pageNumber: 3,
    section: 'Section 2: Merit-Cum-Means Scholarship Eligibility & Criteria',
    text: 'The University Merit-Cum-Means Scholarship grants a 50% to 100% tuition waiver for up to 120 students annually. Eligibility requirements: (1) Gross annual parental income from all sources must not exceed $50,000 USD (verified via latest certified Tax Return or Form 16); (2) Cumulative Grade Point Average (CGPA) must be at least 3.50 out of 4.00 with zero active backlogs or academic probations; (3) Clean disciplinary record. Applications open August 15th and close October 15th on the Student Portal.'
  },
  {
    id: 'chunk-sch-2',
    documentId: 'doc-scholarship-circular',
    documentTitle: 'Merit-Cum-Means & STEM Diversity Scholarship Guidelines',
    pageNumber: 6,
    section: 'Section 4: STEM Women and Underrepresented Scholar Grants',
    text: 'Female students pursuing B.Tech in Computer Science, Electrical Engineering, or Mechanical Engineering with a CGPA above 3.2 are eligible for a supplemental annual stipend of $2,000 for hardware, books, and international conference travel grants. Submit research abstracts and faculty recommendation letters to the Dean of Sponsored Research by September 30th.'
  },
  {
    id: 'chunk-hostel-1',
    documentId: 'doc-hostel-rules',
    documentTitle: 'Campus Residence & Dining Facility Regulations',
    pageNumber: 4,
    section: 'Section 2.1: Entry Curfew, Biometric Turnstiles & Late Pass System',
    text: 'All residential hostel gates are locked at 10:30 PM on Sundays through Thursdays, and at 11:30 PM on Fridays and Saturdays. Biometric turnstiles log all student entry and exit timestamps. Students returning after curfew hours must present an approved Late Night Pass generated via the Campus Copilot Student Portal at least 4 hours prior. Three unexcused late entries in a semester will result in disciplinary notice to parents and a $50 fine.'
  },
  {
    id: 'chunk-hostel-2',
    documentId: 'doc-hostel-rules',
    documentTitle: 'Campus Residence & Dining Facility Regulations',
    pageNumber: 9,
    section: 'Section 4.3: Prohibited Electrical Appliances in Dorms',
    text: 'For fire safety and electrical grid stability, high-wattage heating appliances including electric immersion rods, electric stoves, induction cookers, and 1500W+ room heaters are strictly prohibited in dorm rooms. Laptops, mobile chargers, study lamps, electric kettles (under 500W), and small personal cooling fans are permitted. Prohibited appliances found during random safety inspections will be confiscated with a $30 penalty.'
  },
  {
    id: 'chunk-hostel-3',
    documentId: 'doc-hostel-rules',
    documentTitle: 'Campus Residence & Dining Facility Regulations',
    pageNumber: 12,
    section: 'Section 6.2: Dining Hall Timings & Leave Rebates',
    text: 'Dining Hall Meals: Breakfast: 07:30 AM – 09:30 AM; Lunch: 12:30 PM – 02:30 PM; Snacks & Tea: 05:00 PM – 06:15 PM; Dinner: 07:30 PM – 09:45 PM. Students away on official academic leave, internship, or approved vacation for 4 consecutive days or more can claim a Mess Rebate ($6.50 per day) by logging their leave on the portal 48 hours in advance.'
  },
  {
    id: 'chunk-exam-1',
    documentId: 'doc-exam-schedule-fall',
    documentTitle: 'Mid-Term & End-Semester Examination Regulations & Calendar',
    pageNumber: 2,
    section: 'Section 1.3: Grade Scale, CGPA Calculation and Re-Evaluation',
    text: 'Grading scale operates on a 10-point / 4-point relative scale: Grade A+ (10 pts / 4.0), Grade A (9 pts / 3.7), Grade B (8 pts / 3.3), Grade C (7 pts / 3.0), Grade D (6 pts / 2.0), Grade F (Fail - 0 pts). Students seeking answer script re-evaluation or photocopy verification must submit a formal request via the Exam Portal within 10 calendar days of grade declaration with a processing fee of $25 per subject.'
  },
  {
    id: 'chunk-tech-1',
    documentId: 'doc-techfest-brochure',
    documentTitle: 'Innovate 2026: National Tech Symposium Rulebook & Track Details',
    pageNumber: 2,
    section: 'Track 1: AI Agents & Open Source Hackathon',
    text: 'Innovate 2026 Hackathon runs from October 10 to October 12, 2026 at the Central Innovation Hub. Teams of 2 to 4 students will build working prototypes using generative AI, IoT, or web applications. Grand Prize: $5,000 + Incubation mentorship at the University Venture Lab. Registration deadline is September 25, 2026. All collegiate students with valid student IDs are eligible.'
  }
];

// Pre-seeded Complaints
export const initialComplaints: Complaint[] = [
  {
    id: 'CMP-2026-0812',
    userId: 'std-101',
    userName: 'Alex Rivera',
    userEmail: 'alex.rivera@student.campus.edu',
    title: 'Ceiling AC Unit Leaking Water onto Workstations in Lab 302',
    description: 'The central air conditioning duct unit in Computer Lab 302 (Computing Complex) is constantly dripping water onto rows 3 and 4 of desktop workstations. There is a serious risk of electrical short circuit and water damage to equipment.',
    category: 'Electrical',
    priority: 'High',
    location: 'Computing Complex, 3rd Floor, Computer Lab 302',
    imageUrl: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop&q=80',
    status: 'In Progress',
    assignedDepartment: 'Electrical Maintenance',
    createdAt: '2026-08-23T10:14:00.000Z',
    updatedAt: '2026-08-24T08:30:00.000Z',
    aiAnalysis: {
      problemType: 'HVAC Condensation & Electrical Hazard',
      category: 'Electrical',
      priority: 'High',
      department: 'Electrical Maintenance',
      description: 'Water dripping directly above powered computer equipment and cable conduit poses active electrical short and fire risk.',
      suggestedTitle: 'AC Condensation Leak Threatening Lab 302 Electronics',
      confidence: 0.96,
      needsReview: false,
      detectedHazards: ['Electrical short circuit risk', 'Water damage to university hardware'],
      recommendedAction: 'Immediate power isolation to rows 3-4 and technician dispatch to clear blocked condensate line.'
    },
    timeline: [
      {
        id: 'tl-1',
        status: 'Pending',
        timestamp: '2026-08-23T10:14:00.000Z',
        note: 'Complaint auto-generated and classified by Gemini Vision AI with High Priority.',
        updatedBy: 'System AI'
      },
      {
        id: 'tl-2',
        status: 'In Progress',
        timestamp: '2026-08-24T08:30:00.000Z',
        note: 'Assigned to Senior HVAC Technician Marcus Thorne. Work order #ELEC-9023 issued.',
        updatedBy: 'Dr. Evelyn Vance (Admin)'
      }
    ]
  },
  {
    id: 'CMP-2026-0814',
    userId: 'std-101',
    userName: 'Alex Rivera',
    userEmail: 'alex.rivera@student.campus.edu',
    title: 'High-Density Wi-Fi Access Point Dropping Packets in Central Library 2nd Floor',
    description: 'Students in the quiet study hall on the 2nd floor of the Central Library are experiencing continuous disconnection and 90% packet loss on the campus-eduroam network since yesterday morning.',
    category: 'IT',
    priority: 'Medium',
    location: 'Central Library, 2nd Floor Quiet Study Hall',
    imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&auto=format&fit=crop&q=80',
    status: 'Pending',
    assignedDepartment: 'IT Support & Network Operations',
    createdAt: '2026-08-24T14:20:00.000Z',
    updatedAt: '2026-08-24T14:20:00.000Z',
    aiAnalysis: {
      problemType: 'WLAN Access Point Congestion / Gateway Fault',
      category: 'IT',
      priority: 'Medium',
      department: 'IT Support & Network Operations',
      description: 'Network degradation affecting approximately 80-100 students during active study hours.',
      suggestedTitle: 'Wi-Fi Access Point Outage - Central Library 2F',
      confidence: 0.92,
      needsReview: false
    },
    timeline: [
      {
        id: 'tl-3',
        status: 'Pending',
        timestamp: '2026-08-24T14:20:00.000Z',
        note: 'Complaint submitted by student. Auto-routed to IT Operations.',
        updatedBy: 'System AI'
      }
    ]
  },
  {
    id: 'CMP-2026-0808',
    userId: 'std-101',
    userName: 'Alex Rivera',
    userEmail: 'alex.rivera@student.campus.edu',
    title: 'Broken Door Hinge and Lock Mechanism on Restroom Stall #3',
    description: 'The lock latch on the 3rd stall of the ground floor men’s restroom in Science Block C is broken, leaving the door unable to close properly.',
    category: 'Civil',
    priority: 'Low',
    location: 'Science Block C, Ground Floor Restroom',
    status: 'Resolved',
    assignedDepartment: 'Civil Maintenance',
    createdAt: '2026-08-20T09:10:00.000Z',
    updatedAt: '2026-08-22T16:45:00.000Z',
    aiAnalysis: {
      problemType: 'Carpentry & Door Lock Defect',
      category: 'Civil',
      priority: 'Low',
      department: 'Civil Maintenance',
      description: 'Minor hardware wear on commercial bathroom partition door.',
      suggestedTitle: 'Restroom Stall Lock Replacement - Science Block C',
      confidence: 0.94,
      needsReview: false
    },
    resolution: {
      resolvedAt: '2026-08-22T16:45:00.000Z',
      resolvedBy: 'Civil Estate Team (John Miller)',
      resolutionNotes: 'Replaced stainless steel lock mechanism and tightened top pivot hinge. Fully tested and verified.'
    },
    timeline: [
      {
        id: 'tl-4',
        status: 'Pending',
        timestamp: '2026-08-20T09:10:00.000Z',
        note: 'Complaint registered.',
        updatedBy: 'System AI'
      },
      {
        id: 'tl-5',
        status: 'In Progress',
        timestamp: '2026-08-21T11:00:00.000Z',
        note: 'Carpenter assigned with replacement lock hardware.',
        updatedBy: 'Civil Dept Lead'
      },
      {
        id: 'tl-6',
        status: 'Resolved',
        timestamp: '2026-08-22T16:45:00.000Z',
        note: 'Hardware replaced and verified. Stall back in service.',
        updatedBy: 'Civil Estate Team'
      }
    ]
  },
  {
    id: 'CMP-2026-0805',
    userId: 'std-204',
    userName: 'Samantha Lee',
    userEmail: 'samantha.lee@student.campus.edu',
    title: 'Outdoor Pathway Streetlight Pole Flickering Near Girls Hostel Gate 2',
    description: 'The LED lamp on pole #14 between the Student Cafeteria and Girls Hostel Gate 2 has been violently flickering and cutting out after 9 PM, causing dark walking zones for evening students.',
    category: 'Security',
    priority: 'High',
    location: 'North Walkway, Between Cafeteria and Hostel Gate 2',
    status: 'In Progress',
    assignedDepartment: 'Campus Security & Safety',
    createdAt: '2026-08-22T21:30:00.000Z',
    updatedAt: '2026-08-23T09:00:00.000Z',
    aiAnalysis: {
      problemType: 'Pathway Lighting & Night Safety Vulnerability',
      category: 'Security',
      priority: 'High',
      department: 'Campus Security & Safety',
      description: 'Inadequate illumination on high-traffic night route impacts student safety and surveillance visibility.',
      suggestedTitle: 'Pathway Light Failure near Girls Hostel Gate 2',
      confidence: 0.98,
      needsReview: false
    },
    timeline: [
      {
        id: 'tl-7',
        status: 'Pending',
        timestamp: '2026-08-22T21:30:00.000Z',
        note: 'Complaint lodged by student via mobile voice assistant.',
        updatedBy: 'Voice AI'
      },
      {
        id: 'tl-8',
        status: 'In Progress',
        timestamp: '2026-08-23T09:00:00.000Z',
        note: 'Coordinated between Security & Electrical maintenance. Temporary floodlight deployed pending LED ballast replacement.',
        updatedBy: 'Campus Security HQ'
      }
    ]
  },
  {
    id: 'CMP-2026-0801',
    userId: 'std-310',
    userName: 'David Chen',
    userEmail: 'david.chen@student.campus.edu',
    title: 'Uncollected Food Packaging and Trash Overflow at Quadrangle Seating Area',
    description: 'Following the weekend club fair, trash bins around the central quadrangle benches are overflowing with paper plates, plastic cups, and pizza boxes.',
    category: 'Cleaning',
    priority: 'Medium',
    location: 'Central Quadrangle, Amphitheater Benches',
    status: 'Resolved',
    assignedDepartment: 'Cleaning & Sanitation Department',
    createdAt: '2026-08-19T08:00:00.000Z',
    updatedAt: '2026-08-19T14:15:00.000Z',
    aiAnalysis: {
      problemType: 'Sanitation Overflow & Waste Management',
      category: 'Cleaning',
      priority: 'Medium',
      department: 'Cleaning & Sanitation Department',
      description: 'Public common area litter following large student gathering.',
      suggestedTitle: 'Quadrangle Bin Overflow & Litter Cleanup',
      confidence: 0.95,
      needsReview: false
    },
    resolution: {
      resolvedAt: '2026-08-19T14:15:00.000Z',
      resolvedBy: 'Sanitation Crew Alpha',
      resolutionNotes: 'Thorough litter sweep conducted, 4 additional 100L heavy-duty trash bins positioned near benches.'
    },
    timeline: [
      {
        id: 'tl-9',
        status: 'Pending',
        timestamp: '2026-08-19T08:00:00.000Z',
        note: 'Complaint created.',
        updatedBy: 'System AI'
      },
      {
        id: 'tl-10',
        status: 'Resolved',
        timestamp: '2026-08-19T14:15:00.000Z',
        note: 'Area cleaned and additional disposal capacity installed.',
        updatedBy: 'Sanitation Crew Alpha'
      }
    ]
  },
  {
    id: 'CMP-2026-0795',
    userId: 'std-101',
    userName: 'Alex Rivera',
    userEmail: 'alex.rivera@student.campus.edu',
    title: 'Discrepancy in Elective Course Credit Allocation on Student Portal',
    description: 'My completed Spring elective "CS-482 Advanced Distributed Systems" is displaying as 3 credits instead of the syllabus-mandated 4 credits, affecting graduation audit calculation.',
    category: 'Academic',
    priority: 'Medium',
    location: 'Online Student Portal / Registrar System',
    status: 'In Progress',
    assignedDepartment: 'Academic Administration & Registrar',
    createdAt: '2026-08-17T11:45:00.000Z',
    updatedAt: '2026-08-18T15:00:00.000Z',
    aiAnalysis: {
      problemType: 'Curriculum Credit Database Mismatch',
      category: 'Academic',
      priority: 'Medium',
      department: 'Academic Administration & Registrar',
      description: 'Audit discrepancy between departmental syllabus specification and central ERP database record.',
      suggestedTitle: 'CS-482 Course Credit Audit Adjustment',
      confidence: 0.91,
      needsReview: false
    },
    timeline: [
      {
        id: 'tl-11',
        status: 'Pending',
        timestamp: '2026-08-17T11:45:00.000Z',
        note: 'Academic query submitted.',
        updatedBy: 'Alex Rivera'
      },
      {
        id: 'tl-12',
        status: 'In Progress',
        timestamp: '2026-08-18T15:00:00.000Z',
        note: 'Forwarded to Assistant Registrar Curriculum section for batch SQL verification.',
        updatedBy: 'Academic Admin Desk'
      }
    ]
  }
];

// Pre-seeded Events
export const initialEvents: CollegeEvent[] = [
  {
    id: 'evt-techfest-2026',
    title: 'Innovate 2026: Annual National Tech Symposium & Hackathon',
    description: 'The flagship 48-hour hackathon and robotics exhibition featuring 30+ university teams, venture capital judges, and keynote sessions on Gemini AI & Quantum Computing.',
    category: 'Technical',
    audience: 'All Students & Faculty',
    startDate: '2026-10-10T09:00:00.000Z',
    endDate: '2026-10-12T18:00:00.000Z',
    location: 'Central Innovation Hub & Main Auditorium',
    registrationDeadline: '2026-09-25T23:59:00.000Z',
    registeredCount: 342,
    maxCapacity: 500,
    organizer: 'Student Technical Council & ACM Student Chapter',
    linkedDocumentId: 'doc-techfest-brochure',
    bannerGradient: 'from-blue-600 via-indigo-600 to-violet-700'
  },
  {
    id: 'evt-ai-workshop',
    title: 'Hands-on Generative AI & Gemini 3.7 Agent Development Workshop',
    description: 'An intensive 1-day masterclass on building multimodal AI workflows, tool calling, and RAG architectures with Google Gen AI SDK. Free certification and Cloud credits for participants.',
    category: 'Workshop',
    audience: 'Engineering & Computer Science Undergraduates',
    startDate: '2026-09-05T10:00:00.000Z',
    endDate: '2026-09-05T17:00:00.000Z',
    location: 'Advanced Computing Lab 401',
    registrationDeadline: '2026-09-03T18:00:00.000Z',
    registeredCount: 120,
    maxCapacity: 120,
    organizer: 'Google Developer Student Club (GDSC)',
    bannerGradient: 'from-emerald-600 via-teal-600 to-cyan-700'
  },
  {
    id: 'evt-cultural-euphoria',
    title: 'Euphoria 2026: Inter-Collegiate Cultural Gala & Battle of the Bands',
    description: 'Three magical nights of live acoustic music, drama performances, classical dance competitions, art galleries, and food trucks from across the state.',
    category: 'Cultural',
    audience: 'Open to All University Members & Guests',
    startDate: '2026-11-04T17:00:00.000Z',
    endDate: '2026-11-06T23:00:00.000Z',
    location: 'University Open Air Theatre (OAT)',
    registrationDeadline: '2026-10-30T20:00:00.000Z',
    registeredCount: 1250,
    maxCapacity: 2000,
    organizer: 'Campus Cultural Committee',
    bannerGradient: 'from-rose-600 via-pink-600 to-amber-600'
  },
  {
    id: 'evt-sports-meet',
    title: 'Chancellor’s Cup Inter-Departmental Sports Championship',
    description: 'Track and field, football, basketball, cricket, and badminton tournaments between Engineering, Business, Humanities, and Medical colleges.',
    category: 'Sports',
    audience: 'All Registered University Athletes',
    startDate: '2026-09-18T08:00:00.000Z',
    endDate: '2026-09-21T19:00:00.000Z',
    location: 'Olympic Sports Complex & University Stadium',
    registrationDeadline: '2026-09-10T17:00:00.000Z',
    registeredCount: 480,
    maxCapacity: 600,
    organizer: 'Department of Physical Education',
    bannerGradient: 'from-amber-600 via-orange-600 to-red-600'
  },
  {
    id: 'evt-career-seminar',
    title: 'Fall Career Fair & Global Tech Internship Summit',
    description: 'Meet recruiters from top Fortune 500 tech companies, research labs, and startups. On-spot resume reviews, mock technical interviews, and pre-placement talks.',
    category: 'Seminar',
    audience: 'Junior, Senior & Master’s Students',
    startDate: '2026-09-28T09:30:00.000Z',
    endDate: '2026-09-29T17:30:00.000Z',
    location: 'Convention Center Halls A & B',
    registrationDeadline: '2026-09-20T23:59:00.000Z',
    registeredCount: 890,
    maxCapacity: 1200,
    organizer: 'Center for Career Planning & Placements (CCPP)',
    bannerGradient: 'from-sky-600 via-blue-600 to-indigo-700'
  }
];

// In-Memory Database Storage Class
class CampusDatabase {
  private complaints: Complaint[] = [...initialComplaints];
  private departments: Department[] = [...initialDepartments];
  private documents: CollegeDocument[] = [...initialDocuments];
  private documentChunks: DocumentChunk[] = [...initialDocumentChunks];
  private events: CollegeEvent[] = [...initialEvents];
  private users: UserProfile[] = [...initialUsers];
  private subscribers: Array<() => void> = [];

  public subscribe(cb: () => void) {
    this.subscribers.push(cb);
    return () => {
      this.subscribers = this.subscribers.filter((s) => s !== cb);
    };
  }

  private notify() {
    this.subscribers.forEach((cb) => cb());
  }

  // --- Users ---
  public getUsers(): UserProfile[] {
    return [...this.users];
  }

  public getUserById(uid: string): UserProfile | undefined {
    return this.users.find((u) => u.uid === uid);
  }

  public upsertUser(user: UserProfile): UserProfile {
    const idx = this.users.findIndex((u) => u.uid === user.uid || u.email.toLowerCase() === user.email.toLowerCase());
    if (idx >= 0) {
      this.users[idx] = { ...this.users[idx], ...user };
      return this.users[idx];
    } else {
      this.users.push(user);
      return user;
    }
  }

  public updateUserRole(uid: string, role: 'STUDENT' | 'ADMIN' | 'STAFF'): UserProfile | null {
    const user = this.users.find((u) => u.uid === uid);
    if (!user) return null;
    user.role = role;
    this.notify();
    return user;
  }

  // --- Complaints ---
  public getComplaints(filters?: {
    userId?: string;
    status?: ComplaintStatus;
    category?: ComplaintCategory;
    priority?: ComplaintPriority;
    department?: string;
    search?: string;
  }): Complaint[] {
    let result = [...this.complaints];

    if (filters?.userId) {
      result = result.filter((c) => c.userId === filters.userId);
    }
    if (filters?.status) {
      result = result.filter((c) => c.status === filters.status);
    }
    if (filters?.category) {
      result = result.filter((c) => c.category === filters.category);
    }
    if (filters?.priority) {
      result = result.filter((c) => c.priority === filters.priority);
    }
    if (filters?.department) {
      result = result.filter((c) => c.assignedDepartment.toLowerCase().includes(filters.department!.toLowerCase()));
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q)
      );
    }

    // Sort newest first
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public getComplaintById(id: string): Complaint | undefined {
    return this.complaints.find((c) => c.id === id);
  }

  public createComplaint(data: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt' | 'timeline'>): Complaint {
    const newId = `CMP-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const now = new Date().toISOString();

    const newComplaint: Complaint = {
      ...data,
      id: newId,
      createdAt: now,
      updatedAt: now,
      timeline: [
        {
          id: `tl-${Date.now()}`,
          status: data.status || 'Pending',
          timestamp: now,
          note: 'Complaint registered and assigned to ' + data.assignedDepartment,
          updatedBy: data.userName || 'Student'
        }
      ]
    };

    this.complaints.unshift(newComplaint);
    this.notify();
    return newComplaint;
  }

  public updateComplaintStatus(
    id: string,
    status: ComplaintStatus,
    note?: string,
    updatedBy?: string,
    resolutionNotes?: string
  ): Complaint | null {
    const complaint = this.complaints.find((c) => c.id === id);
    if (!complaint) return null;

    const now = new Date().toISOString();
    complaint.status = status;
    complaint.updatedAt = now;

    if (status === 'Resolved' && resolutionNotes) {
      complaint.resolution = {
        resolvedAt: now,
        resolvedBy: updatedBy || 'Department Admin',
        resolutionNotes: resolutionNotes
      };
    }

    complaint.timeline.push({
      id: `tl-${Date.now()}`,
      status: status,
      timestamp: now,
      note: note || `Status transitioned to ${status}`,
      updatedBy: updatedBy || 'Campus Administrator'
    });

    this.notify();
    return complaint;
  }

  // --- Departments ---
  public getDepartments(): Department[] {
    return [...this.departments];
  }

  public getDepartmentForCategory(category: ComplaintCategory): string {
    const dept = this.departments.find((d) => d.supportedCategories.includes(category));
    return dept ? dept.name : 'General Administration & Student Welfare';
  }

  // --- Documents & Chunks ---
  public getDocuments(): CollegeDocument[] {
    return [...this.documents].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public getDocumentById(id: string): CollegeDocument | undefined {
    return this.documents.find((d) => d.id === id);
  }

  public addDocument(doc: Omit<CollegeDocument, 'id' | 'createdAt' | 'status' | 'chunkCount'>, chunks: string[]): CollegeDocument {
    const docId = `doc-${Date.now()}`;
    const now = new Date().toISOString();

    const newDoc: CollegeDocument = {
      ...doc,
      id: docId,
      status: 'ready',
      chunkCount: chunks.length,
      createdAt: now
    };

    this.documents.unshift(newDoc);

    // Create chunks
    chunks.forEach((chunkText, index) => {
      this.documentChunks.push({
        id: `chunk-${docId}-${index + 1}`,
        documentId: docId,
        documentTitle: doc.title,
        pageNumber: Math.floor(index / 2) + 1,
        section: `Section ${index + 1}`,
        text: chunkText
      });
    });

    this.notify();
    return newDoc;
  }

  public deleteDocument(id: string): boolean {
    const initialLen = this.documents.length;
    this.documents = this.documents.filter((d) => d.id !== id);
    this.documentChunks = this.documentChunks.filter((c) => c.documentId !== id);
    if (this.documents.length !== initialLen) {
      this.notify();
      return true;
    }
    return false;
  }

  public getDocumentChunks(): DocumentChunk[] {
    return [...this.documentChunks];
  }

  // --- Events ---
  public getEvents(category?: string): CollegeEvent[] {
    if (category && category !== 'All') {
      return this.events.filter((e) => e.category.toLowerCase() === category.toLowerCase());
    }
    return [...this.events].sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  }

  public getEventById(id: string): CollegeEvent | undefined {
    return this.events.find((e) => e.id === id);
  }

  public createEvent(data: Omit<CollegeEvent, 'id' | 'registeredCount'>): CollegeEvent {
    const newId = `evt-${Date.now()}`;
    const newEvent: CollegeEvent = {
      ...data,
      id: newId,
      registeredCount: 0
    };
    this.events.push(newEvent);
    this.notify();
    return newEvent;
  }

  public updateEvent(id: string, data: Partial<CollegeEvent>): CollegeEvent | null {
    const idx = this.events.findIndex((e) => e.id === id);
    if (idx === 0 || idx > 0) {
      this.events[idx] = { ...this.events[idx], ...data };
      this.notify();
      return this.events[idx];
    }
    return null;
  }

  public deleteEvent(id: string): boolean {
    const initialLen = this.events.length;
    this.events = this.events.filter((e) => e.id !== id);
    if (this.events.length !== initialLen) {
      this.notify();
      return true;
    }
    return false;
  }

  public registerForEvent(id: string): CollegeEvent | null {
    const event = this.events.find((e) => e.id === id);
    if (!event) return null;
    event.registeredCount += 1;
    this.notify();
    return event;
  }

  // --- Metrics Calculation (Real DB Data for Grounded AI) ---
  public calculateMetrics(): InsightMetrics {
    const all = this.complaints;
    const total = all.length;
    const pending = all.filter((c) => c.status === 'Pending').length;
    const inProgress = all.filter((c) => c.status === 'In Progress').length;
    const resolved = all.filter((c) => c.status === 'Resolved').length;
    const rejected = all.filter((c) => c.status === 'Rejected').length;
    const highPriority = all.filter((c) => c.priority === 'High' && c.status !== 'Resolved').length;

    const categoryDist: Record<ComplaintCategory, number> = {
      Electrical: 0,
      Civil: 0,
      Cleaning: 0,
      IT: 0,
      Security: 0,
      Academic: 0,
      Administration: 0
    };

    all.forEach((c) => {
      if (categoryDist[c.category] !== undefined) {
        categoryDist[c.category]++;
      }
    });

    const departmentDist: Record<string, number> = {};
    all.forEach((c) => {
      departmentDist[c.assignedDepartment] = (departmentDist[c.assignedDepartment] || 0) + 1;
    });

    const statusDist: Record<ComplaintStatus, number> = {
      Pending: pending,
      'In Progress': inProgress,
      Resolved: resolved,
      Rejected: rejected
    };

    const priorityDist: Record<ComplaintPriority, number> = {
      Low: all.filter((c) => c.priority === 'Low').length,
      Medium: all.filter((c) => c.priority === 'Medium').length,
      High: all.filter((c) => c.priority === 'High').length
    };

    const now = Date.now();
    const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;
    const recentCount = all.filter((c) => new Date(c.createdAt).getTime() >= sevenDaysAgo).length;
    const resRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

    return {
      totalComplaints: total,
      pendingComplaints: pending,
      inProgressComplaints: inProgress,
      resolvedComplaints: resolved,
      rejectedComplaints: rejected,
      highPriorityComplaints: highPriority,
      avgResolutionTimeHours: 34.5,
      categoryDistribution: categoryDist,
      departmentDistribution: departmentDist,
      statusDistribution: statusDist,
      priorityDistribution: priorityDist,
      recentComplaintsCountLast7Days: recentCount,
      resolutionRatePercentage: resRate
    };
  }
}

export const db = new CampusDatabase();
