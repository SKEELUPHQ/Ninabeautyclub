"use client";

import { useEffect, useRef } from "react";

type From = "up" | "left" | "right" | "zoom";

/**
 * Laat een blok zacht verschijnen of invliegen als het in beeld scrolt. Wat bij het laden al zichtbaar is,
 * blijft ongemoeid (geen flits), en zonder JavaScript of bij "minder beweging" is alles gewoon zichtbaar.
 */
export function Reveal({
  children,
  delay = 0,
  from = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  from?: From;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.dataset.reveal = "pending";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        // Eén frame wachten, zodat de beginstand echt getekend is voor de overgang.
        requestAnimationFrame(() => (el.dataset.reveal = "in"));
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} data-from={from} className={className} style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}
