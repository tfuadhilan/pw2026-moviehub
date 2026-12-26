"use client";

import { WifiOff } from "lucide-react";
import { KepalaHalaman } from "@/components/umum/kepala-halaman";
import { KartuPesan } from "@/components/umum/kartu-pesan";
import { TombolCobaLagi } from "@/components/umum/tombol-coba-lagi";

// Tampil jika TMDB gagal dihubungi atau TMDB_API_KEY belum diisi.
export default function GagalTrending({ reset }) {
  return (
    <>
      <KepalaHalaman
        label="The chart / Updated weekly"
        judul="Trending"
        keterangan="The films setting the pace this week."
      />
      <div className="wadah py-6">
        <KartuPesan
          ikon={WifiOff}
          judul="The chart is offline"
          isi="We couldn’t reach TMDB for this week’s rankings. Please try again in a moment."
        >
          <TombolCobaLagi reset={reset} />
        </KartuPesan>
      </div>
    </>
  );
}
