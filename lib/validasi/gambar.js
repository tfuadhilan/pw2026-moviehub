import { z } from "zod";

// Alamat gambar boleh kosong. next/image hanya menerima gambar dari TMDB dan Supabase (lihat next.config.mjs).
export const alamatGambar = (pesan) =>
  z
    .union(
      [
        z.literal(""),
        z.url({ protocol: /^https$/, hostname: /^(image\.tmdb\.org|[a-z0-9]+\.supabase\.co)$/ }),
      ],
      { error: pesan },
    )
    .optional();