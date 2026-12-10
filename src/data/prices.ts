/**
 * Prijzen en omschrijvingen letterlijk overgenomen van https://ninabeautyclub.nl/prijslijst/
 * op 10 december 2026. Duur van behandelingen staat in Salonized en wordt hier niet dubbel bijgehouden.
 * Bedragen zijn tekst, zodat de notatie van Nina (€35,00 of €35,-) niet verandert.
 *
 * Haarbehandelingen (knippen, kleuren) staan bewust NIET in dit bestand. Op de live site zit wel een
 * verborgen "Haar"-venster (#haar, geen tegel die ernaar linkt), maar de prijzen daarin lijken niet te kloppen
 * (bijv. "model föhnen" €35,50 en "pony knippen" €7,50). Pas toevoegen na bevestiging door Nina.
 */

export type Price = {
  /** Naam van de variant, bijvoorbeeld "Basic" of "incl. verf". Leeg als het item één prijs heeft. */
  label?: string;
  price: string;
  /** DUO-prijs (twee personen). */
  duo?: string;
};

export type PriceItem = {
  name: string;
  prices: Price[];
  desc?: string[];
  /** Kleine regel onder de prijs(zen), bijvoorbeeld de refill-prijzen. */
  note?: string[];
};

export type PriceCategory = {
  id: string;
  title: string;
  /** Naam in de tegels op de homepage (hoofdletters in het origineel). */
  tile: string;
  intro?: string[];
  items: PriceItem[];
  footnote?: string;
};

