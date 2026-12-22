import { Suspense } from "react";
import { ambilSemuaFilm } from "@/lib/film";
import { GridFilm } from "@/components/film/grid-film";

export const metadata = { title: "Semua film | MovieHub" };

async function SemuaFilm() {
  const film = await ambilSemuaFilm();
  return <GridFilm film={film} />;
}

export default function HalamanFilm() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-3xl font-semibold">Semua film</h1>
      <Suspense
        fallback={<p className="text-muted-foreground">Memuat film...</p>}
      >
        <SemuaFilm />
      </Suspense>
    </main>
  );
}
