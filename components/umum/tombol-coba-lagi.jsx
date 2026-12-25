"use client";

import { startTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

// Tombol di error.js: ambil ulang data dari server, lalu gambar ulang halaman.
export function TombolCobaLagi({ reset, children = "Try again" }) {
  const router = useRouter();
  function cobaLagi() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }
  return (
    <Button variant="emas" size="besar" onClick={cobaLagi}>
      {children}
    </Button>
  );
}