export const categories: PriceCategory[] = [
  {
    id: "facials",
    title: "Facials Alpha-H",
    tile: "Gezichtsbehandelingen",
    items: [
      { name: "Skin Start", prices: [{ price: "€59,95" }] },
      { name: "Skin Glow", prices: [{ price: "€74,95" }] },
      { name: "Skin Boost", prices: [{ price: "€89,95" }] },
    ],
  },
  {
    id: "head-spa",
    title: "Japanese Head Spa",
    tile: "Japanese head spa",
    items: [
      {
        name: "Basic",
        prices: [{ price: "€75,-", duo: "€150,-" }],
        desc: [
          "Analyse van de hoofdhuid met een close-up camera, zodat we precies kunnen zien wat de hoofdhuid nodig heeft.",
          "De behandeling bestaat onder andere uit: hoofdhuidanalyse, hoofdhuid reinigen, scrubben, vuil en talg verwijderen, doorbloeding stimuleren, conditioner, de natuurlijke balans van je hoofdhuid herstellen en de conditie van je haar verbeteren. Tijdens het reinigen maken wij gebruik van diverse tools en ervaar je een oase van rust van de warme waterfontein en de lichte stoom die vrij komt van de water steamer. Dit gecombineerd door een ontspannende hoofd, nek en schouder massage. Na afloop wordt de hoofdhuid opnieuw bekeken met de camera, zodat je ziet hoe schoon en gezond jouw haar en hoofdhuid nu is.",
          "*We föhnen het haar handdoek droog.",
        ],
      },
      {
        name: "Deluxe",
        prices: [{ price: "€85,-", duo: "€170,-" }],
        desc: [
          "Analyse van de hoofdhuid met een close-up camera, zodat we precies kunnen zien wat de hoofdhuid nodig heeft.",
          "De behandeling bestaat onder andere uit: hoofdhuidanalyse, hoofdhuid reinigen, hoofdhuid scrubben, vuil en talg verwijderen, voedend haarmasker, doorbloeding stimuleren, conditioner, de natuurlijke balans van je hoofdhuid herstellen en de conditie van je haar verbeteren. Tijdens het reinigen maken wij gebruik van diverse tools en ervaar je een oase van rust van de warme waterfontein en de lichte stoom die vrij komt van de water steamer. Dit gecombineerd door extra lange ontspannende hoofd, arm, nek en schouder massage technieken. Na afloop wordt de hoofdhuid opnieuw bekeken met de camera, zodat je ziet hoe schoon en gezond jouw haar en hoofdhuid nu is.",
          "*We föhnen het haar handdoek droog.",
        ],
      },
      {
        name: "Basic mannen",
        prices: [{ price: "€75,-", duo: "€150,-" }],
        desc: ["Deze behandeling is vergelijkbaar met de Japanese Head Spa basic, maar is speciaal afgestemd op mannen."],
      },
      {
        name: "Deluxe mannen",
        prices: [{ price: "€85,-", duo: "€170,-" }],
        desc: ["Deze behandeling is vergelijkbaar met de Japanese Head Spa deluxe, maar is speciaal afgestemd op mannen."],
      },
      {
        name: "DUO Japanese Head Spa moeder & dochter",
        prices: [{ price: "€130,-" }],
        desc: [
          "Geniet samen van een DUO-behandeling in één ruimte, tegelijkertijd. Het leukste uitje op Mama-dochter dag! Leeftijd vanaf 6 t/m 12jaar. De behandeling voor de moeder is een complete behandeling van 60 minuten. Dochter krijgt een prinsessen behandeling van 35 minuten, daarna de optie om haren te vlechten of de overige tijd verder te gaan met de Head spa.",
          "*We föhnen het haar handdoek droog. Het haar wordt niet in model geföhnd.",
        ],
      },
      {
        name: "DUO Japanese Head Spa jeugd",
        prices: [{ price: "€150,-" }],
        desc: [
          "Geniet samen van een DUO-behandeling in één ruimte, tegelijkertijd. Leeftijd 10 t/m 16 jaar – Als geen ander begrijpen wij dat jonge meiden deze TikTok sensatie ook graag willen ervaren. Daarom hebben we een speciale behandeling samengesteld voor de jongere generatie.",
          "*We föhnen het haar handdoek droog. Het haar wordt niet in model geföhnd.",
        ],
      },
      {
        name: "Extensions",
        prices: [{ price: "€85,-", duo: "€170,-" }],
        desc: ["Geniet samen van een DUO-behandeling in één ruimte, tegelijkertijd. Speciaal voor klanten met haar extensions. Deze behandeling is op maat aangepast."],
      },
    ],
  },
  {
    id: "kriebelmassage",
    title: "Kriebelmassage",
    tile: "Kriebelmassage",
    items: [
      {
        name: "Kriebelmassage",
        prices: [
          { label: "30 min", price: "€35,-", duo: "€70,-" },
          { label: "60 min", price: "€60,-", duo: "€120,-" },
        ],
        desc: [
          "Ervaar ultieme ontspanning met de kriebelmassage, een zachte en rustgevende behandeling die je in een mum van tijd tot volledige kalmte brengt. Deze exclusieve massage richt zich op lichte aanrakingen en subtiele technieken op je hoofdhuid, haar, armen en rug. Denk aan het rustgevende gevoel van vingers die door je haar strijken, een delicate vingertoppenmassage en zachte kriebels die je lichaam een diepe ontspanning bezorgen. Een perfecte manier om je zintuigen te verwennen en je geest tot rust te brengen.",
        ],
      },
    ],
  },
  {
    id: "wenkbrauwen",
    title: "Wenkbrauwen",
    tile: "Wenkbrauwen",
    items: [
      {
        name: "Brow lamination",
        prices: [
          { label: "Brow lamination", price: "€50,-" },
          { label: "incl. verf", price: "€55,-" },
          { label: "incl. hybride verf", price: "€65,-" },
        ],
        desc: [
          "De brow lift is een behandeling waarbij we de haartjes in de gewenste richting stylen. Hierdoor worden warrige en stugge haartjes ‘getemd’. Na de behandeling krijgen de wenkbrauwen een volle, sprekende en een beetje ‘fluffy’ uitstraling. We maken de wenkbrauwen strakker door overtollige haartjes die buiten de gewenste vorm vallen te verwijderen. Daarnaast knippen we de haartjes bij, wat zorgt voor een extra strakke look.",
        ],
      },
      {
        name: "Brow wax, brow verf en combinatie",
        prices: [
          { label: "Brow wax", price: "€20,-" },
          { label: "Brow verf", price: "€20,-" },
          { label: "Brow wax & verf", price: "€32,-" },
        ],
        desc: [
          "Mooi gestylde wenkbrauwen zorgen voor meer structuur van het gezicht. Samen met je ogen zijn het de blikvangers van je gezicht. Wenkbrauwen shapen, oftewel overtollig of niet gewenste wenkbrauwhaartjes verwijderen. Dit kan dmv wax, epileren of threading (touwtje). Tot slot kun je all the way gaan om je wenkbrauwen een subtiel kleurtje mee te geven waardoor een prachtig effect ontstaat.",
        ],
      },
      {
        name: "Brow wax incl. hybride verf",
        prices: [{ price: "€49,50" }],
        desc: [
          "Wil je langer genieten van volle, strak gekleurde wenkbrauwen?",
          "Net als bij henna brows worden zowel de haartjes als de huid geverfd voor een mooi, opgevuld resultaat. Het verschil. Hybrid verf blijft langer in de haartjes zitten en vervaagt geleidelijk van de huid. Ook ideaal voor een vettere huid, mensen die veel transpireren of regelmatig met water in contact komen. Extra fijn: Hybrid Brows kunnen wél gecombineerd worden met een Brow Lamination! De behandeling wordt afgesloten met waxen en epileren voor perfect gevormde wenkbrauwen.",
        ],
      },
    ],
  },
  {
    id: "wimpers",
    title: "Wimpers",
    tile: "Wimpers",
    // Nieuwe, algemene uitleg: de live pagina heeft hier nog "Tekst Nina" als plaatshouder.
    // Bewust zonder salon-specifieke beloftes. Laat Nina dit controleren.
    intro: [
      "Een lash lift buigt je eigen wimpers omhoog, zodat je blik opener oogt. Verven maakt je wimpers donkerder. Boek je een DUO, dan kom je met z'n tweeën.",
    ],
    items: [
      { name: "Korean Lash Lift incl. verf", prices: [{ price: "€69,95", duo: "€130,-" }] },
      { name: "Lash Lift incl. verf", prices: [{ price: "€55,-", duo: "€100,-" }] },
      { name: "Wimpers verven", prices: [{ price: "€20,-" }] },
      { name: "Lash & brow lift combo", prices: [{ price: "€95,-" }] },
    ],
  },
  {
    id: "wimperextensions",
    title: "Wimperextensions",
    tile: "Wimperextensions",
    items: [
      {
        name: "New set one by one",
        prices: [{ price: "€72,-" }],
        note: ["Refill binnen 14 dagen €42,50", "Refill binnen 21 dagen €45,-", "Refill binnen 28 dagen €52,50"],
      },
      {
        name: "New set hybride",
        prices: [{ price: "€82,-" }],
        note: ["Refill binnen 14 dagen €42,50", "Refill binnen 21 dagen €47,50", "Refill binnen 28 dagen €52,50"],
      },
      {
        name: "New set Russian volume",
        prices: [{ price: "€92,-" }],
        note: ["Refill binnen 14 dagen €50,-", "Refill binnen 21 dagen €55,-", "Refill binnen 28 dagen €60,-"],
      },
      { name: "Verwijderen extensions", prices: [{ price: "€20,-" }] },
    ],
    footnote: "* Bijwerken van een andere salon, wordt gerekend als een nieuwe set.",
  },
  {
    id: "waxen",
    title: "Waxing",
    tile: "Waxen",
    intro: [
      "Bij het waxen (harsen) wordt het overtollig gezichtshaar verwijderd door middel van warme hars. Waxen heeft op zich geen invloed op de haargroei, maar in de praktijk komen sommige haren na regelmatig harsen niet terug (net als bij epileren). Door het gebruik van medicijnen of hormonale veranderingen kan de haargroei toenemen, hier heeft het harsen helaas geen invloed op.",
    ],
    items: [
      { name: "Bovenlip", prices: [{ price: "€10,-" }] },
      { name: "Kin", prices: [{ price: "€10,-" }] },
      { name: "Wang / bakkebaarden", prices: [{ price: "€10,-" }] },
      { name: "Gehele gezicht", prices: [{ price: "€30,-" }] },
      { name: "Oksels", prices: [{ price: "€20,-" }] },
    ],
  },
  {
    id: "nagels",
    title: "Nagels",
    tile: "Nagels",
    items: [
      {
        name: "Nieuwe set acryl nagels met gellak",
        prices: [{ price: "€65,-" }],
        desc: ["Een nieuwe set nagels is een behandeling voor nieuwe klanten of voor bestaande klanten die het nagelbed willen verlengen en verstevigen. De behandeling wordt afgewerkt met een kleur gellak naar wens."],
      },
      {
        name: "Nieuwe set acryl nagels met babyboom / glitteruitloop",
        prices: [{ price: "€70,-" }],
        desc: ["Een nieuwe set nagels is een behandeling voor nieuwe klanten of voor bestaande klanten die het nagelbed willen verlengen en verstevigen. De behandeling wordt afgewerkt met babyboom of glitteruitloop."],
      },
      {
        name: "Nieuwe set acryl nagels French manicure",
        prices: [{ price: "€75,-" }],
        desc: ["Een nieuwe set nagels is een behandeling voor nieuwe klanten of voor bestaande klanten die het nagelbed willen verlengen en verstevigen. De behandeling wordt afgewerkt met een mooie french manicure."],
      },
      {
        name: "Nabehandeling acryl met gellak",
        prices: [{ price: "€48,-" }],
        desc: ["Een nabehandeling is een behandeling die ervoor zorgt dat de uitgroei weer wordt opgevuld. De behandeling wordt afgewerkt met een kleur gellak naar wens."],
      },
      {
        name: "Nabehandeling acryl babyboom / glitteruitloop",
        prices: [{ price: "€52,-" }],
        desc: ["Een nabehandeling is een behandeling die ervoor zorgt dat de uitgroei weer wordt opgevuld. De behandeling wordt afgewerkt met babyboom / glitteruitloop."],
      },
      {
        name: "Nabehandeling acryl french manicure",
        prices: [{ price: "€58,-" }],
        desc: ["Een nabehandeling is een behandeling die ervoor zorgt dat de uitgroei weer wordt opgevuld. De behandeling wordt afgewerkt met French manicure."],
      },
      {
        name: "Biab",
        prices: [
          { label: "Biab", price: "€50,-" },
          { label: "french manicure", price: "€58,50" },
        ],
        desc: ["Dit product is een flexibele en verstevigende gel. Steviger dan een normale gellak maar niet zo dik als acryl. Perfect voor nagels die snel breken of splijten. Daarnaast zit dit product ook nog eens vol met verzorgende ingrediënten waar je nagel van verbeterd. Biab is verkrijgbaar in een reeks prachtige nude tinten. Toch liever een kleurtje? Deze behandeling is ook uit te bereiden met een gellak, french manicure of uw favoriete nailart."],
      },
      {
        name: "Gellak",
        prices: [
          { label: "Gellak", price: "€33,-" },
          { label: "french manicure", price: "€45,-" },
        ],
        desc: ["Tijdens deze behandeling wordt eerst een rubberbase aangebracht. Een verstevigende basislaag voor de gellak. Vervolgens kun je een kleur kiezen uit meer dan 150 tinten gellak, eventueel aangevuld met nailart. Ook een French manicure is mogelijk. De behandeling wordt uitgevoerd op de natuurlijke nagels. Verlenging is hierbij niet mogelijk."],
      },
      { name: "Verwijderen acryl | biab | gellak", prices: [{ price: "€20,-" }] },
      { name: "Nagel reparatie (aparte afspraak)", prices: [{ price: "€7,50" }] },
    ],
  },
  {
    id: "voeten",
    title: "Voeten",
    tile: "Voeten",
    items: [
      {
        name: "Gellak",
        prices: [
          { label: "Gellak", price: "€35,-" },
          { label: "french manicure", price: "€45,-" },
        ],
        desc: ["Gellak op de teennagels. De nagels worden geknipt, gevijld en worden de nagelriemen verzorgd. Tot slot lakken wij de nagels met uw favoriete gellak kleur. Deze lak is direct droog en blijft tot 12 weken prachtig glanzen."],
      },
      {
        name: "Biab",
        prices: [
          { label: "Biab", price: "€45,-" },
          { label: "french manicure", price: "€50,-" },
        ],
        desc: ["Biab is een flexibele gel welke steviger is dan alleen een gellak. Biab zit tussen gellak en acryl in. Tevens bevat Biab een voeding voor de natuurlijke nagel, waardoor de natuurlijke nagels sterker en gezonder zullen worden."],
      },
    ],
  },
];

/** Volgorde van de tegels op de homepage, zoals op de live site. */
export const tileOrder = [
  "facials",
  "head-spa",
  "wenkbrauwen",
  "wimpers",
  "nagels",
  "waxen",
  "wimperextensions",
  "kriebelmassage",
];
