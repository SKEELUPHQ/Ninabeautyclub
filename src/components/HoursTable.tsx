"use client";

import { useSyncExternalStore } from "react";
import { hoursMondayFirst } from "@/data/site";

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};

const getToday = () => {
  const wd = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Amsterdam", weekday: "short" }).format(new Date());
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd);
};

/** Openingstijden, met de dag van vandaag gemarkeerd (pas na het laden, zodat de statische HTML klopt). */
export function HoursTable({ className = "" }: { className?: string }) {
  const today = useSyncExternalStore(subscribe, getToday, () => null);

  return (
    <table className={`w-full text-left ${className}`}>
      <caption className="sr-only">Openingstijden</caption>
      <tbody>
        {hoursMondayFirst.map((d) => (
          <tr key={d.index} className={`transition-colors duration-200 hover:bg-white/60 ${today === d.index ? "[&>*]:font-normal" : ""}`}>
            <th scope="row" className="py-1 pr-4 font-light capitalize">
              {d.day.toLowerCase()}
              {today === d.index && <span className="ml-2 text-sm">· vandaag</span>}
            </th>
            <td className="whitespace-nowrap py-1 text-right tabular-nums">{d.open ? `${d.open[0]} – ${d.open[1]}` : "gesloten"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
