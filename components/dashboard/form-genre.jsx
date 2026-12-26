"use client";

import { useState } from "react";
import { FormModal, IsianNamaSlug } from "@/components/dashboard/form-modal";
import { TombolForm } from "@/components/dashboard/tombol-aksi";

// Tombol dan modal tambah genre, atau ubah jika prop genre diisi.
export function FormGenre({ genre }) {
  const [buka, setBuka] = useState(false);
  return (
    <>
      <TombolForm jenis="genre" nama={genre?.nama} onClick={() => setBuka(true)} />
      <FormModal buka={buka} setBuka={setBuka} label="Catalog / Genres" jenis="genre" url="/api/genre" id={genre?.id}>
        <IsianNamaSlug label="Genre name" nama={genre?.nama} slug={genre?.slug} />
      </FormModal>
    </>
  );
}