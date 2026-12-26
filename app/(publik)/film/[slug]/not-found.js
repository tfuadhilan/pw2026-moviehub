import Link from "next/link";
import { Search } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { KepalaHalaman } from "@/components/umum/kepala-halaman";
import { KartuPesan } from "@/components/umum/kartu-pesan";

// Tampil saat slug film tidak ada atau filmnya masih DRAFT.
export default function FilmTidakDitemukan() {
  return (
    <>
      <KepalaHalaman
        label="Film / 404"
        judul="Not found"
        keterangan="We couldn’t find a film at this address."
      />
      <div className="wadah py-6">
        <KartuPesan
          ikon={Search}
          judul="Film not found"
          isi="This title may have been removed, or the link is wrong."
        >
          <Link
            href="/film"
            className={buttonVariants({ variant: "emas", size: "besar" })}
          >
            Browse films
          </Link>
        </KartuPesan>
      </div>
    </>
  );
}
