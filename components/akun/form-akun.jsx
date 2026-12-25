"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

const kelasInput =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

// Satu form untuk dua mode: "masuk" (login) dan "daftar" (register).
export function FormAkun({ mode }) {
  const router = useRouter();
  const [pesan, setPesan] = useState("");
  const [proses, setProses] = useState(false);
  const daftar = mode === "daftar";

  async function kirim(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setProses(true);
    setPesan("");
    const { error } = daftar
      ? await authClient.signUp.email({
          name: data.get("nama"),
          email: data.get("email"),
          password: data.get("password"),
        })
      : await authClient.signIn.email({
          email: data.get("email"),
          password: data.get("password"),
        });
    setProses(false);
    if (error) {
      setPesan(error.message ?? "Gagal, coba lagi");
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <form onSubmit={kirim} className="flex w-full max-w-sm flex-col gap-4">
      <h1 className="text-2xl font-semibold">{daftar ? "Daftar" : "Masuk"}</h1>
      {daftar && (
        <label className="flex flex-col gap-1 text-sm">
          Nama
          <input name="nama" required className={kelasInput} />
        </label>
      )}
      <label className="flex flex-col gap-1 text-sm">
        Email
        <input name="email" type="email" required className={kelasInput} />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Kata sandi
        <input name="password" type="password" required minLength={8} className={kelasInput} />
      </label>
      {pesan && <p className="text-sm text-destructive">{pesan}</p>}
      <Button type="submit" disabled={proses}>
        {proses ? "Memproses..." : daftar ? "Daftar" : "Masuk"}
      </Button>
      <p className="text-sm text-muted-foreground">
        {daftar ? "Sudah punya akun? " : "Belum punya akun? "}
        <Link href={daftar ? "/login" : "/register"} className="underline">
          {daftar ? "Masuk" : "Daftar"}
        </Link>
      </p>
    </form>
  );
}
