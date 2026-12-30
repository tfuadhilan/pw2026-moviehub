"use client";

import { useState } from "react";
import { Isian } from "@/components/ui/isian";
import { FormModal, IsianNamaSlug } from "@/components/dashboard/form-modal";
import { TombolForm } from "@/components/dashboard/tombol-aksi";

// Tombol dan modal tambah pemeran, atau ubah jika prop pemeran diisi.
export function FormPemeran({ pemeran }) {
  const [buka, setBuka] = useState(false);
  return (
    <>
      <TombolForm jenis="actor" nama={pemeran?.nama} onClick={() => setBuka(true)} />
      <FormModal buka={buka} setBuka={setBuka} label="Catalog / Cast" jenis="actor" url="/api/pemeran" id={pemeran?.id}>
        <IsianNamaSlug label="Full name" nama={pemeran?.nama} slug={pemeran?.slug} />
        <Isian
          label="Photo URL (from TMDB)"
          name="fotoUrl"
          placeholder="https://image.tmdb.org/t/p/w185/…"
          defaultValue={pemeran?.fotoUrl ?? ""}
        />
      </FormModal>
    </>
  );
}