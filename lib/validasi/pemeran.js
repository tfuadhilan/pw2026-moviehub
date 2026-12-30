import { z } from "zod";
import { alamatGambar } from "./gambar";
import { slug } from "./slug";

// Aturan isian pemeran, dipakai di POST dan PATCH /api/pemeran.
export const skemaPemeran = z.object({
  nama: z
    .string({ error: "Full name is required" })
    .trim()
    .min(1, "Full name is required")
    .max(100, "Full name can be at most 100 characters"),
  slug,
  fotoUrl: alamatGambar("Photo must be a TMDB image address"),
});

export const skemaUbahPemeran = skemaPemeran.partial();