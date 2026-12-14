// Fake data to build the UI before the database exists.
import type { Grade, Subject } from "./grades";

export type SampleSubject = Subject & { name: string };

// Only the first three grades (50%), so the card shows "what you need".
const basesDeDatos: Grade[] = [
  { score: 4, weight: 20 }, // Quices
  { score: 4.8, weight: 10 }, // Entrega 3
  { score: 3.2, weight: 20 }, // Parcial 3
];

const estadistica: Grade[] = [
  { score: 4.5, weight: 25 }, { score: 4.4, weight: 15 }, { score: 4.3, weight: 15 },
  { score: 4.2, weight: 10 }, { score: 5, weight: 20 }, { score: 3.5, weight: 15 },
];

const seminario: Grade[] = [
  { score: 4.8, weight: 25 }, { score: 4.4, weight: 10 }, { score: 4.5, weight: 10 },
  { score: 4.5, weight: 10 }, { score: 3.3, weight: 15 }, { score: 3.5, weight: 15 },
  { score: 4.3, weight: 15 },
];

export const sampleSubjects: SampleSubject[] = [
  { name: "Bases de datos", credits: 3, grades: basesDeDatos }, // needs 2.16
  { name: "Estadística", credits: 3, grades: estadistica }, // finished, 4.38
  { name: "Seminario", credits: 2, grades: seminario }, // finished, 4.21
  // Made-up subjects so every message appears on screen:
  { name: "Cálculo (ejemplo)", credits: 3, grades: [{ score: 5, weight: 70 }] }, // already secured
  { name: "Física (ejemplo)", credits: 3, grades: [{ score: 1.25, weight: 80 }] }, // needs 10 → impossible
];
