import { KartuFilm } from "@/components/film/kartu-film";

export const kelasGrid = "grid grid-cols-2 gap-4 md:grid-cols-4";

// Daftar kartu film: 2 kolom di HP, 4 di tablet dan desktop.
export function GridFilm({
  film,
  bernomor = false,
  pertamaLebar = false,
  rasio,
}) {
  return (
    <div className={kelasGrid}>
      {film.map((f, i) => (
        <KartuFilm
          key={f.id}
          film={f}
          nomor={bernomor ? i + 1 : undefined}
          lebar={pertamaLebar && i === 0}
          rasio={rasio}
        />
      ))}
    </div>
  );
}

// Kotak abu-abu berkedip selama film dimuat.
export function KerangkaGrid({ jumlah = 8 }) {
  return (
    <div className={kelasGrid} aria-hidden="true">
      {Array.from({ length: jumlah }, (_, i) => (
        <div
          key={i}
          className="aspect-[13/14] animate-pulse rounded-xl bg-card"
        />
      ))}
    </div>
  );
}
