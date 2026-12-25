// Kepala halaman dashboard: label kecil, judul, keterangan, dan tombol di kanan.
export function KepalaDashboard({ label, judul, keterangan, children }) {
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      {" "}
      <div className="flex flex-col gap-1.5">
        {" "}
        <p className="label-kecil">{label}</p>{" "}
        <h1 className="text-4xl font-bold tracking-tight">{judul}</h1>{" "}
        <p className="text-sm text-muted-foreground">{keterangan}</p>{" "}
      </div>{" "}
      {children}{" "}
    </div>
  );
}
