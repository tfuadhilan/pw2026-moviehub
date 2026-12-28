import Link from "next/link";
import { Search } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { KepalaHalaman } from "@/components/umum/kepala-halaman";
import { KerangkaPublik } from "@/components/layout/kerangka-publik";
import { KartuPesan } from "@/components/umum/kartu-pesan";

export const metadata = { title: "Page not found | MovieHub" };

// Tampil untuk semua alamat yang tidak ada.
export default function TidakDitemukan() {
  return (
    <KerangkaPublik>
      <KepalaHalaman
        label="Error / 404"
        judul="404"
        keterangan="This reel is missing from the archive."
      />
      <div className="wadah py-6">
        <KartuPesan
          ikon={Search}
          judul="This scene was cut"
          isi="The page you’re looking for doesn’t exist or has moved."
        >
          <Link
            href="/"
            className={buttonVariants({ variant: "emas", size: "besar" })}
          >
            Back to home
          </Link>
        </KartuPesan>
      </div>
    </KerangkaPublik>
  );
}
