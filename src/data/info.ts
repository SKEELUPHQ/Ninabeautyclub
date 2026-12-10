/**
 * Teksten voor de vensters ("modals") op de homepage. Letterlijk overgenomen van de WordPress-site (december 2026).
 * `id` van een behandeling is gelijk aan de tegel in prices.ts, zodat het venster naar de juiste prijzen kan linken.
 */
export type InfoBlock = { kind: "p" | "h" | "li"; text: string };
export type Info = {
  id: string;
  title: string;
  subtitle?: string;
  /** Teamlid: voornaam (vet) en functie zoals op de oude site, met het vette deel apart. */
  person?: { name: string; bold: string; rest: string };
  image?: string;
  /** Voor een behandeling: tegel-id in prices.ts (link naar de prijslijst). */
  priceId?: string;
  blocks: InfoBlock[];
  quote?: string;
};

const p = (text: string): InfoBlock => ({ kind: "p", text });
const h = (text: string): InfoBlock => ({ kind: "h", text });
const li = (text: string): InfoBlock => ({ kind: "li", text });

export const treatmentInfo: Info[] = [
  {
    id: "head-spa",
    priceId: "head-spa",
    title: "Japanese Head Spa",
    image: "/images/info/head-spa.jpg",
    blocks: [
      p("De inmiddels razend populaire Japanese Head Spa is in Nederland gearriveerd."),
      p("Deze geweldige behandeling, welke door TikTok een rage is geworden, bestaat uit een combinatie van haar- en hoofdhuidverzorging."),
      p("Door de hoogwaardige producten van Authentic Beauty Concept, welk 100% organisch zijn, in combinatie met diverse was- en massagetechnieken zul je een gevoel van totale ontspanning en rust ervaren."),
      p("De verschillende massagetechnieken stimuleren de doorbloeding in het hoofdhuid en zorgen voor een stimulatie van de haarzakjes tevens werkt het onmiddellijk stress verminderend."),
      p("De hoofdhuid en haarzakjes worden diep gereinigd, waardoor talg, residu van product en huidschilfers (roos) worden verwijderd, wat leidt tot een betere conditie van de hoofdhuid en meer ‘lucht tussen haar en hoofdhuid’."),
      li("Het bevordert haargroei"),
      li("Het verminderd haaruitval"),
      li("Doordat je de hoofdhuid intensief reinigt kalmeer je de hoofdhuid"),
      li("Ondersteuning bij stressverlichting"),
      li("Ondersteuning en verbetering van de gezondheid van de hoofdhuid"),
    ],
  },
  {
    id: "wenkbrauwen",
    priceId: "wenkbrauwen",
    title: "Wenkbrauwen",
    image: "/images/info/wenkbrauwen.jpg",
    blocks: [
      p("Mooi gestylde wenkbrauwen zorgen voor meer structuur van het gezicht. Samen met je ogen zijn het de blikvangers van je gezicht."),
      p("Wenkbrauwen shapen, oftewel overtollig of niet gewenste wenkbrauwhaartjes verwijderen. Dit kan dmv hars, epileren of threading (touwtje). Tot slot kun je all the way gaan om je wenkbrauwen een subtiel kleurtje mee te geven waardoor een prachtig effect ontstaat."),
    ],
  },
  {
    id: "wimpers",
    priceId: "wimpers",
    title: "(Korean) Lash Lift | Verven",
    image: "/images/info/lash-lift.jpg",
    blocks: [
      p("De Lash Lift is een behandeling waarbij we de natuurlijke wimpers liften."),
      p("De Lash Lift is een behandeling waarbij we de natuurlijke wimpers liften. Bij de Korean Lash Lift maken we gebruik van een speciale techniek waarbij de wimpers op een zachte manier worden gelift. Hierdoor creëren we een mooie, open blik met een natuurlijke krul en een verfijnd resultaat."),
      p("Tijdens de Lash Lift worden je eigen wimpers vanaf de wortel tegen een zachte, siliconen mal aan ‘gelift’ met een speciale crème die de nieuwe vorm van de wimpers blijvend maakt. Voor het beste resultaat raden wij aan om de wimpers ook te laten verven. Je wimpers zullen er hierdoor nog voller en intenser uitzien."),
      p("Dit maakt niet alleen wimperkrullers, maar ook mascara’s (vaak) overbodig."),
      p("Het resultaat van een Lash Lift blijft ongeveer 6-8 weken zichtbaar. Hierna zal de krul weer uit de wimpers zakken. Doordat de Lash Lift niet schadelijk is voor de eigen wimpers, kun je de behandeling na 6 weken gewoon weer herhalen."),
    ],
  },
  {
    id: "nagels",
    priceId: "nagels",
    title: "Nagels",
    image: "/images/specialisten.jpg",
    blocks: [
      p("Onze nagelbehandelingen zijn inclusief volledige verzorging van nagels, nagelriemen en handen."),
      p("De behandeling bestaat uit het modelleren van de nagels en een verzorgende finishing touch met nagelriemolie en handcrème."),
      p("Je kunt kiezen uit BIAB, acryl of gellak. BIAB en acryl zijn ideaal voor extra stevigheid en kunnen met of zonder verlenging worden geplaatst. Heb je van nature sterke nagels? Dan is gellak de perfecte keuze."),
    ],
  },
  {
    id: "waxen",
    priceId: "waxen",
    title: "Waxen",
    image: "/images/info/waxen.jpg",
    blocks: [
      p("Bij het waxen (harsen) wordt het overtollig gezichtshaar verwijderd door middel van warme hars."),
      p("Waxen heeft op zich geen invloed op de haargroei, maar in de praktijk komen sommige haren na regelmatig harsen niet terug (net als bij epileren)."),
      p("Door het gebruik van medicijnen of hormonale veranderingen kan de haargroei toenemen, hier heeft het harsen helaas geen invloed op."),
    ],
  },
  {
    id: "kriebelmassage",
    priceId: "kriebelmassage",
    title: "Kriebelmassage",
    subtitle: "30 & 60 minuten",
    image: "/images/info/kriebelmassage.jpg",
    blocks: [
      p("Deze unieke kriebelmassage richt zich op het bovenlichaam: gezicht, hals, schouders, armen, handen en rug. Er wordt gekriebeld met zowel vingertoppen en nagels als met verschillende speciale kriebel-tools. Een bijzondere ASMR-beleving die je meeneemt naar diepe ontspanning, de aanmaak van gelukshormonen stimuleert en helpt om opgebouwde stress los te laten."),
      p("Voor zowel vrouwen als mannen."),
    ],
  },
  {
    id: "wimperextensions",
    priceId: "wimperextensions",
    title: "Wimperextensions",
    image: "/images/info/wimperextensions.jpg",
    blocks: [
      p("Wimperextensions zijn dé beauty trend van de afgelopen jaren. Volle wimpers zijn nu voor iedereen mogelijk. Wij werken met verschillende krullen, lengtes en diktes. Dit wordt voorafgaand aan de behandeling bepaald, afhankelijk van de gezondheid van de natuurlijke wimpers. Daarnaast heb je keuze uit verschillende soorten wimpertechnieken."),
      h("One by one"),
      p("Bij de One by one techniek wordt er één extension op één natuurlijke wimper bevestigd door een speciale en niet schadelijke lijm."),
      h("Hybride"),
      p("Dit is een combinatietechniek waarbij one by one wordt gemixt met de 3D techniek. Hierdoor wordt een wat voller effect gecreëerd dan bij one by one, maar minder dramatisch dan bij de 3D techniek. De extensions worden door een speciale en niet schadelijke lijm aangebracht."),
      h("Russian volume / 3D"),
      p("De extensions die gebruikt worden bij deze techniek zijn een stuk dunner en lichter dan die bij de one by one techniek. Hierdoor kunnen er meerdere extensions op één natuurlijke wimperhaar worden gebracht."),
    ],
  },
];

