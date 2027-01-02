import { z } from "zod";
import { alamatGambar } from "./gambar";
import { slug } from "./slug";

const tahunMaks = new Date().getFullYear() + 5;

// Aturan isian film, dipakai di POST dan PATCH /api/film.
export const skemaFilm = z.object({
  judul: z
    .string({ error: "Movie title is required" })
    .trim()
    .min(1, "Movie title is required")
    .max(200, "Movie title can be at most 200 characters"),
  slug,
  sinopsis: z.string({ error: "Synopsis is required" }).trim().min(1, "Synopsis is required"),
  tahun: z.coerce
    .number({ error: "Year must be a number" })
    .int("Year must be a number")
    .min(1888, "Year is not valid")
    .max(tahunMaks, "Year is not valid"),
  durasiMenit: z.coerce
    .number({ error: "Runtime must be a number" })
    .int("Runtime must be a number")
    .positive("Runtime must be more than 0")
    .max(1000, "Runtime is not valid"),
  genreId: z.coerce.number({ error: "Choose a genre" }).int("Choose a genre").positive("Choose a genre"),
  // Kolom kosong di form berarti belum ada rating.
  ratingTmdb: z
    .preprocess(
      (v) => (v === "" ? null : v),
      z.coerce
        .number({ error: "Rating must be 0 to 10" })
        .min(0, "Rating must be 0 to 10")
        .max(10, "Rating must be 0 to 10")
        .nullable(),
    )
    .optional(),
  status: z.enum(["DRAFT", "TERBIT"], { error: "Visibility must be DRAFT or TERBIT" }).optional(),
  posterUrl: alamatGambar("Poster must be a TMDB or uploaded image"),
  posterPath: z.string().trim().max(200, "Poster path is too long").optional(),
  trailerKey: z
    .union([z.literal(""), z.string().trim().regex(/^[\w-]{11}$/)], { error: "YouTube trailer key must be 11 characters" })
    .optional(),
});

// PATCH boleh mengirim sebagian kolom saja.
export const skemaUbahFilm = skemaFilm.partial();

// Kolom kosong disimpan sebagai null, bukan teks kosong.
export function rapikanFilm(data) {
  const hasil = { ...data };
    for (const kolom of ["posterUrl", "posterPath", "trailerKey"]) {
    
    if (hasil[kolom] === "") hasil[kolom] = null;
  }
  return hasil;
}