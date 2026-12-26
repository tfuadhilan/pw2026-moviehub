import { Suspense } from "react";
import Link from "next/link";
import { wajibAdmin } from "@/lib/session";
import { BilahAtas, MenuHp, Sidebar } from "@/components/dashboard/sidebar";
export const metadata = { title: "Dashboard | MovieHub" };
// Cek di server: belum login ke /login, bukan admin ke beranda.
async function KhususAdmin({ children }) {
  await wajibAdmin();
  return children;
}
// Inisial dan nama admin di bawah sidebar. Mengarah ke profil, tempat tombol Sign out.
async function InfoAdmin() {
  const { user } = await wajibAdmin();
  const inisial = user.name
    .split(" ")
    .map((k) => k[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <Link
      href="/profil"
      title={user.name}
      className="flex items-center gap-3 rounded-lg"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/20 text-xs font-semibold text-primary lg:size-9">
        {inisial}
      </span>
      <span className="hidden min-w-0 text-xs lg:block lg:group-data-[ciut=true]/sidebar:hidden">
        {" "}
        <span className="block truncate font-semibold">{user.name}</span>
        <span className="text-muted-foreground">Administrator</span>
      </span>
    </Link>
  );
}
// Kerangka semua halaman /dashboard.
export default function LayoutDashboard({ children }) {
  return (
    <div className="flex flex-1">
      <Suspense
        fallback={<div className="hidden w-19 shrink-0 md:block lg:w-63" />}
      >
        <Sidebar>
          <Suspense>
            <InfoAdmin />
          </Suspense>
        </Sidebar>
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <Suspense
          fallback={<div className="h-16 border-b border-border lg:h-20" />}
        >
          <BilahAtas />
        </Suspense>
        <main className="flex-1 px-4 pt-6 pb-32 md:px-8 md:pb-10">
          <Suspense
            fallback={
              <p className="text-sm text-muted-foreground">Checking access…</p>
            }
          >
            <KhususAdmin>{children}</KhususAdmin>
          </Suspense>
        </main>
      </div>
      <Suspense>
        <MenuHp />
      </Suspense>
    </div>
  );
}
