import { create } from "zustand";
import { Student } from "@/types/student";
import { Classroom } from "@/types/classroom";

interface ClassroomState {
  students: Student[];
  classrooms: Classroom[];
  selectedClassroomId: number | null;

  addStudent: (name: string, classroomId: number) => void;
  removeStudent: (id: number) => void;
  moveStudent: (studentId: number, newClassroomId: number) => void;
  selectClassroom: (id: number) => void;

  // Derived state
  getTotalStudents: () => number;
  getStudentsByClassroom: (id: number) => Student[];
  getStudentCountByClassroom: (id: number) => number;
}

export const useClassroomStore = create<ClassroomState>((set, get) => ({
  students: [],

  classrooms: [
    { id: 1, name: "Class A", capacity: 5 },
    { id: 2, name: "Class B", capacity: 5 },
  ],

  selectedClassroomId: null,

  addStudent: (name, classroomId) =>
    set((state) => ({
      students: [
        ...state.students,
        { id: Date.now(), name, classroomId },
      ],
    })),

  removeStudent: (id) =>
    set((state) => ({
      students: state.students.filter((s) => s.id !== id),
    })),

  moveStudent: (studentId, newClassroomId) =>
    set((state) => ({
      students: state.students.map((s) =>
        s.id === studentId
          ? { ...s, classroomId: newClassroomId }
          : s
      ),
    })),

  selectClassroom: (id) => set({ selectedClassroomId: id }),

  // Derived Selectors
  getTotalStudents: () => get().students.length,

  getStudentsByClassroom: (id) =>
    get().students.filter((s) => s.classroomId === id),

  getStudentCountByClassroom: (id) =>
    get().students.filter((s) => s.classroomId === id).length,
}));