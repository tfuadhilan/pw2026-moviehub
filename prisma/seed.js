import "dotenv/config";
import { prisma } from "../lib/prisma.js";
import { seedFilm } from "./seed/film.js";
import { seedAkun } from "./seed/akun.js";
import { seedKoleksi } from "./seed/koleksi.js";

async function main() {
  await seedFilm();
  await seedAkun();
  await seedKoleksi();
}

main()
  .then(() => console.log("Seed selesai"))
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(() => prisma.$disconnect());
  