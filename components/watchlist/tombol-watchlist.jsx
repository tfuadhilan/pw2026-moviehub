"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Plus } from "lucide-react";
import { kirimJson } from "@/lib/kirim";
import { Button } from "@/components/ui/button";
import { beriTahu, beriTahuGagal } from "@/components/umum/notifikasi";

// Tombol simpan atau keluarkan film dari watchlist.
export function TombolWatchlist({ filmId, judul, tersimpan, size }) {
  const router = useRouter();
  const [proses, setProses] = useState(false);

  async function ubah() {
    setProses(true);
    const { error } = tersimpan ? await kirimJson(`/api/watchlist/${filmId}`, "DELETE") : await kirimJson("/api/watchlist", "POST", { filmId });
    setProses(false);
    if (error) return beriTahuGagal("Couldn’t update your watchlist", error);
    beriTahu(tersimpan ? "Removed from watchlist" : "Added to watchlist", judul);
    router.refresh();
  }

  return (
    <Button variant="outline" size={size} onClick={ubah} disabled={proses} aria-pressed={tersimpan}>
      {tersimpan ? <Check /> : <Plus />} {tersimpan ? "In watchlist" : "Add to watchlist"}
    </Button>
  );
}
