"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { kirimJson } from "@/lib/kirim";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/umum/modal";
import { beriTahu } from "@/components/umum/notifikasi";
// Tombol "Add movie" di kepala halaman, atau ikon pensil di baris tabel.
export function TombolForm({ jenis, nama, onClick }) {
  if (nama) {
    return (
      <Button
        variant="outline"
        size="icon"
        aria-label={`Edit ${nama}`}
        onClick={onClick}
      >
        <Pencil />
      </Button>
    );
  }
  return (
    <Button size="besar" className="w-fit" onClick={onClick}>
      {" "}
      <Plus /> Add {jenis}{" "}
    </Button>
  );
}

// Ikon tempat sampah beserta dialog konfirmasinya. isi menjelaskan akibat penghapusan.
export function TombolHapus({
  url,
  jenis,
  nama,
  judul = `Delete ${jenis}?`,
  isi = "This permanently removes the entry from the catalog. This action can’t be undone.",
}) {
  const router = useRouter();
  const [buka, setBuka] = useState(false);
  const [pesan, setPesan] = useState("");
  const [proses, setProses] = useState(false);
  function atur(terbuka) {
    setPesan("");
    setBuka(terbuka);
  }
  async function hapus() {
    setProses(true);
    const { error } = await kirimJson(url, "DELETE");
    setProses(false);
    if (error) {
      setPesan(error);
      return;
    }
    beriTahu("Catalog updated", "Your changes are reflected in the catalog.");
    atur(false);
    router.refresh();
  }
  return (
    <>
      <Button
        variant="outline"
        size="icon"
        aria-label={`Delete ${nama}`}
        onClick={() => atur(true)}
      >
        <Trash2 className="text-destructive" />
      </Button>
      <Modal
        buka={buka}
        setBuka={atur}
        judul={judul}
        ikon={
          <span className="mb-2 grid size-9 place-items-center rounded-lg bg-[#33131f] text-destructive">
            <Trash2 className="size-4" />
          </span>
        }
      >
        <p className="font-semibold">{nama}</p>
        <p className="text-sm text-muted-foreground">{isi}</p>
        {pesan && (
          <p role="alert" className="text-sm text-destructive">
            {pesan}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="besar" onClick={() => atur(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            size="besar"
            disabled={proses}
            onClick={hapus}
          >
            Delete {jenis}
          </Button>
        </div>
      </Modal>
    </>
  );
}
