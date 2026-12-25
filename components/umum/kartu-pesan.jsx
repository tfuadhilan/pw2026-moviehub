// Kotak pesan di tengah untuk state kosong, gagal, dan 404. Tombol diisi lewat children.
export function KartuPesan({ ikon: Ikon, judul, isi, children }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card px-6 py-10 text-center">
      <Ikon className="size-6 text-primary" aria-hidden="true" />
      <h2 className="text-xl font-bold uppercase md:text-2xl">{judul}</h2>
      <p className="max-w-md text-sm text-muted-foreground">{isi}</p>
      {children}
    </div>
  );
}
