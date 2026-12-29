import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Film, Tag, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { wajibAdmin } from "@/lib/session";
import { tulisTanggal } from "@/lib/format";
import { KepalaDashboard } from "@/components/dashboard/kepala-dashboard";
import { Lencana, MemuatTabel } from "@/components/dashboard/tabel";

export const metadata = { title: "Overview | MovieHub dashboard" };

async function KartuRingkasan() {
  await wajibAdmin();
  const [film, draf, genre, pemeran] = await Promise.all([
    prisma.film.count(),
    prisma.film.count({ where: { status: "DRAFT" } }),
    prisma.genre.count(),
    prisma.pemeran.count(),
  ]);
  const kartu = [
    ["Total movies", film, `${draf} ${draf === 1 ? "draft" : "drafts"} pending`, "/dashboard/film"],
    ["Total genres", genre, "Taxonomy live", "/dashboard/genre"],
    ["Total actors", pemeran, "Credits indexed", "/dashboard/pemeran"],
  ];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {kartu.map(([label, nilai, keterangan, href]) => (
        <Link
          key={label}
          href={href}
          className="flex flex-col gap-2 rounded-2xl border border-border bg-[#14191d] p-5 hover:border-primary"
        >
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-4xl font-bold">{nilai}</p>
          <p className="flex items-center justify-between text-xs text-muted-foreground">
            {keterangan}
            <span className="flex items-center gap-1 font-medium text-primary">
              View <ArrowRight className="size-3.5" />
            </span>
          </p>
        </Link>
      ))}
    </div>
  );
}

// Film, genre, dan pemeran yang terakhir diubah dalam 7 hari, digabung lalu diurutkan.
async function AktivitasTerbaru() {
  await wajibAdmin();
  const sejak = new Date();
  sejak.setDate(sejak.getDate() - 7);
  const terbaru = { where: { updatedAt: { gte: sejak } }, orderBy: { updatedAt: "desc" }, take: 5 };
  const [film, genre, pemeran] = await Promise.all([
    prisma.film.findMany(terbaru),
    prisma.genre.findMany(terbaru),
    prisma.pemeran.findMany(terbaru),
  ]);
  const aktivitas = [
    ...film.map((f) => ({
      kunci: `film-${f.id}`,
      ikon: Film,
      teks: `${f.judul} ${f.status === "DRAFT" ? "saved as draft" : "published"}`,
      waktu: f.updatedAt,
      positif: f.status === "TERBIT",
      status: f.status === "DRAFT" ? "Draft" : "Published",
    })),
    ...genre.map((g) => ({ kunci: `genre-${g.id}`, ikon: Tag, teks: `${g.nama} updated`, waktu: g.updatedAt, positif: true, status: "Genre" })),
    ...pemeran.map((p) => ({ kunci: `pemeran-${p.id}`, ikon: Users, teks: `${p.nama} updated`, waktu: p.updatedAt, positif: true, status: "Cast" })),
  ]
    .sort((a, b) => b.waktu - a.waktu)
    .slice(0, 5);

  if (aktivitas.length === 0) {
    return <p className="text-sm text-muted-foreground">No changes in the last 7 days.</p>;
  }
  return (
    <ul className="flex flex-col">
      {aktivitas.map(({ kunci, ikon: Ikon, teks, waktu, positif, status }) => (
        <li key={kunci} className="flex items-center gap-3 border-t border-border py-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
            <Ikon className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1 text-sm">
            <p className="truncate font-medium">{teks}</p>
            <p className="text-xs text-muted-foreground">{tulisTanggal(waktu)}</p>
          </div>
          <Lencana positif={positif}>{status}</Lencana>
        </li>
      ))}
    </ul>
  );
}

export default function HalamanDashboard() {
  return (
    <>
      <KepalaDashboard
        label="Catalog control"
        judul="Overview"
        keterangan="A live view of your cinema catalog and recent editorial activity."
      />
      <div className="flex flex-col gap-6">
        <Suspense fallback={<div className="h-36 animate-pulse rounded-2xl bg-card" />}>
          <KartuRingkasan />
        </Suspense>
        <section className="flex flex-col gap-4 rounded-2xl border border-border bg-[#14191d] p-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="label-kecil">Editorial log</p>
              <h2 className="text-xl font-semibold">Recent activity</h2>
            </div>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs">Last 7 days</span>
          </div>
          <Suspense fallback={<MemuatTabel />}>
            <AktivitasTerbaru />
          </Suspense>
          <p className="text-xs text-muted-foreground">
            Published changes appear in Discovery. Drafts stay private to the editorial team.
          </p>
        </section>
      </div>
    </>
  );
}