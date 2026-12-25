import Link from "next/link";

// Tanda mata dan tombol putar berwarna amber, lalu tulisan MOVIEHUB.
export function Logo({ href = "/" }) {
  return (
    <Link href={href} aria-label="MovieHub" className="inline-flex w-fit items-center gap-2 font-heading text-2xl tracking-wide">
      <svg viewBox="0 0 24 16" className="h-4 w-6" aria-hidden="true">
        <ellipse cx="12" cy="8" rx="12" ry="8" fill="var(--primary)" />
        <path d="M9.5 4.5v7l6-3.5z" fill="var(--background)" />
      </svg>
      MOVIEHUB
    </Link>
  );
}
