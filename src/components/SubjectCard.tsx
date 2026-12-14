import { neededAverage, PASS_GRADE, subjectStats, type SubjectStats } from "@/lib/grades";
import type { NamedGrade, SampleSubject } from "@/lib/sample-data";
import { GradeForm } from "./GradeForm";

/** Tolerance for float sums like 33.3 + 33.3 + 33.4 that may land a hair above 100. */
const EPSILON = 1e-9;

/** Round first so values like 4.375 show as 4.38, then pad: 4 → "4.00". */
function formatNumber(value: number, decimals = 2): string {
  const factor = 10 ** decimals;
  return (Math.round(value * factor) / factor).toFixed(decimals);
}

type Status = { text: string; tone: "good" | "bad" | "neutral" };

function statusFor(stats: SubjectStats): Status {
  const needed = neededAverage(stats, PASS_GRADE);
  const pass = formatNumber(PASS_GRADE, 1);

  if (needed === null) {
    const final = formatNumber(stats.earned);
    return stats.earned >= PASS_GRADE
      ? { text: `Materia terminada: nota final ${final}. ¡Aprobada!`, tone: "good" }
      : { text: `Materia terminada: nota final ${final}. Reprobada.`, tone: "bad" };
  }
  if (needed <= 0) {
    return { text: `Ya tienes el ${pass} asegurado. 🎉`, tone: "good" };
  }
  if (needed > 5) {
    return {
      text: `Ya no es posible llegar a ${pass}: necesitarías ${formatNumber(needed)} en el ${formatNumber(stats.pending, 0)}% restante.`,
      tone: "bad",
    };
  }
  return {
    text: `Necesitas ${formatNumber(needed)} en el ${formatNumber(stats.pending, 0)}% restante para pasar con ${pass}.`,
    tone: "neutral",
  };
}

const toneClasses: Record<Status["tone"], string> = {
  good: "bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
  bad: "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200",
  neutral: "bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
};

type Props = {
  subject: SampleSubject;
  onAddGrade: (grade: Omit<NamedGrade, "id">) => void;
  onRemoveGrade: (gradeId: string) => void;
};

export function SubjectCard({ subject, onAddGrade, onRemoveGrade }: Props) {
  const stats = subjectStats(subject.grades);
  const overWeight = stats.evaluated > 100 + EPSILON;
  // Over 100% the "finished" message would be misleading, so the warning replaces it.
  const status: Status = overWeight
    ? {
        text: `Los porcentajes suman ${formatNumber(stats.evaluated, 0)}%, más del 100%. Revisa las notas.`,
        tone: "bad",
      }
    : statusFor(stats);

  const rows = [
    { label: "Promedio actual", value: stats.average === null ? "—" : formatNumber(stats.average) },
    { label: "Puntos acumulados", value: formatNumber(stats.earned) },
    { label: "Evaluado", value: `${formatNumber(stats.evaluated, 0)}%` },
    { label: "Pendiente", value: `${formatNumber(stats.pending, 0)}%` },
  ];

  return (
    <article className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <header className="flex items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">{subject.name}</h2>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          {subject.credits} {subject.credits === 1 ? "crédito" : "créditos"}
        </span>
      </header>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-zinc-500 dark:text-zinc-400">{row.label}</dt>
            <dd className="font-mono text-base">{row.value}</dd>
          </div>
        ))}
      </dl>

      {/* One segment per grade, as wide as its weight. The gray track left over is the pending part.
          Widths come from data, so they use inline style: Tailwind can't generate classes at runtime. */}
      <div
        className="flex h-3 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800"
        role="img"
        aria-label={`${formatNumber(stats.evaluated, 0)}% evaluado`}
      >
        {subject.grades.map((grade) => (
          <div
            key={grade.id}
            title={`Nota ${formatNumber(grade.score)} · ${formatNumber(grade.weight, 0)}%`}
            style={{ width: `${grade.weight}%` }}
            className={`h-full border-r border-white last:border-r-0 dark:border-zinc-900 ${
              grade.score >= PASS_GRADE ? "bg-emerald-500" : "bg-red-500"
            }`}
          />
        ))}
      </div>

      <p
        role={overWeight ? "alert" : undefined}
        className={`rounded-lg px-3 py-2 text-sm ${toneClasses[status.tone]}`}
      >
        {status.text}
      </p>

      {subject.grades.length > 0 && (
        <ul className="flex flex-col divide-y divide-zinc-100 text-sm dark:divide-zinc-800">
          {subject.grades.map((grade) => (
            <li key={grade.id} className="flex items-center gap-2 py-1">
              <span className="flex-1 truncate">{grade.name}</span>
              <span className="font-mono">{formatNumber(grade.score)}</span>
              <span className="w-12 text-right font-mono text-zinc-500 dark:text-zinc-400">
                {formatNumber(grade.weight, 0)}%
              </span>
              <button
                type="button"
                onClick={() => onRemoveGrade(grade.id)}
                aria-label={`Eliminar ${grade.name}`}
                title="Eliminar"
                className="rounded px-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950 dark:hover:text-red-300"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <GradeForm defaultName={`Nota ${subject.grades.length + 1}`} onAdd={onAddGrade} />
    </article>
  );
}
