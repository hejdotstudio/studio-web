// Dutch copy. Draft translation — proofread before launch. Uses the informal "je", which fits
// the studio's tone ("hej") and is common for studios and startups in the Netherlands.

import type { Dictionary } from "./en";

export const nl: Dictionary = {
  meta: {
    title: "Hej Studio — Softwarestudio",
    description:
      "Hej Studio is een kleine softwarestudio. We ontwerpen en bouwen producten voor ambitieuze teams – en runnen er een paar van onszelf.",
    // "#" is the word that types itself in the hero; the first word stands in elsewhere.
    motto: "We bouwen # die mensen open laten staan.",
    mottoWords: ["producten", "websites", "apps", "AI-tools"],
  },

  ui: {
    skipToContent: "Naar de inhoud",
    mainNav: "Hoofdmenu",
    menu: "Menu",
    close: "Sluiten",
    home: "Home",
    startProject: "Start een project",
    pauseMotion: "Animatie pauzeren",
    playMotion: "Animatie afspelen",
    slideOf: "{current} van {total}",
    seeOurWork: "Bekijk ons werk",
    allWork: "Al het werk",
    allProducts: "Alle producten",
    viewCase: "Bekijk case",
    visit: "Bezoek",
    soon: "Binnenkort",
    sample: "Voorbeeld",
    sampleHint: "Tijdelijke inhoud — vervang in src/content",
    placeholderImage: "tijdelijke afbeelding",
    notifications: "Meldingen",
    dismiss: "Sluiten",
    optional: "optioneel",
    privacy: "Privacybeleid",
    terms: "Gebruiksvoorwaarden",
    cookies: {
      label: "Over cookies",
      message:
        "Deze site gebruikt geen cookies en volgt je niet. Alleen je taalkeuze wordt opgeslagen, op je eigen apparaat.",
      ok: "Begrepen",
    },
    language: "Taal",
    to: "tot",
  },

  nav: {
    work: "Werk",
    products: "Producten",
    about: "Over ons",
    contact: "Contact",
  },

  suggestion: {
    message: "Deze pagina is ook beschikbaar in het Nederlands.",
    action: "Naar het Nederlands",
    dismiss: "Nee, bedankt",
  },

  home: {
    lead: "Hej Studio is een klein, ervaren team dat web-, mobiele en AI-producten ontwerpt en bouwt voor ambitieuze bedrijven – en een paar van onszelf.",
    featured: "Uitgelicht",
    statement:
      "Eén team, van begin tot eind. Een klein, ervaren team dat producten van eerste schets tot draaiend in productie brengt – voor ambitieuze bedrijven, en voor onszelf.",
    clients: "Vertrouwd door",
    work: { label: "Geselecteerd werk", title: "Recente projecten." },
    services: { label: "Diensten", title: "Vier dingen die we goed doen." },
    process: {
      label: "Zo werken we",
      title: "Van hej tot live in weken, niet in kwartalen.",
    },
    products: {
      label: "Onze producten",
      title: "We bouwen ook onze eigen producten.",
    },
    reviews: {
      label: "Mooie woorden",
      title: "Zo is het om met ons te werken.",
    },
  },

  cta: {
    title: "Iets dat het bouwen waard is? Zeg hej.",
    body: "Vertel ons waar je aan werkt. Binnen twee werkdagen hoor je van een van de oprichters.",
  },

  footer: {
    status: {
      label: "Status",
      operational: "Alle systemen werken",
      maintenance: "Onderhoud bezig",
      degraded: "Verminderde prestaties",
      partial: "Gedeeltelijke storing",
      major: "Grote storing",
    },
    general: "Algemeen",
    newProjects: "Nieuwe projecten",
    studio: "Studio",
    services: "Diensten",
    elsewhere: "Elders",
    imprint:
      "Hej Studio is de handelsnaam van {company}, eenmanszaak ingeschreven in het Tsjechische handelsregister · IČ {companyId} · {address} · Niet btw-plichtig",
  },

  work: {
    metaDescription:
      "Geselecteerde klantprojecten en producten van Hej Studio.",
    label: "Werk",
    title: "Geselecteerde projecten en producten.",
    intro:
      "Een paar dingen die we onlangs hebben ontworpen en gebouwd – voor klanten, en voor onszelf.",
    filterLabel: "Projecten filteren",
    all: "Alles",
    showing: { one: "# project getoond", other: "# projecten getoond" },
  },

  caseStudy: {
    client: "Klant",
    year: "Jaar",
    services: "Diensten",
    challenge: "Uitdaging",
    approach: "Aanpak",
    outcome: "Resultaat",
    hero: "hoofdbeeld",
    detail: "Detail",
    nextProject: "Volgend project",
  },

  productsPage: {
    metaDescription: "Producten die Hej Studio ontwerpt, bouwt en zelf runt.",
    label: "Producten",
    title: "Dingen die we voor onszelf bouwen.",
    intro:
      "Tussen klantprojecten door lanceren we onze eigen producten. Ze beginnen als patronen die we steeds opnieuw bouwden – en maken uiteindelijk ons klantwerk beter.",
    visit: "Bezoek #",
    notify: "Krijg bericht bij de lancering",
  },

  about: {
    metaDescription:
      "Hej Studio is een kleine, ervaren softwarestudio. Maak kennis met het team en onze werkwijze.",
    label: "Over ons",
    title: "Een kleine studio met een zwak voor goedgemaakte software.",
    photo: "Studio — teamfoto",
    principles: {
      label: "Principes",
      title: "Waar we in geloven, in vier regels.",
    },
    process: { label: "Werkwijze", title: "Zo verloopt een project." },
    team: { label: "Team", title: "De mensen met wie je werkt." },
    teammate: "Teamlid",
  },

  contact: {
    metaDescription:
      "Vertel ons over je project. We reageren binnen twee werkdagen.",
    label: "Start een project",
    title: "Vertel ons wat je bouwt.",
    intro:
      "Met een paar details komen we goed voorbereid. Liever mailen? Schrijf naar",
    faqLabel: "FAQ",
    faqTitle: "Veelgestelde vragen",
    fields: {
      services: "Wat heb je nodig?",
      budget: "Budget",
      timeline: "Planning",
      name: "Je naam",
      email: "E-mail",
      company: "Bedrijf",
      details: "Over het project",
    },
    detailsPlaceholder: "Wat bouw je, en wanneer is het een succes?",
    privacyNote: "Zo gaan we met je gegevens om:",
    send: "Aanvraag versturen",
    sending: "Versturen…",
    toastTitle: "Bedankt — bericht ontvangen.",
    toastBody: "We nemen binnen twee werkdagen contact met je op.",
    errors: {
      services: "Kies er minstens één.",
      name: "Vertel ons je naam.",
      email: "Vul een geldig e-mailadres in.",
      detailsShort: "Een zin of twee helpt ons ons voor te bereiden.",
      detailsLong: "Houd het onder de 5.000 tekens.",
      send: "We konden je bericht niet versturen. Probeer het opnieuw, of mail ons op #.",
    },
    options: {
      services: [
        "Productontwerp",
        "Webapp",
        "Mobiele app",
        "AI & automatisering",
        "Doorlopende samenwerking",
        "Weet ik nog niet",
      ],
      budgets: [
        "< € 10.000",
        "€ 10.000 – € 30.000",
        "€ 30.000 – € 60.000",
        "€ 60.000 +",
      ],
      timelines: [
        "Zo snel mogelijk",
        "Binnen 3 maanden",
        "Later dit jaar",
        "Ik oriënteer me nog",
      ],
    },
  },

  legal: {
    label: "Juridisch",
    updated: "Laatst bijgewerkt op #",
    contents: "Op deze pagina",
  },

  email: {
    subject: "We hebben je bericht ontvangen",
    preview: "Bedankt voor je bericht. We reageren binnen twee werkdagen.",
    greeting: "Hej #!",
    intro:
      "Bedankt dat je ons over je project vertelt. Je bericht ligt bij het team, en een van ons reageert binnen twee werkdagen, vaak eerder.",
    replyHint:
      "Iets vergeten? Beantwoord gewoon deze e-mail, dan komt het direct bij ons terecht.",
    summary: "Je aanvraag",
    signoff: "Tot snel,",
    team: "Het team van Hej Studio",
    why: "Je ontvangt deze e-mail omdat je een aanvraag hebt verstuurd via hej.studio. We zetten je niet op een mailinglijst.",
  },

  notFound: {
    title: "Hej — deze pagina bestaat niet.",
    body: "Misschien is hij verplaatst, of klopt de link niet.",
    back: "Terug naar home",
  },

  categories: {
    client: "Klantwerk",
    product: "Onze producten",
    ai: "AI",
  },

  status: {
    live: "Live",
    beta: "Bèta",
    soon: "Binnenkort",
  },

  roles: {
    founder: "Oprichter & engineer",
    design: "Productontwerp",
    fullstack: "Full-stack engineer",
    ai: "AI-engineer",
  },

  services: [
    {
      title: "Productontwerp",
      description:
        "Onderzoek, flows en interfaces voor producten die mensen elke dag gebruiken – niet alleen op de lanceerdag.",
      items: ["Discovery", "UX & UI", "Prototypes", "Designsystemen"],
    },
    {
      title: "Web- & mobiele apps",
      description:
        "Snelle, toegankelijke webapps en mobiele apps die native aanvoelen, gebouwd om over te dragen en in leven te houden.",
      items: [
        "Next.js & React",
        "React Native",
        "API's & backends",
        "Infrastructuur",
      ],
    },
    {
      title: "AI & automatisering",
      description:
        "Praktische AI die saai werk weghaalt: extractie, assistenten en agents met mensen in de loop.",
      items: ["LLM-functies", "Agents & workflows", "Evaluatie", "Integraties"],
    },
    {
      title: "Doorlopende samenwerking",
      description:
        "Een klein, ervaren team dat aansluit bij het jouwe – opleveren, coachen en het product in beweging houden.",
      items: ["Ingebed team", "Productstrategie", "Code reviews", "Support"],
    },
  ],

  process: [
    {
      title: "Zeg hej",
      duration: "Week 0",
      description:
        "Een gesprek van 30 minuten om het probleem, de mensen en de randvoorwaarden te begrijpen. Je krijgt een eerlijk oordeel, ook als dat “je hebt ons niet nodig” is.",
      deliverables: [
        "Kennismakingsgesprek",
        "Eerlijke eerste indruk",
        "Grove schatting",
      ],
    },
    {
      title: "Vormgeven",
      duration: "1–2 weken",
      description:
        "We duiken in gebruikers, data en het bestaande systeem, en spreken dan scope, een plan en een vaste prijs voor de eerste release af.",
      deliverables: [
        "Onderzoek & workshops",
        "Scope & roadmap",
        "Voorstel met vaste prijs",
      ],
    },
    {
      title: "Bouwen",
      duration: "6–12 weken",
      description:
        "Elke week een demo van werkende software, geen slidedecks. Je ziet de voortgang, geeft feedback en kunt vroeg bijsturen.",
      deliverables: [
        "Wekelijkse demo's",
        "Gedeeld kanaal",
        "Staging vanaf week één",
      ],
    },
    {
      title: "Lanceren & groeien",
      duration: "Doorlopend",
      description:
        "We lanceren, meten en dragen schone code en documentatie over – of blijven aan als jouw productteam.",
      deliverables: [
        "Lancering & monitoring",
        "Documentatie & overdracht",
        "Optioneel retainer",
      ],
    },
  ],

  principles: [
    {
      title: "Bewust klein",
      description: "Alleen ervaren mensen. Wie je spreekt, doet ook het werk.",
    },
    {
      title: "Software, geen slides",
      description:
        "We laten elke week werkende builds zien. Beslissingen nemen we op basis van echte dingen.",
    },
    {
      title: "Gebouwd om over te dragen",
      description:
        "Leesbare code, vastgelegde beslissingen en geen lock-in. Alles is van jou.",
    },
    {
      title: "We maken ook eigen producten",
      description:
        "Door eigen producten te runnen blijven we eerlijk over wat lanceren en onderhouden echt kost.",
    },
  ],

  faq: [
    {
      question: "Wat kost een gemiddeld project?",
      answer:
        "Kleinere projecten, zoals een website, een prototype of een automatisering, beginnen rond € 8.000. De meeste eerste productversies komen uit tussen € 25.000 en € 80.000. Na een korte verkenningsfase spreken we een vaste prijs af, dus geen verrassingen.",
    },
    {
      question: "Hoe snel kunnen jullie beginnen?",
      answer:
        "Meestal binnen twee tot vier weken. We nemen maar een paar projecten tegelijk aan, zodat elk project onze volle aandacht krijgt.",
    },
    {
      question: "Werken jullie met startups in een vroege fase?",
      answer:
        "Ja. We helpen oprichters graag van idee naar een eerste versie waar echte gebruikers voor kunnen betalen – en we zijn eerlijk over wat je als eerste moet bouwen.",
    },
    {
      question: "Van wie is de code?",
      answer:
        "Van jou, vanaf dag één. Alles staat in jouw repositories en accounts, zo goed gedocumenteerd dat je eigen team het kan overnemen.",
    },
  ],

  products: {
    "hej-forms": {
      tagline: "Formulieren die voelen als een gesprek.",
      description:
        "Gehoste formulieren met een embed van 4 kB, slimme standaarden en antwoorden die direct in je tools belanden.",
    },
    standup: {
      tagline: "Asynchrone check-ins voor kleine teams.",
      description:
        "Een dagelijkse notitie van twee minuten in plaats van een meeting van een kwartier. Elke ochtend een samenvatting in Slack.",
    },
    ledgerline: {
      tagline: "Factuurextractie als API.",
      description:
        "De motor achter ons boekhoudwerk, verpakt voor developers. Stuur een pdf, krijg nette JSON terug.",
    },
  },

  projects: {
    "northwind-fleet": {
      title: "Een vlootdashboard dat planners echt open laten staan",
      summary:
        "Zes spreadsheets vervangen door één live overzicht van 1.400 vrachtwagens.",
      services: ["Productontwerp", "Webapp", "Data"],
      challenge:
        "Planners jongleerden met zes spreadsheets en een telefoon om te weten waar de vrachtwagens waren. Vertragingen kwamen pas uren later aan het licht, en bij elke dienstwissel ging context verloren.",
      approach:
        "We zaten twee weken naast het planningsteam voordat we één scherm tekenden. Het resultaat is een compacte webapp die op het toetsenbord is gebouwd, met een live kaart, een wachtrij voor uitzonderingen en dienstnotities die met elke lading meereizen.",
      outcome:
        "Het dashboard ging in elf weken live bij alle regionale hubs. Het is nu het eerste tabblad dat planners 's ochtends openen en het laatste dat ze sluiten.",
      results: [
        { value: "−38%", label: "Tijd om een vertraging op te lossen" },
        { from: "6", value: "1", label: "Tools per planner" },
        { value: "11 wk.", label: "Van kick-off tot uitrol" },
      ],
    },
    "fika-booking": {
      title: "Boeken dat voelt als appen met een vriend",
      summary:
        "Een rustige app voor iOS en Android voor een keten van 40 fysiotherapieklinieken.",
      services: ["Mobiele app", "Designsysteem", "Backend"],
      challenge:
        "Patiënten haakten halverwege het boeken af. De oude flow vroeg om twaalf velden voordat er ook maar één beschikbare tijd te zien was.",
      approach:
        "We draaiden de flow om: eerst tijden, daarna gegevens. Een gedeelde React Native-codebase en een klein designsysteem laten het eigen team van de kliniek blijven opleveren na de overdracht.",
      outcome:
        "Het aantal afgeronde boekingen steeg flink in de eerste maand, en het aantal supportgesprekken over afspraken halveerde ongeveer.",
      results: [
        { value: "+52%", label: "Afgeronde boekingen" },
        { value: "4,8", label: "Beoordeling in de App Store" },
        { value: "−47%", label: "Supportgesprekken over boekingen" },
      ],
    },
    "ledger-assistant": {
      title:
        "Een AI-assistent die facturen leest zodat boekhouders dat niet hoeven",
      summary:
        "Extractie, matching en controle voor 200.000 facturen per maand.",
      services: ["AI & automatisering", "Productontwerp", "Integraties"],
      challenge:
        "Boekhouders waren het grootste deel van hun week kwijt aan het overtikken van bedragen uit pdf's in een grootboek, en aan het controleren van elkaars werk.",
      approach:
        "We bouwden een extractiepipeline met vanaf dag één een menselijke controlestap: elke suggestie toont de bron, de zekerheid en is met één toets goed te keuren.",
      outcome:
        "Controleurs keuren nu goed in plaats van te typen. Het team verwerkt het dubbele volume zonder nieuwe mensen aan te nemen.",
      results: [
        { value: "2×", label: "Facturen per boekhouder" },
        { value: "96%", label: "Velden direct goedgekeurd" },
        { value: "< 3 s", label: "Per document" },
      ],
    },
    "hej-forms": {
      title: "Hej Forms — formulieren die voelen als een gesprek",
      summary:
        "Ons eigen product, gebouwd uit de patronen die we steeds opnieuw voor klanten bouwden.",
      services: ["Product", "Design", "Engineering"],
      challenge:
        "Bijna elk klantproject had hetzelfde nodig: een formulier dat niet als papierwerk voelt. We bouwden het steeds opnieuw vanaf nul.",
      approach:
        "We haalden eruit wat werkte en maakten er een gehost product van, met een kleine embed, verstandige standaarden en een builder die niet-designers niet lelijk kunnen maken.",
      outcome:
        "Hej Forms is nu in publieke bèta en verwerkt de aanvragen van verschillende van onze klanten.",
      results: [
        { value: "Bèta", label: "Status" },
        { value: "4 kB", label: "Grootte van de embed" },
        { value: "12", label: "Teams aan boord" },
      ],
    },
  },
};
