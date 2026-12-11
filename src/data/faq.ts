import { categories } from "./prices";
import { hoursMondayFirst, site } from "./site";

/**
 * Veelgestelde vragen. Alleen feiten die al op de site of in de prijslijst staan (adres, openingstijden,
 * parkeren, openbaar vervoer, boeken, prijzen). Antwoorden volgen de data, dus ze lopen nooit achter.
 */
const priceOf = (cat: string, name: string) => categories.find((c) => c.id === cat)?.items.find((i) => i.name === name)?.prices[0];
const basic = priceOf("head-spa", "Basic");
const deluxe = priceOf("head-spa", "Deluxe");

const uren = hoursMondayFirst.map((h) => `${h.day.toLowerCase()} ${h.open ? `${h.open[0]} tot ${h.open[1]}` : "gesloten"}`).join(", ");

/** Zet op true om het FAQ-blok op de homepage, de FAQ-schemagegevens en de FAQ in llms-full.txt weer te tonen. */
export const SHOW_FAQ = false;

export const faq: { q: string; a: string }[] = [
  {
    q: "Waar is Nina Beautyclub?",
    a: `Nina Beautyclub zit in het centrum van Wijchen, aan de ${site.address.street}, ${site.address.postalCode} ${site.address.city}.`,
  },
  {
    q: "Kan ik online een afspraak maken?",
    a: `Ja. Kies Afspraak maken, selecteer je behandeling en een tijd, en boek direct. Liever bellen of appen kan ook: ${site.phone.label} (WhatsApp ${site.whatsapp.label}).`,
  },
  {
    q: "Wat zijn de openingstijden?",
    a: `${uren[0].toUpperCase()}${uren.slice(1)}.`,
  },
  {
    q: "Kan ik gratis parkeren bij de salon?",
    a: "Ja, er is ruim voldoende gratis parkeergelegenheid. Denk aan de blauwe kaart. Heb je die niet, dan ligt er een bruikleenkaart voor je klaar.",
  },
  {
    q: "Is de salon met openbaar vervoer te bereiken?",
    a: "Ja. Het station is 11 minuten lopen. Daarnaast zijn er verschillende bushaltes op kortere loopafstand.",
  },
  {
    q: "Welke behandelingen bieden jullie aan?",
    a: "Japanese head spa, kriebelmassage, gezichtsbehandelingen (Alpha-H), wenkbrauwen, wimpers (lash lift en verven), wimperextensions, waxen, nagels en voetbehandelingen.",
  },
  {
    q: "Wat kost een Japanese head spa?",
    a: `De Basic kost ${basic?.price.replace(",-", ",00")} (DUO ${basic?.duo?.replace(",-", ",00")}) en de Deluxe ${deluxe?.price.replace(",-", ",00")} (DUO ${deluxe?.duo?.replace(",-", ",00")}). Alle prijzen staan op de prijslijst.`,
  },
];
