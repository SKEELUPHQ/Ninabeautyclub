import Image from "next/image";
import Link from "next/link";
import { BookLink } from "@/components/BookLink";
import { Photo, hasImage } from "@/components/Photo";
import { categories, tileOrder } from "@/data/prices";
import { site } from "@/data/site";
import { team } from "@/data/team";
import { LocationMap } from "@/components/LocationMap";
import { Reveal } from "@/components/Reveal";
import { Parallax } from "@/components/Parallax";
import { Tilt } from "@/components/Tilt";
import { InfoTrigger } from "@/components/InfoTrigger";
import { treatmentInfo } from "@/data/info";
import { faq, SHOW_FAQ } from "@/data/faq";
import { faqGraph } from "@/lib/seo";

/** Pilletje dat bij hoveren van rechts naar binnen vliegt. Op aanraking staat het er altijd. */
function ReadMore() {
  return (
    <span
      aria-hidden="true"
      className="absolute bottom-3 right-3 flex translate-x-8 items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-xs uppercase tracking-wide text-taupe-deep opacity-0 shadow-md transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 max-md:translate-x-0 max-md:opacity-95"
    >
      Lees meer <span className="text-base leading-none transition-transform duration-500 group-hover:rotate-90">+</span>
    </span>
  );
}

const hasInfo = (id: string) => treatmentInfo.some((i) => i.id === id);

const tiles = tileOrder.map((id) => categories.find((c) => c.id === id)!).filter(Boolean);

