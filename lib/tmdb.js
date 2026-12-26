// Semua panggilan TMDB lewat file ini. Hanya dipakai di server.
const BASE = "https://api.themoviedb.org/3";

async function tmdb(path, params = {}) {
  const key = process.env.TMDB_API_KEY;
  if (!key) throw new Error("TMDB_API_KEY belum diisi di .env");
  const query = new URLSearchParams({
    api_key: key,
    language: "en-US",
    ...params,
  });
  const res = await fetch(`${BASE}${path}?${query}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`TMDB gagal (${res.status})`);
  return res.json();
}

export const gambarTmdb = (path, ukuran = "w500") =>
  path ? `https://image.tmdb.org/t/p/${ukuran}${path}` : null;

export const trendingMingguan = async () =>
  (await tmdb("/trending/movie/week")).results;
export const cariFilm = async (judul) =>
  (await tmdb("/search/movie", { query: judul })).results;
export const detailFilm = (id) =>
  tmdb(`/movie/${id}`, { append_to_response: "credits,videos" });

// Nomor genre film TMDB, dari https://developer.themoviedb.org/reference/genre-movie-list
const GENRE_TMDB = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science fiction",
  10770: "TV movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};
export const namaGenreTmdb = (id) => GENRE_TMDB[id] ?? "Film";
