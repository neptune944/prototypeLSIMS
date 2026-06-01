import type { PointTransaction, IncidentReport } from './types';

export const mockMembers = [
  {
    id: 'm1',
    eid: 'eid123456',
    email: 'jane.doe@utexas.edu',
    profilePictureUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
    firstName: 'Jane',
    lastName: 'Doe',
    role: 'Officer',
    responderClass: 'R3',
    status: 'Active',
    graduationDate: '2026-05-15',
    points: { gms: 4, mr: 2, social: 1, medical: 8 },
    meetingsMissed: 0,
    documentedConflict: false,
  },
  {
    id: 'm2',
    eid: 'eid654321',
    email: 'john.smith@utexas.edu',
    profilePictureUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    firstName: 'John',
    lastName: 'Smith',
    role: 'Member',
    responderClass: 'R2',
    status: 'Active',
    graduationDate: '2027-05-15',
    points: { gms: 2, mr: 0, social: 3, medical: 0 },
    meetingsMissed: 1,
    documentedConflict: false,
  },
  {
    id: 'm3',
    eid: 'eid987654',
    email: 'alice.johnson@utexas.edu',
    profilePictureUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    firstName: 'Alice',
    lastName: 'Johnson',
    role: 'Member',
    responderClass: 'R1',
    status: 'Active',
    graduationDate: '2025-12-15',
    points: { gms: 2, mr: 0, social: 1, medical: -5 },
    meetingsMissed: 6,
    documentedConflict: true, // Saved from automatic Drop
  },
  {
    id: 'm4',
    eid: 'eid111222',
    email: 'bob.brown@utexas.edu',
    profilePictureUrl: '',
    firstName: 'Bob',
    lastName: 'Brown',
    role: 'Member',
    responderClass: 'R3',
    status: 'Inactive', // Flagged due to 4-event rule simulated
    graduationDate: '2026-05-15',
    points: { gms: 0, mr: 0, social: 0, medical: 0 },
    meetingsMissed: 7,
    documentedConflict: false,
  }
];

export const mockPointLedger: PointTransaction[] = [
  { id: 'pt1', memberId: 'm1', amount: 2, category: 'GMs', reason: 'General Meeting Attendance', date: '2026-09-01T18:00:00Z' },
  { id: 'pt2', memberId: 'm1', amount: 5, category: 'Medical Events', reason: 'Shift Completed: UT Football vs. OU', date: '2026-10-10T18:00:00Z' },
  { id: 'pt3', memberId: 'm2', amount: 2, category: 'GMs', reason: 'General Meeting Attendance', date: '2026-09-01T18:00:00Z' },
  { id: 'pt4', memberId: 'm3', amount: 2, category: 'GMs', reason: 'General Meeting Attendance', date: '2026-09-01T18:00:00Z' },
  { id: 'pt5', memberId: 'm3', amount: -5, category: 'Medical Events', reason: 'Late Shift Cancellation: ACL Fest', date: '2026-10-02T10:00:00Z' },
];

export const mockCompliance = [
  {
    memberId: 'm1',
    emtLicenseExpiry: '2027-08-01',
    cprExpiry: '2026-02-15',
    fluVaccineDate: '2025-10-01',
    covidVaccineDate: '2023-01-01',
    tbTestDate: '2025-05-01',
    mmrVaccineDate: '2020-01-01',
    hepBVaccineDate: '2020-01-01',
    tdapVaccineDate: '2022-01-01',
    fema100Completed: true,
    fema200Completed: true,
    fema700Completed: true,
    fema230Completed: true,
  },
  {
    memberId: 'm2',
    emtLicenseExpiry: new Date(new Date().setDate(new Date().getDate() + 15)).toISOString().split('T')[0], // Expiring in 15 days (Yellow)
    cprExpiry: '2026-09-01',
    fluVaccineDate: '2025-10-01',
    covidVaccineDate: '2023-01-01',
    tbTestDate: '2025-05-01',
    mmrVaccineDate: '2020-01-01',
    hepBVaccineDate: '2020-01-01',
    tdapVaccineDate: '2022-01-01',
    fema100Completed: true,
    fema200Completed: true,
    fema700Completed: true,
    fema230Completed: false, // R2 missing FEMA 230 is fine, but R3 missing it is bad
  },
  {
    memberId: 'm3',
    emtLicenseExpiry: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString().split('T')[0], // Expired 5 days ago (Red)
    cprExpiry: '2025-12-01',
    fluVaccineDate: '2025-10-01',
    covidVaccineDate: null,
    tbTestDate: '2025-05-01',
    mmrVaccineDate: '2020-01-01',
    hepBVaccineDate: '2020-01-01',
    tdapVaccineDate: '2022-01-01',
    fema100Completed: true,
    fema200Completed: false, // R1 missing FEMA 200/700
    fema700Completed: false,
    fema230Completed: false,
  }
];

export const mockEvents = [
  {
    id: 'e1',
    name: 'UT Football Game vs. OU',
    date: '2026-10-10T12:00:00Z',
    eventType: 'Internal',
    description: 'Provide medical stand-by for UT Football Game vs. OU. Expect high acuity cases due to heat and large crowds.',
    acuityTier: 'High',
    status: 'Staffed', // Requires R3
    requiredR3s: 2,
    staffCount: 12,
    r3Count: 2
  },
  {
    id: 'e2',
    name: 'Austin Marathon First Aid',
    date: '2026-11-15T06:00:00Z',
    eventType: 'External',
    description: 'Provide first aid stations along the Austin Marathon route.',
    acuityTier: 'Low',
    status: 'Draft', 
    requiredR3s: 1,
    staffCount: 5,
    r3Count: 0 // Cannot be marked Staffed/Active yet due to R3 rule
  },
  {
    id: 'e3',
    name: 'CPR / AED PHE Workshop',
    date: '2026-06-15T14:00:00Z',
    description: 'Public Health Education Workshop on compression-only CPR and AED usage for the community.',
    eventType: 'PHE Workshop',
    acuityTier: 'Low',
    status: 'Active', 
    requiredR3s: 0,
    staffCount: 2,
    r3Count: 0
  }
];

