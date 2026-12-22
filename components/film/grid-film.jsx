import { KartuFilm } from "@/components/film/kartu-film";

// Daftar kartu film: 2 kolom di HP, 4 di tablet, 6 di desktop.
export function GridFilm({ film }) {
  if (film.length === 0) {
    return <p className="text-muted-foreground">Belum ada film.</p>;
  }
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
      {film.map((f) => (
        <KartuFilm key={f.id} film={f} />
      ))}
    </div>
  );
}
