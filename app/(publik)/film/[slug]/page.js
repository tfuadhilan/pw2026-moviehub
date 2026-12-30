import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { StatusWatchlist } from "@/components/watchlist/status-watchlist";
import { notFound } from "next/navigation";
import { ArrowLeft, Play } from "lucide-react";
import { ambilFilmBySlug, ambilFilmTerkait } from "@/lib/film";
import {
  tulisDurasi,
  tulisGenre,
  tulisRating,
  tulisTanggal,
} from "@/lib/format";
import { buttonVariants } from "@/components/ui/button";
import { FilmTerkait } from "@/components/film/film-terkait";
import { BagianUlasan } from "@/components/ulasan/bagian-ulasan";

function KepalaFilm({ film }) {
  return (
    <section className="relative isolate overflow-hidden border-y border-[#3a2c55]">
      <Image
        src={film.backdropUrl ?? "/gambar/spanduk.jpg"}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#1d1530]/90 to-[#2b1d45]/60" />
      <div className="wadah flex min-h-[28rem] flex-col items-start gap-4 py-6 md:min-h-[36rem]">
        <Link
          href="/film"
          className={buttonVariants({ variant: "outline", size: "besar" })}
        >
          <ArrowLeft /> Back to Explore
        </Link>
        <p className="label-kecil">Feature presentation / 01</p>
        <h1 className="font-heading text-6xl leading-none md:text-8xl">
          {film.judul}
        </h1>
        <p className="text-sm font-medium tracking-wider uppercase">
          {film.tahun} / {tulisDurasi(film.durasiMenit)} /{" "}
          {tulisGenre(film.genre.nama)}{" "}
          <span className="text-primary">{tulisRating(film.ratingTmdb)}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/watch/${film.id}`}
            className={buttonVariants({ variant: "emas", size: "besar" })}
          >
            <Play className="fill-current" /> Watch trailer
          </Link>
          <Suspense>
            <StatusWatchlist filmId={film.id} judul={film.judul} size="besar" />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

function InfoFilm({ film }) {
  const info = [
    ["Director", film.sutradara ?? "–"],
    [
      "Release",
      film.tanggalRilis ? tulisTanggal(film.tanggalRilis, "UTC") : film.tahun,
    ],
    ["Runtime", `${film.durasiMenit} minutes`],
    [
      "TMDB rating",
      film.ratingTmdb == null ? "–" : `${film.ratingTmdb.toFixed(1)} / 10`,
    ],
  ];
  return (
    <section className="flex flex-col gap-5 rounded-2xl border border-border bg-[#14191d] p-5 md:flex-row">
      {film.posterUrl && (
        <div className="relative aspect-[2/3] w-32 shrink-0 self-start overflow-hidden rounded-xl md:w-40">
          <Image
            src={film.posterUrl}
            alt={`${film.judul} poster`}
            fill
            sizes="160px"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-4">
        <h2 className="text-2xl font-bold md:text-3xl">Synopsis</h2>
        <p className="leading-relaxed text-muted-foreground">{film.sinopsis}</p>
        <dl className="flex flex-col gap-4 border-t border-border pt-4 md:flex-row md:gap-8">
          {info.map(([label, nilai]) => (
            <div key={label}>
              <dt className="label-kecil">{label}</dt>
              <dd className="text-sm font-semibold">{nilai}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function PemeranFilm({ peran }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold md:text-3xl">Cast</h2>
      {peran.length === 0 ? (
        <p className="text-muted-foreground">No cast information yet.</p>
      ) : (
        <ul className="grid grid-cols-3 gap-3 md:grid-cols-6">
          {peran.map(({ pemeran, karakter }) => (
            <li key={pemeran.id} className="flex flex-col gap-1">
              <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-xl bg-card font-heading text-3xl text-muted-foreground max-md:aspect-square">
                {pemeran.fotoUrl ? (
                  <Image
                    src={pemeran.fotoUrl}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 17vw, 33vw"
                    className="object-cover object-top"
                  />
                ) : (
                  pemeran.nama[0]
                )}
              </div>
              <p className="text-sm font-semibold">{pemeran.nama}</p>
              <p className="text-xs text-muted-foreground">{karakter}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// Judul tab browser mengikuti judul film.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const film = await ambilFilmBySlug(slug);
  if (!film) return { title: "Film not found | MovieHub" };
  return {
    title: `${film.judul} (${film.tahun}) | MovieHub`,
    description: film.sinopsis.slice(0, 150),
  };
}

async function DetailFilm({ params }) {
  const { slug } = await params;
  const film = await ambilFilmBySlug(slug);
  if (!film) notFound();
  const terkait = await ambilFilmTerkait(film);

  return (
    <article>
      <KepalaFilm film={film} />
      <div className="wadah flex flex-col gap-12 py-8">
        <InfoFilm film={film} />
        <PemeranFilm peran={film.peran} />
        <Suspense
          fallback={<div className="h-40 animate-pulse rounded-2xl bg-card" />}
        >
          <BagianUlasan filmId={film.id} judul={film.judul} />
        </Suspense>

        <FilmTerkait
          judul="Related films"
          film={terkait}
          tujuan={(f) => `/film/${f.slug}`}
        />
      </div>
    </article>
  );
}

export default function HalamanDetailFilm({ params }) {
  return (
    <Suspense fallback={<div className="h-[36rem] animate-pulse bg-card" />}>
      <DetailFilm params={params} />
    </Suspense>
  );
}
