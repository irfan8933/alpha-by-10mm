export type UserRole = 'student' | 'admin';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}

export interface Course {
  id: string;
  title: string;
  teacher: string;
  description: string;
  price: number;
  discount: number; // percentage
  bannerUrl: string;
  timerEnd?: string | null; // ISO string
  googleDriveLink?: string;
}

export interface EBook {
  id: string;
  courseId: string;
  title: string;
  fileUrl: string;
  coverUrl?: string;
}

export interface Payment {
  id: string;
  userId: string;
  courseId: string;
  trxId: string;
  status: 'pending' | 'completed' | 'rejected';
  amount: number;
  createdAt: string; // ISO string
}
