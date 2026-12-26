// Baris abu-abu berkedip selama data trending dimuat dari TMDB.
export default function MemuatTrending() {
  return (
    <div
      className="wadah flex flex-col gap-3 py-4"
      role="status"
      aria-label="Loading"
    >
      {Array.from({ length: 6 }, (_, i) => (
        <div
          key={i}
          className="h-22 animate-pulse rounded-xl bg-card md:h-30"
        />
      ))}
    </div>
  );
}
