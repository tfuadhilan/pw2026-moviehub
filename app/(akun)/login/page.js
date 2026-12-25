import { FormAkun } from "@/components/akun/form-akun";

export const metadata = { title: "Masuk | MovieHub" };

export default function HalamanLogin() {
  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <FormAkun mode="masuk" />
    </main>
  );
}
