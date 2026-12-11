import { BookLink } from "./BookLink";

/** Zwevende boekknop op grotere schermen, altijd in beeld. Op de telefoon doet de balk onderaan (MobileBar) dit werk. */
export function FloatingBook() {
  return (
    <div className="fixed bottom-6 right-6 z-30 hidden md:block">
      <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-taupe-deep/30 [animation-duration:2.8s] motion-reduce:hidden" />
      <BookLink variant="solid" className="relative gap-2.5 rounded-full !px-6 !py-3.5 shadow-xl">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="15" rx="2" />
          <path d="M3.5 10h17M8 3v4M16 3v4" strokeLinecap="round" />
        </svg>
        Afspraak maken
      </BookLink>
    </div>
  );
}
