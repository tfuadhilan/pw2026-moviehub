import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/session";
import { bacaTabel } from "@/lib/tabel";
import { KepalaDashboard } from "@/components/dashboard/kepala-dashboard";
import { AlatTabel, MemuatTabel, Tabel } from "@/components/dashboard/tabel";
import { FormKoleksi } from "@/components/dashboard/form-koleksi";
import { TombolHapus } from "@/components/dashboard/tombol-aksi";

export const metadata = { title: "Collections | MovieHub dashboard" };

const kolom = [["Collection"], ["Films", "max-md:hidden"], ["Lineup", "max-md:hidden"], ["Actions", "text-right"]];

const ambilPilihanFilm = () => prisma.film.findMany({ orderBy: { judul: "asc" }, select: { id: true, judul: true } });

async function TambahKoleksi() {
  await wajibAdmin();
  return <FormKoleksi daftarFilm={await ambilPilihanFilm()} />;
}

// "Arrival, Interstellar, Dune: Part Two +1"
function tulisLineup(film) {
  const sisa = film.length - 3;
  return (
    film
      .slice(0, 3)
      .map((f) => f.judul)
      .join(", ") + (sisa > 0 ? ` +${sisa}` : "")
  );
}

async function DaftarKoleksi({ searchParams }) {
  await wajibAdmin();
  const q = await searchParams;
  const { cari, page, take, skip } = bacaTabel(q);
  const where = { judul: { contains: cari, mode: "insensitive" } };
  const [koleksi, total, daftarFilm] = await Promise.all([
    prisma.koleksi.findMany({
      where,
      orderBy: q.urut === "judul" ? { judul: "asc" } : { id: "desc" },
      include: { film: { orderBy: { urutan: "asc" }, include: { film: { select: { id: true, judul: true } } } } },
      take,
      skip,
    }),
    prisma.koleksi.count({ where }),
    ambilPilihanFilm(),
  ]);
  return (
    <Tabel kolom={kolom} total={total} page={page}>
      {koleksi.map((k) => {
        const film = k.film.map((kf) => kf.film);
        return (
          <tr key={k.id}>
            <td>
              <p className="font-semibold">{k.judul}</p>
              <p className="text-xs text-muted-foreground">{k.slug}</p>
            </td>
            <td className="max-md:hidden">{film.length}</td>
            <td className="text-muted-foreground max-md:hidden">{tulisLineup(film)}</td>
            <td>
              <div className="flex justify-end gap-2">
                <FormKoleksi koleksi={{ id: k.id, judul: k.judul, slug: k.slug, deskripsi: k.deskripsi, film }} daftarFilm={daftarFilm} />
                <TombolHapus url={`/api/koleksi/${k.id}`} jenis="collection" nama={k.judul} />
              </div>
            </td>
          </tr>
        );
      })}
    </Tabel>
  );
}

const urutan = {
  nama: "urut",
  label: "Sort collections",
  pilihan: [
    ["", "Newest first"],
    ["judul", "Title A–Z"],
  ],
};

export default function HalamanKoleksiDashboard({ searchParams }) {
  return (
    <>
      <KepalaDashboard label="Collection / 04" judul="Collections" keterangan="Curate film series and set their order for the public Collections page.">
        <Suspense>
          <TambahKoleksi />
        </Suspense>
      </KepalaDashboard>
      <Suspense>
        <AlatTabel placeholder="Search collections…" saringan={urutan} />
      </Suspense>
      <Suspense fallback={<MemuatTabel />}>
        <DaftarKoleksi searchParams={searchParams} />
      </Suspense>
    </>
  );
}
