import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { gagal } from "@/lib/api";
import { tanyaGeminiJson } from "@/lib/gemini";

const JUMLAH = 3;
const INSTRUKSI =
  `You are a film curator for MovieHub. Pick ${JUMLAH} films from the catalog that suit the member, ` +
  "based on their watchlist. Only use slugs from the catalog, never films from the watchlist. " +
  'Answer only with JSON shaped like [{"slug": "...", "alasan": "one short English sentence"}].';

// GET /api/rekomendasi: rekomendasi film dari Gemini berdasarkan watchlist user yang login.
export async function GET() {
  const { session, error } = await requireUser();
  if (error) return error;

  const [watchlist, katalog] = await Promise.all([
    prisma.watchlist.findMany({ where: { userId: session.user.id }, include: { film: { include: { genre: true } } } }),
    prisma.film.findMany({ where: { status: "TERBIT" }, include: { genre: true } }),
  ]);
  if (watchlist.length === 0) return gagal("Save at least one film, then try again.");

  const sudahAda = new Set(watchlist.map((w) => w.filmId));
  const pilihan = katalog.filter((f) => !sudahAda.has(f.id));
  const baris = (f) => `- ${f.slug}: ${f.judul} (${f.tahun}), ${f.genre.nama}`;
  const pertanyaan = `Watchlist:\n${watchlist.map((w) => baris(w.film)).join("\n")}\n\nCatalog:\n${pilihan.map(baris).join("\n")}`;

  let jawaban;
  try {
    jawaban = await tanyaGeminiJson(INSTRUKSI, pertanyaan);
  } catch (e) {
    console.error(e);
    return gagal("The recommendation service didn’t respond. Your watchlist is safe.", 503);
  }

  // Jawaban AI dicocokkan lagi dengan katalog, supaya slug karangan dan film ganda tidak ikut tampil.
  const sisa = new Map(pilihan.map((f) => [f.slug, f]));
  const data = [];
  for (const r of Array.isArray(jawaban) ? jawaban : []) {
    const film = sisa.get(r?.slug);
    if (!film || data.length === JUMLAH) continue;
    sisa.delete(r.slug);
    data.push({ film, alasan: String(r.alasan ?? "") });
  }
  return Response.json({ data });
}
