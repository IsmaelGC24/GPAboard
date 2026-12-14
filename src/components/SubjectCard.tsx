import { neededAverage, PASS_GRADE, subjectStats, type SubjectStats } from "@/lib/grades";
import type { SampleSubject } from "@/lib/sample-data";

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

export function SubjectCard({ subject }: { subject: SampleSubject }) {
  const stats = subjectStats(subject.grades);
  const status = statusFor(stats);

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
        {subject.grades.map((grade, i) => (
          <div
            key={i}
            title={`Nota ${formatNumber(grade.score)} · ${formatNumber(grade.weight, 0)}%`}
            style={{ width: `${grade.weight}%` }}
            className={`h-full border-r border-white last:border-r-0 dark:border-zinc-900 ${
              grade.score >= PASS_GRADE ? "bg-emerald-500" : "bg-red-500"
            }`}
          />
        ))}
      </div>

      <p className={`rounded-lg px-3 py-2 text-sm ${toneClasses[status.tone]}`}>{status.text}</p>
    </article>
  );
}
