import Link from "next/link";
import { BookLink } from "./BookLink";
import { site } from "@/data/site";

/** Vaste balk onderaan op mobiel: boeken blijft altijd één tik weg. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-paper/10 bg-ink/95 px-3 py-2.5 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2">
        <Link
          href="/prijslijst/"
          className="rounded-full px-4 py-3 text-sm font-semibold text-paper/90 hover:text-gold-soft"
        >
          Prijslijst
        </Link>
        <a
          href={site.whatsapp.href}
          className="rounded-full border border-paper/30 px-4 py-3 text-sm font-semibold text-paper"
        >
          WhatsApp
        </a>
        <BookLink className="flex-1 !py-3 text-base">Afspraak maken</BookLink>
      </div>
    </div>
  );
}
