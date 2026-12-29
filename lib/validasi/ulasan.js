import { z } from "zod";

const rating = z.coerce
  .number({ error: "Choose a rating from 1 to 5" })
  .int("Choose a rating from 1 to 5")
  .min(1, "Choose a rating from 1 to 5")
  .max(5, "Choose a rating from 1 to 5");
const isi = z
  .string({ error: "Write your review first" })
  .trim()
  .min(1, "Write your review first")
  .max(1000, "Your review can be at most 1000 characters");

// POST /api/ulasan
export const skemaUlasan = z.object({
  filmId: z.coerce
    .number({ error: "filmId must be a number" })
    .int("filmId must be a number")
    .positive("filmId must be a number"),
  rating,
  isi,
});

// PATCH /api/ulasan/[id]: boleh mengirim rating, isi, atau keduanya.
export const skemaUbahUlasan = z.object({ rating, isi }).partial();
