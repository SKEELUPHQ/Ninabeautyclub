"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { allInfo, type Info } from "@/data/info";

/**
 * Eén venster voor alle teamleden en behandelingen op de homepage (zoals de "modals" op de WordPress-site).
 * Opent via het event "open-info" met het id van het teamlid of de behandeling.
 * Sluit met het kruisje, Escape of een klik naast het venster.
 */
export function InfoModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const [info, setInfo] = useState<Info | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const open = (e: Event) => {
      const found = allInfo.find((i) => i.id === (e as CustomEvent<string>).detail);
      if (!found) return;
      setInfo(found);
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
      dialog.scrollTop = 0;
    };
    const onClose = () => {
      document.body.style.overflow = "";
    };
    window.addEventListener("open-info", open);
    dialog.addEventListener("close", onClose);
    return () => {
      window.removeEventListener("open-info", open);
      dialog.removeEventListener("close", onClose);
      document.body.style.overflow = "";
    };
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="info-title"
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      className="info-dialog m-auto max-h-[100svh] w-screen max-w-none overflow-y-auto bg-white p-0 backdrop:bg-ink/60 sm:max-h-[90svh] sm:w-[min(760px,94vw)]"
    >
      {info && (
        <div className="relative flex flex-col gap-6 p-7 pt-16 sm:p-10 sm:pt-12 md:flex-row md:items-start md:gap-9">
          <button
            type="button"
            onClick={close}
            aria-label="Sluiten"
            className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-taupe-deep transition-transform hover:rotate-90 hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
          {info.image && (
            <div className="relative mx-auto aspect-[4/5] w-44 shrink-0 overflow-hidden rounded-t-[999px] bg-stone md:mx-0 md:w-52">
              <Image key={info.image} src={info.image} alt="" fill sizes="208px" className="object-cover" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h2 id="info-title" className="text-3xl sm:text-4xl">
              {info.title}
            </h2>
            {info.subtitle && <p className="mt-2 uppercase tracking-wide text-taupe-deep">{info.subtitle}</p>}
            {info.person && (
              <p className="mt-4 text-taupe-deep">
                Hoi, ik ben <b>{info.person.name}</b>
                <br />
                <b>{info.person.bold}</b>
                {info.person.rest}
              </p>
            )}
            <div className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-taupe-deep">
              {info.blocks.map((b, i) =>
                b.kind === "h" ? (
                  <h3 key={i} className="!mb-0 !mt-5 font-sans text-base font-semibold text-taupe-deep">
                    {b.text}
                  </h3>
                ) : b.kind === "li" ? (
                  <p key={i} className="!mt-0 flex gap-1 leading-snug">
                    <span aria-hidden="true">–</span>
                    <span>{b.text}</span>
                  </p>
                ) : (
                  <p key={i}>{b.text}</p>
                ),
              )}
              {info.quote && <p className="font-display text-xl italic text-taupe-heading">{info.quote}</p>}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className="bg-taupe-deep px-6 py-3 text-white transition-colors hover:bg-ink"
                onClick={() => {
                  close();
                  window.dispatchEvent(new Event("open-booking"));
                }}
              >
                Afspraak maken
              </button>
              {info.priceId && (
                <Link
                  href={`/prijslijst/#${info.priceId}`}
                  onClick={close}
                  className="border border-taupe-deep px-6 py-3 text-taupe-deep transition-colors hover:bg-stone"
                >
                  Bekijk prijzen
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
