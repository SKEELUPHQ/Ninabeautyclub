"use client";

import { useSyncExternalStore } from "react";
import { hoursMondayFirst } from "@/data/site";

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};

const getToday = () => {
  const wd = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Amsterdam", weekday: "short" }).format(
    new Date(),
  );
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd);
};

/** Openingstijden, met de dag van vandaag gemarkeerd (pas na het laden, zodat de statische HTML klopt). */
export function HoursTable() {
  const today = useSyncExternalStore(subscribe, getToday, () => null);

  return (
    <table className="w-full text-left">
      <caption className="sr-only">Openingstijden</caption>
      <tbody className="divide-y divide-ink/10">
        {hoursMondayFirst.map((d) => (
          <tr key={d.index} className={today === d.index ? "font-semibold" : ""}>
            <th scope="row" className="py-2.5 pr-4 font-[inherit]">
              {d.day}
              {today === d.index && <span className="ml-2 text-sm font-normal text-gold-deep">vandaag</span>}
            </th>
            <td className="py-2.5 text-right tabular-nums">
              {d.open ? `${d.open[0]} – ${d.open[1]}` : "Gesloten"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
