// Pure grade math for the Colombian 0–5 scale. No React, no database.

/** Minimum final grade to pass a subject. */
export const PASS_GRADE = 3;

/** A single graded item: score on 0–5, weight as a percentage of the course. */
export type Grade = { score: number; weight: number };

export type SubjectStats = {
  /** Percentage of the course already graded (sum of weights). */
  evaluated: number;
  /** Percentage still to be graded (100 - evaluated). */
  pending: number;
  /** Points already secured toward the final grade: Σ score·weight / 100. */
  earned: number;
  /** Average over what has been graded so far; null if nothing is graded. */
  average: number | null;
};

export type Subject = { credits: number; grades: Grade[] };

export function subjectStats(grades: Grade[]): SubjectStats {
  const { evaluated, weightedSum } = grades.reduce(
    (acc, g) => ({
      evaluated: acc.evaluated + g.weight,
      weightedSum: acc.weightedSum + g.score * g.weight,
    }),
    { evaluated: 0, weightedSum: 0 },
  );

  return {
    evaluated,
    pending: 100 - evaluated,
    earned: weightedSum / 100,
    average: evaluated > 0 ? weightedSum / evaluated : null,
  };
}

/**
 * Average needed on the pending weight to finish with `target`.
 * <= 0 means the target is already secured; > 5 means it is out of reach.
 * Returns null when nothing is pending.
 */
export function neededAverage(stats: SubjectStats, target: number): number | null {
  if (stats.pending <= 0) return null;
  return ((target - stats.earned) * 100) / stats.pending;
}

/**
 * Credit-weighted average across subjects, using each subject's current average.
 * Subjects with no grades are ignored. Returns null if no subject has grades.
 */
export function weightedAverage(subjects: Subject[]): number | null {
  let total = 0;
  let credits = 0;
  for (const subject of subjects) {
    const { average } = subjectStats(subject.grades);
    if (average === null) continue;
    total += average * subject.credits;
    credits += subject.credits;
  }
  return credits > 0 ? total / credits : null;
}
