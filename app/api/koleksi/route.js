import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { errorPrisma, gagal, slugify, validasi } from "@/lib/api";
import { ambilSemuaKoleksi } from "@/lib/koleksi";
import { skemaKoleksi } from "@/lib/validasi/koleksi";

// GET /api/koleksi: semua koleksi (publik).
export async function GET() {
  return Response.json({ data: await ambilSemuaKoleksi() });
}

// POST /api/koleksi: buat koleksi beserta filmnya (khusus admin).
export async function POST(request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const hasil = await validasi(skemaKoleksi, request);
  if (hasil.error) return hasil.error;
  const { judul, slug = slugify(judul), deskripsi, filmIds } = hasil.data;
  try {
    const data = await prisma.koleksi.create({
      data: {
        judul,
        slug,
        deskripsi: deskripsi || null,
        film: { createMany: { data: filmIds.map((filmId, urutan) => ({ filmId, urutan })) } },
      },
    });
    return Response.json({ data }, { status: 201 });
  } catch (e) {
    if (e.code === "P2003") return gagal("One of the films doesn’t exist");
    return errorPrisma(e);
  }
}
