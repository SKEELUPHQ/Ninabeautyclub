import { BookLink } from "./BookLink";

/**
 * Zwevende boekknop in de stijl van de Salonized-widget: grijsbruin vlak met het Salonized-teken,
 * een dun streepje en de tekst "Maak afspraak". Opent het boekvenster. Staat op elk scherm rechtsonder
 * (op de telefoon boven de balk onderaan).
 */
export function FloatingBook() {
  return (
    <div className="fixed bottom-20 right-3 z-30 md:bottom-6 md:right-6">
      <BookLink
        variant="solid"
        className="!gap-0 !rounded-md !bg-[#8f8a82]/95 !p-0 shadow-lg backdrop-blur-sm hover:!bg-[#7d786f]"
      >
        <span className="grid h-12 w-12 place-items-center border-r border-white/35" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16.5 7.2c-.9-1.5-2.5-2.3-4.5-2.3-2.4 0-4 1.2-4 3 0 4.2 9 2.1 9 6.700 0 1.9-1.8 3.3-4.5 3.3-2.100 0-3.800-.9-4.700-2.600" />
          </svg>
        </span>
        <span className="px-4 text-[0.95rem] text-white">Maak afspraak</span>
      </BookLink>
    </div>
  );
}
