import { BOOKING_URL, hours, hoursMondayFirst, site } from "@/data/site";
import { categories } from "@/data/prices";
import { team } from "@/data/team";
import { treatmentInfo, teamInfo } from "@/data/info";
import { faq, SHOW_FAQ } from "@/data/faq";

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** "€59,95" -> "59.95", "€75,-" -> "75.00". Geeft undefined als er geen bedrag in staat. */
export function priceValue(p: string): string | undefined {
  const m = p.replace(/\s/g, "").match(/€?(\d+)(?:[.,](\d{2}|-))?/);
  if (!m) return undefined;
  return `${m[1]}.${m[2] && m[2] !== "-" ? m[2] : "00"}`;
}

const salonId = `${site.url}/#salon`;

const offerCatalog = {
  "@type": "OfferCatalog",
  name: "Behandelingen en prijzen",
  itemListElement: categories.map((c) => ({
    "@type": "OfferCatalog",
    name: c.title,
    itemListElement: c.items.flatMap((item) =>
      item.prices.flatMap((p) => {
        const value = priceValue(p.price);
        if (!value) return [];
        return [
          {
            "@type": "Offer",
            price: value,
            priceCurrency: "EUR",
            itemOffered: { "@type": "Service", name: p.label ? `${item.name} ${p.label}` : item.name, serviceType: c.title, provider: { "@id": salonId } },
          },
        ];
      }),
    ),
  })),
};

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["BeautySalon", "LocalBusiness"],
        "@id": salonId,
        name: site.name,
        url: site.url,
        description:
          "Beauty en wellness salon in het centrum van Wijchen: Japanese head spa, kriebelmassage, facials, wenkbrauwen, wimpers, wimperextensions, waxen en nagels.",
        image: `${site.url}/images/hero.jpg`,
        logo: `${site.url}/icon.png`,
        telephone: "+31680227536",
        email: site.email,
        currenciesAccepted: "EUR",
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          postalCode: site.address.postalCode,
          addressLocality: site.address.city,
          addressCountry: "NL",
        },
        areaServed: { "@type": "City", name: "Wijchen" },
        founder: { "@type": "Person", name: site.owner },
        employee: team.map((m) => ({ "@type": "Person", name: m.name, jobTitle: m.role })),
        openingHoursSpecification: hours.flatMap((h, i) =>
          h.open ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: dayNames[i], opens: h.open[0], closes: h.open[1] }] : [],
        ),
        sameAs: [site.social.instagram, site.social.tiktok, site.social.facebook],
        identifier: { "@type": "PropertyValue", propertyID: "KvK", value: site.kvk },
        hasOfferCatalog: offerCatalog,
        potentialAction: { "@type": "ReserveAction", target: { "@type": "EntryPoint", urlTemplate: BOOKING_URL, actionPlatform: "https://schema.org/DesktopWebPlatform" }, result: { "@type": "Reservation", name: "Afspraak maken" } },
      },
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "nl-NL", publisher: { "@id": salonId } },
    ],
  };
}

export function faqGraph() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumb(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name, item: `${site.url}${path}` },
    ],
  };
}

const euro = (s: string) => s.replace(",-", ",00");

/** Korte index voor AI-zoekmachines (llmstxt.org-formaat). */
export function llmsTxt() {
  const uren = hoursMondayFirst.map((h) => `- ${h.day}: ${h.open ? `${h.open[0]} - ${h.open[1]}` : "gesloten"}`).join("\n");
  return `# ${site.name}

> Beauty en wellness salon in het centrum van Wijchen. Japanese head spa, kriebelmassage, facials, wenkbrauwen, wimpers, wimperextensions, waxen en nagels. Online boeken via de website. Gratis parkeren.

## Gegevens
- Adres: ${site.address.street}, ${site.address.postalCode} ${site.address.city}
- Telefoon: ${site.phone.label}
- WhatsApp: ${site.whatsapp.label}
- E-mail: ${site.email}
- Eigenaresse: ${site.owner}
- KvK: ${site.kvk}

## Openingstijden
${uren}

## Pagina's
- [Home](${site.url}/): behandelingen, team, verhaal, locatie en veelgestelde vragen
- [Prijslijst](${site.url}/prijslijst/): alle behandelingen met prijzen
- [Algemene voorwaarden](${site.url}/algemene-voorwaarden/)
- [Volledige tekst voor AI](${site.url}/llms-full.txt): alle behandelingen, prijzen, team en veelgestelde vragen op één pagina

## Afspraak maken
Online boeken kan via de knop Afspraak maken op ${site.url}/. Bellen of WhatsApp kan ook.
`;
}

/** Volledige tekst voor AI-zoekmachines: behandelingen met prijzen, team en vragen, uit dezelfde data als de site. */
export function llmsFullTxt() {
  const prijzen = categories
    .map((c) => {
      const info = treatmentInfo.find((i) => i.priceId === c.id);
      const uitleg = info ? `\n${info.blocks.filter((b) => b.kind === "p").map((b) => b.text).join("\n")}\n` : c.intro ? `\n${c.intro.join("\n")}\n` : "";
      const regels = c.items
        .map((item) => {
          const p = item.prices.map((x) => `${x.label ? `${x.label}: ` : ""}${euro(x.price)}${x.duo ? ` (DUO ${euro(x.duo)})` : ""}`).join("; ");
          return `- ${item.name}: ${p}${item.note ? ` (${item.note.join(" ")})` : ""}`;
        })
        .join("\n");
      return `### ${c.title}\n${uitleg}\n${regels}`;
    })
    .join("\n\n");
  const teamTxt = teamInfo.map((t) => `- ${t.person?.name ?? t.title}: ${t.person ? `${t.person.bold}${t.person.rest}`.trim() : (t.subtitle ?? "")}`).join("\n");
  const vragen = !SHOW_FAQ ? "" : faq.map((f) => `**${f.q}**\n${f.a}`).join("\n\n");
  return `${llmsTxt()}
## Behandelingen en prijzen
Duur van behandelingen en beschikbare tijden staan bij het online boeken.

${prijzen}

## Team
${teamTxt}

${vragen ? `\n## Veelgestelde vragen\n${vragen}\n` : ""}`;
}
