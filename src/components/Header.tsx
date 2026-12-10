import Link from "next/link";
import { BookLink } from "./BookLink";

const nav = [
  { href: "/#behandelingen", label: "Behandelingen" },
  { href: "/prijslijst/", label: "Prijslijst" },
  { href: "/#over-ons", label: "Over ons" },
  { href: "/#locatie", label: "Locatie" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-paper/10 bg-ink/95 text-paper backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight"
          style={{ fontVariationSettings: '"wdth" 92' }}
        >
          Nina Beautyclub
        </Link>
        <nav aria-label="Hoofdmenu" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-paper/80 hover:text-gold-soft">
              {item.label}
            </Link>
          ))}
        </nav>
        <BookLink className="!px-5 !py-2 text-base">Afspraak maken</BookLink>
      </div>
    </header>
  );
}
