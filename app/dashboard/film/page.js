import { Suspense } from "react";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/session";
import { bacaTabel } from "@/lib/tabel";
import { tulisGenre, tulisRating } from "@/lib/format";
import { KepalaDashboard } from "@/components/dashboard/kepala-dashboard";
import { AlatTabel, Lencana, MemuatTabel, Tabel } from "@/components/dashboard/tabel";
import { FormFilm } from "@/components/dashboard/form-film";
import { TombolHapus } from "@/components/dashboard/tombol-aksi";

export const metadata = { title: "Movies | MovieHub dashboard" };

const kolom = [
  ["Title"],
  ["Genre", "max-md:hidden"],
  ["TMDB", "max-md:hidden"],
  ["Status", "max-md:hidden"],
  ["Actions", "text-right"],
];

const ambilGenre = () => prisma.genre.findMany({ orderBy: { nama: "asc" }, select: { id: true, nama: true } });

async function TambahFilm() {
  await wajibAdmin();
  return <FormFilm daftarGenre={await ambilGenre()} />;
}

async function DaftarFilm({ searchParams }) {
  await wajibAdmin();
  const q = await searchParams;
  const { cari, page, take, skip } = bacaTabel(q);
  const where = {
    judul: { contains: cari, mode: "insensitive" },
    ...(["DRAFT", "TERBIT"].includes(q.status) && { status: q.status }),
  };
  const [film, total, daftarGenre] = await Promise.all([
    prisma.film.findMany({
      where,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      include: { genre: true },
      take,
      skip,
    }),
    prisma.film.count({ where }),
    ambilGenre(),
  ]);
  return (
    <Tabel kolom={kolom} total={total} page={page}>
      {film.map((f) => (
        <tr key={f.id}>
          <td>
            <div className="flex items-center gap-3">
              <div className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-muted">
                {f.posterUrl && <Image src={f.posterUrl} alt="" fill sizes="40px" className="object-cover" />}
              </div>
              <div>
                <p className="font-semibold">{f.judul}</p>
                <p className="text-xs text-muted-foreground">
                  {f.tahun} • {f.durasiMenit} min
                </p>
              </div>
            </div>
          </td>
          <td className="max-md:hidden">{tulisGenre(f.genre.nama)}</td>
          <td className="text-primary max-md:hidden">{tulisRating(f.ratingTmdb) || "–"}</td>
          <td className="max-md:hidden">
            <Lencana positif={f.status === "TERBIT"}>{f.status === "TERBIT" ? "Published" : "Draft"}</Lencana>
          </td>
          <td>
            <div className="flex justify-end gap-2">
              <FormFilm film={f} daftarGenre={daftarGenre} />
              <TombolHapus url={`/api/film/${f.id}`} jenis="movie" nama={f.judul} />
            </div>
          </td>
        </tr>
      ))}
    </Tabel>
  );
}

const saringan = {
  nama: "status",
  label: "Filter by status",
  pilihan: [
    ["", "All statuses"],
    ["TERBIT", "Published"],
    ["DRAFT", "Draft"],
  ],
};

export default function HalamanFilmDashboard({ searchParams }) {
  return (
    <>
      <KepalaDashboard
        label="Collection / 01"
        judul="Movies"
        keterangan="Manage the films, credits, and metadata available on MOVIEHUB."
      >
        <Suspense>
          <TambahFilm />
        </Suspense>
      </KepalaDashboard>
      <Suspense>
        <AlatTabel placeholder="Search movies…" saringan={saringan} />
      </Suspense>
      <Suspense fallback={<MemuatTabel />}>
        <DaftarFilm searchParams={searchParams} />
      </Suspense>
    </>
  );
}