"use client";

import { Film } from "lucide-react";
import { KepalaHalaman } from "@/components/umum/kepala-halaman";
import { KartuPesan } from "@/components/umum/kartu-pesan";
import { TombolCobaLagi } from "@/components/umum/tombol-coba-lagi";

// Tampil jika data film gagal dimuat, misalnya database tidak bisa dihubungi.
export default function GagalFilm({ reset }) {
  return (
    <>
      <KepalaHalaman
        label="Film / error"
        judul="Intermission"
        keterangan="Something interrupted the screening."
      />
      <div className="wadah py-6">
        <KartuPesan
          ikon={Film}
          judul="Couldn’t load this film"
          isi="Something went wrong on our side. Please try again in a moment."
        >
          <TombolCobaLagi reset={reset} />
        </KartuPesan>
      </div>
    </>
  );
}
