"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { tulisGenre } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { kelasInput } from "@/components/ui/isian";

// Pencarian langsung dan tombol genre. Nilainya disimpan di alamat (?cari=&genre=)
// supaya halaman server membaca ulang data setiap kali berubah.
export function FilterFilm({ daftarGenre }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const cariAlamat = params.get("cari") ?? "";
  const genreAktif = params.get("genre") ?? "";
  const [cari, setCari] = useState(cariAlamat);
  const [alamatLama, setAlamatLama] = useState(cariAlamat);

  // Tombol Clear search mengubah alamat dari luar, jadi isian ikut disamakan.
  if (cariAlamat !== alamatLama) {
    setAlamatLama(cariAlamat);
    setCari(cariAlamat);
  }

  function ubah(nama, nilai) {
    const baru = new URLSearchParams(params);
    if (nilai) baru.set(nama, nilai);
    else baru.delete(nama);
    router.replace(`${pathname}?${baru}`, { scroll: false });
  }

  // Tunggu 300 ms setelah berhenti mengetik, baru ubah alamat.
  useEffect(() => {
    if (cari === cariAlamat) return;
    const t = setTimeout(() => ubah("cari", cari), 300);
    return () => clearTimeout(t);
  });

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-[#14191d] p-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ubah("cari", cari);
        }}
        className="flex gap-2"
      >
        <div className="relative flex-1">
          <Search
            className="absolute top-3 left-3 size-4 text-primary"
            aria-hidden="true"
          />
          <input
            id="cari"
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            placeholder="Search titles, genres, cast"
            aria-label="Search films"
            className={`${kelasInput} pl-9`}
          />
        </div>
        <Button type="submit" variant="emas" className="h-auto px-4">
          Search
        </Button>
      </form>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by genre"
      >
        {[{ slug: "", nama: "All" }, ...daftarGenre].map((g) => (
          <Button
            key={g.slug}
            variant={g.slug === genreAktif ? "emas" : "outline"}
            aria-pressed={g.slug === genreAktif}
            onClick={() => ubah("genre", g.slug)}
          >
            {tulisGenre(g.nama)}
          </Button>
        ))}
      </div>
    </div>
  );
}
