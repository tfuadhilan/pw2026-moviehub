import { HalamanAkun } from "@/components/akun/halaman-akun";

export const metadata = { title: "Create an account | MovieHub" };

export default function HalamanRegister() {
  return <HalamanAkun mode="daftar" gambar="/gambar/daftar.jpg" baris1="Find your" baris2="next obsession." />;
}