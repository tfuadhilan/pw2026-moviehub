import Link from "next/link";
import { Logo } from "@/components/layout/logo";

// Footer halaman publik. Jarak bawahnya besar supaya tidak tertutup dock menu.
export function Footer() {
  return (
    <footer className="mt-16 bg-[#14191d]">
      <div className="wadah flex flex-col gap-2 pt-8 pb-28 text-sm text-muted-foreground">
        <div className="flex items-center gap-6 text-foreground">
          <Logo />
          <Link href="/tentang" className="text-muted-foreground hover:text-foreground">
            About
          </Link>
        </div>
        <p className="text-xs">An independent space for cinema. / Film artwork via TMDB.</p>
      </div>
    </footer>
  );
}
