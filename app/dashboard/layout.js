import { Sidebar } from "@/components/dashboard/sidebar";
export const metadata = { title: "Dashboard | MovieHub" };

// Kerangka semua halaman /dashboard: sidebar di kiri (desktop) atau di atas (HP).
export default function LayoutDashboard({ children }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 md:flex-row">
      {" "}
      <Sidebar /> <main className="min-w-0 flex-1">{children}</main>{" "}
    </div>
  );
}
