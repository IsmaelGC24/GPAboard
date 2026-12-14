import { SubjectBoard } from "@/components/SubjectBoard";
import { sampleSubjects } from "@/lib/sample-data";

// Server component: renders the static shell and hands the sample data to the client board.
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 font-sans sm:px-8">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">Mis materias</h1>
      <SubjectBoard initialSubjects={sampleSubjects} />
    </main>
  );
}
