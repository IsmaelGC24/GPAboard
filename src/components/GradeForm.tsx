// No "use client" here: it is only imported by SubjectBoard's tree, which is already client code.

import { useId, useRef, useState, type SubmitEvent } from "react";
import { validateGrade } from "@/lib/grades";
import type { NamedGrade } from "@/lib/sample-data";

type Props = {
  /** Name used when the field is left empty, e.g. "Nota 4". */
  defaultName: string;
  onAdd: (grade: Omit<NamedGrade, "id">) => void;
};

const inputClasses =
  "w-full rounded-md border border-zinc-300 bg-transparent px-2 py-1 text-sm dark:border-zinc-700";

export function GradeForm({ defaultName, onAdd }: Props) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState<string | null>(null);
  // A ref points at the real DOM <input>, so we can call .focus() on it.
  const nameRef = useRef<HTMLInputElement>(null);
  // useId gives ids that match between server and browser, so labels stay linked to inputs.
  const id = useId();

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page
    const result = validateGrade({ score, weight });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    onAdd({ ...result.grade, name: name.trim() || defaultName });
    setName("");
    setScore("");
    setWeight("");
    setError(null);
    nameRef.current?.focus();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2" noValidate>
      <div className="grid grid-cols-[1fr_4rem_4rem] gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        <label htmlFor={`${id}-name`}>Nombre</label>
        <label htmlFor={`${id}-score`}>Nota</label>
        <label htmlFor={`${id}-weight`}>%</label>
        <input
          ref={nameRef}
          id={`${id}-name`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={defaultName}
          className={inputClasses}
        />
        {/* Text + inputMode="decimal" instead of type="number": some browsers reject "4,5" in number fields. */}
        <input
          id={`${id}-score`}
          value={score}
          onChange={(e) => setScore(e.target.value)}
          inputMode="decimal"
          placeholder="4,5"
          aria-invalid={error !== null}
          className={inputClasses}
        />
        <input
          id={`${id}-weight`}
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          inputMode="decimal"
          placeholder="20"
          aria-invalid={error !== null}
          className={inputClasses}
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-300">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="self-start rounded-md bg-zinc-900 px-3 py-1 text-sm text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        Agregar nota
      </button>
    </form>
  );
}
