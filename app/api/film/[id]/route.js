import { prisma } from "@/lib/prisma";
import { getSession, requireAdmin } from "@/lib/session";
import { errorPrisma, gagal, parseId, validasi } from "@/lib/api";
import { rapikanFilm, skemaUbahFilm } from "@/lib/validasi/film";

// GET /api/film/[id]: detail film. Film DRAFT hanya bisa dilihat admin.
export async function GET(request, { params }) {
  const id = parseId((await params).id);
  if (!id) return gagal("Entry not found", 404);
  const session = await getSession();
  const film = await prisma.film.findUnique({
    where: { id },
    include: {
      genre: true,
      peran: { orderBy: { urutan: "asc" }, include: { pemeran: true } },
    },
  });
  if (!film || (film.status !== "TERBIT" && session?.user.role !== "admin")) {
    return gagal("Entry not found", 404);
  }
  return Response.json({ data: film });
}

// PATCH /api/film/[id]: ubah sebagian kolom film (khusus admin).
export async function PATCH(request, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const id = parseId((await params).id);
  if (!id) return gagal("Entry not found", 404);
  const hasil = await validasi(skemaUbahFilm, request);
  if (hasil.error) return hasil.error;
  try {
    const film = await prisma.film.update({
      where: { id },
      data: rapikanFilm(hasil.data),
    });
    return Response.json({ data: film });
  } catch (e) {
    return errorPrisma(e);
  }
}

// DELETE /api/film/[id]: hapus film (khusus admin). Peran, ulasan, dan watchlist ikut terhapus.
export async function DELETE(request, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const id = parseId((await params).id);
  if (!id) return gagal("Entry not found", 404);
  try {
    const film = await prisma.film.delete({ where: { id } });
    return Response.json({ data: film });
  } catch (e) {
    return errorPrisma(e);
  }
}
