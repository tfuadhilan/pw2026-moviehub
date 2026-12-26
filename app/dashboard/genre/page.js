import { Suspense } from "react";
import { Tag } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/session";
import { bacaTabel } from "@/lib/tabel";
import { tulisTanggal } from "@/lib/format";
import { KepalaDashboard } from "@/components/dashboard/kepala-dashboard";
import { AlatTabel, Lencana, MemuatTabel, Tabel } from "@/components/dashboard/tabel";
import { FormGenre } from "@/components/dashboard/form-genre";
import { TombolHapus } from "@/components/dashboard/tombol-aksi";

export const metadata = { title: "Genres | MovieHub dashboard" };

const kolom = [
  ["Genre"],
  ["Titles", "max-md:hidden"],
  ["Updated", "max-md:hidden"],
  ["Status", "max-md:hidden"],
  ["Actions", "text-right"],
];

// wajibAdmin dipanggil lagi di sini, karena layout dan halaman dirender terpisah:
// cek di layout saja tidak mencegah data halaman ikut terkirim.
async function DaftarGenre({ searchParams }) {
  await wajibAdmin();
  const { cari, page, take, skip } = bacaTabel(await searchParams);
  const where = { nama: { contains: cari, mode: "insensitive" } };
  const [genre, total] = await Promise.all([
    prisma.genre.findMany({ where, orderBy: { nama: "asc" }, include: { _count: { select: { film: true } } }, take, skip }),
    prisma.genre.count({ where }),
  ]);
  return (
    <Tabel kolom={kolom} total={total} page={page}>
      {genre.map((g) => (
        <tr key={g.id}>
          <td>
            <div className="flex items-center gap-3">
              <Tag className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-semibold">{g.nama}</p>
                <p className="text-xs text-muted-foreground">{g.slug}</p>
              </div>
            </div>
          </td>
          <td className="max-md:hidden">{g._count.film}</td>
          <td className="max-md:hidden">{tulisTanggal(g.updatedAt)}</td>
          <td className="max-md:hidden">
            <Lencana positif={g._count.film > 0}>{g._count.film > 0 ? "In use" : "Empty"}</Lencana>
          </td>
          <td className="text-right whitespace-nowrap">
            <div className="flex justify-end gap-2">
              <FormGenre genre={{ id: g.id, nama: g.nama, slug: g.slug }} />
              <TombolHapus url={`/api/genre/${g.id}`} jenis="genre" nama={g.nama} />
            </div>
          </td>
        </tr>
      ))}
    </Tabel>
  );
}

export default function HalamanGenre({ searchParams }) {
  return (
    <>
      <KepalaDashboard
        label="Collection / 02"
        judul="Genres"
        keterangan="Organize discovery with distinct, editorially curated categories."
      >
        <FormGenre />
      </KepalaDashboard>
      <Suspense>
        <AlatTabel placeholder="Search genres…" />
      </Suspense>
      <Suspense fallback={<MemuatTabel />}>
        <DaftarGenre searchParams={searchParams} />
      </Suspense>
    </>
  );
}