import type { Metadata } from "next";
import { BookLink } from "@/components/BookLink";
import { PriceRows } from "@/components/PriceRows";
import { categories } from "@/data/prices";

export const metadata: Metadata = {
  title: "Prijslijst",
  description:
    "Alle prijzen van Nina Beautyclub in Wijchen: haar, wimpers, wenkbrauwen, nagels, facials, waxen en Japanese Head Spa.",
  alternates: { canonical: "/prijslijst/" },
};

export default function Prijslijst() {
  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-12 sm:pt-16">
      <h1 className="text-5xl font-semibold sm:text-6xl">Prijslijst</h1>
      <p className="mt-5 max-w-2xl text-lg">
        Alle prijzen van Nina Beautyclub in Wijchen, per behandeling. Een tijd kies je bij het boeken.
        Staat er &ldquo;vanaf&rdquo; bij, dan hangt de prijs af van je haar of wat je wilt.
      </p>

      <nav aria-label="Snel naar" className="mt-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className="rounded-full border border-ink/20 px-4 py-1.5 text-sm font-semibold hover:bg-ink hover:text-paper"
          >
            {c.title}
          </a>
        ))}
      </nav>

      <div className="mt-12 space-y-14">
        {categories.map((cat) => (
          <section key={cat.id} id={cat.id} aria-labelledby={`${cat.id}-h`}>
            <h2 id={`${cat.id}-h`} className="text-3xl font-semibold">
              {cat.title}
            </h2>
            {cat.intro && <p className="mt-2 max-w-2xl text-muted">{cat.intro}</p>}
            <div className="mt-3 rounded-3xl bg-paper px-5 sm:px-7">
              <PriceRows items={cat.items} />
            </div>
          </section>
        ))}
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-ink p-8 text-paper">
        <p className="font-display text-2xl font-semibold">Klaar om te kiezen?</p>
        <BookLink>Afspraak maken</BookLink>
      </div>
    </div>
  );
}