export const teamInfo: Info[] = [
  {
    id: "nina",
    title: "Nina",
    person: { name: "Nina", bold: "Eigenaresse / Beauty ", rest: "stylist" },
    image: "/images/team/nina.jpg",
    blocks: [
      p("De salon is voor mij een plek waar iedereen zich op hun gemak voelt en kan genieten van onze prachtige hoogwaardige behandelingen. We bieden een allround concept, waarbij we je van top tot teen kunnen mooi(er) maken en je een fantastische belevenis van ontspanning bieden. De afwisseling van alle behandelingen vind ik, maar ook mijn team, super fijn werken."),
      p("Het belangrijkste voor mij is dat onze klanten zich prettig voelen, tijd voor zichzelf nemen en met een beter gevoel de salon weer verlaten. Ik vind beauty een geweldige branche om in te werken omdat er veel innovatie binnen deze branche is."),
    ],
    quote: "‘’Be the best version of you’’",
  },
  {
    id: "leila",
    title: "Leila",
    person: { name: "Leila", bold: "Beauty", rest: " specialist" },
    image: "/images/team/leila.jpg",
    blocks: [
      p("Als echte ‘brow-babe’ sta ik in de salon en ben ik gespecialiseerd in het shapen, waxen en tinten van de wenkbrauwen. Maar daarnaast sta ik ook klaar voor allerlei verschillende wimper- en wenkbrauw treatments of luxe Japanse Head Spa. Bij Nina Beautyclub voel ik me thuis, de samenwerking en zelfde visie met Nina zijn daar zeker een groot aandeel in. Samen zorgen wij ervoor dat onze klanten met een goed en ontspannen gevoel de salon verlaten en ik kijk er heel erg naar uit om dit fantastische werk voort te zetten!"),
      p("Beauty is mijn passie en deze passie wil ik heel graag delen door persoonlijke aandacht en eerlijk advies."),
    ],
    quote: "‘’Shine from within, glow on the outside‘’",
  },
  {
    id: "anne",
    title: "Anne",
    person: { name: "Anne", bold: "Beauty", rest: " specialist" },
    image: "/images/team/anne.jpg",
    blocks: [
      p("Met heel veel passie zorg ik voor de mooiste nagels en ben ik gespecialiseerd in verschillende nagelbehandelingen. Daarnaast kun je ook bij mij terecht voor een ontspannende Japanse Head Spa en Kriebelmassage. Bij Nina Beautyclub voel ik me helemaal op mijn plek en de fijne samenwerking en gedeelde visie met Nina maken dat we samen het beste voor onze klanten neerzetten."),
      p("Mijn doel is dat jij de salon verlaat met niet alleen prachtige nagels of strakke brows, maar vooral met een ontspannen en zelfverzekerd gevoel."),
    ],
    quote: "“You deserve to feel beautiful”",
  },
  {
    id: "chiara",
    title: "Chiara",
    person: { name: "Chiara", bold: "Beauty", rest: " specialist in opleiding" },
    image: "/images/team/salon.jpg",
    blocks: [
      p("Ik heb gekozen voor Nina Beautyclub door de diversiteit aan behandelingen."),
      p("Ik ben enthousiast over deze stagemogelijkheid omdat deze perfect aansluit bij mijn verdere ontwikkelingen binnen het vak uiterlijke verzorging. Fijn als ik je een keer mag ontvangen, tijdens mijn stageperiode, voor een behandeling."),
    ],
    quote: "“Your moment of peace and beauty”",
  },
  {
    id: "denise",
    title: "Denise",
    person: { name: "Denise", bold: "Beauty specialist", rest: " in opleiding" },
    image: "/images/team/salon.jpg",
    blocks: [
      p("Op dit moment volg ik de opleiding Allround schoonheidsspecialiste niveau 3 en ben ik volop bezig met het ontwikkelen van mijn kennis en vaardigheden binnen de beauty branche."),
      p("Ik heb gekozen voor Nina Beautyclub omdat de salon een breed aanbod aan behandelingen heeft en er veel mogelijkheden zijn om mezelf verder te ontwikkelen. Ik vind het leuk om nieuwe dingen te leren, mezelf uit te dagen en klanten een fijn moment voor zichzelf te bezorgen."),
      p("Ik kijk ernaar uit om je tijdens mijn stageperiode te mogen ontvangen en je kennis te laten maken met mijn behandelingen!"),
    ],
    quote: "‘’Learn, grow & glow’’",
  },
  {
    id: "nikola",
    title: "Nikola",
    person: { name: "Nikola", bold: "Receptioniste", rest: "" },
    image: "/images/team/salon.jpg",
    blocks: [
      p("Ik ben werkzaam bij Nina Beautyclub als receptioniste. Je zult mij regelmatig bij de balie tegenkomen, waar ik je met een glimlach ontvang en ervoor zorg dat je bezoek aan onze salon prettig begint."),
      p("Ik vind het leuk om contact te hebben met klanten, iedereen welkom te heten en ervoor te zorgen dat alles achter de schermen soepel verloopt."),
      p("Ik kijk ernaar uit om je te mogen verwelkomen bij Nina Beautyclub!"),
    ],
    quote: "‘’A warm welcome makes every moment beautiful’’",
  },
];

export const allInfo = [...teamInfo, ...treatmentInfo];
