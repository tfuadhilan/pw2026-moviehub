import { z } from "zod";
import { slug } from "./slug";

// POST /api/koleksi. filmIds berisi id film sesuai urutan tampil.
export const skemaKoleksi = z.object({
  judul: z.string({ error: "Title is required" }).trim().min(1, "Title is required").max(100, "Title can be at most 100 characters"),
  slug,
  deskripsi: z.string().trim().max(300, "Description can be at most 300 characters").optional(),
  filmIds: z
    .array(z.int().positive(), { error: "Add at least one film" })
    .min(1, "Add at least one film")
    .refine((ids) => new Set(ids).size === ids.length, "A film can only be added once"),
});

// PATCH /api/koleksi/[id]: boleh mengirim sebagian saja.
export const skemaUbahKoleksi = skemaKoleksi.partial();
