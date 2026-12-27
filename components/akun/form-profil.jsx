"use client";

import { useActionState } from "react";
import { ubahNama } from "@/app/(publik)/profil/actions";
import { Button } from "@/components/ui/button";
import { Isian } from "@/components/ui/isian";

// Form ubah nama. useActionState menampilkan pesan dari Server Action.
export function FormProfil({ namaSekarang }) {
  const [keadaan, aksi, proses] = useActionState(ubahNama, {});
  return (
    <form action={aksi} className="flex flex-col items-start gap-4">
      <Isian label="Full name" name="nama" defaultValue={namaSekarang} required autoComplete="name" className="w-full" />
      {keadaan.error && (
        <p role="alert" className="text-sm text-destructive">
          {keadaan.error}
        </p>
      )}
      {keadaan.sukses && (
        <p role="status" className="text-sm text-positif">
          {keadaan.sukses}
        </p>
      )}
      <Button type="submit" size="besar" disabled={proses}>
        {proses ? "Saving…" : "Save changes"}
      </Button>
    </form>
  );
}