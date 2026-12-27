import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { wajibLogin } from "@/lib/session";
import { buttonVariants } from "@/components/ui/button";
import { KepalaHalaman } from "@/components/umum/kepala-halaman";
import { FormProfil } from "@/components/akun/form-profil";
import { TombolKeluar } from "@/components/akun/tombol-keluar";

export const metadata = { title: "Profile | MovieHub" };

const kelasKartu = "flex flex-col gap-5 rounded-2xl border border-border bg-card p-6";

async function IsiProfil() {
  const { user } = await wajibLogin();
  const admin = user.role === "admin";
  return (
    <div className="wadah grid items-start gap-4 py-6 md:grid-cols-[2fr_3fr]">
      <section className={kelasKartu}>
        <span className="grid size-16 place-items-center rounded-full bg-primary/20 text-2xl font-semibold text-primary">
          {user.name[0]?.toUpperCase()}
        </span>
        <div>
          <h2 className="text-2xl font-semibold break-words">{user.name}</h2>
          <p className="label-kecil">{admin ? "Administrator" : "Member"}</p>
        </div>
        <div className="border-t border-border pt-4 text-sm">
          <p className="text-muted-foreground">Email address</p>
          <p className="font-medium break-all">{user.email}</p>
        </div>
        {admin && (
          <Link href="/dashboard" className={buttonVariants({ size: "besar" })}>
            Open dashboard <ArrowRight />
          </Link>
        )}
        <TombolKeluar />
      </section>
      <section className={kelasKartu}>
        <div>
          <p className="label-kecil">Preferences</p>
          <h2 className="text-2xl font-semibold">Account settings</h2>
        </div>
        <FormProfil namaSekarang={user.name} />
        <Link href="/tentang" className="flex items-center gap-1.5 text-sm font-medium text-primary">
          About Moviehub <ArrowRight className="size-4" />
        </Link>
      </section>
    </div>
  );
}

export default function HalamanProfil() {
  return (
    <>
      <KepalaHalaman
        label="Your private cinema / Account"
        judul="The member room."
        keterangan="Manage your profile and make Moviehub feel like your own."
      />
      <Suspense fallback={<div className="wadah my-6 h-72 animate-pulse rounded-2xl bg-card" />}>
        <IsiProfil />
      </Suspense>
    </>
  );
}