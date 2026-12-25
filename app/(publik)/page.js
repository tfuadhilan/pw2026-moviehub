import { Suspense } from "react";
import Link from "next/link";
import { ambilFilmTerbaru } from "@/lib/film";
import { GridFilm } from "@/components/film/grid-film";

export const metadata = {
  title: "MovieHub",
  description: "Katalog film dengan trailer, ulasan, dan watchlist.",
};

// Data film dibaca di komponen terpisah agar bisa dibungkus Suspense.
async function FilmTerbaru() {
  const film = await ambilFilmTerbaru();
  return <GridFilm film={film} />;
}

export default function Beranda() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8">
      <div className="flex items-end justify-between gap-4">
        <h1 className="text-3xl font-semibold">Film terbaru</h1>
        <Link href="/film" className="text-sm underline">
          Lihat semua film
        </Link>
      </div>
      <Suspense
        fallback={<p className="text-muted-foreground">Memuat film...</p>}
      >
        <FilmTerbaru />
      </Suspense>
    </main>
  );
}
