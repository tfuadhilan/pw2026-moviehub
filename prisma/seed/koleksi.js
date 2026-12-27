// Seed dua koleksi kurasi sesuai desain. Film diambil dari seed film berdasarkan slug.
// Jalankan sendiri: npx tsx prisma/seed/koleksi.js (setelah npm run db:seed)
import "dotenv/config";
import { prisma } from "../../lib/prisma.js";

const KOLEKSI = [
  {
    judul: "Other Worlds",
    slug: "other-worlds",
    deskripsi: "Science fiction that makes the familiar feel strange.",
    film: ["dune-part-two", "interstellar", "arrival", "blade-runner-2049"],
  },
  {
    judul: "Beyond the Stars",
    slug: "beyond-the-stars",
    deskripsi: "Stories about the distance we’ll travel for one another.",
    film: ["interstellar", "arrival", "dune-part-two"],
  },
];

export async function seedKoleksi() {
  for (const { film, ...data } of KOLEKSI) {
    const koleksi = await prisma.koleksi.upsert({ where: { slug: data.slug }, update: data, create: data });
    for (const [urutan, slug] of film.entries()) {
      const f = await prisma.film.findUnique({ where: { slug } });
      if (!f) continue;
      await prisma.koleksiFilm.upsert({
        where: { koleksiId_filmId: { koleksiId: koleksi.id, filmId: f.id } },
        update: { urutan },
        create: { koleksiId: koleksi.id, filmId: f.id, urutan },
      });
    }
    console.log("Koleksi:", koleksi.judul);
  }
}

if (process.argv[1]?.endsWith("koleksi.js")) {
  seedKoleksi().finally(() => prisma.$disconnect());
}
