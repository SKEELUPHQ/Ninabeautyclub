import Link from "next/link";
import { BookLink } from "@/components/BookLink";
import { HoursTable } from "@/components/HoursTable";
import { OpenStatus } from "@/components/OpenStatus";
import { TreatmentPicker } from "@/components/TreatmentPicker";
import { site } from "@/data/site";

const faq = [
  {
    q: "Waar kan ik parkeren?",
    a: "Parkeren is gratis. Met een blauwe parkeerkaart kan dat ook, en er is een bruikleenkaart aanwezig. Station Wijchen ligt op 11 minuten lopen.",
  },
  {
    q: "Tot wanneer kan ik kosteloos annuleren?",
    a: "Tot 48 uur voor de behandeling. Daarna, of bij niet verschijnen, rekenen we 100% van de kosten.",
  },
  {
    q: "Wat als ik te laat ben?",
    a: "Bij 10 minuten of meer te laat mogen we de afspraak annuleren. Dan rekenen we 100% van de kosten. Stuur dus liever even een appje.",
  },
  {
    q: "Wat is een Japanese Head Spa?",
    a: "Een hoofdhuidbehandeling met camera-analyse, reinigen, scrubben, conditioner en een hoofd-, nek- en schoudermassage. Je haar wordt daarna handdoekdroog geföhnd, niet in model.",
  },
  {
    q: "Wat kost een behandeling?",
    a: "Alle prijzen staan op de prijslijst. Weet je niet wat je nodig hebt? Het advies vooraf is gratis.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero: het boeken zelf is het hoofdonderwerp. */}
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16 lg:pt-20">
          <div>
            <h1 className="rise text-5xl font-semibold sm:text-6xl lg:text-7xl">
              Mooi gedaan.
              <br />
              Online geboekt.
            </h1>
            <p className="rise rise-2 mt-6 max-w-xl text-lg text-paper/85">
              Nina Beautyclub in Wijchen is een salon voor haar, wimpers, wenkbrauwen, nagels,
              huidverzorging en Japanese Head Spa. Je boekt online in een paar tikken. Parkeren is gratis.
            </p>
            <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-3">
              <BookLink className="text-lg">Afspraak maken</BookLink>
              <a
                href={site.whatsapp.href}
                className="inline-flex items-center justify-center rounded-full border border-paper/40 px-6 py-3 text-lg font-semibold text-paper hover:bg-paper/10"
              >
                Appen
              </a>
            </div>
            <p className="rise rise-3 mt-6">
              <OpenStatus />
            </p>
          </div>
          <div id="behandelingen" className="rise rise-2">
            <TreatmentPicker />
            <p className="mt-4 text-center text-sm text-paper/70">
              Alle prijzen in één lijst: <Link href="/prijslijst/" className="underline hover:text-gold-soft">naar de prijslijst</Link>
            </p>
          </div>
        </div>
      </section>

      {/* Over ons */}
      <section id="over-ons" className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-4xl font-semibold sm:text-5xl">
            Begonnen aan huis. Nu met zes specialisten.
          </h2>
          <div className="max-w-xl space-y-4 text-lg">
            <p>
              Nina Jonker startte Nina Beautyclub als studio aan huis. Inmiddels werken er zes
              beautyspecialisten aan de Touwslagersbaan in Wijchen.
            </p>
            <p>
              De sfeer is een beetje luxe, zonder drempel. Je hoeft niet te weten wat een balayage is
              om hem te boeken. Het advies vooraf is gratis.
            </p>
            {/* TODO: teamfoto's en namen toevoegen zodra Nina de originelen en rollen aanlevert. */}
          </div>
        </div>
      </section>

      {/* Locatie */}
      <section id="locatie" className="bg-blush-2/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
          <div>
            <h2 className="text-4xl font-semibold sm:text-5xl">Je vindt ons in Wijchen.</h2>
            <address className="mt-6 text-lg not-italic">
              {site.address.street}
              <br />
              {site.address.postalCode} {site.address.city}
            </address>
            <p className="mt-4 max-w-md">
              Parkeren is gratis, ook met een blauwe parkeerkaart. Station Wijchen ligt op 11 minuten lopen.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                className="rounded-full bg-ink px-6 py-3 font-semibold text-paper hover:bg-ink-2"
                href="https://www.google.com/maps/search/?api=1&query=Touwslagersbaan+9a+6602+AH+Wijchen"
                rel="noopener"
              >
                Route plannen
              </a>
              <a className="rounded-full border border-ink/30 px-6 py-3 font-semibold hover:bg-ink/5" href={site.phone.href}>
                Bel {site.phone.label}
              </a>
            </div>
          </div>
          <div className="rounded-3xl bg-paper p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">Openingstijden</h3>
            <div className="mt-3">
              <HoursTable />
            </div>
          </div>
        </div>
      </section>

      {/* Veelgestelde vragen */}
      <section id="vragen" className="mx-auto max-w-3xl px-5 py-20">
        <h2 className="text-4xl font-semibold sm:text-5xl">Vooraf even checken.</h2>
        <div className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
          {faq.map((item) => (
            <details key={item.q} className="group py-1">
              <summary className="flex items-center justify-between gap-4 py-4 font-display text-xl font-semibold">
                {item.q}
                <svg className="chev h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m5 8 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <p className="pb-5 pr-8">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Contact / slotoproep */}
      <section id="contact" className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-4xl font-semibold sm:text-5xl">Zin in een afspraak?</h2>
            <p className="mt-2 text-paper/80">Of stuur even een appje: {site.whatsapp.label}.</p>
          </div>
          <BookLink className="text-lg">Afspraak maken</BookLink>
        </div>
      </section>
    </>
  );
}
