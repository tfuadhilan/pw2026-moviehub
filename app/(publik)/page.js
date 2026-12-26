import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { ambilBeranda } from "@/lib/film";
import { tulisDurasi, tulisGenre, tulisMeta, tulisRating } from "@/lib/format";
import { buttonVariants } from "@/components/ui/button";
import { GridFilm, KerangkaGrid } from "@/components/film/grid-film";
import { BagianBeranda, Spanduk } from "@/components/film/bagian-beranda";

function Sorotan({ film }) {
  return (
    <section className="relative isolate -mt-16 flex min-h-[42rem] items-end overflow-hidden pt-24 pb-12 md:items-center lg:-mt-24">
      <Image
        src={film.backdropUrl ?? "/gambar/sorotan.jpg"}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-background to-[#2b1d45]/30" />
      <div className="wadah">
        <div className="flex max-w-lg flex-col items-start gap-4 rounded-2xl border border-border bg-background/90 p-5 md:p-7">
          <p className="label-kecil">The spotlight / 01</p>
          <h1 className="font-heading text-6xl leading-[0.95] break-words md:text-7xl lg:text-8xl">
            {film.judul}
          </h1>
          <p className="text-xs font-semibold tracking-wider uppercase">
            {film.tahun} / {tulisGenre(film.genre.nama)} /{" "}
            {tulisDurasi(film.durasiMenit)}{" "}
            {film.ratingTmdb != null && (
              <span className="ml-1 text-primary">
                {tulisRating(film.ratingTmdb)} TMDB
              </span>
            )}
          </p>
          <p className="line-clamp-3 text-sm text-muted-foreground">
            {film.sinopsis}
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              href={`/watch/${film.id}`}
              className={buttonVariants({ variant: "emas", size: "besar" })}
            >
              <Play className="fill-current" /> Watch trailer
            </Link>
            <Link
              href={`/film/${film.slug}`}
              className={buttonVariants({ variant: "outline", size: "besar" })}
            >
              <ArrowRight /> More details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// Data dibaca di komponen terpisah agar bisa dibungkus Suspense.
async function IsiBeranda() {
  const { sorotan, trending, terbaru, populer, rekomendasi, genre } =
    await ambilBeranda();
  if (!sorotan)
    return (
      <p className="wadah py-16 text-muted-foreground">
        No films in the archive yet.
      </p>
    );
  return (
    <>
      <Sorotan film={sorotan} />
      <BagianBeranda
        judul="Trending now"
        keterangan="The films everyone is talking about."
        href="/trending"
      >
        <GridFilm film={trending} bernomor />
      </BagianBeranda>
      {populer && (
        <BagianBeranda
          judul="Popular cinema"
          keterangan="Audience favorites worth revisiting."
          href="/film"
        >
          <Spanduk
            gambar={populer.backdropUrl ?? "/gambar/daftar.jpg"}
            label="The evergreen selection"
            judul={populer.judul}
            isi={tulisMeta(populer, " / ")}
            href={`/film/${populer.slug}`}
            tombol="Explore more"
          />
        </BagianBeranda>
      )}
      <BagianBeranda
        judul="Recently added"
        keterangan="New arrivals in the archive."
        href="/film"
      >
        <GridFilm film={terbaru} rasio="aspect-[7/5]" />
      </BagianBeranda>
      <BagianBeranda
        judul="Discover by genre"
        keterangan="Find a world to get lost in."
        href="/film"
      >
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {genre.map((g) => (
            <Link
              key={g.id}
              href={`/film?genre=${g.slug}`}
              className="flex h-24 justify-between rounded-xl border border-border bg-[#14191d] p-4 font-heading text-2xl hover:bg-secondary"
            >
              {tulisGenre(g.nama)}
              <ArrowUpRight
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </BagianBeranda>
      <BagianBeranda
        judul="Editor’s picks"
        keterangan="Handpicked by people who live for film."
        href="/collections"
      >
        <Spanduk
          gambar="/gambar/spanduk.jpg"
          label="The Moviehub journal / vol. 01"
          judul="Worlds beyond our own"
          isi="A field guide to ambitious science fiction."
          href="/collections/other-worlds"
          tombol="View collection"
        />
      </BagianBeranda>
      {rekomendasi.length > 0 && (
        <BagianBeranda
          judul="Recommended movies"
          keterangan="Keep the credits rolling."
          href="/film"
        >
          <GridFilm film={rekomendasi} />
        </BagianBeranda>
      )}
    </>
  );
}

export default function Beranda() {
  return (
    <Suspense
      fallback={
        <div className="wadah py-8">
          <KerangkaGrid />
        </div>
      }
    >
      <IsiBeranda />
    </Suspense>
  );
}