export default function Home() {
  const heroPhoto = hasImage("/images/hero.jpg");

  return (
    <>
      {/* Hero: een grote foto van de salon met een zachte boog onderaan */}
      <section
        aria-label="Nina Beautyclub salon"
        className="relative h-[82svh] min-h-[520px] overflow-hidden bg-gradient-to-br from-[#cfc2ab] via-[#eae2d3] to-[#b9a98f]"
      >
        {heroPhoto && (
          <Parallax className="absolute inset-x-0 -top-[8%] h-[116%]">
            <Image src="/images/hero.jpg" alt="De salon van Nina Beautyclub" fill priority sizes="100vw" className="hero-zoom object-cover object-[center_55%]" />
          </Parallax>
        )}
        <div className="absolute inset-x-0 -bottom-px h-14 bg-white md:h-20" style={{ borderRadius: "50% 50% 0 0 / 100% 100% 0 0" }} />
      </section>

      {/* Welkom */}
      <section id="over-ons" className="hero-rise mx-auto max-w-4xl px-5 pb-20 pt-10 text-center">
        <h1 className="text-3xl sm:text-[2.5rem]">Welkom in onze comfortabele en luxe salon gevestigd in Wijchen.</h1>
        <p className="mx-auto mt-6 max-w-3xl">
          Bij Nina Beautyclub, gevestigd in het centrum van Wijchen, creëren we een plek waar jij je thuis voelt. Met onze behandelingen geven we jouw
          natuurlijke schoonheid een boost. Een plek waar jij je verhaal kwijt kunt of juist even stil kan zijn: jouw behoefte staat voorop.
        </p>
        <p className="mt-4">Makkelijk te bereiken met auto of openbaar vervoer.</p>
        <div className="mt-8">
          <BookLink>Afspraak maken</BookLink>
        </div>
      </section>

      {/* Onze specialisten: grijs tekstvlak links, foto rechts met afgeronde rand, zoals op de huidige site */}
      <section className="mx-auto max-w-5xl px-5">
        <div className="grid md:grid-cols-2">
          <Reveal from="left" className="flex flex-col items-center justify-center bg-[#dcdad9] px-8 py-8 text-center sm:px-10">
            <h2 className="text-[1.7rem] leading-tight">Onze specialisten staan voor je klaar.</h2>
            <p className="mt-3 text-[0.88rem]">
              Welkom in onze comfortabele en luxe salon gevestigd in Wijchen, waar onze specialisten op het totaalgebied van japanese head spa,
              wenkbrauwen, wimpers, beauty, pedicure en manicure voor je klaar staan.
            </p>
            <p className="mt-2 text-[0.88rem]">Ervaar ontspanning en luxe tijdens onze behandelingen, bekijk ons aanbod van behandelingen.</p>
            <Link href="#behandelingen" className="btn-shine mt-5 bg-taupe-deep px-7 py-2.5 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:shadow-lg">
              Behandelingen
            </Link>
          </Reveal>
          <Reveal from="right" className="min-h-[240px]">
            <Photo src="/images/specialisten.jpg" alt="Nagelbehandeling bij Nina Beautyclub" shape="pill-right" ratio="auto" className="h-full max-md:!rounded-none" sizes="(min-width: 768px) 492px, 100vw" />
          </Reveal>
        </div>
      </section>

      {/* Ons team */}
      <section id="team" className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-10 lg:grid-cols-[0.5fr_1.5fr]">
          <Reveal from="left">
            <h2 className="text-5xl sm:text-6xl">
              Ons
              <br />
              team
            </h2>
          </Reveal>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3">
            {team.map((m, n) => (
              <li key={m.id}>
                <Reveal delay={(n % 3) * 120}>
                <InfoTrigger id={m.id} label={`Lees meer over ${m.name}`}>
                  <div className="relative transition-transform duration-500 group-hover:-translate-y-1.5"><Tilt max={6}>
                    <Photo src={m.photo} alt={`${m.name}, ${m.role}`} shape="arch" ratio="4/5" placeholder={m.name[0]} sizes="(min-width: 640px) 22vw, 45vw" className="group-hover:[&_img]:scale-105 [&_img]:transition-transform [&_img]:duration-700 group-hover:shadow-xl" />
                    <ReadMore />
                  </Tilt></div>
                  <p className="mt-3 text-center text-sm uppercase tracking-wide transition-colors group-hover:text-ink">
                    <b>{m.name}</b> {m.role}
                  </p>
                </InfoTrigger>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ons verhaal */}
      <section id="ons-verhaal" className="mx-auto max-w-5xl px-5">
        <div className="grid items-center gap-10 bg-taupe-block px-8 py-16 text-ink md:grid-cols-[1.2fr_0.8fr] md:px-16">
          <Reveal from="left">
            <h2 className="text-4xl !text-white">Ons verhaal</h2>
            <div className="mt-5 space-y-4">
              <p>
                Nina Beautyclub is opgericht door Nina Jonker vanuit haar grote passie voor de beauty branche. Het is begonnen met een studio aan
                huis, maar ze wist al meteen dat ze wilde uitbreiden zodra de kans zich voordeed. Inmiddels is de salon gevestigd in het centrum van
                Wijchen. Het team bestaat uit 6 beautyspecialisten.
              </p>
              <p>
                Er staat een fantastisch team voor jou klaar, vol positieve energie en passie voor het vak. Professionaliteit, hoge kwaliteit en
                persoonlijke aandacht staan voorop. Om continue op de hoogte te blijven van de laatste trends en nieuwste behandelingen wordt er veel
                aandacht besteed aan persoonlijke ontwikkeling en groei.
              </p>
              <p>Wij zijn trots op ons luxueuze concept met laagdrempelige en warme sfeer, precies zoals wij zijn.</p>
            </div>
          </Reveal>
          <Reveal from="zoom">
            <Tilt>
              <Photo src="/images/verhaal.jpg" alt="Handen aan het werk bij Nina Beautyclub" shape="oval" ratio="2/3" className="mx-auto max-w-[280px]" sizes="280px" />
            </Tilt>
          </Reveal>
        </div>
      </section>

      {/* Onze behandelingen */}
      <section id="behandelingen" className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-10 lg:grid-cols-[0.5fr_1.5fr]">
          <Reveal from="left">
            <h2 className="text-4xl sm:text-5xl">
              Onze
              <br />
              Behandelingen
            </h2>
          </Reveal>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4">
            {tiles.map((c, n) => {
              const photo = (
                <>
                  <div className="relative transition-transform duration-500 group-hover:-translate-y-1.5"><Tilt max={6}>
                    <Photo src={`/images/behandelingen/${c.id}.jpg`} alt={c.tile} shape="arch" ratio="3/4" placeholder={c.tile[0]} sizes="(min-width: 640px) 16vw, 45vw" className="group-hover:[&_img]:scale-105 [&_img]:transition-transform [&_img]:duration-700 group-hover:shadow-xl" />
                    <ReadMore />
                  </Tilt></div>
                  <p className="mt-3 text-center text-sm uppercase tracking-wide transition-colors group-hover:text-ink">{c.tile}</p>
                </>
              );
              return (
                <li key={c.id}>
                  <Reveal delay={(n % 4) * 100}>
                  {hasInfo(c.id) ? (
                    <InfoTrigger id={c.id} label={`Lees meer over ${c.tile}`}>{photo}</InfoTrigger>
                  ) : (
                    <Link href={`/prijslijst/#${c.id}`} className="group block">{photo}</Link>
                  )}
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="mt-12 text-center">
          <Link href="/prijslijst/" className="text-taupe-deep underline underline-offset-4 hover:text-ink">
            Bekijk de prijslijst
          </Link>
        </p>
      </section>

      {SHOW_FAQ && (
        <>
      {/* Veelgestelde vragen: zichtbaar voor bezoekers, en als FAQPage-gegevens voor zoekmachines en AI */}
      <section id="vragen" className="mx-auto max-w-3xl px-5 pb-24">
        <Reveal from="left">
          <h2 className="text-4xl sm:text-5xl">Veelgestelde vragen</h2>
        </Reveal>
        <div className="mt-8 divide-y divide-taupe/30 border-y border-taupe/30">
          {faq.map((f) => (
            <details key={f.q} name="faq" className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg text-taupe-deep transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-2xl leading-none transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl">{f.a}</p>
            </details>
          ))}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqGraph()) }} />
      </section>
        </>
      )}

      {/* Locatie en contact */}
      <section id="locatie" className="mx-auto max-w-5xl px-5 pb-24">
        <div id="contact" className="bg-taupe-block text-ink">
          <LocationMap />
          <div className="px-8 py-16 md:px-16">
            <Reveal from="left">
              <h2 className="text-4xl !text-white">Locatie</h2>
              <address className="mt-5 not-italic leading-snug">
                {site.address.street}
                <br />
                {site.address.postalCode}
                <br />
                {site.address.city}
                <br />
                <a className="hover:underline" href={site.phone.href}>
                  {site.phone.label}
                </a>
                <br />
                <a className="hover:underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </address>
              <p className="mt-8 text-white">
                Er is ruim voldoende gratis parkeergelegenheid, denk je echter wel aan de blauwe kaart, mocht je deze niet hebben, dan ligt er een
                bruikleen kaart bij ons voor u klaar!
              </p>
              <p className="mt-4 text-white">
                Vanwege de centrale ligging van NINA BEAUTYCLUB is de salon ook goed te bereiken via openbaar vervoer. Het station is 11 minuten
                lopen, verder zijn er verschillende bushaltes op kortere loopafstand binnen bereik.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
              <a
                className="inline-block bg-white px-7 py-3 text-taupe-deep transition-all duration-300 hover:-translate-y-0.5 hover:bg-stone hover:shadow-lg"
                href="https://www.google.com/maps/search/?api=1&query=Touwslagersbaan+9a+6602+AH+Wijchen"
                rel="noopener"
              >
                Route plannen
              </a>
              <BookLink variant="light" className="!px-7 !py-3">Afspraak maken</BookLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
