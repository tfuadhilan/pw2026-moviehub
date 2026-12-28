import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { gagal, parseId, validasi } from "@/lib/api";
import { ambilUlasanFilm } from "@/lib/ulasan";
import { skemaUlasan } from "@/lib/validasi/ulasan";

// GET /api/ulasan?filmId=: ulasan satu film TERBIT beserta rata-rata rating (publik).
export async function GET(request) {
  const filmId = parseId(new URL(request.url).searchParams.get("filmId"));
  if (!filmId) return gagal("filmId is required");
  const film = await prisma.film.findFirst({
    where: { id: filmId, status: "TERBIT" },
  });
  if (!film) return gagal("Film not found", 404);
  const { ulasan, rataRata, jumlah } = await ambilUlasanFilm(filmId);
  return Response.json({ data: ulasan, rataRata, jumlah });
}

// POST /api/ulasan: tulis ulasan (user login). Satu user hanya satu ulasan per film.
export async function POST(request) {
  const { session, error } = await requireUser();
  if (error) return error;
  const hasil = await validasi(skemaUlasan, request);
  if (hasil.error) return hasil.error;
  const { filmId, rating, isi } = hasil.data;

  const film = await prisma.film.findFirst({
    where: { id: filmId, status: "TERBIT" },
  });
  if (!film) return gagal("Film not found", 404);

  try {
    const ulasan = await prisma.ulasan.create({
      data: { filmId, rating, isi, userId: session.user.id },
    });
    return Response.json({ data: ulasan }, { status: 201 });
  } catch (e) {
    if (e.code === "P2002") return gagal("You’ve already reviewed this film");
    throw e;
  }
}
