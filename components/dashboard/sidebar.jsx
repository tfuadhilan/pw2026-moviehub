"use client";
import Link from "next/link";

import { usePathname } from "next/navigation";
const menu = [
  { href: "/dashboard", label: "Ringkasan" },
  { href: "/dashboard/film", label: "Film" },
  { href: "/dashboard/genre", label: "Genre" },
  { href: "/dashboard/pemeran", label: "Pemeran" },
];

// Menu samping dashboard. Menu yang sedang dibuka diberi warna berbeda.
export function Sidebar() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto md:w-52 md:flex-col">
      {" "}
      {menu.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`rounded-lg px-3 py-2 text-sm whitespace-nowrap hover:bg-muted ${pathname === item.href ? "bg-muted font-medium" : ""}`}
        >
          {" "}
          {item.label}{" "}
        </Link>
      ))}{" "}
    </nav>
  );
}
