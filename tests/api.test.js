import { describe, expect, test } from "vitest";
import { parseId, slugify } from "@/lib/api";

describe("slugify", () => {
  test("mengubah judul menjadi slug huruf kecil", () => {
    expect(slugify("Dune: Part Two")).toBe("dune-part-two");
  });

  test("membuang tanda aksen dan tanda baca di ujung", () => {
    expect(slugify("  Amélie!  ")).toBe("amelie");
  });
});

describe("parseId", () => {
  test("menerima angka bulat positif", () => {
    expect(parseId("12")).toBe(12);
  });

  test("menolak nol, angka negatif, pecahan, dan teks", () => {
    for (const nilai of ["0", "-3", "1.5", "abc", null]) {
      expect(parseId(nilai)).toBeNull();
    }
  });
});
