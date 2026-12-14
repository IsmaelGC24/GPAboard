import { describe, expect, it } from "vitest";
import {
  neededAverage,
  parseNumber,
  PASS_GRADE,
  subjectStats,
  validateGrade,
  weightedAverage,
} from "./grades";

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

  it("never reports negative pending when weights add up to more than 100", () => {
    const stats = subjectStats([{ score: 4, weight: 60 }, { score: 4, weight: 50 }]);
    expect(stats.evaluated).toBe(110);
    expect(stats.pending).toBe(0);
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

describe("parseNumber", () => {
  it("accepts a decimal comma", () => {
    expect(parseNumber("4,5")).toBe(4.5);
  });

  it("accepts a decimal point", () => {
    expect(parseNumber("4.5")).toBe(4.5);
  });

  it("ignores spaces around the number", () => {
    expect(parseNumber(" 4.5 ")).toBe(4.5);
  });

  it("returns null when the text is not a number", () => {
    expect(parseNumber("abc")).toBeNull();
    expect(parseNumber("")).toBeNull();
    expect(parseNumber("   ")).toBeNull();
  });

  it("is strict: no half-valid input like '4,5abc' or '4,5,6'", () => {
    expect(parseNumber("4,5abc")).toBeNull();
    expect(parseNumber("4,5,6")).toBeNull();
  });
});

describe("validateGrade", () => {
  it("accepts a valid grade, including a decimal comma", () => {
    expect(validateGrade({ score: "4,5", weight: "20" })).toEqual({
      ok: true,
      grade: { score: 4.5, weight: 20 },
    });
  });

  it("accepts the limits: score 0 and 5, weight 100 and 0.5", () => {
    expect(validateGrade({ score: "0", weight: "100" }).ok).toBe(true);
    expect(validateGrade({ score: "5", weight: "0.5" }).ok).toBe(true);
  });

  it.each(["7", "-1", "5.01", "abc", ""])("rejects the score '%s'", (score) => {
    expect(validateGrade({ score, weight: "10" }).ok).toBe(false);
  });

  it.each(["0", "101", "-5", "abc", ""])("rejects the weight '%s'", (weight) => {
    expect(validateGrade({ score: "4", weight }).ok).toBe(false);
  });

  it("explains what is wrong, in Spanish", () => {
    expect(validateGrade({ score: "7", weight: "10" })).toEqual({
      ok: false,
      error: "La nota debe estar entre 0 y 5.",
    });
    expect(validateGrade({ score: "4", weight: "0" })).toEqual({
      ok: false,
      error: "El porcentaje debe ser mayor que 0 y como máximo 100.",
    });
  });

  it("reports the score error first when both fields are wrong", () => {
    expect(validateGrade({ score: "abc", weight: "abc" })).toEqual({
      ok: false,
      error: "La nota debe estar entre 0 y 5.",
    });
  });
});