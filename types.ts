export type Role = 'Officer' | 'Member';
export type ResponderClass = 'Support' | 'R1' | 'R2' | 'R3';
export type MemberStatus = 'Active' | 'Inactive' | 'Removal Pending';
export type PointCategory = 'GMs' | 'MR' | 'Social' | 'Medical Events';

export interface MemberPoints {
  gms: number;
  mr: number;
  social: number;
  medical: number;
}

export interface Member {
  id: string;
  eid: string;
  email: string;
  profilePictureUrl?: string;
  firstName: string;
  lastName: string;
  role: Role;
  responderClass: ResponderClass;
  status: MemberStatus;
  graduationDate: string; // YYYY-MM-DD
  points: MemberPoints;
  meetingsMissed: number;
  documentedConflict: boolean;
}

export interface Compliance {
  memberId: string;
  // Medical
  fluVaccineDate: string | null;
  covidVaccineDate: string | null;
  tbTestDate: string | null;
  mmrVaccineDate: string | null;
  hepBVaccineDate: string | null;
  tdapVaccineDate: string | null;

  // Certifications
  emtLicenseExpiry: string | null;
  cprExpiry: string | null;

  // FEMA
  fema100Completed: boolean;
  fema200Completed: boolean;
  fema700Completed: boolean;
  fema230Completed: boolean;
}

export interface Event {
  id: string;
  name: string;
  description?: string;
  notes?: string;
  date: string;
  eventType: 'Internal' | 'External' | 'PHE Workshop';
  acuityTier: 'High' | 'Low';
  status: 'Draft' | 'Active' | 'Staffed' | 'Completed';
  requiredR3s: number;
}

export interface SupplyCheckout {
  id: string;
  memberId: string;
  itemType: 'Medical Bag' | 'Uniform Shirt' | 'Training Bag' | 'Other';
  description?: string;
  checkoutDate: string;
  expectedReturnDate: string | null;
  actualReturnDate: string | null;
  status: 'Checked Out' | 'Returned' | 'Overdue';
}

export interface TrainingModule {
  id: string;
  title: string;
  description: string;
  type: 'Hazmat' | 'Event Specific' | 'Rubric' | 'General';
  isRequiredForEvents: boolean;
  link?: string;
}

export interface UserTraining {
  id: string;
  memberId: string;
  moduleId: string;
  status: 'Pending' | 'Completed';
  assignedBy?: string;
  assignedDate: string;
  completedDate?: string;
}

export interface EventDebrief {
  id: string;
  eventId: string;
  memberId: string;
  wentWell: string;
  learned: string;
  couldBeBetter: string;
  submittedAt: string;
}

export interface EventStaffing {
  eventId: string;
  memberId: string;
  responderClassAtTime: ResponderClass;
  status?: 'Active' | 'Standby' | 'Attended' | 'No-Show' | 'Absent';
}

export interface PointTransaction {
  id: string;
  memberId: string;
  amount: number;
  category: PointCategory;
  reason: string;
  date: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'Oxygen' | 'Bag' | 'Meds' | 'Trauma';
  oxygenPsi?: number;
  lastChecked: string;
  checkedBy: string;
}

export interface PendingCredential {
  id: string;
  memberId: string;
  documentType: string;
  issueDate: string;
  expirationDate: string | null;
  status: 'Pending' | 'Approved' | 'Rejected';
  uploadedAt: string;
}

export interface IncidentAuditTrailEntry {
  timestamp: string;
  action: string;
  performedBy: string;
}

export interface IncidentReport {
  id: string;
  category: 'violation' | 'grievance' | 'damage' | 'exposure' | 'other';
  dateOfIncident: string;
  involvedPersonnel: string;
  narrative: string;
  status: 'Pending Review' | 'Under Investigation' | 'Resolved';
  submittedAt: string;
  authorId: string;
  auditTrail?: IncidentAuditTrailEntry[];
}

export interface GearDeficiency {
  id: string;
  itemCategory: 'Oxygen' | 'Bag' | 'Meds' | 'Trauma' | 'Other';
  description: string;
  reportedBy: string; // memberId
  reportedAt: string;
  status: 'Unresolved' | 'Fix In Progress' | 'Resolved';
}

export interface PCR {
  id: string;
  patientId: string; // Hashed or UUID for anonymity at this layer
  eventId: string;
  authorId: string;
  encryptedData: string; // PHI encrypted at rest
  status: 'Draft' | 'Submitted' | 'Reviewed';
  submittedAt: string | null;
}
