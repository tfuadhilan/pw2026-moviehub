import Image from "next/image";
import Link from "next/link";
import { tulisMeta } from "@/lib/format";

// Tiga film lain, dipakai di detail film (Related films) dan halaman trailer (Up next).
// tujuan menentukan alamat setiap kartu.
export function FilmTerkait({ judul, film, tujuan }) {
  if (film.length === 0) return null;
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold md:text-3xl">{judul}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {film.map((f) => {
          const gambar = f.backdropUrl ?? f.posterUrl;
          return (
            <Link
              key={f.id}
              href={tujuan(f)}
              className="flex items-center gap-3 rounded-xl border border-border bg-[#14191d] p-2 hover:border-primary md:flex-col md:items-stretch"
            >
              <div className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-lg bg-muted md:w-full">
                {gambar && (
                  <Image
                    src={gambar}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 112px"
                    className="object-cover"
                  />
                )}
              </div>
              <div className="md:px-1 md:pb-1">
                <p className="font-semibold">{f.judul}</p>
                <p className="text-xs font-medium text-primary uppercase">
                  {tulisMeta(f)}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
