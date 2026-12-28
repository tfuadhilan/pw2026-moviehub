import { prisma } from "@/lib/prisma";
import { getSession, requireAdmin } from "@/lib/session";
import { errorPrisma, halaman, slugify, validasi } from "@/lib/api";
import { rapikanFilm, skemaFilm } from "@/lib/validasi/film";

// GET /api/film?cari=&genre=&halaman=: publik hanya melihat film TERBIT, admin melihat semua.
export async function GET(request) {
  const session = await getSession();
  const admin = session?.user.role === "admin";
  const { cari, genre, page, take, skip } = halaman(request, 10);
  const where = {
    ...(!admin && { status: "TERBIT" }),
    ...(cari && { judul: { contains: cari, mode: "insensitive" } }),
    ...(genre && { genre: { slug: genre } }),
  };
  const [data, total] = await Promise.all([
    prisma.film.findMany({
      where,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      include: { genre: true },
      take,
      skip,
    }),
    prisma.film.count({ where }),
  ]);
  return Response.json({ data, total, halaman: page, jumlahHalaman: Math.max(1, Math.ceil(total / take)) });
}

// POST /api/film: tambah film (khusus admin).
export async function POST(request) {
  const { error } = await requireAdmin();
  if (error) return error;
  const hasil = await validasi(skemaFilm, request);
  if (hasil.error) return hasil.error;
  const data = rapikanFilm(hasil.data);
  try {
    const film = await prisma.film.create({ data: { ...data, slug: data.slug ?? slugify(data.judul) } });
    return Response.json({ data: film }, { status: 201 });
  } catch (e) {
    return errorPrisma(e);
  }
}