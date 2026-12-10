import { categories, pickerOrder } from "@/data/prices";
import { fromPrice } from "@/lib/price";
import { PriceRows } from "./PriceRows";
import { BookLink } from "./BookLink";

/**
 * De keuzelijst in de hero: kies een behandeling, zie meteen de prijzen en boek.
 * Gebouwd met native <details name="…">: één tegelijk open, zonder JavaScript.
 */
export function TreatmentPicker() {
  const ordered = pickerOrder
    .map((id) => categories.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="rounded-3xl bg-paper text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
      <div className="px-6 pt-6 pb-3 sm:px-8">
        <h2 className="text-2xl font-semibold">Wat wil je laten doen?</h2>
        <p className="mt-1 text-sm text-muted">Kies een behandeling, zie de prijzen, boek direct.</p>
      </div>
      <div className="max-h-[34rem] overflow-y-auto px-2 pb-2 sm:px-4">
        {ordered.map((cat) => (
          <details key={cat.id} name="picker" className="group rounded-2xl open:bg-blush/70">
            <summary className="flex items-center justify-between gap-4 rounded-2xl px-4 py-4 hover:bg-blush/70 sm:px-4">
              <span className="font-display text-lg font-semibold">{cat.title}</span>
              <span className="flex items-center gap-3 text-sm text-muted">
                vanaf {fromPrice(cat)}
                <svg
                  className="chev h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="m5 8 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </summary>
            <div className="px-4 pb-4">
              {cat.intro && <p className="pb-2 text-sm text-muted">{cat.intro}</p>}
              <PriceRows items={cat.items} compact />
            </div>
          </details>
        ))}
      </div>
      <div className="border-t border-ink/10 px-6 py-4 sm:px-8">
        <BookLink variant="ink" className="w-full">
          Liever zelf kiezen? Naar het boeken
        </BookLink>
      </div>
    </div>
  );
}
