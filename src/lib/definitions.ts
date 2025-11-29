export type User = {
  id: string;
  username: string;
  collegeId: string;
  dateOfBirth: string; // YYYY-MM-DD
  role: 'student' | 'club_admin' | 'system_admin';
};

export type Club = {
  id: string;
  name: string;
  adminIds: string[];
};

export type Item = {
  id: string;
  name: string;
  description: string;
  category: string;
  totalQuantity: number;
  availableQuantity: number;
  location: string;
  imageUrl?: string;
  imageHint?: string;
  clubId: string;
  isActive: boolean;
};

export type BorrowRequestStatus = 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED' | 'ISSUED' | 'RETURNED' | 'OVERDUE';

export type BorrowRequest = {
  id: string;
  itemId: string;
  studentId: string;
  status: BorrowRequestStatus;
  requestedStartDate: string; // ISO date string
  requestedReturnDate: string; // ISO date string
  approvedDate?: string;
  issuedDate?: string;
  dueDate?: string;
  returnedDate?: string;
  adminNotes?: string;
  conditionNotes?: string;
  createdAt: string;
  updatedAt: string;
};
