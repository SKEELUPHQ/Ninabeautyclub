"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { META_PIXEL_ID } from "@/data/site";
import Link from "next/link";

const KEY = "nbc-cookies";
type Choice = "granted" | "denied" | null | "pending";

function read(): Choice {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}
function save(v: "granted" | "denied") {
  try {
    localStorage.setItem(KEY, v);
  } catch {}
  window.dispatchEvent(new Event("cookie-choice"));
}
function subscribe(cb: () => void) {
  window.addEventListener("cookie-choice", cb);
  return () => window.removeEventListener("cookie-choice", cb);
}

/** Opent de banner opnieuw (voor de link in de footer). */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("cookie-reopen"))}>
      Cookie-instellingen
    </button>
  );
}

function loadPixel() {
  const w = window as unknown as { fbq?: (...a: unknown[]) => void; _fbq?: unknown };
  if (w.fbq) return;
  const n = function (...a: unknown[]) {
    (n as unknown as { queue: unknown[] }).queue.push(a);
  } as unknown as { queue: unknown[]; loaded: boolean; version: string };
  n.queue = [];
  n.loaded = true;
  n.version = "2.0";
  w.fbq = n as unknown as typeof w.fbq;
  w._fbq = n;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  w.fbq!("init", META_PIXEL_ID);
  w.fbq!("track", "PageView");
}

/**
 * Cookiebanner volgens de AVG: er wordt niets van Meta geladen voor je "Accepteren" kiest.
 * Weigeren en accepteren zijn even groot. De keuze blijft bewaard in de browser en kan via de footer worden gewijzigd.
 */
export function CookieBanner() {
  // Op de server en tijdens hydratatie is de keuze nog onbekend: dan laden we niets en tonen we niets.
  const choice = useSyncExternalStore(subscribe, read, () => "pending" as Choice);
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener("cookie-reopen", open);
    return () => window.removeEventListener("cookie-reopen", open);
  }, []);

  useEffect(() => {
    if (choice === "granted") loadPixel();
  }, [choice]);

  if (choice === "pending" || (choice !== null && !reopened)) return null;

  const decide = (v: "granted" | "denied") => {
    save(v);
    setReopened(false);
    // Na intrekken van toestemming een keer verversen, zodat de pixel niet meer actief is.
    if (v === "denied" && (window as unknown as { fbq?: unknown }).fbq) location.reload();
  };

  return (
    <div
      role="dialog"
      aria-label="Cookies"
      className="fixed inset-x-3 bottom-20 z-40 mx-auto max-w-xl bg-white p-5 text-taupe-deep shadow-xl ring-1 ring-ink/10 md:bottom-5 md:left-5 md:mx-0"
    >
      <p className="text-sm leading-relaxed">
        We gebruiken de Meta Pixel om advertenties op Facebook en Instagram te meten. Dat gebeurt alleen als je
        akkoord gaat. Zonder toestemming plaatsen we geen cookies. Meer over hoe we met je gegevens omgaan lees je in{" "}
        <Link className="underline" href="/algemene-voorwaarden/">
          artikel 14 van onze voorwaarden
        </Link>
        .
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => decide("denied")}
          className="border border-taupe-deep px-4 py-2.5 text-sm hover:bg-stone"
        >
          Weigeren
        </button>
        <button
          type="button"
          onClick={() => decide("granted")}
          className="border border-taupe-deep bg-taupe-deep px-4 py-2.5 text-sm text-white hover:opacity-90"
        >
          Accepteren
        </button>
      </div>
    </div>
  );
}
