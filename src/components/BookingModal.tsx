"use client";

import { useEffect, useRef, useState } from "react";
import { BOOKING_URL } from "@/data/site";

/**
 * Eén boekvenster voor de hele site. Het Salonized-venster wordt pas geladen bij de eerste klik,
 * zodat de pagina zelf snel blijft. Sluit met de knop, met Escape of door naast het venster te klikken.
 */
export function BookingModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const open = () => {
      setSrc((s) => s ?? BOOKING_URL);
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    };
    const onClose = () => {
      document.body.style.overflow = "";
    };
    window.addEventListener("open-booking", open);
    dialog.addEventListener("close", onClose);
    return () => {
      window.removeEventListener("open-booking", open);
      dialog.removeEventListener("close", onClose);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label="Afspraak maken"
      onClick={(e) => {
        // Klik op de achtergrond (buiten het venster) sluit het venster.
        if (e.target === ref.current) ref.current?.close();
      }}
      className="m-auto h-[100svh] w-screen max-w-none overflow-hidden bg-white p-0 backdrop:bg-ink/60 sm:h-[min(820px,92svh)] sm:w-[min(980px,94vw)]"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-taupe/30 px-5">
          <p className="font-display text-xl text-taupe-deep">Afspraak maken</p>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Sluiten"
            className="grid h-10 w-10 place-items-center text-taupe-deep hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="relative min-h-0 flex-1">
          <p className="absolute inset-0 grid place-items-center text-sm text-taupe-deep" aria-hidden="true">
            Even laden…
          </p>
          {src && <iframe src={src} title="Afspraak maken bij Nina Beautyclub" className="relative h-full w-full border-0 bg-white" />}
        </div>
      </div>
    </dialog>
  );
}
