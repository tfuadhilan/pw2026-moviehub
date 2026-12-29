import { Suspense } from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/session";
import { bacaTabel } from "@/lib/tabel";
import { tulisTanggal } from "@/lib/format";
import { KepalaDashboard } from "@/components/dashboard/kepala-dashboard";
import { AlatTabel, MemuatTabel, Tabel } from "@/components/dashboard/tabel";
import { TombolHapus } from "@/components/dashboard/tombol-aksi";
import { Bintang } from "@/components/ulasan/bintang";

export const metadata = { title: "Reviews | MovieHub dashboard" };

const kolom = [
  ["Review"],
  ["Film", "max-md:hidden"],
  ["Posted", "max-md:hidden"],
  ["Rating", "max-md:hidden"],
  ["Actions", "text-right"],
];

// Moderasi: ulasan terbaru dulu, admin bisa menghapus yang melanggar aturan.
async function DaftarUlasan({ searchParams }) {
  await wajibAdmin();
  const q = await searchParams;
  const { cari, page, take, skip } = bacaTabel(q);
  const cocok = { contains: cari, mode: "insensitive" };
  const rating = Number(q.rating);
  const where = {
    OR: [{ isi: cocok }, { film: { judul: cocok } }, { user: { name: cocok } }],
    ...([1, 2, 3, 4, 5].includes(rating) && { rating }),
  };
  const [ulasan, total] = await Promise.all([
    prisma.ulasan.findMany({
      where,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      include: {
        user: { select: { name: true } },
        film: { select: { judul: true, slug: true } },
      },
      take,
      skip,
    }),
    prisma.ulasan.count({ where }),
  ]);
  return (
    <Tabel kolom={kolom} total={total} page={page}>
      {ulasan.map((u) => (
        <tr key={u.id}>
          <td>
            <p className="font-semibold">{u.user.name}</p>
            <p className="line-clamp-2 max-w-md text-xs break-words text-muted-foreground">
              {u.isi}
            </p>
          </td>
          <td className="max-md:hidden">
            <Link href={`/film/${u.film.slug}`} className="hover:text-primary">
              {u.film.judul}
            </Link>
          </td>
          <td className="max-md:hidden">{tulisTanggal(u.createdAt)}</td>
          <td className="max-md:hidden">
            <Bintang rating={u.rating} />
          </td>
          <td>
            <div className="flex justify-end">
              <TombolHapus
                url={`/api/ulasan/${u.id}`}
                jenis="review"
                nama={`${u.user.name} on ${u.film.judul}`}
                judul="Delete this review?"
                isi="The review and its rating are removed, and the film’s average rating updates. This can’t be undone."
              />
            </div>
          </td>
        </tr>
      ))}
    </Tabel>
  );
}

const saringan = {
  nama: "rating",
  label: "Filter by rating",
  pilihan: [
    ["", "All ratings"],
    ...[5, 4, 3, 2, 1].map((n) => [
      String(n),
      `${n} ${n === 1 ? "star" : "stars"}`,
    ]),
  ],
};

export default function HalamanUlasanDashboard({ searchParams }) {
  return (
    <>
      <KepalaDashboard
        label="Moderation / 05"
        judul="Reviews"
        keterangan="Remove reviews that break the community guidelines. Members can still edit their own."
      />
      <Suspense>
        <AlatTabel placeholder="Search reviews or films…" saringan={saringan} />
      </Suspense>
      <Suspense fallback={<MemuatTabel />}>
        <DaftarUlasan searchParams={searchParams} />
      </Suspense>
    </>
  );
}
