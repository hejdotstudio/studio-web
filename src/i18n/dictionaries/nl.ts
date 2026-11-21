// Dutch copy. Draft translation — proofread before launch. Uses the informal "je", which fits
// the studio's tone ("hej") and is common for studios and startups in the Netherlands.

import type { Dictionary } from "./en";

export const nl: Dictionary = {
  meta: {
    title: "Hej Studio — Softwarestudio",
    description:
      "Hej Studio is een kleine softwarestudio. We ontwerpen en bouwen producten voor ambitieuze teams – en runnen er een paar van onszelf.",
  },
  ui: {
    skipToContent: "Naar de inhoud",
    mainNav: "Hoofdmenu",
    home: "Home",
    services: "Diensten",
    about: "Over ons",
    sayHej: "Zeg hej",
    shelf: "Diensten",
    from: "Vanaf",
    sample: "Voorbeeld",
    sampleHint: "Tijdelijke inhoud — vervang in src/content",
    privacy: "Privacybeleid",
    terms: "Gebruiksvoorwaarden",
    language: "Taal",
    cookies: {
      label: "Over cookies",
      message:
        "Deze site gebruikt geen cookies en volgt je niet. Alleen je taalkeuze wordt opgeslagen, op je eigen apparaat.",
      ok: "Begrepen",
      consentMessage:
        "We willen graag Google Analytics gebruiken om te zien hoe de site wordt gebruikt. Het plaatst cookies, dus het draait alleen als je accepteert.",
      accept: "Accepteren",
      reject: "Weigeren",
      settings: "Cookie-instellingen",
    },
  },
  suggestion: {
    message: "Deze pagina is ook beschikbaar in het Nederlands.",
    action: "Naar het Nederlands",
    dismiss: "Nee, bedankt",
  },
  home: {
    intro: "Hej Studio is een softwarestudio voor startups en kleine teams,",
    introMuted: "door Viktor Čierňava.",
    about: "Een klein, ervaren team in Tsjechië.",
    aboutMuted:
      "We ontwerpen en bouwen apps, websites en AI-tools voor ambitieuze teams – en runnen er een paar van onszelf.",
    contact: "Iets dat het bouwen waard is? Zeg hej.",
    reply:
      "Vertel ons waar je aan werkt. Binnen twee werkdagen hoor je van een van de oprichters.",
    process: "Zo werken we",
  },
  services: [
    {
      title: "Productontwerp",
      line: "Onderzoek, flows en interfaces voor producten die mensen elke dag gebruiken – niet alleen op de lanceerdag.",
      items: ["Discovery", "UX & UI", "Prototypes", "Designsystemen"],
      price: "€ 6.000",
      duration: "2–4 weken",
    },
    {
      title: "Web- & mobiele apps",
      line: "Snelle, toegankelijke webapps en mobiele apps die native aanvoelen, gebouwd om over te dragen en in leven te houden.",
      items: [
        "Next.js & React",
        "React Native",
        "API's & backends",
        "Infrastructuur",
      ],
      price: "€ 15.000",
      duration: "6–12 weken",
    },
    {
      title: "AI & automatisering",
      line: "Praktische AI die saai werk weghaalt: extractie, assistenten en agents met mensen in de loop.",
      items: ["LLM-functies", "Agents & workflows", "Evaluatie", "Integraties"],
      price: "€ 8.000",
      duration: "4–8 weken",
    },
    {
      title: "Doorlopende samenwerking",
      line: "Een klein, ervaren team dat aansluit bij het jouwe – opleveren, coachen en het product in beweging houden.",
      items: ["Ingebed team", "Productstrategie", "Code reviews", "Support"],
      price: "€ 4.000 / maand",
      duration: "Per maand, altijd opzegbaar",
    },
  ],
  process: [
    {
      title: "Zeg hej",
      duration: "Week 0",
      description:
        "Een gesprek van 30 minuten om het probleem, de mensen en de randvoorwaarden te begrijpen. Je krijgt een eerlijk oordeel, ook als dat “je hebt ons niet nodig” is.",
    },
    {
      title: "Vormgeven",
      duration: "1–2 weken",
      description:
        "We duiken in gebruikers, data en het bestaande systeem, en spreken dan scope, een plan en een vaste prijs voor de eerste release af.",
    },
    {
      title: "Bouwen",
      duration: "6–12 weken",
      description:
        "Elke week een demo van werkende software, geen slidedecks. Je ziet de voortgang, geeft feedback en kunt vroeg bijsturen.",
    },
    {
      title: "Lanceren & groeien",
      duration: "Doorlopend",
      description:
        "We lanceren, meten en dragen schone code en documentatie over – of blijven aan als jouw productteam.",
    },
  ],
  footer: {
    line: "Hej Studio is een kleine softwarestudio in Tsjechië, opgericht door #.",
    imprint:
      "Hej Studio is de handelsnaam van {company}, eenmanszaak ingeschreven in het Tsjechische handelsregister · IČ {companyId} · {address} · Niet btw-plichtig",
  },
  legal: {
    label: "Juridisch",
    updated: "Laatst bijgewerkt op #",
    contents: "Op deze pagina",
  },
  notFound: {
    title: "Hej — deze pagina bestaat niet.",
    body: "Misschien is hij verplaatst, of klopt de link niet.",
    back: "Terug naar home",
  },
};
