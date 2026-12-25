import { prisma } from "@/lib/prisma";
// GET /api/genre: semua genre beserta jumlah filmnya.
export async function GET() {
  const genre = await prisma.genre.findMany({
    orderBy: { nama: "asc" },
    include: { _count: { select: { film: true } } },
  });
  return Response.json({ data: genre });
}
