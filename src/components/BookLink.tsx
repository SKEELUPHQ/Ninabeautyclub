import { BOOKING_URL } from "@/data/site";

type Props = {
  children?: React.ReactNode;
  variant?: "gold" | "ink" | "outline-light" | "text";
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 font-semibold transition-colors duration-200 whitespace-nowrap";

const variants = {
  gold: "bg-gold text-ink hover:bg-gold-soft rounded-full px-6 py-3",
  ink: "bg-ink text-paper hover:bg-ink-2 rounded-full px-6 py-3",
  "outline-light":
    "border border-paper/40 text-paper hover:bg-paper/10 rounded-full px-6 py-3",
  text: "text-gold-deep underline underline-offset-4 decoration-gold/50 hover:decoration-gold-deep px-1 py-1",
} as const;

/** Elke boekknop op de site loopt hierdoorheen: één plek om de Salonized-link te wijzigen. */
export function BookLink({ children = "Afspraak maken", variant = "gold", className = "" }: Props) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener"
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
