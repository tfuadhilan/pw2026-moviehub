import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { errorPrisma, slugify, validasi } from "@/lib/api";
import { skemaGenre } from "@/lib/validasi/genre";

// GET /api/genre: semua genre beserta jumlah filmnya.
export async function GET() {
  const genre = await prisma.genre.findMany({
    orderBy: { nama: "asc" },
    include: { _count: { select: { film: true } } },
  });
  return Response.json({ data: genre });
}

// POST /api/genre: tambah genre (khusus admin).
export async function POST(request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const hasil = await validasi(skemaGenre, request);
  if (hasil.error) return hasil.error;
  const { nama, slug = slugify(nama) } = hasil.data;
  try {
    const genre = await prisma.genre.create({ data: { nama, slug } });
    return Response.json({ data: genre }, { status: 201 });
  } catch (e) {
    return errorPrisma(e);
  }
}