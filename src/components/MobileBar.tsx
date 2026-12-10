import Link from "next/link";
import { BookLink } from "./BookLink";
import { site } from "@/data/site";

/** Vaste balk onderaan op mobiel: boeken blijft altijd één tik weg. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-[#7f7564]/95 px-3 py-2.5 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2">
        <Link href="/prijslijst/" className="px-3 py-2.5 text-sm text-white">
          Prijslijst
        </Link>
        <a href={site.whatsapp.href} className="border border-white/70 px-3 py-2.5 text-sm text-white">
          WhatsApp
        </a>
        <BookLink variant="light" className="flex-1">
          Afspraak maken
        </BookLink>
      </div>
    </div>
  );
}
