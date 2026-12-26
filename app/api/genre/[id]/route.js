import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { errorPrisma, gagal, parseId, validasi } from "@/lib/api";
import { skemaGenre } from "@/lib/validasi/genre";

// PATCH /api/genre/[id]: ubah nama atau slug genre (khusus admin).
export async function PATCH(request, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const id = parseId((await params).id);
  if (!id) return gagal("Entry not found", 404);
  const hasil = await validasi(skemaGenre, request);
  if (hasil.error) return hasil.error;
  try {
    const genre = await prisma.genre.update({ where: { id }, data: hasil.data });
    return Response.json({ data: genre });
  } catch (e) {
    return errorPrisma(e);
  }
}

// DELETE /api/genre/[id]: hapus genre (khusus admin). Ditolak jika masih dipakai film.
export async function DELETE(request, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const id = parseId((await params).id);
  if (!id) return gagal("Entry not found", 404);
  try {
    const genre = await prisma.genre.delete({ where: { id } });
    return Response.json({ data: genre });
  } catch (e) {
    if (e.code === "P2003") return gagal("This genre still has movies. Move them to another genre first.");
    return errorPrisma(e);
  }
}