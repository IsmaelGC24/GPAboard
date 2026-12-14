import { SubjectCard } from "@/components/SubjectCard";
import { sampleSubjects } from "@/lib/sample-data";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 font-sans sm:px-8">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">Mis materias</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sampleSubjects.map((subject) => (
          <SubjectCard key={subject.name} subject={subject} />
        ))}
      </div>
    </main>
  );
}
