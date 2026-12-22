import { prisma } from "../../lib/prisma.js";
import { slugify } from "../../lib/api.js";

const genre = ["Science fiction", "Crime", "Drama", "Action", "Adventure", "Animation", "Horror", "Comedy"];
// judul, tahun, durasi, rating, genre, pemeran
const film = [
  ["Dune: Part Two", 2024, 166, 8.1, 0, ["Timothée Chalamet", "Zendaya"]],
  ["Interstellar", 2014, 169, 8.5, 0, ["Matthew McConaughey", "Anne Hathaway"]],
  ["Arrival", 2016, 116, 7.6, 0, ["Amy Adams", "Jeremy Renner"]],
  ["Blade Runner 2049", 2017, 164, 7.6, 0, ["Ryan Gosling", "Ana de Armas"]],
  ["The Batman", 2022, 176, 7.7, 1, ["Robert Pattinson", "Zoë Kravitz"]],
  ["Heat", 1995, 170, 7.9, 1, ["Al Pacino", "Robert De Niro"]],
  ["Whiplash", 2014, 107, 8.4, 2, ["Miles Teller", "J.K. Simmons"]],
  ["Mad Max: Fury Road", 2015, 121, 7.6, 3, ["Tom Hardy", "Charlize Theron"]],
  ["The Revenant", 2015, 156, 7.5, 4, ["Leonardo DiCaprio"]],
  ["Spirited Away", 2001, 125, 8.5, 5, ["Rumi Hiiragi"]],
  ["Get Out", 2017, 104, 7.6, 6, ["Daniel Kaluuya"]],
  ["The Grand Budapest Hotel", 2014, 100, 8.0, 7, ["Ralph Fiennes"]],
];

export async function seedFilm() {
  const ids = [];
  for (const nama of genre) {
    const slug = slugify(nama);
    ids.push((await prisma.genre.upsert({ where: { slug }, update: {}, create: { nama, slug } })).id);
  }
  for (const [judul, tahun, durasiMenit, ratingTmdb, g, pemeran] of film) {
    const slug = slugify(judul);
    const f = await prisma.film.upsert({
      where: { slug },
      update: {},
      create: { judul, slug, tahun, durasiMenit, ratingTmdb, genreId: ids[g], status: "TERBIT", sinopsis: `Sinopsis ${judul}.` },
    });
    for (const [urutan, nama] of pemeran.entries()) {
      const p = await prisma.pemeran.upsert({ where: { slug: slugify(nama) }, update: {}, create: { nama, slug: slugify(nama) } });
      await prisma.peran.upsert({
        where: { filmId_pemeranId: { filmId: f.id, pemeranId: p.id } },
        update: {},
        create: { filmId: f.id, pemeranId: p.id, karakter: "Pemeran utama", urutan },
      });
    }
  }
}
