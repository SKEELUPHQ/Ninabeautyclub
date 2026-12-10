import Image from "next/image";
import Link from "next/link";
import { BookLink } from "@/components/BookLink";
import { HoursTable } from "@/components/HoursTable";
import { Photo, hasImage } from "@/components/Photo";
import { categories, tileOrder } from "@/data/prices";
import { site } from "@/data/site";
import { team } from "@/data/team";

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
        {heroPhoto && <Image src="/images/hero.jpg" alt="De salon van Nina Beautyclub" fill priority sizes="100vw" className="object-cover object-[center_55%]" />}
        <div className="absolute inset-x-0 -bottom-px h-14 bg-white md:h-20" style={{ borderRadius: "50% 50% 0 0 / 100% 100% 0 0" }} />
      </section>

      {/* Welkom */}
      <section id="over-ons" className="mx-auto max-w-4xl px-5 pb-20 pt-10 text-center">
        <h1 className="fade-up text-3xl sm:text-[2.5rem]">Welkom in onze comfortabele en luxe salon gevestigd in Wijchen.</h1>
        <p className="mx-auto mt-6 max-w-3xl">
          Bij Nina Beautyclub, gevestigd in het centrum van Wijchen, creëren we een plek waar jij je thuis voelt. Met onze behandelingen geven we jouw
          natuurlijke schoonheid een boost. Een plek waar jij je verhaal kwijt kunt of juist even stil kan zijn: jouw behoefte staat voorop.
        </p>
        <p className="mt-4">Makkelijk te bereiken met auto of openbaar vervoer.</p>
        <div className="mt-8">
          <BookLink>Afspraak maken</BookLink>
        </div>
      </section>

      {/* Onze specialisten */}
      <section className="mx-auto max-w-5xl px-5">
        <div className="grid overflow-hidden bg-stone md:grid-cols-2">
          <div className="flex flex-col items-center justify-center px-8 py-14 text-center sm:px-14">
            <h2 className="text-3xl">Onze specialisten staan voor je klaar.</h2>
            <p className="mt-5">
              Welkom in onze comfortabele en luxe salon gevestigd in Wijchen, waar onze specialisten op het totaalgebied van japanese head spa,
              wenkbrauwen, wimpers, beauty, pedicure en manicure voor je klaar staan.
            </p>
            <p className="mt-4">Ervaar ontspanning en luxe tijdens onze behandelingen, bekijk ons aanbod van behandelingen.</p>
            <Link href="#behandelingen" className="mt-7 bg-taupe-deep px-7 py-3 text-white transition-colors hover:bg-ink">
              Behandelingen
            </Link>
          </div>
          <div className="min-h-[320px] md:min-h-[460px]">
            <Photo src="/images/specialisten.jpg" alt="Nagelbehandeling bij Nina Beautyclub" shape="rect" ratio="auto" className="h-full !rounded-none md:!rounded-l-[999px]" sizes="(min-width: 768px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Ons team */}
      <section id="team" className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-10 lg:grid-cols-[0.5fr_1.5fr]">
          <h2 className="text-5xl sm:text-6xl">
            Ons
            <br />
            team
          </h2>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3">
            {team.map((m) => (
              <li key={m.id}>
                <Photo src={m.photo} alt={`${m.name}, ${m.role}`} shape="arch" ratio="4/5" placeholder={m.name[0]} sizes="(min-width: 640px) 22vw, 45vw" />
                <p className="mt-3 text-center text-sm uppercase tracking-wide">
                  <b>{m.name}</b> {m.role}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ons verhaal */}
      <section id="ons-verhaal" className="mx-auto max-w-5xl px-5">
        <div className="grid items-center gap-10 bg-taupe-block px-8 py-16 text-ink md:grid-cols-[1.2fr_0.8fr] md:px-16">
          <div>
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
          </div>
          <Photo src="/images/verhaal.jpg" alt="Handen aan het werk bij Nina Beautyclub" shape="oval" ratio="2/3" className="mx-auto max-w-[280px]" sizes="280px" />
        </div>
      </section>

      {/* Onze behandelingen */}
      <section id="behandelingen" className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-10 lg:grid-cols-[0.5fr_1.5fr]">
          <h2 className="text-4xl sm:text-5xl">
            Onze
            <br />
            Behandelingen
          </h2>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4">
            {tiles.map((c) => (
              <li key={c.id}>
                <Link href={`/prijslijst/#${c.id}`} className="group block">
                  <Photo src={`/images/behandelingen/${c.id}.jpg`} alt={c.tile} shape="arch" ratio="3/4" placeholder={c.tile[0]} sizes="(min-width: 640px) 16vw, 45vw" className="transition-transform duration-500 group-hover:scale-[1.02]" />
                  <p className="mt-3 text-center text-sm uppercase tracking-wide group-hover:underline">{c.tile}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-12 text-center">
          <Link href="/prijslijst/" className="text-taupe-deep underline underline-offset-4 hover:text-ink">
            Bekijk de prijslijst
          </Link>
        </p>
      </section>

      {/* Locatie en contact */}
      <section id="locatie" className="mx-auto max-w-5xl px-5 pb-24">
        <div id="contact" className="bg-taupe-block px-8 py-16 text-ink md:px-16">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-4xl !text-white">Locatie</h2>
              <address className="mt-5 not-italic">
                {site.address.street}
                <br />
                {site.address.postalCode}
                <br />
                {site.address.city}
              </address>
              <p className="mt-4">
                <a className="hover:underline" href={site.phone.href}>
                  {site.phone.label}
                </a>
                <br />
                <a className="hover:underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
              <p className="mt-5">
                Er is ruim voldoende gratis parkeergelegenheid, denk je echter wel aan de blauwe kaart, mocht je deze niet hebben, dan ligt er een
                bruikleen kaart bij ons voor u klaar!
              </p>
              <p className="mt-4">
                Vanwege de centrale ligging van NINA BEAUTYCLUB is de salon ook goed te bereiken via openbaar vervoer. Het station is 11 minuten
                lopen, verder zijn er verschillende bushaltes op kortere loopafstand binnen bereik.
              </p>
              <a
                className="mt-6 inline-block bg-white px-7 py-3 text-taupe-deep transition-colors hover:bg-stone"
                href="https://www.google.com/maps/search/?api=1&query=Touwslagersbaan+9a+6602+AH+Wijchen"
                rel="noopener"
              >
                Route plannen
              </a>
            </div>
            <div>
              <h3 className="font-display text-2xl !text-white">Openingstijden</h3>
              <HoursTable className="mt-4" />
              <div className="mt-8">
                <BookLink variant="light">Afspraak maken</BookLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
