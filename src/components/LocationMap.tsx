"use client";

import { useState } from "react";

const QUERY = "Nina Beautyclub, Touwslagersbaan 9a, 6602 AH Wijchen";
const EMBED = `https://www.google.com/maps?q=${encodeURIComponent(QUERY)}&hl=nl&z=16&output=embed`;
const ROUTE = "https://www.google.com/maps/search/?api=1&query=Touwslagersbaan+9a+6602+AH+Wijchen";

/**
 * Kaart van de salon. Google Maps laadt pas na een klik: zo gaan er geen gegevens naar Google
 * voordat de bezoeker dat wil, en blijft de pagina snel. De kaart zelf krijgt een zachte taupe tint
 * zodat hij bij de huisstijl past.
 */
export function LocationMap() {
  const [on, setOn] = useState(false);

  return (
    <div className="relative h-72 w-full overflow-hidden bg-[#cfc7b8] sm:h-96">
      {on ? (
        <iframe
          title="Kaart: Nina Beautyclub, Touwslagersbaan 9a, Wijchen"
          src={EMBED}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0 [filter:grayscale(0.55)_sepia(0.3)_saturate(0.9)_contrast(0.95)] transition-[filter] duration-500 hover:[filter:grayscale(0)]"
        />
      ) : (
        <div className="group absolute inset-0 grid place-items-center">
          {/* Zachte "kaart"-lijnen als achtergrond, puur decoratief */}
          <svg aria-hidden="true" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full text-white/45">
            <g fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round">
              <path d="M-20 300 C 150 250, 260 330, 420 230 S 700 120, 840 170" />
              <path d="M120 -20 C 160 120, 120 220, 220 420" strokeWidth="9" />
              <path d="M520 -20 C 500 100, 600 200, 560 420" strokeWidth="9" />
              <path d="M-20 90 C 200 130, 380 60, 840 90" strokeWidth="6" />
            </g>
            <g fill="currentColor" opacity="0.6">
              <rect x="250" y="40" width="120" height="70" rx="10" />
              <rect x="640" y="230" width="110" height="80" rx="10" />
              <rect x="40" y="320" width="130" height="60" rx="10" />
              <circle cx="420" cy="360" r="46" />
            </g>
          </svg>
          <div className="relative flex flex-col items-center text-center">
            <span className="relative grid h-14 w-14 place-items-center">
              <span className="absolute inset-0 animate-ping rounded-full bg-taupe-deep/25 motion-reduce:hidden" />
              <svg viewBox="0 0 24 24" className="relative h-12 w-12 text-taupe-deep drop-shadow" fill="currentColor" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 6.2 12.2 6.5 12.5a1.1 1.1 0 0 0 1.5 0C12.8 21.2 19 14.2 19 9a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
              </svg>
            </span>
            <p className="mt-3 font-display text-2xl text-taupe-deep">Touwslagersbaan 9a, Wijchen</p>
            <button
              type="button"
              onClick={() => setOn(true)}
              className="mt-4 bg-taupe-deep px-6 py-3 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:shadow-lg"
            >
              Kaart tonen
            </button>
            <p className="mt-3 max-w-xs px-4 text-xs text-taupe-deep">
              De kaart komt van Google Maps. Die laden we pas als je erop klikt.{" "}
              <a className="underline" href={ROUTE} rel="noopener">
                Of plan direct je route
              </a>
              .
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
