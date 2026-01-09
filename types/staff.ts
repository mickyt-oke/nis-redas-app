export interface Staff {
  id: string;
  staffId: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female';
  maritalStatus: 'single' | 'married' | 'divorced' | 'widowed';
  nationality: string;
  stateOfOrigin: string;
  localGovernment: string;
  address: string;
  nextOfKin: {
    name: string;
    relationship: string;
    phone: string;
    address: string;
  };
  
  // Service Information
  rank: string;
  gradeLevel: string;
  dateOfEnlistment: string;
  yearsOfService: number;
  currentPosting: {
    command: string;
    zone: string;
    department: string;
    position: string;
    datePosted: string;
  };
  previousPostings: Array<{
    command: string;
    zone: string;
    department: string;
    position: string;
    dateFrom: string;
    dateTo: string;
  }>;
  
  // Performance & Status
  disposition: 'active' | 'on-leave' | 'suspended' | 'retired' | 'transferred';
  performanceRating: 'excellent' | 'very-good' | 'good' | 'fair' | 'poor';
  lastAppraisal: string;
  disciplinaryRecords: Array<{
    date: string;
    offense: string;
    punishment: string;
    status: 'active' | 'cleared';
  }>;
  
  // Leave Information
  annualLeaveBalance: number;
  sickLeaveBalance: number;
  maternityLeaveBalance?: number;
  
  // System Information
  userCategory: 'command' | 'zone' | 'headquarters';
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
  profilePhoto?: string;
}

export interface LeaveApplication {
  id: string;
  staffId: string;
  staffName: string;
  leaveType: 'annual' | 'sick' | 'maternity' | 'paternity' | 'compassionate' | 'study' | 'special';
  startDate: string;
  endDate: string;
  duration: number;
  reason: string;
  reliefOfficer?: string;
  contactAddress: string;
  contactPhone: string;
  
  // Workflow
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  submittedAt: string;
  approvalWorkflow: Array<{
    level: number;
    approverRole: string;
    approverId?: string;
    approverName?: string;
    status: 'pending' | 'approved' | 'rejected';
    comments?: string;
    actionDate?: string;
  }>;
  
  // Documents
  attachments: Array<{
    name: string;
    url: string;
    type: string;
  }>;
}

export interface PerformanceRecord {
  id: string;
  staffId: string;
  period: string;
  rating: 'excellent' | 'very-good' | 'good' | 'fair' | 'poor';
  objectives: Array<{
    objective: string;
    target: string;
    achievement: string;
    score: number;
  }>;
  strengths: string[];
  areasForImprovement: string[];
  trainingNeeds: string[];
  overallScore: number;
  supervisorComments: string;
  staffComments?: string;
  reviewerId: string;
  reviewerName: string;
  reviewDate: string;
  status: 'draft' | 'submitted' | 'approved';
}

export type AdminRole = 'vetting-admin' | 'supervisor' | 'super-admin';

export interface WorkflowItem {
  id: string;
  type: 'leave-application' | 'performance-review' | 'posting-request' | 'disciplinary-action';
  title: string;
  description: string;
  submittedBy: string;
  submittedAt: string;
  currentLevel: number;
  totalLevels: number;
  status: 'pending' | 'in-progress' | 'approved' | 'rejected';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: string;
  assignedTo?: string;
  relatedId: string;
}
