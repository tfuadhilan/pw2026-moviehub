import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bookmark, Play } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { wajibLogin } from "@/lib/session";
import { tulisMeta } from "@/lib/format";
import { buttonVariants } from "@/components/ui/button";
import { KepalaHalaman } from "@/components/umum/kepala-halaman";
import { KartuPesan } from "@/components/umum/kartu-pesan";
import { TombolHapusWatchlist } from "@/components/watchlist/tombol-hapus-watchlist";
import { RekomendasiGemini } from "@/components/watchlist/rekomendasi-gemini";

export const metadata = { title: "Watchlist | MovieHub" };

const label = "Your private archive / 01";

function KartuTersimpan({ film }) {
  return (
    <li className="flex flex-col gap-2">
      <Link href={`/film/${film.slug}`} className="relative aspect-[2/3] overflow-hidden rounded-xl bg-card">
        {film.posterUrl ? (
          <Image src={film.posterUrl} alt="" fill sizes="(min-width: 768px) 20vw, 50vw" className="object-cover" />
        ) : (
          <span className="grid h-full place-items-center p-3 text-center font-heading text-2xl text-muted-foreground">{film.judul}</span>
        )}
      </Link>
      <div>
        <p className="text-sm font-semibold">{film.judul}</p>
        <p className="text-xs text-muted-foreground uppercase">{tulisMeta(film)}</p>
      </div>
      <div className="flex gap-2">
        <Link href={`/watch/${film.id}`} className={buttonVariants()}>
          <Play /> Watch trailer
        </Link>
        <TombolHapusWatchlist filmId={film.id} judul={film.judul} />
      </div>
    </li>
  );
}

async function IsiWatchlist() {
  const session = await wajibLogin();
  const isi = await prisma.watchlist.findMany({
    where: { userId: session.user.id, film: { status: "TERBIT" } },
    orderBy: { createdAt: "desc" },
    include: { film: { include: { genre: true } } },
  });

  if (isi.length === 0) {
    return (
      <>
        <KepalaHalaman label={label} judul="Watchlist" keterangan="A space for the films you want to come back to." />
        <div className="wadah py-6">
          <KartuPesan ikon={Bookmark} judul="Your archive is empty" isi="Save a film when you find something you want to watch later.">
            <Link href="/film" className={buttonVariants({ variant: "emas", size: "besar" })}>
              <ArrowRight /> Explore films
            </Link>
          </KartuPesan>
        </div>
      </>
    );
  }

  return (
    <>
      <KepalaHalaman label={label} judul="Watchlist" keterangan={`${isi.length} ${isi.length === 1 ? "film" : "films"} saved · only you can see this list`} />
      <div className="wadah flex flex-col gap-8 py-6">
        <RekomendasiGemini />
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">Saved films</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 lg:grid-cols-5">
            {isi.map(({ film }) => (
              <KartuTersimpan key={film.id} film={film} />
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

export default function HalamanWatchlist() {
  return (
    <Suspense fallback={<div className="h-52 animate-pulse bg-card" />}>
      <IsiWatchlist />
    </Suspense>
  );
}