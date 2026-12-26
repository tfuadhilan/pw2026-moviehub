"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { kirimJson } from "@/lib/kirim";
import { Button } from "@/components/ui/button";
import { beriTahu, beriTahuGagal } from "@/components/umum/notifikasi";

// Keluarkan satu film dari watchlist, lalu muat ulang halaman.
export function TombolHapusWatchlist({ filmId, judul }) {
  const router = useRouter();
  const [proses, setProses] = useState(false);
  async function hapus() {
    setProses(true);
    const { error } = await kirimJson(`/api/watchlist/${filmId}`, "DELETE");
    setProses(false);
    if (error) return beriTahuGagal("Couldn’t remove film", error);
    beriTahu("Removed from watchlist", judul);
    router.refresh();
  }
  return (
    <Button variant="outline" size="icon" aria-label={`Remove ${judul} from watchlist`} disabled={proses} onClick={hapus}>
      <Trash2 className="text-destructive" />
    </Button>
  );
}
