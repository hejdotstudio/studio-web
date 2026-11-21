// Swedish copy. Draft translation — proofread before launch. Uses the informal "du", which
// is the norm in Swedish for studios and companies alike. "Hej" is simply "hi" in Swedish.

import type { Dictionary } from "./en";

export const sv: Dictionary = {
  meta: {
    title: "Hej Studio — Mjukvarustudio",
    description:
      "Hej Studio är en liten mjukvarustudio. Vi designar och bygger produkter för ambitiösa team – och driver några egna.",
  },
  ui: {
    skipToContent: "Hoppa till innehållet",
    mainNav: "Huvudmeny",
    home: "Hem",
    services: "Tjänster",
    about: "Om oss",
    sayHej: "Säg hej",
    shelf: "Tjänster",
    from: "Från",
    sample: "Exempel",
    sampleHint: "Platshållarinnehåll — ersätt i src/content",
    privacy: "Integritetspolicy",
    terms: "Användarvillkor",
    language: "Språk",
    cookies: {
      label: "Om cookies",
      message:
        "Den här webbplatsen använder inga cookies och spårar dig inte. Bara ditt språkval sparas, på din enhet.",
      ok: "Uppfattat",
      consentMessage:
        "Vi vill gärna använda Google Analytics för att se hur webbplatsen används. Det sätter cookies, så det körs bara om du godkänner.",
      accept: "Godkänn",
      reject: "Avvisa",
      settings: "Cookie-inställningar",
    },
  },
  suggestion: {
    message: "Den här sidan finns också på svenska.",
    action: "Byt till svenska",
    dismiss: "Nej tack",
  },
  home: {
    intro: "Hej Studio är en mjukvarustudio för startups och små team,",
    introMuted: "av Viktor Čierňava.",
    about: "Ett litet, erfaret team i Tjeckien.",
    aboutMuted:
      "Vi designar och bygger appar, webbplatser och AI-verktyg för ambitiösa team – och driver några egna.",
    contact: "Har du något värt att bygga? Säg hej.",
    reply:
      "Berätta vad du jobbar med. En av grundarna hör av sig inom två arbetsdagar.",
    process: "Så jobbar vi",
  },
  services: [
    {
      title: "Produktdesign",
      line: "Research, flöden och gränssnitt för produkter som används varje dag – inte bara på lanseringsdagen.",
      items: ["Discovery", "UX & UI", "Prototyper", "Designsystem"],
      price: "6 000 €",
      duration: "2–4 veckor",
    },
    {
      title: "Webb- & mobilappar",
      line: "Snabba, tillgängliga webbappar och mobilappar som känns native, byggda för att lämnas över och hållas vid liv.",
      items: [
        "Next.js & React",
        "React Native",
        "API:er & backend",
        "Infrastruktur",
      ],
      price: "15 000 €",
      duration: "6–12 veckor",
    },
    {
      title: "AI & automation",
      line: "Praktisk AI som tar bort rutinarbete: dataextraktion, assistenter och agenter med människor i loopen.",
      items: [
        "LLM-funktioner",
        "Agenter & arbetsflöden",
        "Utvärdering",
        "Integrationer",
      ],
      price: "8 000 €",
      duration: "4–8 veckor",
    },
    {
      title: "Löpande samarbete",
      line: "Ett litet, erfaret team som ansluter till ert – levererar, coachar och håller produkten i rörelse.",
      items: ["Inbäddat team", "Produktstrategi", "Kodgranskning", "Support"],
      price: "4 000 € / månad",
      duration: "Månadsvis, uppsägning när som helst",
    },
  ],
  process: [
    {
      title: "Säg hej",
      duration: "Vecka 0",
      description:
        "Ett 30 minuters samtal för att förstå problemet, människorna och begränsningarna. Du får en ärlig bedömning, även om den är ”ni behöver inte oss”.",
    },
    {
      title: "Forma",
      duration: "1–2 veckor",
      description:
        "Vi går på djupet i användare, data och befintliga system och kommer sedan överens om omfattning, plan och ett fast pris för första versionen.",
    },
    {
      title: "Bygga",
      duration: "6–12 veckor",
      description:
        "Demos av fungerande mjukvara varje vecka, inga bildspel. Du ser framstegen, ger feedback och kan byta kurs tidigt.",
    },
    {
      title: "Lansera & växa",
      duration: "Löpande",
      description:
        "Vi lanserar, mäter och lämnar över ren kod och dokumentation – eller stannar kvar som ert produktteam.",
    },
  ],
  footer: {
    line: "Hej Studio är en liten mjukvarustudio i Tjeckien, grundad av #.",
    imprint:
      "Hej Studio är firmanamnet för {company}, enskild näringsidkare registrerad i det tjeckiska näringsregistret · IČ {companyId} · {address} · Ej momsregistrerad",
  },
  legal: {
    label: "Juridiskt",
    updated: "Senast uppdaterad #",
    contents: "På den här sidan",
  },
  notFound: {
    title: "Hej — den här sidan finns inte.",
    body: "Den kan ha flyttats, eller så är länken fel.",
    back: "Tillbaka till start",
  },
};
