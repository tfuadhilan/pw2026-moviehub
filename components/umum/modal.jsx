"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";

// Modal. Buka dan tutup diatur pemanggilnya: const [buka, setBuka] = useState(false).
export function Modal({ buka, setBuka, label, ikon, judul, keterangan, children }) {
  return (
    <Dialog.Root open={buka} onOpenChange={setBuka}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/70" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 flex max-h-[90dvh] w-[calc(100vw-2rem)] max-w-md -translate-1/2 flex-col gap-4 overflow-y-auto rounded-2xl border border-border bg-card p-5 text-left outline-none">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              {ikon}
              {label && <p className="label-kecil">{label}</p>}
              <Dialog.Title className="text-2xl font-semibold">{judul}</Dialog.Title>
            </div>
            <Dialog.Close aria-label="Close" className="rounded-lg border border-border bg-background p-2 hover:bg-muted">
              <X className="size-4" />
            </Dialog.Close>
          </div>
          {keterangan && (
            <Dialog.Description className="text-sm text-muted-foreground">{keterangan}</Dialog.Description>
          )}
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}