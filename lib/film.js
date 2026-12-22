import { prisma } from "@/lib/prisma";

// Film terbaru yang sudah TERBIT, untuk beranda.
export function ambilFilmTerbaru(jumlah = 12) {
  return prisma.film.findMany({
    where: { status: "TERBIT" },
    orderBy: { createdAt: "desc" },
    take: jumlah,
    include: { genre: true },
  });
}

// Semua film TERBIT, untuk halaman /film.
export function ambilSemuaFilm() {
  return prisma.film.findMany({
    where: { status: "TERBIT" },
    orderBy: { judul: "asc" },
    include: { genre: true },
  });
}
