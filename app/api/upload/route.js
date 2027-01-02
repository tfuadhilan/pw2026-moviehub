import { requireAdmin } from "@/lib/session";
import { gagal } from "@/lib/api";
import { unggahPoster } from "@/lib/storage";

const JENIS = ["image/jpeg", "image/png", "image/webp"];
const UKURAN_MAKS = 2 * 1024 * 1024; // 2 MB

// POST /api/upload: unggah satu gambar poster (khusus admin). Body berupa form-data dengan kolom file.
export async function POST(request) {
  const { error } = await requireAdmin();
  if (error) return error;

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!file || typeof file === "string") return gagal("Choose an image first");
  if (!JENIS.includes(file.type)) return gagal("Pick a JPG, PNG or WebP image");
  if (file.size > UKURAN_MAKS) return gagal("That’s over the 2 MB limit. Pick a JPG, PNG or WebP under 2 MB.");

  try {
    return Response.json({ data: await unggahPoster(file) }, { status: 201 });
  } catch (e) {
    console.error(e);
    return gagal("The upload didn’t go through. Please try again.", 503);
  }
}