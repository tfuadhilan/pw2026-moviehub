import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Film } from "lucide-react";
import { ambilFilmById, ambilFilmTerkait } from "@/lib/film";
import { parseId } from "@/lib/api";
import { tulisGenre, tulisRating } from "@/lib/format";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { FilmTerkait } from "@/components/film/film-terkait";
import { PemutarTrailer } from "@/components/film/pemutar-trailer";

export const metadata = { title: "Official trailer | MovieHub" };

// MovieHub hanya memutar trailer resmi dari YouTube, bukan film utuh.
async function IsiWatch({ params }) {
  const id = parseId((await params).id);
  const film = id && (await ambilFilmById(id));
  if (!film) notFound();
  const berikutnya = await ambilFilmTerkait(film);

  return (
    <>
      <header className="relative flex h-20 items-center justify-between">
        <Link
          href={`/film/${film.slug}`}
          className="flex items-center gap-2 text-sm font-medium hover:text-primary"
        >
          <ArrowLeft className="size-4" /> Film details
        </Link>
        <div className="md:absolute md:left-1/2 md:-translate-x-1/2">
          <Logo />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-6 pb-12">
        <p className="label-kecil">
          {film.trailerKey
            ? "Official trailer"
            : "Official trailer / No trailer"}
        </p>
        {film.trailerKey ? (
          <PemutarTrailer kunci={film.trailerKey} judul={film.judul} />
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card p-4 text-center">
            <Film className="size-6 text-primary" aria-hidden="true" />
            <p className="text-xl font-bold uppercase">Trailer unavailable</p>
            <p className="text-sm text-muted-foreground">
              This film has no trailer yet.
            </p>
            <Link
              href={`/film/${film.slug}`}
              className={buttonVariants({ variant: "emas", size: "besar" })}
            >
              Return to film
            </Link>
          </div>
        )}
        <div className="flex max-w-3xl flex-col gap-2">
          <h1 className="text-3xl font-bold md:text-4xl">{film.judul}</h1>
          <p className="text-sm font-medium text-primary uppercase">
            {[
              tulisRating(film.ratingTmdb),
              film.tahun,
              tulisGenre(film.genre.nama),
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <p className="leading-relaxed text-muted-foreground">
            {film.sinopsis}
          </p>
        </div>
        <FilmTerkait
          judul="Up next"
          film={berikutnya}
          tujuan={(f) => `/watch/${f.id}`}
        />
      </main>
    </>
  );
}

export default function HalamanWatch({ params }) {
  return (
    <div className="wadah flex flex-1 flex-col">
      <Suspense
        fallback={
          <div className="mt-28 aspect-video w-full animate-pulse rounded-xl bg-card" />
        }
      >
        <IsiWatch params={params} />
      </Suspense>
      <footer className="flex items-center justify-between border-t border-border py-6 text-xs text-muted-foreground uppercase">
        <span>Curated cinema after dark</span>
        <span>© 2026</span>
      </footer>
    </div>
  );
}
