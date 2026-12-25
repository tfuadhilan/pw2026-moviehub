import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { gagal, validasi } from "@/lib/api";
import { skemaWatchlist } from "@/lib/validasi/watchlist";

// GET /api/watchlist: daftar film di watchlist user yang login.
export async function GET() {
  const { session, error } = await requireUser();
  if (error) return error;
  const data = await prisma.watchlist.findMany({
    where: { userId: session.user.id, film: { status: "TERBIT" } },
    orderBy: { createdAt: "desc" },
    include: { film: { include: { genre: true } } },
  });
  return Response.json({ data });
}

// POST /api/watchlist: simpan satu film ke watchlist.
export async function POST(request) {
  const { session, error } = await requireUser();
  if (error) return error;
  const hasil = await validasi(skemaWatchlist, request);
  if (hasil.error) return hasil.error;
  const { filmId } = hasil.data;

  const film = await prisma.film.findFirst({ where: { id: filmId, status: "TERBIT" } });
  if (!film) return gagal("Film not found", 404);

  try {
    const data = await prisma.watchlist.create({ data: { userId: session.user.id, filmId } });
    return Response.json({ data }, { status: 201 });
  } catch (e) {
    if (e.code === "P2002") return gagal("This film is already on your watchlist");
    throw e;
  }
}
