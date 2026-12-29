import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { errorPrisma, gagal, parseId, validasi } from "@/lib/api";
import { skemaUbahKoleksi } from "@/lib/validasi/koleksi";

// PATCH /api/koleksi/[id]: ubah koleksi (khusus admin). Jika filmIds dikirim, isi dan urutannya diganti.
export async function PATCH(request, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const id = parseId((await params).id);
  if (!id) return gagal("Entry not found", 404);
  const hasil = await validasi(skemaUbahKoleksi, request);
  if (hasil.error) return hasil.error;
  const { filmIds, ...data } = hasil.data;
  if (data.deskripsi === "") data.deskripsi = null;
  // Perintah bersarang di satu update berjalan sebagai satu transaksi.
  const film = filmIds && {
    deleteMany: {},
    createMany: { data: filmIds.map((filmId, urutan) => ({ filmId, urutan })) },
  };
  try {
    return Response.json({ data: await prisma.koleksi.update({ where: { id }, data: { ...data, film } }) });
  } catch (e) {
    if (e.code === "P2003") return gagal("One of the films doesn’t exist");
    return errorPrisma(e);
  }
}

// DELETE /api/koleksi/[id]: hapus koleksi (khusus admin). Filmnya tidak ikut terhapus.
export async function DELETE(request, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const id = parseId((await params).id);
  if (!id) return gagal("Entry not found", 404);
  try {
    return Response.json({ data: await prisma.koleksi.delete({ where: { id } }) });
  } catch (e) {
    return errorPrisma(e);
  }
}
