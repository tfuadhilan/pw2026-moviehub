"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Plus, RefreshCw } from "lucide-react";
import { kirimJson } from "@/lib/kirim";
import { tulisMeta } from "@/lib/format";
import { Button, buttonVariants } from "@/components/ui/button";
import { beriTahu, beriTahuGagal } from "@/components/umum/notifikasi";

function KartuPilihan({ film, alasan }) {
  const router = useRouter();
  const [status, setStatus] = useState("belum"); // belum, proses, tersimpan

  async function tambah() {
    setStatus("proses");
    const { error } = await kirimJson("/api/watchlist", "POST", { filmId: film.id });
    setStatus(error ? "belum" : "tersimpan");
    if (error) return beriTahuGagal("Couldn’t update your watchlist", error);
    beriTahu("Added to watchlist", film.judul);
    router.refresh();
  }

  return (
    <li className="flex gap-4 rounded-xl border border-border bg-background p-3">
      <div className="relative aspect-[2/3] w-20 shrink-0 self-start overflow-hidden rounded-lg bg-muted">{film.posterUrl && <Image src={film.posterUrl} alt="" fill sizes="80px" className="object-cover" />}</div>
      <div className="flex flex-1 flex-col items-start gap-1.5">
        <p className="font-semibold">{film.judul}</p>
        <p className="text-xs text-muted-foreground">{tulisMeta(film)}</p>
        <p className="label-kecil">Why this pick</p>
        <p className="flex-1 text-sm text-muted-foreground">{alasan}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Button disabled={status !== "belum"} onClick={tambah}>
            {status === "tersimpan" ? <Check /> : <Plus />} {status === "tersimpan" ? "Added" : "Add"}
          </Button>
          <Link href={`/film/${film.slug}`} className={buttonVariants({ variant: "outline" })}>
            <ArrowRight /> Details
          </Link>
        </div>
      </div>
    </li>
  );
}

// Panel rekomendasi. Gemini baru dipanggil saat tombol ditekan, supaya kuota API hemat.
export function RekomendasiGemini() {
  const [hasil, setHasil] = useState([]);
  const [pesan, setPesan] = useState(null);
  const [proses, setProses] = useState(false);

  async function minta() {
    setProses(true);
    setPesan(null);
    const { data, error, status } = await kirimJson("/api/rekomendasi");
    setProses(false);
    setHasil(data ?? []);
    if (status === 400) setPesan({ judul: "Add films to your watchlist first", isi: error });
    else if (error) setPesan({ judul: "Couldn’t get recommendations right now", isi: error });
    else if (data.length === 0) setPesan({ judul: "No new picks yet", isi: "We couldn’t find a match in the catalog this time." });
  }

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="label-kecil">Recommended for you</p>
          <h2 className="text-xl font-semibold">Three picks from the catalog, based on your watchlist</h2>
        </div>
        <Button variant="emas" size="besar" onClick={minta} disabled={proses}>
          <RefreshCw className={proses ? "animate-spin" : ""} />
          {proses ? "Thinking…" : pesan ? "Try again" : hasil.length > 0 ? "Refresh picks" : "Get picks"}
        </Button>
      </div>
      {proses && (
        <div role="status" className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">Finding films you might like from your watchlist…</p>
          <div className="grid gap-3 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-40 animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        </div>
      )}
      {pesan && (
        <div role="alert" className="text-sm">
          <p className="font-semibold">{pesan.judul}</p>
          <p className="text-muted-foreground">{pesan.isi}</p>
        </div>
      )}
      {!proses && hasil.length > 0 && (
        <ul className="grid gap-3 lg:grid-cols-3">
          {hasil.map(({ film, alasan }) => (
            <KartuPilihan key={film.id} film={film} alasan={alasan} />
          ))}
        </ul>
      )}
      <p className="text-xs text-muted-foreground">Picked by Gemini from films in the MovieHub catalog. Films already on your watchlist are left out.</p>
    </section>
  );
}
