import Link from "next/link";
import { BookLink } from "./BookLink";
import { site } from "@/data/site";

const left = [
  { href: "/#over-ons", label: "Over ons" },
  { href: "/#behandelingen", label: "Behandelingen" },
  { href: "/#team", label: "Team" },
  { href: "/prijslijst/", label: "Prijslijst" },
];
const right = [
  { href: "/#locatie", label: "Locatie" },
  { href: "/#contact", label: "Contact" },
];

const linkCls = "link-slide text-[0.95rem] text-white";

function Logo({ small = false }: { small?: boolean }) {
  return (
    <Link href="/" aria-label="Nina Beautyclub, naar de homepage" className="block">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo-nina.svg" alt="Nina Beautyclub" width={359} height={144} className={small ? "h-11 w-auto" : "header-logo h-[4.2rem] w-auto"} />
    </Link>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 bg-[#a09785]/75 text-white backdrop-blur-sm">
      {/* Desktop: logo in het midden, menu links en rechts */}
      <div className="header-row mx-auto hidden h-24 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-10 px-5 md:grid">
        <nav aria-label="Hoofdmenu" className="flex justify-end gap-7">
          {left.map((i) => (
            <Link key={i.href} href={i.href} className={linkCls}>
              {i.label}
            </Link>
          ))}
        </nav>
        <Logo />
        <div className="flex items-center gap-7">
          {right.map((i) => (
            <Link key={i.href} href={i.href} className={linkCls}>
              {i.label}
            </Link>
          ))}
          <BookLink variant="outline">Afspraak maken</BookLink>
          <a href={site.phone.href} aria-label={`Bel ${site.phone.label}`} className="transition-transform duration-300 hover:scale-110 hover:-rotate-12">
            <PhoneIcon />
          </a>
        </div>
      </div>

      {/* Mobiel: logo, boekknop en uitklapmenu */}
      <div className="relative flex h-16 items-center justify-between px-4 md:hidden">
        <Logo small />
        <div className="flex items-center gap-3">
          <BookLink variant="outline" className="!px-3 !py-1.5 text-sm">
            Afspraak maken
          </BookLink>
          <details className="menu">
            <summary className="grid h-10 w-10 place-items-center" aria-label="Menu">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </summary>
            <nav aria-label="Hoofdmenu mobiel" className="absolute inset-x-0 top-16 flex flex-col bg-[#a09785] px-6 py-4 shadow-lg">
              {[...left, ...right].map((i) => (
                <Link key={i.href} href={i.href} className="border-b border-white/20 py-3 text-lg last:border-0">
                  {i.label}
                </Link>
              ))}
              <a href={site.phone.href} className="py-3 text-lg">
                Bel {site.phone.label}
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
