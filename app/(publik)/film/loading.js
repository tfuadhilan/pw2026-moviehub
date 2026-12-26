import { KerangkaGrid } from "@/components/film/grid-film";

// Tampil selama Explore dan detail film dimuat.
export default function MemuatFilm() {
  return (
    <div className="wadah flex flex-col gap-6 py-6">
      <div className="h-40 animate-pulse rounded-2xl bg-card" />
      <KerangkaGrid />
    </div>
  );
}
