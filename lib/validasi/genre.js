import { z } from "zod";
import { slug } from "./slug";
// Aturan isian genre, dipakai di POST dan PATCH /api/genre.
export const skemaGenre = z.object({
  nama: z
    .string({ error: "Genre name is required" })
    .trim()
    .min(1, "Genre name is required")
    .max(50, "Genre name can be at most 50 characters"),
  slug,
});
