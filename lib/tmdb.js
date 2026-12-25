// Semua panggilan TMDB lewat file ini. Hanya dipakai di server.
const BASE = "https://api.themoviedb.org/3";

async function tmdb(path, params = {}) {
  const key = process.env.TMDB_API_KEY;
  if (!key) throw new Error("TMDB_API_KEY belum diisi di .env");
  const query = new URLSearchParams({ api_key: key, language: "en-US", ...params });
  const res = await fetch(`${BASE}${path}?${query}`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`TMDB gagal (${res.status})`);
  return res.json();
}

export const gambarTmdb = (path, ukuran = "w500") =>
  path ? `https://image.tmdb.org/t/p/${ukuran}${path}` : null;

export const trendingMingguan = async () => (await tmdb("/trending/movie/week")).results;
export const cariFilm = async (judul) => (await tmdb("/search/movie", { query: judul })).results;
export const detailFilm = (id) => tmdb(`/movie/${id}`, { append_to_response: "credits,videos" });
