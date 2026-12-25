import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Menggabungkan class Tailwind, class yang bentrok diambil yang terakhir.
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}