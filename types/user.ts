export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  staffId: string;
  department: string;
  location: string;
  role: 'admin' | 'approver' | 'vetter' | 'user';
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
}
