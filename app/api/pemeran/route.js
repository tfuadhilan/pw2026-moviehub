import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { errorPrisma, halaman, slugify, validasi } from "@/lib/api";
import { skemaPemeran } from "@/lib/validasi/pemeran";

// GET /api/pemeran?cari=&halaman=: daftar pemeran beserta jumlah filmnya (publik).
export async function GET(request) {
  const { cari, page, take, skip } = halaman(request, 20);
  const where = { nama: { contains: cari, mode: "insensitive" } };
  const [data, total] = await Promise.all([
    prisma.pemeran.findMany({
      where,
      orderBy: { nama: "asc" },
      include: { _count: { select: { peran: true } } },
      take,
      skip,
    }),
    prisma.pemeran.count({ where }),
  ]);
  return Response.json({ data, total, halaman: page, jumlahHalaman: Math.max(1, Math.ceil(total / take)) });
}

// POST /api/pemeran: tambah pemeran (khusus admin).
export async function POST(request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const hasil = await validasi(skemaPemeran, request);
  if (hasil.error) return hasil.error;
  const { nama, slug = slugify(nama), fotoUrl } = hasil.data;
  try {
    const data = await prisma.pemeran.create({ data: { nama, slug, fotoUrl: fotoUrl || null } });
    return Response.json({ data }, { status: 201 });
  } catch (e) {
    return errorPrisma(e);
  }
}