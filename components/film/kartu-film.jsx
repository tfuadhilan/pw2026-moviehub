import Image from "next/image";
import Link from "next/link";
import { tulisGenre, tulisRating } from "@/lib/format";

const kelasLabel =
  "absolute top-2 rounded-md border border-border bg-background/85 px-2 py-1 text-xs font-semibold";

// Satu kartu film. nomor untuk daftar peringkat, lebar untuk kartu dua kolom, rasio untuk bentuk gambar.
export function KartuFilm({
  film,
  nomor,
  lebar = false,
  rasio = "aspect-[13/14]",
}) {
  const gambar = lebar ? (film.backdropUrl ?? film.posterUrl) : film.posterUrl;
  return (
    <Link
      href={`/film/${film.slug}`}
      className={`group flex flex-col gap-2 ${lebar ? "md:col-span-2" : ""}`}
    >
      <div
        className={`relative overflow-hidden rounded-xl bg-card ${rasio} ${lebar ? "md:aspect-auto md:flex-1" : ""}`}
      >
        {gambar ? (
          <Image
            src={gambar}
            alt={`${film.judul} poster`}
            fill
            sizes={
              lebar
                ? "(min-width: 768px) 50vw, 50vw"
                : "(min-width: 768px) 25vw, 50vw"
            }
            className="object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-3 text-center font-heading text-2xl text-muted-foreground">
            {film.judul}
          </div>
        )}
        {nomor && (
          <span className={`${kelasLabel} left-2 text-primary`}>
            {String(nomor).padStart(2, "0")}
          </span>
        )}
        {film.ratingTmdb != null && (
          <span className={`${kelasLabel} right-2 text-primary`}>
            {tulisRating(film.ratingTmdb)}
          </span>
        )}
      </div>
      <div>
        <p className="text-sm font-semibold">{film.judul}</p>
        <p className="text-xs text-muted-foreground">
          {film.tahun} · {tulisGenre(film.genre.nama)}
        </p>
      </div>
    </Link>
  );
}
