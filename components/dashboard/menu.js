import {
  Film,
  Layers,
  LayoutGrid,
  MessageSquare,
  Tag,
  Users,
} from "lucide-react";
// Menu dashboard, dipakai sidebar, menu HP, dan judul di bilah atas.
export const menuDashboard = [
  { href: "/dashboard", label: "Overview", ikon: LayoutGrid },
  { href: "/dashboard/film", label: "Movies", ikon: Film },
  { href: "/dashboard/genre", label: "Genres", ikon: Tag },
  { href: "/dashboard/pemeran", label: "Cast", ikon: Users },
  { href: "/dashboard/koleksi", label: "Collections", ikon: Layers },
  { href: "/dashboard/ulasan", label: "Reviews", ikon: MessageSquare },
];
export const menuAktif = (href, pathname) =>
  href === "/dashboard" ? pathname === href : pathname.startsWith(href);
