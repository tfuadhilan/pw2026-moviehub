// Impor data film dari TMDB untuk melengkapi seed: poster, backdrop, trailer, rating, dan pemeran.
// Jalankan setelah npm run db:seed: npx tsx prisma/seed/tmdb.js
// Film yang judulnya sudah ada (dari seed Nanas) diperbarui, bukan dibuat ganda.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../lib/generated/prisma/client";
import { cariFilm, detailFilm, gambarTmdb } from "../../lib/tmdb.js";

const JUDUL = [
  "Dune: Part Two",
  "Interstellar",
  "Arrival",
  "Blade Runner 2049",
  "The Martian",
  "Inception",
  "Spider-Man: Into the Spider-Verse",
  "Parasite",
  "The Grand Budapest Hotel",
  "Mad Max: Fury Road",
  "La La Land",
  "Coco",
];

// Sama dengan slugify di lib/api.js, supaya slug cocok dengan seed Nanas.
const slug = (teks) =>
  teks
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export async function imporTmdb(prisma) {
  for (const judul of JUDUL) {
    const [hasil] = await cariFilm(judul);
    if (!hasil) continue;
    const d = await detailFilm(hasil.id);
    const nama = d.genres[0]?.name ?? "Lainnya";
    const genre = await prisma.genre.upsert({
      where: { slug: slug(nama) },
      update: {},
      create: { nama, slug: slug(nama) },
    });
    const dataTmdb = {
      tmdbId: d.id,
      sinopsis: d.overview,
      ratingTmdb: d.vote_average,
      posterUrl: gambarTmdb(d.poster_path),
      posterPath: d.poster_path,
      backdropUrl: gambarTmdb(d.backdrop_path, "w1280"),
      trailerKey:
        d.videos.results.find(
          (v) => v.site === "YouTube" && v.type === "Trailer",
        )?.key ?? null,
      sutradara: d.credits.crew.find((c) => c.job === "Director")?.name ?? null,
      tanggalRilis: d.release_date ? new Date(d.release_date) : null,
    };
    const film = await prisma.film.upsert({
      where: { slug: slug(d.title) },
      update: dataTmdb,
      create: {
        ...dataTmdb,
        judul: d.title,
        slug: slug(d.title),
        tahun: Number(d.release_date.slice(0, 4)),
        durasiMenit: d.runtime,
        status: "TERBIT",
        genreId: genre.id,
      },
    });
    for (const [urutan, a] of d.credits.cast.slice(0, 6).entries()) {
      const pemeran = await prisma.pemeran.upsert({
        where: { slug: slug(a.name) },
        update: { tmdbId: a.id, fotoUrl: gambarTmdb(a.profile_path, "w185") },
        create: {
          tmdbId: a.id,
          nama: a.name,
          slug: slug(a.name),
          fotoUrl: gambarTmdb(a.profile_path, "w185"),
        },
      });
      await prisma.peran.upsert({
        where: { filmId_pemeranId: { filmId: film.id, pemeranId: pemeran.id } },
        update: { karakter: a.character, urutan },
        create: {
          filmId: film.id,
          pemeranId: pemeran.id,
          karakter: a.character,
          urutan,
        },
      });
    }
    console.log("Masuk:", film.judul);
  }
}

if (process.argv[1]?.endsWith("tmdb.js")) {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });
  imporTmdb(prisma).finally(() => prisma.$disconnect());
}
