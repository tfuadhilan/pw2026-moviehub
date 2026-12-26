import { Suspense } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { ambilGenre, ambilSemuaFilm } from "@/lib/film";
import { tulisGenre } from "@/lib/format";
import { buttonVariants } from "@/components/ui/button";
import { KepalaHalaman } from "@/components/umum/kepala-halaman";
import { KartuPesan } from "@/components/umum/kartu-pesan";
import { GridFilm, KerangkaGrid } from "@/components/film/grid-film";
import { FilterFilm } from "@/components/film/filter-film";

export const metadata = { title: "Explore | MovieHub" };

async function Filter() {
  return <FilterFilm daftarGenre={await ambilGenre()} />;
}

// Tulisan di atas hasil: "1 result for “dune”", "4 films / Sci-fi", atau "08 films / curated catalog".
function tulisJumlah(jumlah, cari, genre) {
  if (cari)
    return `${jumlah} ${jumlah === 1 ? "result" : "results"} for “${cari}”`;
  if (genre) return `${jumlah} ${jumlah === 1 ? "film" : "films"} / ${genre}`;
  return `${String(jumlah).padStart(2, "0")} films / curated catalog`;
}

async function HasilFilm({ searchParams }) {
  const { cari = "", genre = "" } = await searchParams;
  const film = await ambilSemuaFilm({ cari, genre });
  if (film.length === 0) {
    return (
      <>
        <p className="label-kecil">0 results</p>
        <KartuPesan
          ikon={Search}
          judul="Nothing in the frame"
          isi={`No films match${cari ? ` “${cari}”` : " this filter"}. Try a different title or clear your filters.`}
        >
          <Link
            href="/film"
            className={buttonVariants({ variant: "emas", size: "besar" })}
          >
            Clear search
          </Link>
        </KartuPesan>
      </>
    );
  }
  return (
    <>
      <p className="label-kecil">
        {tulisJumlah(
          film.length,
          cari,
          genre && tulisGenre(film[0].genre.nama),
        )}
      </p>
      <GridFilm film={film} pertamaLebar={!cari && !genre} />
    </>
  );
}

export default function HalamanFilm({ searchParams }) {
  return (
    <>
      <KepalaHalaman
        label="The catalog / 01"
        judul="Explore"
        keterangan="Follow a curiosity. Find your next film."
      />
      <div className="wadah flex flex-col gap-6 py-6">
        <Suspense
          fallback={<div className="h-32 animate-pulse rounded-2xl bg-card" />}
        >
          <Filter />
        </Suspense>
        <Suspense
          fallback={
            <>
              <p className="label-kecil">Searching the catalog</p>
              <KerangkaGrid />
            </>
          }
        >
          <HasilFilm searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}
