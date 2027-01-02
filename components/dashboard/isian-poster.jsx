"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageUp, TriangleAlert } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

const JENIS = ["image/jpeg", "image/png", "image/webp"];

// Area seret poster dengan pratinjau. setSiap(true) dipanggil jika poster sudah terunggah.
export function IsianPoster({ film, setSiap }) {
  const [poster, setPoster] = useState({ url: film?.posterUrl ?? "", path: film?.posterPath ?? "" });
  const [pesan, setPesan] = useState("");
  const [mengunggah, setMengunggah] = useState(false);

  function ganti(baru) {
    setPoster(baru);
    setSiap(Boolean(baru.url));
  }

  async function unggah(file) {
    if (!file) return;
    setPesan("");
    if (!JENIS.includes(file.type)) return setPesan("Pick a JPG, PNG or WebP image.");
    if (file.size > 2 * 1024 * 1024) {
      return setPesan("That’s over the 2 MB limit. Pick a JPG, PNG or WebP under 2 MB.");
    }
    setMengunggah(true);
    setSiap(false);
    const data = new FormData();
    data.append("file", file);
    const hasil = await fetch("/api/upload", { method: "POST", body: data })
      .then((res) => res.json())
      .catch(() => ({ error: "The upload didn’t go through. Please try again." }));
    setMengunggah(false);
    if (hasil.error) {
      setPesan(hasil.error);
      setSiap(Boolean(poster.url));
    } else ganti(hasil.data);
  }

  const inputFile = (
    <input
      type="file"
      accept={JENIS.join(",")}
      disabled={mengunggah}
      onChange={(e) => unggah(e.target.files[0])}
      aria-label="Choose a poster image"
      className="sr-only"
    />
  );

  return (
    <div className="flex flex-col gap-1.5 text-sm">
      <p className="font-medium">Poster *</p>
      {/* Yang disimpan bersama form hanya alamat dan lokasinya, bukan file-nya. */}
      <input type="hidden" name="posterUrl" value={poster.url} />
      <input type="hidden" name="posterPath" value={poster.path} />
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (!mengunggah) unggah(e.dataTransfer.files[0]);
        }}
        className="flex items-center gap-4 rounded-xl border border-dashed border-input bg-background p-4"
      >
        {poster.url ? (
          <>
            <div className="relative aspect-[2/3] w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
              <Image src={poster.url} alt="Poster preview" fill sizes="80px" className="object-cover" />
            </div>
            <div className="flex flex-wrap gap-2">
              <label className={`${buttonVariants({ variant: "outline" })} cursor-pointer has-focus-visible:ring-3 has-focus-visible:ring-ring/50`}>
                {mengunggah ? "Uploading…" : "Replace"}
                {inputFile}
              </label>
              <Button type="button" variant="ghost" disabled={mengunggah} onClick={() => ganti({ url: "", path: "" })}>
                Remove
              </Button>
            </div>
          </>
        ) : (
          <label className="flex w-full cursor-pointer flex-col items-center gap-1 rounded-lg py-3 text-center has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
            <ImageUp className="size-6 text-primary" aria-hidden="true" />
            <span className="font-medium">
              {mengunggah ? "Uploading…" : <>Drag a poster here, or <span className="text-primary">browse</span></>}
            </span>
            <span className="text-xs text-muted-foreground">JPG, PNG or WebP · max 2 MB</span>
            {inputFile}
          </label>
        )}
      </div>
      {pesan ? (
        <p role="alert" className="flex items-center gap-1.5 text-xs text-destructive">
          <TriangleAlert className="size-3.5 shrink-0" /> {pesan}
        </p>
      ) : (
        <p className="text-xs text-muted-foreground">Portrait 2:3 works best, like 600 × 900.</p>
      )}
    </div>
  );
}