"use client";

import { useState } from "react";
import { Isian, kelasInput } from "@/components/ui/isian";
import { FormModal, IsianNamaSlug } from "@/components/dashboard/form-modal";
import { TombolForm } from "@/components/dashboard/tombol-aksi";

// Tombol dan modal tambah film, atau ubah jika prop film diisi.
export function FormFilm({ film, daftarGenre }) {
  const [buka, setBuka] = useState(false);
  return (
    <>
      <TombolForm jenis="movie" nama={film?.judul} onClick={() => setBuka(true)} />
      <FormModal buka={buka} setBuka={setBuka} label="Catalog / Movies" jenis="movie" url="/api/film" id={film?.id}>
        <IsianNamaSlug label="Movie title" name="judul" nama={film?.judul} slug={film?.slug} />
        <div className="grid grid-cols-2 gap-3">
          <Isian label="Year *" name="tahun" type="number" required defaultValue={film?.tahun} />
          <Isian label="Runtime (minutes) *" name="durasiMenit" type="number" min="1" required defaultValue={film?.durasiMenit} />
        </div>
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Synopsis *
          <textarea name="sinopsis" required rows={4} defaultValue={film?.sinopsis} className={`${kelasInput} font-normal`} />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Primary genre *
            <select name="genreId" required defaultValue={film?.genreId ?? ""} className={`${kelasInput} font-normal`}>
              <option value="" disabled>
                Choose a genre
              </option>
              {daftarGenre.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.nama}
                </option>
              ))}
            </select>
          </label>
          <Isian label="TMDB rating" name="ratingTmdb" type="number" min="0" max="10" step="any" defaultValue={film?.ratingTmdb ?? ""} />
        </div>
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Visibility
          <select name="status" defaultValue={film?.status ?? "DRAFT"} className={`${kelasInput} font-normal`}>
            <option value="DRAFT">Draft</option>
            <option value="TERBIT">Published</option>
          </select>
        </label>
        <Isian
          label="YouTube trailer key"
          name="trailerKey"
          placeholder="e.g. Way9Dexny3w (from TMDB)"
          defaultValue={film?.trailerKey ?? ""}
        />
        <Isian label="Poster URL" name="posterUrl" defaultValue={film?.posterUrl ?? ""} />
      </FormModal>
    </>
  );
}