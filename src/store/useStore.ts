import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Course, EBook, Payment, User } from '../types';

interface AppState {
  currentUser: User | null;
  users: User[];
  courses: Course[];
  ebooks: EBook[];
  payments: Payment[];
  
  setCurrentUser: (user: User | null) => void;
  addUser: (user: User) => void;
  
  updateCourse: (course: Course) => void;
  addCourse: (course: Course) => void;
  
  addPayment: (payment: Payment) => void;
  updatePaymentStatus: (paymentId: string, status: 'completed' | 'rejected') => void;
  
  addEbook: (ebook: EBook) => void;
  removeEbook: (ebookId: string) => void;
}

const defaultCourse: Course = {
  id: 'course-1',
  title: 'English Master Vocabulary',
  teacher: 'Redwan Husen',
  description: 'Master English vocabulary with comprehensive lessons, real-world examples, and expert guidance from Redwan Husen.',
  price: 5000, // in BDT
  discount: 10,
  bannerUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=1000',
  googleDriveLink: 'https://drive.google.com/drive/folders/demo-folder-id',
  timerEnd: new Date(Date.now() + 86400000 * 3).toISOString(), // 3 days from now
};

const defaultEbooks: EBook[] = [
  {
    id: 'ebook-1',
    courseId: 'course-1',
    title: 'Core Verbs Vol. 1',
    fileUrl: 'https://example.com/core-verbs.pdf',
  },
  {
    id: 'ebook-2',
    courseId: 'course-1',
    title: 'Idioms Masterclass',
    fileUrl: 'https://example.com/idioms.pdf',
  }
];

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      currentUser: null,
      users: [],
      courses: [defaultCourse],
      ebooks: defaultEbooks,
      payments: [],
      
      setCurrentUser: (user) => set({ currentUser: user }),
      addUser: (user) => set((state) => ({ users: [...state.users.filter(u => u.id !== user.id), user] })),
      
      updateCourse: (course) => set((state) => ({ courses: state.courses.map(c => c.id === course.id ? course : c) })),
      addCourse: (course) => set((state) => ({ courses: [...state.courses, course] })),
      
      addPayment: (payment) => set((state) => ({ payments: [...state.payments, payment] })),
      updatePaymentStatus: (paymentId, status) => set((state) => ({
        payments: state.payments.map(p => p.id === paymentId ? { ...p, status } : p)
      })),
      
      addEbook: (ebook) => set((state) => ({ ebooks: [...state.ebooks, ebook] })),
      removeEbook: (ebookId) => set((state) => ({ ebooks: state.ebooks.filter(e => e.id !== ebookId) })),
    }),
    {
      name: 'alpha-english-storage',
    }
  )
);
