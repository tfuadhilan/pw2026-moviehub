import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { gagal, parseId } from "@/lib/api";

// DELETE /api/watchlist/[filmId]: keluarkan film dari watchlist user yang login.
export async function DELETE(request, { params }) {
  const { session, error } = await requireUser();
  if (error) return error;
  const filmId = parseId((await params).filmId);
  if (!filmId) return gagal("This film isn’t on your watchlist", 404);

  const hasil = await prisma.watchlist.deleteMany({ where: { userId: session.user.id, filmId } });
  if (hasil.count === 0) return gagal("This film isn’t on your watchlist", 404);
  return Response.json({ data: { filmId } });
}
