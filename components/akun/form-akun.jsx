"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Isian } from "@/components/ui/isian";
import { IsianSandi } from "@/components/akun/isian-sandi";

// Satu form untuk dua mode: "masuk" (login) dan "daftar" (register).
export function FormAkun({ mode }) {
  const router = useRouter();
  const [pesan, setPesan] = useState("");
  const [proses, setProses] = useState(false);
  const daftar = mode === "daftar";

  async function kirim(event) {
    event.preventDefault();
    const isi = Object.fromEntries(new FormData(event.currentTarget));
    if (daftar && isi.password !== isi.ulangi) {
      setPesan("Passwords don’t match");
      return;
    }
    setProses(true);
    setPesan("");
    const { data, error } = daftar
      ? await authClient.signUp.email({ name: isi.nama, email: isi.email, password: isi.password })
      : await authClient.signIn.email({ email: isi.email, password: isi.password });
    setProses(false);
    if (error) {
      setPesan(error.message ?? "Something went wrong. Please try again.");
      return;
    }
    router.push(data.user.role === "admin" ? "/dashboard" : "/");
    router.refresh();
  }

    // Login Google membuka halaman Google, lalu kembali ke beranda.
  async function masukGoogle() {
    setPesan("");
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: "/" });
    if (error) setPesan(error.message ?? "Google sign-in isn’t available yet.");
  }


  return (
    <div className="flex w-full max-w-md flex-col gap-4 rounded-2xl border border-border bg-card p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight uppercase">{daftar ? "Join Moviehub." : "Welcome back."}</h1>
        <p className="text-sm text-muted-foreground">
          {daftar ? "Start your own private cinema archive." : "Your next great film is waiting."}
        </p>
      </div>

          <Button
        type="button"
        variant="outline"
        size="besar"
        onClick={masukGoogle}
        className="bg-foreground text-background hover:bg-foreground/90 hover:text-background dark:bg-foreground"
      >
        {daftar ? "Sign up with Google" : "Continue with Google"}
      </Button>
      <p className="flex items-center gap-3 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
        or with email
      </p>

      <form onSubmit={kirim} className="flex flex-col gap-4">
        {daftar && <Isian label="Full name" name="nama" required autoComplete="name" placeholder="Your name" />}
        <Isian label="Email address" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
        <IsianSandi label="Password" name="password" autoComplete={daftar ? "new-password" : "current-password"} />
        {daftar && <IsianSandi label="Confirm password" name="ulangi" autoComplete="new-password" />}
        {pesan && (
          <p role="alert" className="text-sm text-destructive">
            {pesan}
          </p>
        )}
        <Button type="submit" size="besar" disabled={proses} className="justify-between">
          {proses ? "One moment…" : daftar ? "Create account" : "Sign in"}
          <ArrowRight />
        </Button>
      </form>
      <p className="text-xs text-muted-foreground">
        {daftar ? "Already a member? " : "New to Moviehub? "}
        <Link href={daftar ? "/login" : "/register"} className="font-semibold text-primary">
          {daftar ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </div>
  );
}