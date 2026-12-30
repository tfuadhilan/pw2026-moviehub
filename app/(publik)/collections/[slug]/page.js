import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronLeft } from "lucide-react";
import { ambilKoleksiBySlug, latarKoleksi } from "@/lib/koleksi";
import { tulisMeta } from "@/lib/format";
import { buttonVariants } from "@/components/ui/button";
import { Spanduk } from "@/components/film/bagian-beranda";
import { StatusWatchlist } from "@/components/watchlist/status-watchlist";

function KartuProgram({ film, nomor }) {
  const gambar = film.backdropUrl ?? film.posterUrl;
  return (
    <li className="flex flex-col gap-3 rounded-2xl border border-border bg-[#14191d] p-3">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">{gambar && <Image src={gambar} alt="" fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover" />}</div>
      <div className="flex flex-1 flex-col gap-1">
        <p className="label-kecil">No. {String(nomor).padStart(2, "0")} / In this program</p>
        <h2 className="text-lg font-semibold">{film.judul}</h2>
        <p className="text-xs text-muted-foreground">{tulisMeta(film, " / ")}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Link href={`/film/${film.slug}`} className={buttonVariants({ variant: "outline" })}>
          <ArrowRight /> Details
        </Link>
        <Suspense>
          <StatusWatchlist filmId={film.id} judul={film.judul} />
        </Suspense>
      </div>
    </li>
  );
}

async function IsiKoleksi({ params }) {
  const { slug } = await params;
  const koleksi = await ambilKoleksiBySlug(slug);
  if (!koleksi) notFound();
  const jumlah = koleksi.film.length;
  return (
    <>
      <Spanduk gambar={latarKoleksi(koleksi)} label="Curated program" judul={koleksi.judul} isi={`${koleksi.deskripsi ?? ""} ${jumlah} ${jumlah === 1 ? "film" : "films"}, in viewing order.`} tag="h1" />
      <Link href="/collections" className="flex w-fit items-center gap-1 text-sm font-medium text-primary">
        <ChevronLeft className="size-4" /> All collections
      </Link>
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {koleksi.film.map(({ film }, i) => (
          <KartuProgram key={film.id} film={film} nomor={i + 1} />
        ))}
      </ol>
    </>
  );
}

export default function HalamanIsiKoleksi({ params }) {
  return (
    <div className="wadah flex flex-col gap-6 py-6">
      <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl bg-card" />}>
        <IsiKoleksi params={params} />
      </Suspense>
    </div>
  );
}
