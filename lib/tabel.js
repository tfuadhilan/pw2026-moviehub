export const PER_HALAMAN = 5;
// Baca ?cari= dan ?halaman= dari alamat halaman dashboard.
export function bacaTabel({ cari = "", halaman = "1" }) {
  const page = Math.max(1, parseInt(halaman) || 1);
  return { cari, page, take: PER_HALAMAN, skip: (page - 1) * PER_HALAMAN };
}
