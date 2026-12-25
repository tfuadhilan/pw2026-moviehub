import { Suspense } from "react";
import { Logo } from "@/components/layout/logo";
import { DockMenu } from "@/components/layout/dock-menu";
import { Footer } from "@/components/layout/footer";

// Kerangka semua halaman publik: logo di atas, footer, dan dock menu. Dipakai juga di halaman 404.
export function KerangkaPublik({ children }) {
  return (
    <>
      <header className="wadah relative z-10 flex h-16 items-center lg:h-24">
        <Logo />
      </header>
      <main className="flex-1">{children}</main>
      <Footer />
      <Suspense>
        <DockMenu />
      </Suspense>
    </>
  );
}