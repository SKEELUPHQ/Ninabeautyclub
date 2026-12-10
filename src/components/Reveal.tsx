"use client";

import { useEffect, useRef } from "react";

/**
 * Laat een blok zacht verschijnen als het in beeld scrolt. Wat bij het laden al zichtbaar is, blijft ongemoeid
 * (geen flits), en zonder JavaScript is alles gewoon zichtbaar.
 */
export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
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
    <div ref={ref} className={className} style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}
