// Czech copy. Draft translation — proofread before launch.
// Non-breaking spaces after one-letter prepositions (v, k, s, z, o, u, a, i) are added by
// `withCzechSpacing` in src/i18n/dictionaries/index.ts, so write normal spaces here.

import type { Dictionary } from "./en";

export const cs: Dictionary = {
  meta: {
    title: "Hej Studio — softwarové studio",
    description:
      "Hej Studio je malé softwarové studio. Navrhujeme a vyvíjíme produkty pro ambiciózní týmy a pár vlastních provozujeme sami.",
  },
  ui: {
    skipToContent: "Přeskočit na obsah",
    mainNav: "Hlavní",
    home: "Úvod",
    services: "Služby",
    about: "O nás",
    sayHej: "Napište nám",
    shelf: "Služby",
    from: "Od",
    sample: "Ukázka",
    sampleHint: "Zástupný obsah — nahraďte v src/content",
    privacy: "Ochrana osobních údajů",
    terms: "Podmínky užívání",
    language: "Jazyk",
    cookies: {
      label: "Informace o cookies",
      message:
        "Tento web nepoužívá cookies a nesleduje vás. Ukládá se jen zvolený jazyk, a to ve vašem zařízení.",
      ok: "Rozumím",
      consentMessage:
        "Rádi bychom používali Google Analytics, abychom viděli, jak se web používá. Ukládá cookies, takže se spustí, jen pokud souhlasíte.",
      accept: "Přijmout",
      reject: "Odmítnout",
      settings: "Nastavení cookies",
    },
  },
  suggestion: {
    message: "Tato stránka je dostupná i v češtině.",
    action: "Přepnout do češtiny",
    dismiss: "Ne, díky",
  },
  home: {
    intro: "Hej Studio je softwarové studio pro startupy a malé týmy,",
    introMuted: "od Viktora Čierňavy.",
    about: "Malý tým zkušených lidí z Česka.",
    aboutMuted:
      "Navrhujeme a vyvíjíme aplikace, weby a AI nástroje pro ambiciózní týmy — a pár vlastních provozujeme sami.",
    contact: "Chcete něco postavit? Řekněte hej.",
    reply:
      "Napište nám, na čem pracujete. Do dvou pracovních dnů se vám ozve jeden ze zakladatelů.",
    process: "Jak pracujeme",
  },
  services: [
    {
      title: "Produktový design",
      line: "Výzkum, uživatelské toky a rozhraní pro produkty, které lidé používají každý den — nejen v den spuštění.",
      items: ["Discovery", "UX a UI", "Prototypy", "Design systémy"],
      price: "6 000 €",
      duration: "2–4 týdny",
    },
    {
      title: "Webové a mobilní aplikace",
      line: "Rychlé, přístupné webové aplikace a mobilní aplikace s nativním pocitem, postavené tak, aby se daly předat a dál rozvíjet.",
      items: [
        "Next.js a React",
        "React Native",
        "API a backend",
        "Infrastruktura",
      ],
      price: "15 000 €",
      duration: "6–12 týdnů",
    },
    {
      title: "AI a automatizace",
      line: "Praktická AI, která odstraní rutinu: vytěžování dat, asistenti a agenti s člověkem ve smyčce.",
      items: ["Funkce s LLM", "Agenti a workflow", "Evaluace", "Integrace"],
      price: "8 000 €",
      duration: "4–8 týdnů",
    },
    {
      title: "Dlouhodobá spolupráce",
      line: "Malý tým zkušených lidí, který se přidá k tomu vašemu — vyvíjí, učí a udržuje produkt v pohybu.",
      items: ["Tým u vás", "Produktová strategie", "Code review", "Podpora"],
      price: "4 000 € / měsíc",
      duration: "Měsíčně, kdykoli lze ukončit",
    },
  ],
  process: [
    {
      title: "Řekněte hej",
      duration: "Týden 0",
      description:
        "Třicetiminutový hovor, ve kterém pochopíme problém, lidi a omezení. Dostanete upřímný názor, i kdyby zněl „nás nepotřebujete“.",
    },
    {
      title: "Ujasnění",
      duration: "1–2 týdny",
      description:
        "Projdeme uživatele, data a stávající systém. Pak se dohodneme na rozsahu, plánu a pevné ceně za první verzi.",
    },
    {
      title: "Vývoj",
      duration: "6–12 týdnů",
      description:
        "Každý týden ukázka fungujícího softwaru, ne prezentace. Vidíte pokrok, dáváte zpětnou vazbu a můžete včas změnit směr.",
    },
    {
      title: "Spuštění a růst",
      duration: "Průběžně",
      description:
        "Spustíme, měříme a předáme čistý kód i dokumentaci — nebo zůstaneme jako váš produktový tým.",
    },
  ],
  footer: {
    line: "Hej Studio je malé softwarové studio z Česka. Vede ho #.",
    imprint:
      "Hej Studio je obchodní označení, pod kterým podniká {company}, fyzická osoba zapsaná v živnostenském rejstříku · IČ {companyId} · {address} · Neplátce DPH",
  },
  legal: {
    label: "Právní informace",
    updated: "Naposledy upraveno #",
    contents: "Na této stránce",
  },
  notFound: {
    title: "Hej — tahle stránka neexistuje.",
    body: "Možná se přesunula, nebo je odkaz špatně.",
    back: "Zpět na úvod",
  },
};
