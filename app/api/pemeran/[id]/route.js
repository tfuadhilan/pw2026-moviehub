import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { errorPrisma, gagal, parseId, validasi } from "@/lib/api";
import { skemaUbahPemeran } from "@/lib/validasi/pemeran";

// PATCH /api/pemeran/[id]: ubah nama, slug, atau foto pemeran (khusus admin).
export async function PATCH(request, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const id = parseId((await params).id);
  if (!id) return gagal("Entry not found", 404);
  const hasil = await validasi(skemaUbahPemeran, request);
  if (hasil.error) return hasil.error;
  const data = { ...hasil.data };
  if (data.fotoUrl === "") data.fotoUrl = null;
  try {
    return Response.json({ data: await prisma.pemeran.update({ where: { id }, data }) });
  } catch (e) {
    return errorPrisma(e);
  }
}

// DELETE /api/pemeran/[id]: hapus pemeran (khusus admin). Perannya di film ikut terhapus.
export async function DELETE(request, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const id = parseId((await params).id);
  if (!id) return gagal("Entry not found", 404);
  try {
    return Response.json({ data: await prisma.pemeran.delete({ where: { id } }) });
  } catch (e) {
    return errorPrisma(e);
  }
}