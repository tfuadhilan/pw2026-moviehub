import { describe, expect, test } from "vitest";
import { skemaFilm, skemaUbahFilm } from "@/lib/validasi/film";
import { skemaUlasan } from "@/lib/validasi/ulasan";

const filmBenar = {
  judul: "Interstellar",
  sinopsis: "A team of explorers searches for a new home for humanity.",
  tahun: "2014",
  durasiMenit: "169",
  genreId: "1",
};

describe("skemaFilm", () => {
  test("menerima film lengkap dan mengubah teks angka menjadi angka", () => {
    const hasil = skemaFilm.safeParse(filmBenar);
    expect(hasil.success).toBe(true);
    expect(hasil.data.tahun).toBe(2014);
  });

  test("menolak judul kosong dengan pesan yang jelas", () => {
    const hasil = skemaFilm.safeParse({ ...filmBenar, judul: "  " });
    expect(hasil.success).toBe(false);
    expect(hasil.error.issues[0].message).toBe("Movie title is required");
  });

  test("menolak status selain DRAFT dan TERBIT", () => {
    expect(skemaFilm.safeParse({ ...filmBenar, status: "ARSIP" }).success).toBe(
      false,
    );
  });

  test("menolak poster dari situs selain TMDB dan Supabase", () => {
    const posterUrl = "https://contoh.com/poster.jpg";
    expect(skemaFilm.safeParse({ ...filmBenar, posterUrl }).success).toBe(
      false,
    );
  });

  test("ubah sebagian tidak ikut mengubah status film", () => {
    expect(skemaUbahFilm.parse({ tahun: 2015 })).toEqual({ tahun: 2015 });
  });
});

describe("skemaUlasan", () => {
  test("menerima rating 1 sampai 5", () => {
    expect(
      skemaUlasan.safeParse({ filmId: 1, rating: 5, isi: "Great" }).success,
    ).toBe(true);
  });

  test("menolak rating di luar 1 sampai 5", () => {
    for (const rating of [0, 6]) {
      const hasil = skemaUlasan.safeParse({ filmId: 1, rating, isi: "Great" });
      expect(hasil.error.issues[0].message).toBe("Choose a rating from 1 to 5");
    }
  });
});
