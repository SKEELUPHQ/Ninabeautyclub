import type { Metadata } from "next";
import { voorwaarden, voorwaardenIntro } from "@/data/voorwaarden";

export const metadata: Metadata = {
  title: "Algemene voorwaarden",
  description: "De algemene voorwaarden van Nina Beautyclub in Wijchen.",
  alternates: { canonical: "/algemene-voorwaarden/" },
};

// Letterlijke tekst, zie src/data/voorwaarden.ts. Inspringing volgt het teken waarmee een regel begint.
function indent(line: string) {
  if (/^[ivx]+\.\s/.test(line)) return "pl-12";
  if (/^[a-z]\.\s/.test(line)) return "pl-6";
  if (line.startsWith("–")) return "pl-4";
  return "";
}

export default function AlgemeneVoorwaarden() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-28 pt-32 md:pt-40">
      <h1 className="text-5xl font-semibold sm:text-6xl">Algemene voorwaarden</h1>
      <p className="mt-6 text-lg">{voorwaardenIntro}</p>
      {voorwaarden.map((s) => (
        <section key={s.title} className="mt-10">
          <h2 className="text-2xl font-semibold">{s.title}</h2>
          <div className="mt-3 space-y-2">
            {s.lines.map((l, i) => (
              <p key={i} className={indent(l)}>
                {l}
              </p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
