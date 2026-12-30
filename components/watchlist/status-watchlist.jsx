import { cache } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { buttonVariants } from "@/components/ui/button";
import { TombolWatchlist } from "@/components/watchlist/tombol-watchlist";

// Id semua film di watchlist user yang login, atau null untuk tamu.
// cache() membuat halaman koleksi cukup membaca database sekali untuk semua kartunya.
const ambilIdWatchlist = cache(async () => {
  const session = await getSession();
  if (!session) return null;
  const isi = await prisma.watchlist.findMany({ where: { userId: session.user.id }, select: { filmId: true } });
  return new Set(isi.map((w) => w.filmId));
});

// Membaca sesi, jadi pemanggilnya membungkus komponen ini dengan Suspense.
export async function StatusWatchlist({ filmId, judul, size }) {
  const tersimpan = await ambilIdWatchlist();
  if (!tersimpan) {
    return (
      <Link href="/login" className={buttonVariants({ variant: "outline", size })}>
        <Plus /> Add to watchlist
      </Link>
    );
  }
  return <TombolWatchlist filmId={filmId} judul={judul} tersimpan={tersimpan.has(filmId)} size={size} />;
}
