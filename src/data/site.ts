/**
 * Eén bron van waarheid voor contactgegevens, openingstijden en links.
 * Pas hier aan, de hele site volgt.
 */

// TODO: vervang door de echte Salonized-boeklink van Nina Beautyclub.
// Tijdelijk verwijst deze naar de huidige site, zodat de knop vandaag al werkt.
// Zet dit NIET zo live nadat het domein naar Vercel is verhuisd (dan verwijst hij naar zichzelf).
export const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL ?? "https://ninabeautyclub.nl/";

export const site = {
  name: "Nina Beautyclub",
  url: "https://ninabeautyclub.nl",
  owner: "Nina Jonker",
  address: {
    street: "Touwslagersbaan 9a",
    postalCode: "6602 AH",
    city: "Wijchen",
  },
  phone: { label: "06 802 275 36", href: "tel:+31680227536" },
  whatsapp: { label: "06 19 99 19 38", href: "https://wa.me/31619991938" },
  email: "info@ninabeautyclub.nl",
  social: {
    instagram: "https://www.instagram.com/ninabeautyclub_",
    tiktok: "https://www.tiktok.com/@ninabeautyclub_",
    // TODO: Facebook-url bevestigen
    facebook: "https://www.facebook.com/",
  },
  kvk: "65237013",
} as const;

/** 0 = zondag … 6 = zaterdag, zoals Date.getDay(). null = gesloten. */
export const hours: { day: string; short: string; open: [string, string] | null }[] = [
  { day: "Zondag", short: "zo", open: null },
  { day: "Maandag", short: "ma", open: ["08:30", "17:30"] },
  { day: "Dinsdag", short: "di", open: ["12:00", "21:00"] },
  { day: "Woensdag", short: "wo", open: ["08:30", "17:30"] },
  { day: "Donderdag", short: "do", open: ["12:00", "21:00"] },
  { day: "Vrijdag", short: "vr", open: ["08:30", "17:30"] },
  { day: "Zaterdag", short: "za", open: ["09:00", "14:00"] },
];

/** Weergavevolgorde: maandag eerst. */
export const hoursMondayFirst = [1, 2, 3, 4, 5, 6, 0].map((i) => ({ index: i, ...hours[i] }));
