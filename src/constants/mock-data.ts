import { Subject } from "../types";

export const mockSubjects: Subject[] = [
  {
    id: 1,
    code: 'CS101',
    name: 'Introduction to Computer Science',
    departement: 'Computer Science',
    description: 'Fundamental concepts of computing, problem solving, and programming.',
    createdAt: '2026-01-31T00:00:00.000Z',
  },
  {
    id: 2,
    code: 'MATH201',
    name: 'Calculus II',
    departement: 'Mathematics',
    description: 'Advanced techniques in integral calculus, sequences and series, and applications.',
    createdAt: '2026-01-31T00:00:00.000Z',
  },
  {
    id: 3,
    code: 'HIST310',
    name: 'Modern World History',
    departement: 'History',
    description: 'A survey of global historical developments from 1800 to the present.',
    createdAt: '2026-01-31T00:00:00.000Z',
  },
];
