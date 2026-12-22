import Image from "next/image";
import Link from "next/link";

// Satu kartu film: poster, judul, tahun, dan genre. Dipakai di beranda dan /film.
export function KartuFilm({ film }) {
  return (
    <Link href={`/film/${film.slug}`} className="group flex flex-col gap-2">
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-muted">
        {film.posterUrl ? (
          <Image
            src={film.posterUrl}
            alt={`Poster ${film.judul}`}
            fill
            sizes="(min-width: 1024px) 180px, (min-width: 768px) 25vw, 45vw"
            className="object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-3 text-center text-sm text-muted-foreground">
            {film.judul}
          </div>
        )}
      </div>
      <div>
        <p className="leading-tight font-medium">{film.judul}</p>
        <p className="text-sm text-muted-foreground">
          {film.tahun} · {film.genre.nama}
        </p>
      </div>
    </Link>
  );
}
