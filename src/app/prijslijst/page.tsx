import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { breadcrumb } from "@/lib/seo";
import { BookLink } from "@/components/BookLink";
import { categories, type PriceItem } from "@/data/prices";

export const metadata: Metadata = {
  title: "Prijslijst",
  description:
    "Alle prijzen van Nina Beautyclub in Wijchen: facials, Japanese head spa, kriebelmassage, wenkbrauwen, wimpers, wimperextensions, waxen en nagels.",
  alternates: { canonical: "/prijslijst/" },
};

function Item({ item }: { item: PriceItem }) {
  return (
    <div className="group/item -mx-4 border-b border-taupe/30 px-4 py-6 transition-all duration-300 last:border-0 hover:bg-stone/60 hover:pl-7">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl text-taupe-deep transition-colors duration-300 group-hover/item:text-ink">{item.name}</h3>
          {item.prices.length > 1 || item.prices[0]?.label ? (
            <ul className="mt-1">
              {item.prices.map((p) => (
                <li key={p.label ?? p.price} className="tabular-nums">
                  {p.label && <span>{p.label} </span>}
                  <b>{p.price}</b>
                  {p.duo && <span> | DUO {p.duo}</span>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 tabular-nums">
              <b>{item.prices[0].price}</b>
              {item.prices[0].duo && <span> | DUO {item.prices[0].duo}</span>}
            </p>
          )}
          {item.note && (
            <ul className="mt-1 text-sm">
              {item.note.map((n) => (
                <li key={n} className="tabular-nums">
                  {n}
                </li>
              ))}
            </ul>
          )}
        </div>
        <BookLink variant="text">Boek</BookLink>
      </div>
      {item.desc && (
        <div className="mt-3 max-w-3xl space-y-2">
          {item.desc.map((d) => (
            <p key={d.slice(0, 40)}>{d}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Prijslijst() {
  return (
    <div className="mx-auto max-w-4xl px-5 pb-28 pt-32 md:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb("Prijslijst", "/prijslijst/")) }} />
      <h1 className="text-4xl sm:text-5xl">Prijslijst Nina Beautyclub</h1>
      <p className="mt-4">Kies een behandeling en boek direct online. Een tijd kies je bij het boeken.</p>

      <nav aria-label="Snel naar" className="mt-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="border border-taupe px-4 py-1.5 text-sm text-taupe-deep transition-all duration-300 hover:-translate-y-0.5 hover:bg-taupe-deep hover:text-white hover:shadow-md">
            {c.title}
          </a>
        ))}
      </nav>

      <div className="mt-14 space-y-16">
        {categories.map((cat) => (
          <section key={cat.id} id={cat.id} aria-labelledby={`${cat.id}-h`} className="scroll-mt-28">
            <h2 id={`${cat.id}-h`} className="text-3xl sm:text-4xl">
              {cat.title}
            </h2>
            {cat.intro && (
              <div className="mt-3 max-w-3xl space-y-2">
                {cat.intro.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            )}
            <div className="mt-2">
              {cat.items.map((item, n) => (
                <Reveal key={item.name} from="left" delay={Math.min(n, 4) * 70}>
                  <Item item={item} />
                </Reveal>
              ))}
            </div>
            {cat.footnote && <p className="mt-2 text-sm">{cat.footnote}</p>}
          </section>
        ))}
      </div>

      <div className="mt-20 bg-taupe-block px-8 py-12 text-center">
        <p className="font-display text-3xl font-light text-white">Klaar om te kiezen?</p>
        <div className="mt-6">
          <BookLink variant="light">Afspraak maken</BookLink>
        </div>
      </div>
    </div>
  );
}
