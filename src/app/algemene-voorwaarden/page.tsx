import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Algemene voorwaarden",
  description: "De algemene voorwaarden van Nina Beautyclub in Wijchen.",
  alternates: { canonical: "/algemene-voorwaarden/" },
};

/*
  TODO (blokkerend voor livegang): de volledige tekst van de algemene voorwaarden letterlijk
  overnemen uit de WordPress-export (Gereedschap > Exporteren) of kopiëren van de huidige pagina.
  Juridische tekst wordt niet herschreven. Laat Nina artikel 8 (beëindiging) controleren: die lijkt
  onvolledig. De nummering in artikel 12 is niet overal consistent.
*/
export default function AlgemeneVoorwaarden() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-12 sm:pt-16">
      <h1 className="text-5xl font-semibold sm:text-6xl">Algemene voorwaarden</h1>
      <p className="mt-6 text-lg">
        Nina Beautyclub, KvK 65237013, vertegenwoordigd door Nina Jonker.
      </p>
      <p className="mt-4 rounded-2xl bg-paper p-5">
        De volledige tekst volgt in de definitieve versie van deze site. Tot die tijd staat hij op de
        huidige website van Nina Beautyclub.
      </p>
    </div>
  );
}
