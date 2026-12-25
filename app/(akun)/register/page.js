import { FormAkun } from "@/components/akun/form-akun";

export const metadata = { title: "Daftar | MovieHub" };

export default function HalamanRegister() {
  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <FormAkun mode="daftar" />
    </main>
  );
}