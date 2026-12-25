// Cara menulis data film di layar, supaya sama di semua halaman.

// 166 menjadi "2h 46m".
export const tulisDurasi = (menit) => `${Math.floor(menit / 60)}h ${menit % 60}m`;

// 8 menjadi "★ 8.0", tanpa rating menjadi "".
export const tulisRating = (rating) => (rating == null ? "" : `★ ${rating.toFixed(1)}`);

// Desain memakai singkatan Sci-fi untuk genre Science fiction.
export const tulisGenre = (nama) => (/^science fiction$/i.test(nama) ? "Sci-fi" : nama);

// "2024 · Sci-fi · ★ 8.1". Pemisahnya bisa diganti, bagian yang kosong dilewati.
export const tulisMeta = (film, pemisah = " · ") =>
  [film.tahun, tulisGenre(film.genre.nama), tulisRating(film.ratingTmdb)].filter(Boolean).join(pemisah);

// Tanggal bergaya "Dec 13, 2026".
export const tulisTanggal = (tanggal, timeZone = "Asia/Jakarta") =>
  new Date(tanggal).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone });