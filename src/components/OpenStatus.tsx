"use client";

import { useEffect, useState } from "react";
import { hours } from "@/data/site";

function amsterdamNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Amsterdam",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const dayIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const minutes = parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10);
  return { dayIndex, minutes };
}

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/** Toont of de salon nu open is. Rekent pas na het laden, zodat de statische HTML klopt. */
export function OpenStatus({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [text, setText] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const { dayIndex, minutes } = amsterdamNow();
      const today = hours[dayIndex]?.open;
      if (today && minutes >= toMin(today[0]) && minutes < toMin(today[1])) {
        setOpen(true);
        setText(`Nu open, tot ${today[1]}`);
        return;
      }
      setOpen(false);
      if (today && minutes < toMin(today[0])) {
        setText(`Vandaag open vanaf ${today[0]}`);
        return;
      }
      for (let i = 1; i <= 7; i++) {
        const next = hours[(dayIndex + i) % 7];
        if (next.open) {
          setText(`Gesloten. ${i === 1 ? "Morgen" : next.day} open vanaf ${next.open[0]}`);
          return;
        }
      }
    };
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  if (!text) return <span className="inline-block h-6" aria-hidden="true" />;

  return (
    <span
      className={`inline-flex items-center gap-2 text-sm ${tone === "dark" ? "text-paper/80" : "text-muted"}`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${open ? "bg-emerald-400" : "bg-paper/40"}`}
        aria-hidden="true"
      />
      {text}
    </span>
  );
}
