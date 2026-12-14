// Fake data to build the UI before the database exists.
import type { Grade } from "./grades";

/** A grade as the UI sees it: the math fields plus a label and a stable id for React keys. */
export type NamedGrade = Grade & { id: string; name: string };

export type SampleSubject = { id: string; name: string; credits: number; grades: NamedGrade[] };

/** Gives plain grades fixed ids ("bd-1", "bd-2"…) and a name (custom or "Nota N"). */
function named(prefix: string, grades: Grade[], names: string[] = []): NamedGrade[] {
  return grades.map((grade, i) => ({
    ...grade,
    id: `${prefix}-${i + 1}`,
    name: names[i] ?? `Nota ${i + 1}`,
  }));
}

// Only the first three grades (50%), so the card shows "what you need".
const basesDeDatos = named(
  "bd",
  [{ score: 4, weight: 20 }, { score: 4.8, weight: 10 }, { score: 3.2, weight: 20 }],
  ["Quices", "Entrega 3", "Parcial 3"],
);

const estadistica = named("est", [
  { score: 4.5, weight: 25 }, { score: 4.4, weight: 15 }, { score: 4.3, weight: 15 },
  { score: 4.2, weight: 10 }, { score: 5, weight: 20 }, { score: 3.5, weight: 15 },
]);

const seminario = named("sem", [
  { score: 4.8, weight: 25 }, { score: 4.4, weight: 10 }, { score: 4.5, weight: 10 },
  { score: 4.5, weight: 10 }, { score: 3.3, weight: 15 }, { score: 3.5, weight: 15 },
  { score: 4.3, weight: 15 },
]);

export const sampleSubjects: SampleSubject[] = [
  { id: "bd", name: "Bases de datos", credits: 3, grades: basesDeDatos }, // needs 2.16
  { id: "est", name: "Estadística", credits: 3, grades: estadistica }, // finished, 4.38
  { id: "sem", name: "Seminario", credits: 2, grades: seminario }, // finished, 4.21
  // Made-up subjects so every message appears on screen:
  { id: "calc", name: "Cálculo (ejemplo)", credits: 3, grades: named("calc", [{ score: 5, weight: 70 }]) }, // already secured
  { id: "fis", name: "Física (ejemplo)", credits: 3, grades: named("fis", [{ score: 1.25, weight: 80 }]) }, // needs 10 → impossible
];
