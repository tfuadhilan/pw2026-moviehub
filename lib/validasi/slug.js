import { z } from "zod";
// URL slug: huruf kecil, angka, dan tanda hubung. Boleh tidak dikirim, API akan membuatnya dari nama.
export const slug = z
  .string()
  .trim()
  .max(200, "URL slug can be at most 200 characters")
  .regex(
    /^[a-z0-9]+(-[a-z0-9]+)*$/,
    "URL slug can only contain lowercase letters, numbers, and hyphens",
  )
  .optional();
