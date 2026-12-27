import { Suspense } from "react";
import { Layers } from "lucide-react";
import { ambilSemuaKoleksi, latarKoleksi } from "@/lib/koleksi";
import { KepalaHalaman } from "@/components/umum/kepala-halaman";
import { KartuPesan } from "@/components/umum/kartu-pesan";
import { Spanduk } from "@/components/film/bagian-beranda";

export const metadata = { title: "Collections | MovieHub" };

async function DaftarKoleksi() {
  const koleksi = await ambilSemuaKoleksi();
  if (koleksi.length === 0) {
    return <KartuPesan ikon={Layers} judul="No collections yet" isi="New film programs will appear here." />;
  }
  return koleksi.map((k, i) => (
    <Spanduk key={k.id} gambar={latarKoleksi(k)} label={`Curated program / ${String(i + 1).padStart(2, "0")}`} judul={k.judul} isi={k.deskripsi} href={`/collections/${k.slug}`} tombol="Open collection" tag="h2" />
  ));
}

export default function HalamanKoleksi() {
  return (
    <>
      <KepalaHalaman label="The edit / Programmed by Moviehub" judul="Collections" keterangan="Curated film programs that reward a closer look." />
      <div className="wadah flex flex-col gap-4 py-6">
        <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl bg-card" />}>
          <DaftarKoleksi />
        </Suspense>
      </div>
    </>
  );
}
