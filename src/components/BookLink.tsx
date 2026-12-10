"use client";

import { BOOKING_URL } from "@/data/site";

type Props = {
  children?: React.ReactNode;
  variant?: "outline" | "solid" | "light" | "text";
  className?: string;
};

const base = "btn-shine inline-flex items-center justify-center font-normal transition-all duration-300 whitespace-nowrap hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0";

const variants = {
  /** Witte rand op de taupe balk, zoals op de huidige site. */
  outline: "border border-white text-white hover:bg-white hover:text-taupe-deep px-4 py-2",
  solid: "bg-taupe-deep text-white hover:bg-ink px-7 py-3",
  light: "bg-white text-taupe-deep hover:bg-stone px-5 py-2.5",
  text: "text-taupe-deep underline underline-offset-4 decoration-taupe hover:text-ink px-1 py-1 text-sm",
} as const;

/**
 * Elke boekknop op de site loopt hierdoorheen. Een gewone klik opent het boekvenster (BookingModal),
 * een klik met Ctrl/Cmd of zonder JavaScript opent de Salonized-pagina in een nieuw tabblad.
 */
export function BookLink({ children = "Afspraak maken", variant = "solid", className = "" }: Props) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener"
      className={`${base} ${variants[variant]} ${className}`}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        window.dispatchEvent(new Event("open-booking"));
      }}
    >
      {children}
    </a>
  );
}
