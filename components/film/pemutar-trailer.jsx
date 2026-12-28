"use client";

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

// Pemutar trailer YouTube dengan state memuat dan gagal.
// Dianggap gagal jika YouTube belum menjawab dalam 15 detik.
export function PemutarTrailer({ kunci, judul }) {
  const [status, setStatus] = useState("memuat");
  const [percobaan, setPercobaan] = useState(0);

  useEffect(() => {
    if (status !== "memuat") return;
    const t = setTimeout(() => setStatus("gagal"), 15000);
    return () => clearTimeout(t);
  }, [status]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
      {status !== "gagal" && (
        <iframe
          key={percobaan}
          src={`https://www.youtube-nocookie.com/embed/${kunci}`}
          title={`${judul} trailer`}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          onLoad={() => setStatus("siap")}
          className="h-full w-full"
        />
      )}
      {status !== "siap" && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-card p-4 text-center"
          role="status"
        >
          {status === "memuat" ? (
            <>
              <p className="font-semibold">Loading trailer from YouTube</p>
              <p className="text-sm text-muted-foreground">
                Connecting to the stream…
              </p>
            </>
          ) : (
            <>
              <p className="text-xl font-bold uppercase">
                Trailer couldn’t load
              </p>
              <p className="text-sm text-muted-foreground">
                The stream was interrupted. You can try again.
              </p>
              <Button
                variant="emas"
                size="besar"
                onClick={() => {
                  setPercobaan(percobaan + 1);
                  setStatus("memuat");
                }}
              >
                <RotateCcw /> Retry trailer
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
