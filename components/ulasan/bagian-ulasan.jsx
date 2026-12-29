import Link from "next/link";
import { Plus } from "lucide-react";
import { getSession } from "@/lib/session";
import { ambilUlasanFilm } from "@/lib/ulasan";
import { tulisTanggal } from "@/lib/format";
import { buttonVariants } from "@/components/ui/button";
import { Bintang } from "@/components/ulasan/bintang";
import { FormUlasan, HapusUlasanSaya } from "@/components/ulasan/form-ulasan";

// Bagian ulasan di halaman detail film: rata-rata rating, tombol tulis, dan daftar ulasan.
// Komponen ini membaca sesi, jadi pemanggilnya membungkusnya dengan Suspense.
export async function BagianUlasan({ filmId, judul }) {
  const [session, { ulasan, rataRata, jumlah }] = await Promise.all([
    getSession(),
    ambilUlasanFilm(filmId),
  ]);
  const milikku = session && ulasan.find((u) => u.userId === session.user.id);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">Reviews</h2>
          {jumlah > 0 && (
            <p className="text-sm text-muted-foreground">
              {rataRata.toFixed(1)} out of 5 from {jumlah}{" "}
              {jumlah === 1 ? "review" : "reviews"}
            </p>
          )}
        </div>
        {!session && (
          <Link
            href="/login"
            className={buttonVariants({ variant: "outline", size: "besar" })}
          >
            <Plus /> Write a review
          </Link>
        )}
        {session && !milikku && <FormUlasan filmId={filmId} judul={judul} />}
      </div>
      {jumlah === 0 ? (
        <p className="text-sm text-muted-foreground">
          No reviews yet. Be the first to share your thoughts.
        </p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {ulasan.map((u) => (
            <li
              key={u.id}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-[#14191d] p-5"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/20 font-semibold text-primary">
                  {u.user.name[0]?.toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{u.user.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {tulisTanggal(u.createdAt)}
                  </p>
                </div>
                {u.id === milikku?.id && (
                  <>
                    <FormUlasan
                      filmId={filmId}
                      judul={judul}
                      ulasan={{ id: u.id, rating: u.rating, isi: u.isi }}
                    />
                    <HapusUlasanSaya id={u.id} judul={judul} />
                  </>
                )}
              </div>
              <Bintang rating={u.rating} />
              <p className="text-sm leading-relaxed break-words whitespace-pre-line text-muted-foreground">
                {u.isi}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
