import { Star } from "lucide-react";

// Lima bintang untuk menampilkan rating ulasan.
export function Bintang({ rating }) {
  return (
    <span
      role="img"
      aria-label={`${rating} out of 5 stars`}
      className="flex gap-0.5 text-primary"
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`size-4 ${n <= rating ? "fill-current" : "opacity-40"}`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}
