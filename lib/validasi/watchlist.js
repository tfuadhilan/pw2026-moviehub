import { z } from "zod";

// Isian POST /api/watchlist: id film yang mau disimpan.
export const skemaWatchlist = z.object({
  filmId: z.coerce.number({ error: "filmId must be a number" }).int("filmId must be a number").positive("filmId must be a number"),
});
