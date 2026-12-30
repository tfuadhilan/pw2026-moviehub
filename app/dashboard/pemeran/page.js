import { Suspense } from "react";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/session";
import { bacaTabel } from "@/lib/tabel";
import { tulisTanggal } from "@/lib/format";
import { KepalaDashboard } from "@/components/dashboard/kepala-dashboard";
import { AlatTabel, Lencana, MemuatTabel, Tabel } from "@/components/dashboard/tabel";
import { FormPemeran } from "@/components/dashboard/form-pemeran";
import { TombolHapus } from "@/components/dashboard/tombol-aksi";

export const metadata = { title: "Cast | MovieHub dashboard" };

const kolom = [
  ["Actor"],
  ["Credits", "max-md:hidden"],
  ["Updated", "max-md:hidden"],
  ["Status", "max-md:hidden"],
  ["Actions", "text-right"],
];

async function DaftarPemeran({ searchParams }) {
  await wajibAdmin();
  const { cari, page, take, skip } = bacaTabel(await searchParams);
  const where = { nama: { contains: cari, mode: "insensitive" } };
  const [pemeran, total] = await Promise.all([
    prisma.pemeran.findMany({
      where,
      orderBy: { nama: "asc" },
      include: { _count: { select: { peran: true } } },
      take,
      skip,
    }),
    prisma.pemeran.count({ where }),
  ]);
  return (
    <Tabel kolom={kolom} total={total} page={page}>
      {pemeran.map((p) => (
        <tr key={p.id}>
          <td>
            <div className="flex items-center gap-3">
              <div className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-muted font-semibold text-primary">
                {p.fotoUrl ? <Image src={p.fotoUrl} alt="" fill sizes="40px" className="object-cover" /> : p.nama[0]}
              </div>
              <div>
                <p className="font-semibold">{p.nama}</p>
                <p className="text-xs text-muted-foreground">{p.slug}</p>
              </div>
            </div>
          </td>
          <td className="max-md:hidden">{p._count.peran}</td>
          <td className="max-md:hidden">{tulisTanggal(p.updatedAt)}</td>
          <td className="max-md:hidden">
            <Lencana positif={p._count.peran > 0}>{p._count.peran > 0 ? "Credited" : "No credits"}</Lencana>
          </td>
          <td>
            <div className="flex justify-end gap-2">
              <FormPemeran pemeran={{ id: p.id, nama: p.nama, slug: p.slug, fotoUrl: p.fotoUrl }} />
              <TombolHapus url={`/api/pemeran/${p.id}`} jenis="actor" nama={p.nama} />
            </div>
          </td>
        </tr>
      ))}
    </Tabel>
  );
}

export default function HalamanPemeran({ searchParams }) {
  return (
    <>
      <KepalaDashboard
        label="Collection / 03"
        judul="Cast"
        keterangan="Maintain the actor profiles and credits that power discovery."
      >
        <FormPemeran />
      </KepalaDashboard>
      <Suspense>
        <AlatTabel placeholder="Search cast…" />
      </Suspense>
      <Suspense fallback={<MemuatTabel />}>
        <DaftarPemeran searchParams={searchParams} />
      </Suspense>
    </>
  );
}