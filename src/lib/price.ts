import type { PriceCategory } from "@/data/prices";

/** "vanaf €61,50" of "€59,95" → 61.5 / 59.95 */
export function parsePrice(p: string): number {
  const m = p.match(/(\d+(?:[.,]\d+)?)/);
  return m ? parseFloat(m[1].replace(",", ".")) : Number.POSITIVE_INFINITY;
}

/** Laagste prijs van een categorie, in dezelfde notatie als Nina gebruikt (komma, zonder overbodige nullen). */
export function fromPrice(cat: PriceCategory): string {
  if (cat.from) return cat.from;
  const lowest = cat.items.reduce((a, b) => (parsePrice(b.price) < parsePrice(a.price) ? b : a));
  const raw = lowest.price.replace(/^vanaf\s*/i, "");
  return raw;
}
