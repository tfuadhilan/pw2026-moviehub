import { HalamanAkun } from "@/components/akun/halaman-akun";

export const metadata = { title: "Sign in | MovieHub" };

export default function HalamanLogin() {
  return <HalamanAkun mode="masuk" gambar="/gambar/masuk.jpg" baris1="The world" baris2="goes dark." />;
}