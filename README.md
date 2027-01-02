# MovieHub

Katalog film dengan trailer, ulasan, watchlist, dan koleksi kurasi. Tugas besar Pemrograman Web 2026, Kelompok 1.

- **Aplikasi live:** https://pw2026-moviehub.vercel.app
- **Repositori:** https://github.com/tfuadhilan/pw2026-moviehub

## Anggota dan pembagian tugas

| Nama | NIM | GitHub | Tugas utama |
| --- | --- | --- | --- |
| Tanwirul Fuadhilan (ketua) | 243040021 | tfuadhilan | Akun, role, profil, layout, deploy, login Google, email selamat datang |
| Nazriel | 243040026 | NazrielBintang | Katalog publik, detail film, trailer, halaman About, Vitest, Playwright |
| Nanas | 243040130 | nandaasyblla | Dashboard admin, CRUD film, genre, pemeran, upload poster |
| Andika |243040034 | AndhikaAshari | Watchlist, koleksi kurasi, rekomendasi Gemini |
| Lestari | 243040044 | lestari1202 | Ulasan dan rating, trending, impor TMDB, laporan PDF |

## Akun demo

| Peran | Email | Kata sandi |
| --- | --- | --- |
| Admin | admin@moviehub.test | AdminDemo123 |
| User | user@moviehub.test | UserDemo123 |

## Fitur

- Katalog film dengan pencarian langsung dan filter genre, halaman detail, dan trailer.
- Daftar, masuk, dan login Google dengan Better Auth. Role admin dan user.
- Dashboard admin: ringkasan, CRUD film, genre, pemeran, koleksi, dan moderasi ulasan.
- REST API dengan validasi Zod, pagination, dan kode status 200, 201, 400, 401, 403, 404.
- Watchlist, ulasan dan rating, koleksi kurasi, dan halaman trending dari TMDB.

## Fitur bonus

| Bonus | Lokasi kode |
| --- | --- |
| Login Google | lib/auth.js, components/akun/form-akun.jsx |
| Email selamat datang (Resend) | lib/email.js, lib/auth.js |
| Unit test (Vitest) | tests/ |
| End-to-end test (Playwright) | e2e/ |
| Upload poster ke Supabase Storage | lib/storage.js, app/api/upload/route.js |
| Rekomendasi AI (Gemini) | lib/gemini.js, app/api/rekomendasi/route.js |
| Laporan PDF | lib/pdf/laporan.jsx, app/api/laporan/route.js |

## Teknologi

Next.js 16 (App Router), React 19, Prisma 7, PostgreSQL (Supabase), Better Auth, Tailwind CSS 4, shadcn/ui, Zod, TMDB API.

## Menjalankan di laptop

Salin .env.example menjadi .env dan isi semua nilainya. Lalu jalankan perintah ini dan buka http://localhost:3000.

```
npm ci
npx prisma migrate deploy
npm run db:seed
npx tsx prisma/seed/tmdb.js
npm run dev
```

Perintah lain: `npm run lint`, `npm test` (Vitest), `npm run test:e2e` (Playwright).

## ERD

[isi]

## AI Log

| Anggota | Alat | Dipakai untuk | Yang dicek sendiri |
| --- | --- | --- | --- |
| Tanwirul | Claude | Panduan langkah dan kode halaman profil, akun demo, login Google, email selamat datang, dan README | Lint, build, dan tes di browser |
| Nazriel | [isi] | [isi] | [isi] |
| Nanas | Claude | Panduan cara tes API di Postman, mengatasi error Tailwind, dan membuat ERD | tes di browser |
| Andika | [isi] | [isi] | [isi] |
| Lestari | [isi] | [isi] | [isi] |