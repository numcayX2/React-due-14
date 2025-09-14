import { create } from "zustand";

export type Course = {
  id: number;
  code: string;
  nameTH: string;
  nameEN: string;
  unit: number;
  teacher: string;
  grade: string; // A B+ B ...
  drop?: boolean;
};

interface CourseState {
  courses: Course[];
  addCourse: (c: Course) => void;
  toggleDrop: (id: number) => void;
  gpa: () => number;
}

const gradePoint: Record<string, number> = {
  A: 4, "B+": 3.5, B: 3, "C+": 2.5, C: 2, D: 1, F: 0,
};

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [],
  addCourse: (c) =>
    set((s) => ({ courses: [...s.courses, { ...c, id: Date.now() }] })),
  toggleDrop: (id) =>
    set((s) => ({
      courses: s.courses.map((c) =>
        c.id === id ? { ...c, drop: !c.drop } : c
      ),
    })),
  gpa: () => {
    const valid = get().courses.filter((c) => !c.drop);
    const totalUnit = valid.reduce((a, c) => a + c.unit, 0);
    const totalPoint = valid.reduce((a, c) => a + (gradePoint[c.grade] ?? 0) * c.unit, 0);
    return totalUnit === 0 ? 0 : totalPoint / totalUnit;
  },
}));
