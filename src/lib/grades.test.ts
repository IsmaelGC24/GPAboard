import { describe, expect, it } from "vitest";
import { neededAverage, PASS_GRADE, subjectStats, weightedAverage } from "./grades";

// Real grades from your screenshots: { score, weight in % }
const basesDeDatos = [
  { score: 4, weight: 20 }, { score: 4.8, weight: 10 }, { score: 3.2, weight: 20 },
  { score: 3, weight: 10 }, { score: 4.1, weight: 10 }, { score: 4.7, weight: 15 },
  { score: 4.5, weight: 15 },
];

const estadistica = [
  { score: 4.5, weight: 25 }, { score: 4.4, weight: 15 }, { score: 4.3, weight: 15 },
  { score: 4.2, weight: 10 }, { score: 5, weight: 20 }, { score: 3.5, weight: 15 },
];

const seminario = [
  { score: 4.8, weight: 25 }, { score: 4.4, weight: 10 }, { score: 4.5, weight: 10 },
  { score: 4.5, weight: 10 }, { score: 3.3, weight: 15 }, { score: 3.5, weight: 15 },
  { score: 4.3, weight: 15 },
];

describe("subjectStats", () => {
  it("gives 4.01 for the finished Bases de datos", () => {
    expect(subjectStats(basesDeDatos).earned).toBeCloseTo(4.01, 2);
  });

  it("gives 4.375 for Estadística (shown as 4.38)", () => {
    expect(subjectStats(estadistica).earned).toBeCloseTo(4.375, 3);
  });

  it("gives 4.205 for Seminario (shown as 4.21)", () => {
    expect(subjectStats(seminario).earned).toBeCloseTo(4.205, 3);
  });

  it("handles a subject with no grades", () => {
    const stats = subjectStats([]);
    expect(stats.average).toBeNull();
    expect(stats.pending).toBe(100);
  });
});

describe("neededAverage", () => {
  it("tells what you need on the remaining 50% to pass with 3.0", () => {
    const firstThree = basesDeDatos.slice(0, 3); // Quices, Entrega 3, Parcial 3
    const stats = subjectStats(firstThree);
    expect(neededAverage(stats, PASS_GRADE)).toBeCloseTo(2.16, 2);
  });
});

describe("weightedAverage", () => {
  it("weights each subject by its credits", () => {
    const subjects = [
      { credits: 3, grades: [{ score: 4, weight: 100 }] },
      { credits: 1, grades: [{ score: 2, weight: 100 }] },
    ];
    expect(weightedAverage(subjects)).toBeCloseTo(3.5, 5); // (4*3 + 2*1) / 4
  });
});