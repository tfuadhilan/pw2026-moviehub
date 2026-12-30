"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, GripVertical, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { kelasInput } from "@/components/ui/isian";
import { FormModal, IsianNamaSlug } from "@/components/dashboard/form-modal";
import { TombolForm } from "@/components/dashboard/tombol-aksi";

// Pilih film dan atur urutannya. pilihan berisi [{ id, judul }] sesuai urutan tampil.
function PilihFilm({ daftarFilm, pilihan, setPilihan }) {
  const [cari, setCari] = useState("");
  const [diseret, setDiseret] = useState(null);
  const hasil = daftarFilm.filter((f) => !pilihan.some((p) => p.id === f.id) && f.judul.toLowerCase().includes(cari.trim().toLowerCase())).slice(0, 5);

  function pindah(dari, ke) {
    if (ke < 0 || ke >= pilihan.length) return;
    const baru = [...pilihan];
    baru.splice(ke, 0, ...baru.splice(dari, 1));
    setPilihan(baru);
  }

  return (
    <fieldset className="flex flex-col gap-2 text-sm">
      <legend className="mb-1.5 font-medium">Films in this collection *</legend>
      <input value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Search films to add…" aria-label="Search films to add" className={kelasInput} />
      {cari.trim() && (
        <ul className="rounded-lg border border-border bg-background">
          {hasil.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                onClick={() => {
                  setPilihan([...pilihan, f]);
                  setCari("");
                }}
                className="w-full px-3 py-2 text-left hover:bg-muted"
              >
                {f.judul}
              </button>
            </li>
          ))}
          {hasil.length === 0 && <li className="px-3 py-2 text-muted-foreground">No films found</li>}
        </ul>
      )}
      <ol className="flex flex-col gap-1">
        {pilihan.map((f, i) => (
          <li
            key={f.id}
            draggable
            onDragStart={() => setDiseret(i)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => diseret !== null && pindah(diseret, i)}
            onDragEnd={() => setDiseret(null)}
            className="flex items-center gap-1 rounded-lg border border-border bg-background py-1 pr-1 pl-2"
          >
            <GripVertical className="size-4 cursor-grab text-muted-foreground" aria-hidden="true" />
            <span className="w-6 text-primary">{i + 1}</span>
            <span className="min-w-0 flex-1 truncate">{f.judul}</span>
            <Button type="button" variant="ghost" size="icon-sm" aria-label={`Move ${f.judul} up`} disabled={i === 0} onClick={() => pindah(i, i - 1)}>
              <ChevronUp />
            </Button>
            <Button type="button" variant="ghost" size="icon-sm" aria-label={`Move ${f.judul} down`} disabled={i === pilihan.length - 1} onClick={() => pindah(i, i + 1)}>
              <ChevronDown />
            </Button>
            <Button type="button" variant="ghost" size="icon-sm" aria-label={`Remove ${f.judul}`} onClick={() => setPilihan(pilihan.filter((p) => p.id !== f.id))}>
              <X />
            </Button>
          </li>
        ))}
      </ol>
      <p className="text-xs text-muted-foreground">Drag to change the order shown on /collections.</p>
    </fieldset>
  );
}

// Tombol dan modal tambah koleksi, atau ubah jika prop koleksi diisi.
export function FormKoleksi({ koleksi, daftarFilm }) {
  const [buka, setBuka] = useState(false);
  const [pilihan, setPilihan] = useState([]);
  return (
    <>
      <TombolForm
        jenis="collection"
        nama={koleksi?.judul}
        onClick={() => {
          // Mulai dari isi yang tersimpan, supaya perubahan yang dibatalkan tidak terbawa.
          setPilihan(koleksi?.film ?? []);
          setBuka(true);
        }}
      />
      <FormModal buka={buka} setBuka={setBuka} label="Catalog / Collections" jenis="collection" url="/api/koleksi" id={koleksi?.id} tambahan={{ filmIds: pilihan.map((f) => f.id) }} kunci={pilihan.length === 0}>
        <IsianNamaSlug label="Title" name="judul" nama={koleksi?.judul} slug={koleksi?.slug} />
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Description
          <textarea name="deskripsi" rows={2} maxLength={300} defaultValue={koleksi?.deskripsi ?? ""} className={`${kelasInput} font-normal`} />
        </label>
        <PilihFilm daftarFilm={daftarFilm} pilihan={pilihan} setPilihan={setPilihan} />
      </FormModal>
    </>
  );
}
