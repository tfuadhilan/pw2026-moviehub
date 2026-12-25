import "dotenv/config";
import { prisma } from "../lib/prisma.js";
import { seedFilm } from "./seed/film.js";
seedFilm()
  .then(() => console.log("Seed selesai"))
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
