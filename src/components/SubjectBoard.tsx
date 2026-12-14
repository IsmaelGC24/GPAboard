"use client";
// The client boundary: everything imported from here (SubjectCard, GradeForm) runs in the browser too.

import { useState } from "react";
import type { NamedGrade, SampleSubject } from "@/lib/sample-data";
import { SubjectCard } from "./SubjectCard";

export function SubjectBoard({ initialSubjects }: { initialSubjects: SampleSubject[] }) {
  const [subjects, setSubjects] = useState(initialSubjects);

  // State updates are immutable: build new arrays/objects instead of mutating the old ones,
  // so React sees a new reference and re-renders.
  function addGrade(subjectId: string, grade: Omit<NamedGrade, "id">) {
    // Runs in an event handler, never during render, so a random id is safe here.
    const newGrade = { ...grade, id: crypto.randomUUID() };
    setSubjects((prev) =>
      prev.map((s) => (s.id === subjectId ? { ...s, grades: [...s.grades, newGrade] } : s)),
    );
  }

  function removeGrade(subjectId: string, gradeId: string) {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId ? { ...s, grades: s.grades.filter((g) => g.id !== gradeId) } : s,
      ),
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {subjects.map((subject) => (
        <SubjectCard
          key={subject.id}
          subject={subject}
          onAddGrade={(grade) => addGrade(subject.id, grade)}
          onRemoveGrade={(gradeId) => removeGrade(subject.id, gradeId)}
        />
      ))}
    </div>
  );
}
