"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, Compass, House, Layers, Search, TrendingUp, User } from "lucide-react";

const menu = [
  { href: "/", label: "Home", ikon: House },
  { href: "/film", label: "Explore", ikon: Compass },
  { href: "/trending", label: "Trending", ikon: TrendingUp },
  { href: "/collections", label: "Collections", ikon: Layers },
  { href: "/watchlist", label: "Watchlist", ikon: Bookmark },
];
const menuKanan = [
  { href: "/film#cari", label: "Search", ikon: Search },
  { href: "/profil", label: "Profile", ikon: User },
];

function TombolDock({ href, label, ikon: Ikon }) {
  const pathname = usePathname();
  const aktif = href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      aria-current={aktif ? "page" : undefined}
      className={`grid size-9 place-items-center rounded-lg sm:size-10 ${
        aktif ? "bg-primary/20 text-primary" : "hover:bg-muted"
      }`}
    >
      <Ikon className="size-4.5" aria-hidden="true" />
    </Link>
  );
}

// Menu utama yang mengambang di bawah layar, di semua ukuran layar.
export function DockMenu() {
  return (
    <nav
      aria-label="Main menu"
      className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-border bg-card/90 p-1.5 shadow-xl backdrop-blur"
    >
      {menu.map((m) => (
        <TombolDock key={m.href} {...m} />
      ))}
      <span className="mx-1 h-5 w-px bg-border" />
      {menuKanan.map((m) => (
        <TombolDock key={m.href} {...m} />
      ))}
    </nav>
  );
}