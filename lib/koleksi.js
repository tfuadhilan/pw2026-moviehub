import { prisma } from "@/lib/prisma";

const filmTerbit = { film: { status: "TERBIT" } };

// Semua koleksi, masing-masing dengan film pertamanya untuk gambar latar.
export function ambilSemuaKoleksi() {
  return prisma.koleksi.findMany({
    orderBy: { id: "asc" },
    include: { film: { where: filmTerbit, orderBy: { urutan: "asc" }, take: 1, include: { film: true } } },
  });
}

// Satu koleksi lengkap dengan filmnya sesuai urutan, atau null jika tidak ada.
export function ambilKoleksiBySlug(slug) {
  return prisma.koleksi.findUnique({
    where: { slug },
    include: {
      film: { where: filmTerbit, orderBy: { urutan: "asc" }, include: { film: { include: { genre: true } } } },
    },
  });
}

// Gambar latar koleksi: backdrop film pertama, atau gambar bawaan.
export const latarKoleksi = (koleksi) => koleksi.film[0]?.film.backdropUrl ?? "/gambar/spanduk.jpg";
