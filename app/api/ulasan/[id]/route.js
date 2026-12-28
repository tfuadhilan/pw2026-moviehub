import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { gagal, parseId, validasi } from "@/lib/api";
import { skemaUbahUlasan } from "@/lib/validasi/ulasan";

// Ambil ulasan dan cek siapa pemiliknya. Balasan error sudah siap dikirim.
async function ulasanMilik(params, bolehAdmin) {
  const { session, error } = await requireUser();
  if (error) return { error };
  const id = parseId((await params).id);
  const ulasan = id && (await prisma.ulasan.findUnique({ where: { id } }));
  if (!ulasan) return { error: gagal("Review not found", 404) };
  const pemilik = ulasan.userId === session.user.id;
  const admin = bolehAdmin && session.user.role === "admin";
  if (!pemilik && !admin)
    return { error: gagal("This isn’t your review", 403) };
  return { ulasan };
}

// PATCH /api/ulasan/[id]: ubah rating atau isi (hanya pemilik).
export async function PATCH(request, { params }) {
  const { ulasan, error } = await ulasanMilik(params, false);
  if (error) return error;
  const hasil = await validasi(skemaUbahUlasan, request);
  if (hasil.error) return hasil.error;
  const data = await prisma.ulasan.update({
    where: { id: ulasan.id },
    data: hasil.data,
  });
  return Response.json({ data });
}

// DELETE /api/ulasan/[id]: hapus ulasan (pemilik atau admin).
export async function DELETE(request, { params }) {
  const { ulasan, error } = await ulasanMilik(params, true);
  if (error) return error;
  await prisma.ulasan.delete({ where: { id: ulasan.id } });
  return Response.json({ data: { id: ulasan.id } });
}
