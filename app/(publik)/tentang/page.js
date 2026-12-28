import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export const metadata = {
  title: "About | MovieHub",
  description: "MovieHub is an independent approach to film discovery.",
};

const nilai = [
  ["Curated discovery", "Find films beyond the obvious."],
  ["Your own archive", "Save what you want to watch next."],
  ["Conversation after credits", "Read and write thoughtful reviews."],
];

export default function HalamanTentang() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-y border-[#3a2c55]">
        <Image
          src="/gambar/daftar.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-background/90 to-[#2b1d45]/40" />
        <div className="wadah flex min-h-[26rem] flex-col justify-end gap-3 py-10 md:min-h-[34rem]">
          <p className="label-kecil">
            About Moviehub / A letter to film lovers
          </p>
          <h1 className="max-w-3xl font-heading text-6xl leading-[0.95] md:text-8xl">
            Cinema after the lights go out.
          </h1>
          <p>A home for the films that stay with you.</p>
        </div>
      </section>
      <section className="wadah grid gap-6 py-12 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <p className="label-kecil">Our purpose / 01</p>
          <h2 className="font-heading text-5xl leading-none md:text-6xl">
            Follow your curiosity.
          </h2>
        </div>
        <div className="flex flex-col items-start gap-4 leading-relaxed text-muted-foreground">
          <p>
            Moviehub is an independent approach to film discovery. Follow a
            director’s work, find a genre you’ve never tried, or build a
            watchlist for the nights when nothing else will do.
          </p>
          <p>
            Browse by mood, explore handpicked collections, and share what you
            thought with people who love film as much as you do.
          </p>
          <Link href="/film" className={buttonVariants({ size: "besar" })}>
            <ArrowRight /> Explore the catalogue
          </Link>
        </div>
      </section>
      <section className="wadah">
        <ol className="grid gap-4 md:grid-cols-3">
          {nilai.map(([judul, isi], i) => (
            <li
              key={judul}
              className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-6"
            >
              <span className="font-heading text-3xl text-primary">
                0{i + 1}
              </span>
              <h3 className="text-lg font-semibold">{judul}</h3>
              <p className="text-sm text-muted-foreground">{isi}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
