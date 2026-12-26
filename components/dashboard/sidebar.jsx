"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, PanelLeft } from "lucide-react";
import { menuAktif, menuDashboard } from "@/components/dashboard/menu";
// Tanda MovieHub untuk dashboard.
function TandaMovieHub({ kelas = "" }) {
  return (
    <Link
      href="/dashboard"
      className={`items-center gap-2 font-heading text-2xl tracking-wide ${kelas}`}
    >
      <svg viewBox="0 0 24 16" className="h-4 w-6" aria-hidden="true">
        <ellipse cx="12" cy="8" rx="12" ry="8" fill="var(--primary)" />{" "}
        <path d="M9.5 4.5v7l6-3.5z" fill="var(--background)" />{" "}
      </svg>{" "}
      MOVIEHUB{" "}
    </Link>
  );
}

// Sidebar: hanya ikon di tablet, lengkap di desktop dan bisa diciutkan. children berisi info admin.
export function Sidebar({ children }) {
  const pathname = usePathname();
  const [ciut, setCiut] = useState(false);
  // Tulisan hanya tampil di desktop, dan hanya jika sidebar tidak diciutkan.
  const tulisan = ciut ? "hidden" : "hidden lg:inline";
  return (
    <aside
      data-ciut={ciut}
      className={`group/sidebar sticky top-3 m-3 mr-0 hidden h-[calc(100dvh-1.5rem)] w-16 shrink-0 flex-col gap-1 rounded-2xl border border-border bg-[#14191d] p-3 md:flex ${
        ciut ? "" : "lg:w-60"
      }`}
    >
      <div className="mb-3 flex items-start justify-between">
        <div className={ciut ? "hidden" : "hidden lg:block"}>
          <TandaMovieHub kelas="flex" />
          <p className="text-xs text-muted-foreground">Admin console</p>
        </div>
        <button
          onClick={() => setCiut(!ciut)}
          aria-label="Toggle sidebar"
          className="grid size-10 place-items-center rounded-lg bg-secondary max-lg:pointer-events-none lg:size-9"
        >
          <PanelLeft className="size-4" />
        </button>
      </div>
      <nav aria-label="Dashboard" className="flex flex-col gap-1">
        {menuDashboard.map(({ href, label, ikon: Ikon }) => {
          const aktif = menuAktif(href, pathname);
          return (
            <Link
              key={href}
              href={href}
              title={label}
              aria-label={label}
              aria-current={aktif ? "page" : undefined}
              className={`flex h-10 items-center gap-3 rounded-lg px-3 text-sm ${
                aktif
                  ? "bg-primary/20 font-medium"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <Ikon
                className={`size-4 shrink-0 ${aktif ? "text-primary" : ""}`}
                aria-hidden="true"
              />
              <span className={tulisan}>{label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto">{children}</div>
    </aside>
  );
}
// Bilah atas: logo di HP, serta lokasi halaman di tablet dan desktop.
export function BilahAtas() {
  const pathname = usePathname();
  const menu = menuDashboard.find((m) => menuAktif(m.href, pathname));
  return (
    <div className="flex h-16 items-center justify-between border-b border-border px-4 md:px-8 lg:h-20">
      <TandaMovieHub kelas="flex md:hidden" />
      <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-primary md:hidden">
        Admin
      </span>
      <p className="hidden items-center gap-2 text-sm text-muted-foreground md:flex">
        Admin <ChevronRight className="size-3.5" />
        <span className="font-semibold text-foreground">{menu?.label}</span>
      </p>
      <Link
        href="/"
        className="hidden items-center gap-2 text-xs font-medium hover:text-primary md:flex"
      >
        <span className="size-1.5 rounded-full bg-positif" /> Catalog online
      </Link>
    </div>
  );
}

// Menu dua baris di bawah layar, hanya di HP.
export function MenuHp() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Dashboard"
      className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-1 rounded-2xl border border-border bg-background/95 p-2 text-center text-xs md:hidden"
    >
      {menuDashboard.map((m) => (
        <Link
          key={m.href}
          href={m.href}
          className={`rounded-lg py-2 ${menuAktif(m.href, pathname) ? "bg-secondary font-semibold text-primary" : ""}`}
        >
          {m.label}
        </Link>
      ))}
    </nav>
  );
}
