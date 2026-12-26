"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { kirimJson } from "@/lib/kirim";
import { slugify } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Isian } from "@/components/ui/isian";
import { Modal } from "@/components/umum/modal";
import { beriTahu, beriTahuGagal } from "@/components/umum/notifikasi";

// Form tambah dan ubah di dalam modal. jenis: "movie", "genre", dan seterusnya.
// id kosong berarti tambah (POST url), id terisi berarti ubah (PATCH url/id).
// tambahan: nilai yang tidak berasal dari input biasa, misalnya urutan film di koleksi.
export function FormModal({
  buka,
  setBuka,
  label,
  jenis,
  url,
  id,
  tambahan,
  kunci = false,
  children,
}) {
  const router = useRouter();
  const [pesan, setPesan] = useState("");
  const [proses, setProses] = useState(false);
  async function simpan(event) {
    event.preventDefault();
    setProses(true);
    setPesan("");
    const isi = {
      ...Object.fromEntries(new FormData(event.currentTarget)),
      ...tambahan,
    };
    const { error } = await kirimJson(
      id ? `${url}/${id}` : url,
      id ? "PATCH" : "POST",
      isi,
    );
    setProses(false);
    if (error) {
      setPesan(error);
      beriTahuGagal(
        "Couldn’t save changes",
        "Check the highlighted message, then try again.",
      );
      return;
    }
    beriTahu("Catalog updated", "Your changes are reflected in the catalog.");
    setBuka(false);
    router.refresh();
  }
  return (
    <Modal
      buka={buka}
      setBuka={setBuka}
      label={label}
      judul={`${id ? "Edit" : "Add"} ${jenis}`}
      keterangan={
        id
          ? "Update the selected entry in the cinema catalog."
          : "Required fields are marked with an asterisk."
      }
    >
      <form onSubmit={simpan} className="flex flex-col gap-4">
        {children}
        {pesan && (
          <p role="alert" className="text-sm text-destructive">
            {pesan}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="besar"
            onClick={() => setBuka(false)}
          >
            Cancel
          </Button>
          <Button type="submit" size="besar" disabled={proses || kunci}>
            {proses ? "Saving…" : id ? "Save changes" : `Add ${jenis}`}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

// Isian nama dan URL slug. Untuk data baru, slug mengikuti nama sampai slug diketik sendiri.
export function IsianNamaSlug({ label, name = "nama", nama = "", slug = "" }) {
  const [isiNama, setIsiNama] = useState(nama);
  const [isiSlug, setIsiSlug] = useState(slug);
  const [slugSendiri, setSlugSendiri] = useState(Boolean(slug));
  return (
    <>
      <Isian
        label={`${label} *`}
        name={name}
        required
        value={isiNama}
        onChange={(e) => {
          setIsiNama(e.target.value);
          if (!slugSendiri) setIsiSlug(slugify(e.target.value));
        }}
      />
      <Isian
        label="URL slug *"
        name="slug"
        required
        value={isiSlug}
        onChange={(e) => {
          setSlugSendiri(true);
          setIsiSlug(e.target.value);
        }}
      />
    </>
  );
}
