import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { gambarTmdb, namaGenreTmdb, trendingMingguan } from "@/lib/tmdb";
import { tulisMeta } from "@/lib/format";
import { KepalaHalaman } from "@/components/umum/kepala-halaman";
import MemuatTrending from "./loading";

export const metadata = { title: "Trending | MovieHub" };

const kelasBaris =
  "flex items-center gap-4 rounded-xl border border-border bg-[#14191d] p-3 md:gap-6";

function IsiBaris({ film, nomor, adaLink }) {
  const gambar = gambarTmdb(film.backdrop_path ?? film.poster_path, "w780");
  const meta = {
    tahun: film.release_date?.slice(0, 4),
    genre: { nama: namaGenreTmdb(film.genre_ids?.[0]) },
    ratingTmdb: film.vote_average,
  };
  return (
    <>
      <span className="w-10 text-center font-heading text-4xl text-primary md:w-14 md:text-6xl">
        {String(nomor).padStart(2, "0")}
      </span>
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-muted md:h-24 md:w-36 lg:w-60">
        {gambar && (
          <Image
            src={gambar}
            alt=""
            fill
            sizes="(min-width: 1024px) 240px, 144px"
            className="object-cover"
          />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-semibold md:font-heading md:text-3xl md:font-normal">
          {film.title}
        </p>
        <p className="text-xs text-muted-foreground">
          {tulisMeta(meta, " / ")}
        </p>
      </div>
      {adaLink && (
        <ArrowRight
          className="size-4 shrink-0 text-primary"
          aria-hidden="true"
        />
      )}
    </>
  );
}

// connection() membuat bagian ini dibaca saat ada pengunjung, bukan saat npm run build.
async function DaftarTrending() {
  await connection();
  const film = (await trendingMingguan()).slice(0, 10);
  const diKatalog = await prisma.film.findMany({
    where: { tmdbId: { in: film.map((f) => f.id) }, status: "TERBIT" },
    select: { tmdbId: true, slug: true },
  });
  const slugFilm = new Map(diKatalog.map((f) => [f.tmdbId, f.slug]));
  return (
    <ol className="wadah flex flex-col gap-3 py-4">
      {film.map((f, i) => {
        const slug = slugFilm.get(f.id);
        return (
          <li key={f.id}>
            {slug ? (
              <Link
                href={`/film/${slug}`}
                className={`${kelasBaris} hover:border-primary`}
              >
                <IsiBaris film={f} nomor={i + 1} adaLink />
              </Link>
            ) : (
              <div className={kelasBaris}>
                <IsiBaris film={f} nomor={i + 1} />
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export default function HalamanTrending() {
  return (
    <>
      <KepalaHalaman
        label="The chart / Updated weekly"
        judul="Trending"
        keterangan="The films setting the pace this week."
      />
      <Suspense fallback={<MemuatTrending />}>
        <DaftarTrending />
      </Suspense>
    </>
  );
}
