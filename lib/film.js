import { cache } from "react";
import { prisma } from "@/lib/prisma";

const terbit = { status: "TERBIT" };
const denganGenre = { genre: true };
const ratingTertinggi = [
  { ratingTmdb: { sort: "desc", nulls: "last" } },
  { id: "asc" },
];

// Semua data untuk beranda, diambil sekaligus.
export async function ambilBeranda() {
  const [trending, terbaru, teratas, genre] = await Promise.all([
    prisma.film.findMany({
      where: terbit,
      orderBy: [{ watchlist: { _count: "desc" } }, ...ratingTertinggi],
      take: 4,
      include: denganGenre,
    }),
    prisma.film.findMany({
      where: terbit,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      take: 4,
      include: denganGenre,
    }),
    prisma.film.findMany({
      where: terbit,
      orderBy: ratingTertinggi,
      take: 6,
      include: denganGenre,
    }),
    prisma.genre.findMany({
      where: { film: { some: terbit } },
      orderBy: { film: { _count: "desc" } },
      take: 4,
    }),
  ]);
  const sorotan = trending[0];
  // Film sorotan tidak diulang di bagian Popular dan Recommended.
  const [populer, ...lainnya] = teratas.filter((f) => f.id !== sorotan?.id);
  return {
    sorotan,
    trending,
    terbaru,
    populer,
    rekomendasi: lainnya.slice(0, 4),
    genre,
  };
}

// Film TERBIT untuk /film. cari dicocokkan dengan judul, genre, dan nama pemeran.
export function ambilSemuaFilm({ cari = "", genre = "" } = {}) {
  const cocok = { contains: cari, mode: "insensitive" };
  return prisma.film.findMany({
    where: {
      ...terbit,
      ...(genre && { genre: { slug: genre } }),
      ...(cari && {
        OR: [
          { judul: cocok },
          { genre: { nama: cocok } },
          { peran: { some: { pemeran: { nama: cocok } } } },
        ],
      }),
    },
    orderBy: ratingTertinggi,
    include: denganGenre,
  });
}

// Genre yang punya film TERBIT, untuk tombol filter.
export function ambilGenre() {
  return prisma.genre.findMany({
    where: { film: { some: terbit } },
    orderBy: { nama: "asc" },
  });
}

// Satu film TERBIT lengkap dengan genre dan pemeran, atau null jika tidak ada.
// cache() membuat judul tab dan isi halaman memakai satu kali pembacaan database.
export const ambilFilmBySlug = cache((slug) =>
  prisma.film.findFirst({
    where: { slug, ...terbit },
    include: {
      genre: true,
      peran: {
        orderBy: { urutan: "asc" },
        take: 6,
        include: { pemeran: true },
      },
    },
  }),
);

// Tiga film lain, didahulukan yang genrenya sama.
export async function ambilFilmTerkait(film) {
  const daftar = await prisma.film.findMany({
    where: { ...terbit, id: { not: film.id } },
    orderBy: ratingTertinggi,
    include: denganGenre,
  });
  const segenre = daftar.filter((f) => f.genreId === film.genreId);
  const lain = daftar.filter((f) => f.genreId !== film.genreId);
  return [...segenre, ...lain].slice(0, 3);
}

// Satu film TERBIT berdasarkan id, untuk halaman /watch/[id].
export function ambilFilmById(id) {
  return prisma.film.findFirst({
    where: { id, ...terbit },
    include: denganGenre,
  });
}
