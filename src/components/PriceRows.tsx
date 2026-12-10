import type { PriceItem } from "@/data/prices";
import { BookLink } from "./BookLink";

/** Eén lijst met behandelingen en prijzen, met een boekknop per regel. */
export function PriceRows({ items, compact = false }: { items: PriceItem[]; compact?: boolean }) {
  return (
    <ul className="divide-y divide-ink/10">
      {items.map((item) => (
        <li
          key={item.name}
          className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 ${compact ? "py-3" : "py-4"}`}
        >
          <div className="min-w-0 flex-1">
            <p className="font-semibold leading-snug">{item.name}</p>
            {item.note && <p className="mt-0.5 text-sm text-muted">{item.note}</p>}
          </div>
          <div className="flex items-baseline gap-4">
            <p className="text-right font-display text-lg font-semibold tabular-nums">
              {item.price}
              {item.duo && (
                <span className="block text-sm font-normal text-muted">duo {item.duo}</span>
              )}
            </p>
            <BookLink variant="text" className="text-sm">
              Boek
            </BookLink>
          </div>
        </li>
      ))}
    </ul>
  );
}
