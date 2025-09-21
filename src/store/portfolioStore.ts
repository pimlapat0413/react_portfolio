import { create } from 'zustand';
import type { Student } from '../types';

interface PortfolioStore {
  students: Student[];
  addStudent: (student: Omit<Student, 'id' | 'createdAt'>) => void;
  getStudentById: (id: string) => Student | undefined;
  removeStudent: (id: string) => void;
  updateStudent: (id: string, updates: Partial<Student>) => void;
}

export const usePortfolioStore = create<PortfolioStore>((set, get) => ({
  students: [],
  
  addStudent: (studentData) => {
    const newStudent: Student = {
      ...studentData,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    };
    
    set((state) => ({
      students: [...state.students, newStudent],
    }));
  },
  
  getStudentById: (id) => {
    return get().students.find((student) => student.id === id);
  },
  
  removeStudent: (id) => {
    set((state) => ({
      students: state.students.filter((student) => student.id !== id),
    }));
  },
  
  updateStudent: (id, updates) => {
    set((state) => ({
      students: state.students.map((student) =>
        student.id === id ? { ...student, ...updates } : student
      ),
    }));
  },
}));