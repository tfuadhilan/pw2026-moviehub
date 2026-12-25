import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { FormAkun } from "@/components/akun/form-akun";

// Tampilan dua kolom untuk /login dan /register: gambar di kiri (di HP di atas), form di kanan.
export function HalamanAkun({ mode, gambar, baris1, baris2 }) {
  return (
    <main className="grid flex-1 grid-rows-[auto_1fr] md:grid-cols-[2fr_3fr] md:grid-rows-1 lg:grid-cols-[53fr_47fr]">
      <section className="relative isolate flex min-h-60 flex-col justify-between overflow-hidden p-5 lg:p-12">
        <Image src={gambar} alt="" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-background/80 to-transparent" />
        <Logo />
        <div className="flex flex-col gap-3">
          <p className="label-kecil hidden md:block">The after-dark cinema club</p>
          <p className="font-heading text-4xl leading-none md:text-5xl lg:text-7xl">
            {baris1}
            <br />
            {baris2}
          </p>
          <p className="hidden text-sm md:block">An independent space for extraordinary cinema.</p>
        </div>
      </section>
      <section className="flex flex-col gap-8 p-4 md:p-6 lg:p-12">
        <div className="flex items-center justify-between">
          <p className="label-kecil">Member access</p>
          <Link href="/film" className="flex items-center gap-1.5 text-sm font-medium hover:text-primary">
            <ArrowLeft className="size-4" /> Browse
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <FormAkun mode={mode} />
        </div>
      </section>
    </main>
  );
}