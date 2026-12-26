export const slugify = (s) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const gagal = (error, status = 400) =>
  Response.json({ error }, { status });

export function parseId(id) {
  const n = Number(id);
  return Number.isInteger(n) && n > 0 && n <= 2147483647 ? n : null;
}

export async function validasi(schema, request) {
  const hasil = schema.safeParse(await request.json().catch(() => null));
  if (!hasil.success) return { error: gagal(hasil.error.issues[0].message) };
  return { data: hasil.data };
}

export function halaman(request, perHalaman = 5) {
  const q = new URL(request.url).searchParams;
  const page = Math.max(1, parseInt(q.get("halaman")) || 1);
  return {
    cari: q.get("cari") ?? "",
    genre: q.get("genre"),
    page,
    take: perHalaman,
    skip: (page - 1) * perHalaman,
  };
}

export function errorPrisma(e) {
  if (e.code === "P2002") return gagal("That name or URL slug is already in use");
  if (e.code === "P2003") return gagal("This entry is still in use, or its genre doesn’t exist");
  if (e.code === "P2025") return gagal("Entry not found", 404);
  throw e;
}
