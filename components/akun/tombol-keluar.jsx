"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

// Keluar dari akun, lalu kembali ke beranda.
export function TombolKeluar() {
  const router = useRouter();
  async function keluar() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }
  return (
    <Button variant="destructive" size="besar" onClick={keluar} className="w-full border border-destructive/30">
      <LogOut /> Sign out
    </Button>
  );
}