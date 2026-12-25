import Image from "next/image";

// Kepala halaman berlatar ungu: label kecil, judul besar, dan keterangan.
export function KepalaHalaman({ label, judul, keterangan }) {
  return (
    <section className="relative isolate overflow-hidden border-y border-[#3a2c55]">
      <Image src="/gambar/spanduk.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-45" />
      <div className="wadah flex flex-col gap-2 py-10 md:py-14">
        <p className="label-kecil">{label}</p>
        <h1 className="text-4xl font-bold tracking-tight break-words uppercase md:text-5xl">{judul}</h1>
        {keterangan && <p className="text-muted-foreground">{keterangan}</p>}
      </div>
    </section>
  );
}