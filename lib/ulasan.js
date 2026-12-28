import { prisma } from "@/lib/prisma";

// Semua ulasan satu film (terbaru dulu) beserta rata-rata rating dan jumlahnya.
export async function ambilUlasanFilm(filmId) {
  const [ulasan, ringkasan] = await Promise.all([
    prisma.ulasan.findMany({
      where: { filmId },
      orderBy: { createdAt: "desc" },
      include: { user: { select: { id: true, name: true } } },
    }),
    prisma.ulasan.aggregate({
      where: { filmId },
      _avg: { rating: true },
      _count: true,
    }),
  ]);
  return { ulasan, rataRata: ringkasan._avg.rating, jumlah: ringkasan._count };
}
