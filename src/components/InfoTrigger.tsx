"use client";

import type { ReactNode } from "react";

/** Knop die het infovenster (modal) van een teamlid of behandeling opent. */
export function InfoTrigger({ id, label, className = "", children }: { id: string; label: string; className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={label}
      className={`group block w-full cursor-pointer text-left ${className}`}
      onClick={() => window.dispatchEvent(new CustomEvent("open-info", { detail: id }))}
    >
      {children}
    </button>
  );
}
