// Unggah file ke Supabase Storage lewat REST API, lalu kembalikan alamat publik dan lokasinya.
// Bucket harus dibuat dulu di dashboard Supabase dan diatur sebagai Public bucket.
const BUCKET = process.env.SUPABASE_BUCKET ?? "poster";

export async function unggahPoster(file) {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) throw new Error("Kunci Supabase Storage belum diisi");

  const path = `${crypto.randomUUID()}.${file.type.split("/")[1]}`;
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
      apikey: SUPABASE_SERVICE_ROLE_KEY,
      "Content-Type": file.type,
    },
    body: file,
  });
  if (!res.ok) throw new Error(`Supabase menolak unggahan (${res.status})`);
  return { url: `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`, path };
}