export const mockPendingCredentials = [
  {
    id: 'pc1',
    memberId: 'm2',
    documentType: 'Texas DSHS EMT License',
    issueDate: '2024-05-15',
    expirationDate: '2028-05-15',
    status: 'Pending',
    uploadedAt: '2026-04-20T10:00:00Z'
  },
  {
    id: 'pc2',
    memberId: 'm3',
    documentType: 'AHA Healthcare Provider CPR',
    issueDate: '2026-04-10',
    expirationDate: '2028-04-10',
    status: 'Pending',
    uploadedAt: '2026-04-21T08:30:00Z'
  }
];


export const mockIncidentReports: IncidentReport[] = [
  {
    id: 'inc1',
    category: 'violation',
    dateOfIncident: '2026-04-15T14:30:00Z',
    involvedPersonnel: 'jdoe123',
    narrative: 'Member failed to properly document patient refusal in the PCR for the UT Football game.',
    status: 'Pending Review',
    submittedAt: '2026-04-16T09:00:00Z',
    authorId: 'm1',
    auditTrail: [
      { timestamp: '2026-04-16T09:00:00Z', action: 'Report Submitted', performedBy: 'System' }
    ]
  },
  {
    id: 'inc2',
    category: 'exposure',
    dateOfIncident: '2026-04-18T22:15:00Z',
    involvedPersonnel: '',
    narrative: 'Needlestick injury occurred during shift while discarding sharp.',
    status: 'Under Investigation',
    submittedAt: '2026-04-19T08:00:00Z',
    authorId: 'm2',
    auditTrail: [
      { timestamp: '2026-04-19T08:00:00Z', action: 'Report Submitted', performedBy: 'System' },
      { timestamp: '2026-04-20T10:30:00Z', action: 'Status updated to: Under Investigation', performedBy: 'Officer (Current User)' }
    ]
  }
];

export const mockGearDeficiencies: any[] = [
  {
    id: 'gd1',
    itemCategory: 'Oxygen',
    description: 'D-Cylinder oxygen pressure is below 500 PSI and needs replacement.',
    reportedBy: 'm3',
    reportedAt: '2026-04-20T17:45:00Z',
    status: 'Unresolved'
  },
  {
    id: 'gd2',
    itemCategory: 'Trauma',
    description: 'Missing 2x tourniquets from the primary trauma bag.',
    reportedBy: 'm2',
    reportedAt: '2026-04-22T08:15:00Z',
    status: 'Fix In Progress'
  }
];

export const mockPCRs: any[] = [
  {
    id: 'pcr1',
    patientId: 'PAT-8372-A',
    eventId: 'e1',
    authorId: 'm1',
    encryptedData: 'ENCRYPTED_PAYLOAD_3029482039',
    status: 'Submitted',
    submittedAt: '2026-10-11T08:15:00Z',
    chiefComplaint: 'Dehydration',
    patientAge: 21
  },
  {
    id: 'pcr2',
    patientId: 'PAT-4021-B',
    eventId: 'e2',
    authorId: 'm2',
    encryptedData: 'ENCRYPTED_PAYLOAD_9013284013',
    status: 'Reviewed',
    submittedAt: '2026-11-15T18:45:00Z',
    chiefComplaint: 'Ankle Sprain',
    patientAge: 35
  }
];

export const mockSupplyCheckouts = [
  {
    id: 's1',
    memberId: 'm1',
    itemType: 'Medical Bag' as const,
    description: 'Bag #4',
    checkoutDate: '2026-05-01T10:00:00Z',
    expectedReturnDate: '2026-05-08T10:00:00Z',
    actualReturnDate: null,
    status: 'Overdue' as const,
  },
  {
    id: 's2',
    memberId: 'm2',
    itemType: 'Uniform Shirt' as const,
    description: 'Size M',
    checkoutDate: '2026-05-10T14:00:00Z',
    expectedReturnDate: '2026-06-10T14:00:00Z',
    actualReturnDate: null,
    status: 'Checked Out' as const,
  }
];

export const mockTrainingModules = [
  {
    id: 't1',
    title: 'Hazmat Awareness',
    description: 'Required hazmat training for high-acuity events.',
    type: 'Hazmat' as const,
    isRequiredForEvents: true,
  },
  {
    id: 't2',
    title: 'Marathon Operations',
    description: 'Event specific training for the marathon route.',
    type: 'Event Specific' as const,
    isRequiredForEvents: false,
  }
];

export const mockUserTrainings = [
  {
    id: 'ut1',
    memberId: 'm1',
    moduleId: 't1',
    status: 'Completed' as const,
    assignedDate: '2026-01-01T00:00:00Z',
    completedDate: '2026-01-05T00:00:00Z',
  },
  {
    id: 'ut2',
    memberId: 'm2',
    moduleId: 't1',
    status: 'Pending' as const,
    assignedBy: 'm1',
    assignedDate: '2026-05-10T00:00:00Z',
  }
];

export const mockEventDebriefs = [];
