import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

// Satu bagian beranda: judul, keterangan, dan link View all.
export function BagianBeranda({ judul, keterangan, href, children }) {
  return (
    <section className="wadah flex flex-col gap-4 py-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">{judul}</h2>
          <p className="text-sm text-muted-foreground">{keterangan}</p>
        </div>
        <Link
          href={href}
          className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary"
        >
          View all <ArrowRight className="size-4" />
        </Link>
      </div>
      {children}
    </section>
  );
}

// Spanduk lebar berlatar gambar film dengan lapisan ungu. Tanpa href, tombolnya tidak tampil.
export function Spanduk({
  gambar,
  label,
  judul,
  isi,
  href,
  tombol,
  tag: Judul = "h3",
}) {
  return (
    <div className="relative isolate overflow-hidden rounded-2xl">
      <Image
        src={gambar}
        alt=""
        fill
        sizes="(min-width: 1280px) 1150px, 100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#1d1530]/90 to-[#3a2c55]/50" />
      <div className="flex min-h-56 flex-col items-start justify-center gap-3 p-6 md:min-h-72 md:p-8">
        <p className="label-kecil">{label}</p>
        <Judul className="max-w-lg font-heading text-4xl leading-none md:text-6xl">
          {judul}
        </Judul>
        <p className="text-sm">{isi}</p>
        {href && (
          <Link
            href={href}
            className={buttonVariants({ variant: "outline", size: "besar" })}
          >
            <ArrowRight /> {tombol}
          </Link>
        )}
      </div>
    </div>
  );
}
