/**
 * Prijzen exact overgenomen van de live site (homepage en /prijslijst/) op 9 en 10 december 2026.
 * Duur van behandelingen staat in Salonized en wordt hier bewust niet dubbel bijgehouden.
 * Bedragen zijn tekst, zodat de notatie van Nina (bijv. €35,00) niet verandert.
 */

export type PriceItem = {
  name: string;
  price: string;
  /** Tweede prijs voor een DUO-afspraak (twee personen). */
  duo?: string;
  note?: string;
};

export type PriceCategory = {
  id: string;
  title: string;
  /** Korte uitleg voor de bezoeker. Geen beloftes, alleen wat het is. */
  intro?: string;
  items: PriceItem[];
  /** Eigen "vanaf"-prijs voor de keuzelijst, als de laagste prijs misleidend is (bijv. verwijderen of reparatie). */
  from?: string;
  note?: string;
};

export const categories: PriceCategory[] = [
  {
    id: "haar-dames",
    title: "Haar, dames",
    intro: "Advies vooraf is gratis.",
    items: [
      { name: "Wassen, knippen, drogen", price: "€35,00", note: "Via het abonnement: 1x per week, maandelijks opzegbaar" },
      { name: "Wassen, knippen, föhnen", price: "€39,95" },
      { name: "Wassen, model föhnen", price: "€47,95" },
      { name: "Pony knippen (curtain bangs)", price: "€35,50" },
      { name: "Highlights of lowlights, 1/2 hoofd", price: "vanaf €61,50" },
      { name: "Highlights of lowlights, 3/4 hoofd", price: "vanaf €76,50" },
      { name: "Highlights of lowlights, 1/1 hoofd", price: "vanaf €94,00" },
      { name: "Balayage", price: "vanaf €97,95" },
      { name: "Toner", price: "vanaf €38,00" },
    ],
  },
  {
    id: "haar-heren",
    title: "Haar, heren",
    intro: "Advies vooraf is gratis.",
    items: [
      { name: "Wassen, knippen, drogen", price: "€30,95" },
      { name: "Wassen, knippen, baard", price: "€39,95" },
      { name: "Tondeuse, helemaal", price: "€23,50" },
      { name: "Baard knippen", price: "€9,95" },
      { name: "Contouren", price: "€9,95" },
    ],
  },
  {
    id: "haar-kinderen",
    title: "Haar, kinderen",
    items: [
      { name: "0 t/m 2 jaar", price: "€22,50" },
      { name: "3 t/m 12 jaar", price: "€26,00" },
    ],
  },
  {
    id: "head-spa",
    title: "Japanese Head Spa",
    intro:
      "Een hoofdhuidanalyse met camera, reinigen, scrubben, conditioner en een hoofd-, nek- en schoudermassage. Het haar wordt handdoekdroog geföhnd, niet in model. De Deluxe-varianten hebben een voedend masker en een langere massage.",
    items: [
      { name: "Basic", price: "€75", duo: "€150" },
      { name: "Deluxe", price: "€85", duo: "€170" },
      { name: "Basic, mannen", price: "€75", duo: "€150" },
      { name: "Deluxe, mannen", price: "€85", duo: "€170" },
      { name: "Moeder en dochter", price: "€130", note: "Moeder 60 min, dochter 35 min. Dochter 6 t/m 12 jaar." },
      { name: "Jeugd", price: "€150", note: "Duo, 10 t/m 16 jaar" },
      { name: "Voor klanten met extensions", price: "€85", duo: "€170" },
    ],
  },
  {
    id: "facials",
    title: "Facials met Alpha-H",
    items: [
      { name: "Skin Start", price: "€59,95" },
      { name: "Skin Glow", price: "€74,95" },
      { name: "Skin Boost", price: "€89,95" },
    ],
  },
  {
    id: "kriebelmassage",
    title: "Kriebelmassage",
    items: [
      { name: "30 minuten", price: "€35", duo: "€70" },
      { name: "60 minuten", price: "€60", duo: "€120" },
    ],
  },
  {
    id: "wenkbrauwen",
    title: "Wenkbrauwen",
    items: [
      { name: "Brow lamination", price: "€50" },
      { name: "Brow lamination incl. verf", price: "€55" },
      { name: "Brow lamination incl. hybride verf", price: "€65" },
      { name: "Brow wax", price: "€20" },
      { name: "Brow verf", price: "€20" },
      { name: "Brow wax en verf", price: "€32" },
      { name: "Brow wax incl. hybride verf", price: "€49,50" },
    ],
  },
  {
    id: "wimpers",
    title: "Wimpers",
    intro: "Een lash lift buigt je eigen wimpers omhoog. Verven maakt ze donkerder.",
    items: [
      { name: "Korean lash lift incl. verf", price: "€69,95", duo: "€130" },
      { name: "Lash lift incl. verf", price: "€55", duo: "€100" },
      { name: "Wimpers verven", price: "€20" },
      { name: "Lash en brow lift combo", price: "€95" },
    ],
  },
  {
    id: "wimperextensions",
    title: "Wimperextensions",
    from: "€72",
    intro: "Extensions worden per wimper bevestigd. Na een paar weken is een refill nodig, hoe eerder hoe goedkoper. Bijwerken van een set uit een andere salon geldt als nieuwe set.",
    items: [
      { name: "New set one by one", price: "€72", note: "Refill: 14 dagen €42,50 · 21 dagen €45 · 28 dagen €52,50" },
      { name: "New set hybride", price: "€82", note: "Refill: 14 dagen €42,50 · 21 dagen €47,50 · 28 dagen €52,50" },
      { name: "New set Russian volume", price: "€92", note: "Refill: 14 dagen €50 · 21 dagen €55 · 28 dagen €60" },
      { name: "Extensions verwijderen", price: "€20" },
    ],
  },
  {
    id: "waxen",
    title: "Waxen",
    items: [
      { name: "Bovenlip", price: "€10" },
      { name: "Kin", price: "€10" },
      { name: "Wang en bakkebaarden", price: "€10" },
      { name: "Gehele gezicht", price: "€30" },
      { name: "Oksels", price: "€20" },
    ],
  },
  {
    id: "nagels",
    title: "Nagels",
    from: "€33",
    items: [
      { name: "Nieuwe set acryl met gellak", price: "€65" },
      { name: "Nieuwe set acryl met babyboom of glitteruitloop", price: "€70" },
      { name: "Nieuwe set acryl, French manicure", price: "€75" },
      { name: "Nabehandeling acryl met gellak", price: "€48" },
      { name: "Nabehandeling acryl met babyboom of glitteruitloop", price: "€52" },
      { name: "Nabehandeling acryl, French manicure", price: "€58" },
      { name: "Biab", price: "€50" },
      { name: "Biab, French manicure", price: "€58,50" },
      { name: "Gellak", price: "€33", note: "Alleen op natuurlijke nagels, zonder verlenging" },
      { name: "Gellak, French manicure", price: "€45", note: "Alleen op natuurlijke nagels, zonder verlenging" },
      { name: "Verwijderen acryl, biab of gellak", price: "€20" },
      { name: "Nagelreparatie", price: "€7,50", note: "Aparte afspraak" },
    ],
  },
  {
    id: "voeten",
    title: "Voeten",
    items: [
      { name: "Gellak", price: "€35" },
      { name: "Gellak, French manicure", price: "€45" },
      { name: "Biab", price: "€45" },
      { name: "Biab, French manicure", price: "€50" },
    ],
  },
];

/** Laagste "vanaf"-prijs per categorie voor de keuzelijst op de homepage. */
export const pickerOrder = [
  "head-spa",
  "wimperextensions",
  "wimpers",
  "wenkbrauwen",
  "nagels",
  "facials",
  "haar-dames",
  "haar-heren",
  "haar-kinderen",
  "kriebelmassage",
  "waxen",
  "voeten",
];
