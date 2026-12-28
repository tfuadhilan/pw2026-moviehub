"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Star, Trash2 } from "lucide-react";
import { kirimJson } from "@/lib/kirim";
import { Button } from "@/components/ui/button";
import { kelasInput } from "@/components/ui/isian";
import { Modal } from "@/components/umum/modal";
import { beriTahu, beriTahuGagal } from "@/components/umum/notifikasi";

// Tombol dan modal tulis ulasan baru, atau ubah ulasan sendiri jika prop ulasan diisi.
export function FormUlasan({ filmId, judul, ulasan }) {
  const router = useRouter();
  const [buka, setBuka] = useState(false);
  const [rating, setRating] = useState(ulasan?.rating ?? 0);
  const [pesan, setPesan] = useState("");
  const [proses, setProses] = useState(false);

  async function simpan(event) {
    event.preventDefault();
    if (!rating) return setPesan("Choose a rating from 1 to 5");
    const isi = new FormData(event.currentTarget).get("isi");
    setProses(true);
    const { error } = ulasan
      ? await kirimJson(`/api/ulasan/${ulasan.id}`, "PATCH", { rating, isi })
      : await kirimJson("/api/ulasan", "POST", { filmId, rating, isi });
    setProses(false);
    if (error) return setPesan(error);
    beriTahu(ulasan ? "Review updated" : "Review posted", judul);
    setPesan("");
    setBuka(false);
    router.refresh();
  }

  return (
    <>
      {ulasan ? (
        <Button
          variant="outline"
          size="icon"
          aria-label="Edit your review"
          onClick={() => setBuka(true)}
        >
          <Pencil />
        </Button>
      ) : (
        <Button variant="outline" size="besar" onClick={() => setBuka(true)}>
          <Plus /> Write a review
        </Button>
      )}
      <Modal
        buka={buka}
        setBuka={setBuka}
        label="Audience notes"
        judul={ulasan ? "Edit your review" : "Write a review"}
        keterangan={judul}
      >
        <form onSubmit={simpan} className="flex flex-col gap-4">
          <fieldset>
            <legend className="label-kecil mb-2">Your rating</legend>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <label
                  key={n}
                  className="cursor-pointer rounded-md p-1 has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
                >
                  <input
                    type="radio"
                    name="rating"
                    checked={rating === n}
                    onChange={() => setRating(n)}
                    aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
                    className="sr-only"
                  />
                  <Star
                    className={`size-7 text-primary ${n <= rating ? "fill-current" : "opacity-50"}`}
                    aria-hidden="true"
                  />
                </label>
              ))}
            </div>
          </fieldset>
          <label className="flex flex-col gap-2">
            <span className="label-kecil">Your review</span>
            <textarea
              name="isi"
              required
              maxLength={1000}
              rows={5}
              defaultValue={ulasan?.isi}
              placeholder="What stayed with you after the credits?"
              className={kelasInput}
            />
          </label>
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
            <Button type="submit" variant="emas" size="besar" disabled={proses}>
              {proses ? "Saving…" : ulasan ? "Save changes" : "Post review"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}

// Ikon hapus untuk ulasan sendiri, dengan dialog konfirmasi.
export function HapusUlasanSaya({ id, judul }) {
  const router = useRouter();
  const [buka, setBuka] = useState(false);
  const [proses, setProses] = useState(false);

  async function hapus() {
    setProses(true);
    const { error } = await kirimJson(`/api/ulasan/${id}`, "DELETE");
    setProses(false);
    if (error) return beriTahuGagal("Couldn’t delete review", error);
    beriTahu("Review deleted", judul);
    setBuka(false);
    router.refresh();
  }

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        aria-label="Delete your review"
        onClick={() => setBuka(true)}
      >
        <Trash2 className="text-destructive" />
      </Button>
      <Modal
        buka={buka}
        setBuka={setBuka}
        judul="Delete your review?"
        keterangan="Your review and rating will be removed from this film. You can write a new review later."
      >
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="besar" onClick={() => setBuka(false)}>
            Keep review
          </Button>
          <Button
            variant="destructive"
            size="besar"
            disabled={proses}
            onClick={hapus}
          >
            Delete review
          </Button>
        </div>
      </Modal>
    </>
  );
}
