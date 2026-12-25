"use client";

import { Toast } from "@base-ui/react/toast";
import { Check, TriangleAlert, X } from "lucide-react";

const pengelola = Toast.createToastManager();

// Panggil dari komponen client mana pun: beriTahu("Catalog updated", "Your changes ...").
export const beriTahu = (judul, isi) => pengelola.add({ title: judul, description: isi, type: "sukses" });
export const beriTahuGagal = (judul, isi) => pengelola.add({ title: judul, description: isi, type: "gagal" });

function Daftar() {
  const { toasts } = Toast.useToastManager();
  return toasts.map((t) => {
    const gagal = t.type === "gagal";
    const Ikon = gagal ? TriangleAlert : Check;
    return (
      <Toast.Root
        key={t.id}
        toast={t}
        className={`flex items-center gap-3 rounded-xl border p-3 shadow-lg ${
          gagal ? "border-[#6b2b40] bg-[#33131f] text-destructive" : "border-[#285443] bg-[#10261f] text-positif"
        }`}
      >
        <Ikon className="size-4 shrink-0" aria-hidden="true" />
        <div className="flex-1 text-sm">
          <Toast.Title className="font-semibold text-foreground" />
          <Toast.Description className="text-xs" />
        </div>
        <Toast.Close aria-label="Dismiss" className="rounded-md border border-current/30 p-1.5">
          <X className="size-3.5" />
        </Toast.Close>
      </Toast.Root>
    );
  });
}

// Dipasang sekali di app/layout.js.
export function Notifikasi() {
  return (
    <Toast.Provider toastManager={pengelola}>
      <Toast.Portal>
        <Toast.Viewport className="fixed top-4 right-4 z-60 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2">
          <Daftar />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}