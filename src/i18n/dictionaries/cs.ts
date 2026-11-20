// Czech copy. Draft translation — proofread before launch.
// Non-breaking spaces after one-letter prepositions (v, k, s, z, o, u, a, i) are added by
// `withCzechSpacing` in src/i18n/dictionaries/index.ts, so write normal spaces here.

import type { Dictionary } from "./en";

export const cs: Dictionary = {
  meta: {
    title: "Hej Studio — softwarové studio",
    description:
      "Hej Studio je malé softwarové studio. Navrhujeme a vyvíjíme produkty pro ambiciózní týmy a pár vlastních provozujeme sami.",
    // "#" is the word that types itself in the hero; the first word stands in elsewhere.
    motto: "Děláme #, které lidé nechávají otevřené.",
    mottoWords: ["produkty", "weby", "aplikace", "AI nástroje"],
  },

  ui: {
    skipToContent: "Přeskočit na obsah",
    mainNav: "Hlavní",
    menu: "Menu",
    close: "Zavřít",
    home: "Úvod",
    startProject: "Začít projekt",
    pauseMotion: "Pozastavit animaci",
    playMotion: "Spustit animaci",
    slideOf: "{current} z {total}",
    seeOurWork: "Naše práce",
    allWork: "Všechny projekty",
    allProducts: "Všechny produkty",
    viewCase: "Zobrazit projekt",
    visit: "Navštívit",
    soon: "Brzy",
    sample: "Ukázka",
    sampleHint: "Zástupný obsah — nahraďte v src/content",
    placeholderImage: "zástupný obrázek",
    notifications: "Oznámení",
    dismiss: "Zavřít",
    optional: "nepovinné",
    privacy: "Ochrana osobních údajů",
    terms: "Podmínky užívání",
    cookies: {
      label: "Informace o cookies",
      message:
        "Tento web nepoužívá cookies a nesleduje vás. Ukládá se jen zvolený jazyk, a to ve vašem zařízení.",
      ok: "Rozumím",
    },
    language: "Jazyk",
    to: "na",
  },

  nav: {
    work: "Práce",
    products: "Produkty",
    about: "O nás",
    contact: "Kontakt",
  },

  suggestion: {
    message: "Tato stránka je dostupná i v češtině.",
    action: "Přepnout do češtiny",
    dismiss: "Ne, díky",
  },

  home: {
    lead: "Hej Studio je malý tým zkušených lidí, který navrhuje a vyvíjí webové, mobilní a AI produkty pro ambiciózní firmy — a pár vlastních.",
    featured: "Vybraný projekt",
    statement:
      "Jeden tým od začátku do konce. Malý tým zkušených lidí, který produkty dovede od prvního náčrtu až po provoz\u00a0— pro ambiciózní firmy i pro sebe.",
    clients: "Důvěřují nám",
    work: { label: "Vybrané projekty", title: "Poslední projekty." },
    services: { label: "Služby", title: "Čtyři věci, které umíme dobře." },
    process: {
      label: "Jak pracujeme",
      title: "Od hej k hotovému produktu za týdny, ne čtvrtletí.",
    },
    products: { label: "Naše produkty", title: "Vyvíjíme i vlastní produkty." },
    reviews: { label: "Reference", title: "Jaké je to s námi pracovat." },
  },

  cta: {
    title: "Chcete něco postavit? Řekněte hej.",
    body: "Napište nám, na čem pracujete. Do dvou pracovních dnů se vám ozve jeden ze zakladatelů.",
  },

  footer: {
    status: {
      label: "Stav",
      operational: "Všechny systémy v provozu",
      maintenance: "Probíhá údržba",
      degraded: "Snížený výkon",
      partial: "Částečný výpadek",
      major: "Rozsáhlý výpadek",
    },
    general: "Obecné dotazy",
    newProjects: "Nové projekty",
    studio: "Studio",
    services: "Služby",
    elsewhere: "Jinde",
    imprint:
      "Hej Studio je obchodní označení, pod kterým podniká {company}, fyzická osoba zapsaná v živnostenském rejstříku · IČ {companyId} · {address} · Neplátce DPH",
  },

  work: {
    metaDescription: "Vybrané klientské projekty a produkty od Hej Studia.",
    label: "Práce",
    title: "Vybrané projekty a produkty.",
    intro:
      "Pár věcí, které jsme nedávno navrhli a postavili — pro klienty i pro sebe.",
    filterLabel: "Filtrovat projekty",
    all: "Vše",
    showing: {
      one: "Zobrazen # projekt",
      few: "Zobrazeny # projekty",
      many: "Zobrazeno # projektu",
      other: "Zobrazeno # projektů",
    },
  },

  caseStudy: {
    client: "Klient",
    year: "Rok",
    services: "Služby",
    challenge: "Výzva",
    approach: "Přístup",
    outcome: "Výsledek",
    hero: "hlavní obrázek",
    detail: "Detail",
    nextProject: "Další projekt",
  },

  productsPage: {
    metaDescription: "Produkty, které Hej Studio navrhuje, vyvíjí a provozuje.",
    label: "Produkty",
    title: "Věci, které stavíme pro sebe.",
    intro:
      "Mezi klientskými projekty vydáváme vlastní produkty. Vznikají z řešení, která jsme stavěli pořád znovu — a nakonec zlepšují i naši práci pro klienty.",
    visit: "Navštívit #",
    notify: "Dejte mi vědět při spuštění",
  },

  about: {
    metaDescription:
      "Hej Studio je malé softwarové studio zkušených lidí. Poznejte tým a to, jak pracujeme.",
    label: "O nás",
    title: "Malé studio se slabostí pro dobře udělaný software.",
    photo: "Studio — foto týmu",
    principles: { label: "Zásady", title: "Čemu věříme, ve čtyřech větách." },
    process: { label: "Postup", title: "Jak probíhá projekt." },
    team: { label: "Tým", title: "Lidé, se kterými budete pracovat." },
    teammate: "Kolega",
  },

  contact: {
    metaDescription:
      "Řekněte nám o svém projektu. Odpovídáme do dvou pracovních dnů.",
    label: "Začít projekt",
    title: "Řekněte nám, co stavíte.",
    intro: "Pár detailů nám pomůže se připravit. Raději e-mailem? Napište na",
    faqLabel: "FAQ",
    faqTitle: "Časté otázky",
    fields: {
      services: "S čím potřebujete pomoct?",
      budget: "Rozpočet",
      timeline: "Termín",
      name: "Vaše jméno",
      email: "E-mail",
      company: "Firma",
      details: "Detaily projektu",
    },
    detailsPlaceholder: "Co stavíte a co by z toho udělalo úspěch?",
    privacyNote: "Jak zacházíme s vašimi údaji:",
    send: "Odeslat poptávku",
    sending: "Odesílám…",
    toastTitle: "Díky — zpráva dorazila.",
    toastBody: "Ozveme se vám do dvou pracovních dnů.",
    errors: {
      services: "Vyberte alespoň jednu možnost.",
      name: "Napište nám prosím své jméno.",
      email: "Zadejte prosím platnou e-mailovou adresu.",
      detailsShort: "Věta nebo dvě nám pomůžou se připravit.",
      detailsLong: "Vejděte se prosím do 5 000 znaků.",
      send: "Zprávu se nepodařilo odeslat. Zkuste to prosím znovu, nebo nám napište na #.",
    },
    options: {
      services: [
        "Produktový design",
        "Webová aplikace",
        "Mobilní aplikace",
        "AI a automatizace",
        "Dlouhodobá spolupráce",
        "Zatím nevím",
      ],
      budgets: [
        "< 10 000 €",
        "10 000 – 30 000 €",
        "30 000 – 60 000 €",
        "60 000 € +",
      ],
      timelines: [
        "Co nejdřív",
        "Do 3 měsíců",
        "Později letos",
        "Zatím se jen rozhlížím",
      ],
    },
  },

  legal: {
    label: "Právní informace",
    updated: "Naposledy upraveno #",
    contents: "Na této stránce",
  },

  email: {
    subject: "Vaši zprávu máme",
    preview: "Děkujeme, že jste se ozvali. Odpovíme do dvou pracovních dnů.",
    greeting: "Hej, #!",
    intro:
      "Děkujeme, že jste nám o svém projektu napsali. Zpráva je u nás a do dvou pracovních dnů se vám někdo z týmu ozve, často i dřív.",
    replyHint:
      "Na něco jste zapomněli? Stačí odpovědět na tento e-mail a dorazí přímo k nám.",
    summary: "Vaše poptávka",
    signoff: "Brzy na slyšenou,",
    team: "Tým Hej Studio",
    why: "Tento e-mail dostáváte, protože jste nám poslali poptávku přes hej.studio. Do žádného seznamu adres vás nepřidáme.",
  },

  notFound: {
    title: "Hej — tahle stránka neexistuje.",
    body: "Možná se přesunula, nebo je odkaz špatně.",
    back: "Zpět na úvod",
  },

  categories: {
    client: "Pro klienty",
    product: "Naše produkty",
    ai: "AI",
  },

  status: {
    live: "Spuštěno",
    beta: "Beta",
    soon: "Již brzy",
  },

  roles: {
    founder: "Zakladatel a vývojář",
    design: "Produktový design",
    fullstack: "Full-stack vývojář",
    ai: "AI vývojář",
  },

  services: [
    {
      title: "Produktový design",
      description:
        "Výzkum, uživatelské toky a rozhraní pro produkty, které lidé používají každý den — nejen v den spuštění.",
      items: ["Discovery", "UX a UI", "Prototypy", "Design systémy"],
    },
    {
      title: "Webové a mobilní aplikace",
      description:
        "Rychlé, přístupné webové aplikace a mobilní aplikace s nativním pocitem, postavené tak, aby se daly předat a dál rozvíjet.",
      items: [
        "Next.js a React",
        "React Native",
        "API a backend",
        "Infrastruktura",
      ],
    },
    {
      title: "AI a automatizace",
      description:
        "Praktická AI, která odstraní rutinu: vytěžování dat, asistenti a agenti s člověkem ve smyčce.",
      items: ["Funkce s LLM", "Agenti a workflow", "Evaluace", "Integrace"],
    },
    {
      title: "Dlouhodobá spolupráce",
      description:
        "Malý tým zkušených lidí, který se přidá k tomu vašemu — vyvíjí, učí a udržuje produkt v pohybu.",
      items: ["Tým u vás", "Produktová strategie", "Code review", "Podpora"],
    },
  ],

  process: [
    {
      title: "Řekněte hej",
      duration: "Týden 0",
      description:
        "Třicetiminutový hovor, ve kterém pochopíme problém, lidi a omezení. Dostanete upřímný názor, i kdyby zněl „nás nepotřebujete“.",
      deliverables: ["Úvodní hovor", "Upřímný první názor", "Hrubý odhad"],
    },
    {
      title: "Ujasnění",
      duration: "1–2 týdny",
      description:
        "Projdeme uživatele, data a stávající systém. Pak se dohodneme na rozsahu, plánu a pevné ceně za první verzi.",
      deliverables: [
        "Výzkum a workshopy",
        "Rozsah a roadmapa",
        "Nabídka za pevnou cenu",
      ],
    },
    {
      title: "Vývoj",
      duration: "6–12 týdnů",
      description:
        "Každý týden ukázka fungujícího softwaru, ne prezentace. Vidíte pokrok, dáváte zpětnou vazbu a můžete včas změnit směr.",
      deliverables: [
        "Týdenní ukázky",
        "Sdílený kanál",
        "Testovací prostředí od prvního týdne",
      ],
    },
    {
      title: "Spuštění a růst",
      duration: "Průběžně",
      description:
        "Spustíme, měříme a předáme čistý kód i dokumentaci — nebo zůstaneme jako váš produktový tým.",
      deliverables: [
        "Spuštění a monitoring",
        "Dokumentace a předání",
        "Volitelná podpora",
      ],
    },
  ],

  principles: [
    {
      title: "Malí schválně",
      description:
        "Jen zkušení lidé. Ti, které poznáte, jsou ti, kdo dělají samotnou práci.",
    },
    {
      title: "Software, ne prezentace",
      description:
        "Každý týden ukazujeme fungující verzi. Rozhoduje se nad skutečnými věcmi.",
    },
    {
      title: "Stavěno k předání",
      description:
        "Čitelný kód, sepsaná rozhodnutí a žádná závislost na nás. Všechno patří vám.",
    },
    {
      title: "Děláme i vlastní",
      description:
        "Provoz vlastních produktů nás drží při zemi v tom, co obnáší software vydat a udržovat.",
    },
  ],

  faq: [
    {
      question: "Kolik stojí běžný projekt?",
      answer:
        "Menší projekty, jako je web, prototyp nebo automatizace, začínají zhruba na 8 000 €. Většina prvních verzí produktu vyjde na 25 000 až 80 000 €. Po krátké úvodní fázi se dohodneme na pevné ceně, takže vás nic nepřekvapí.",
    },
    {
      question: "Jak rychle můžete začít?",
      answer:
        "Obvykle do dvou až čtyř týdnů. Bereme jen pár projektů najednou, aby každý dostal naši plnou pozornost.",
    },
    {
      question: "Pracujete i se začínajícími startupy?",
      answer:
        "Ano. Rádi pomáháme zakladatelům dostat se od nápadu k první verzi, za kterou skuteční uživatelé zaplatí — a upřímně řekneme, co postavit nejdřív.",
    },
    {
      question: "Komu patří kód?",
      answer:
        "Vám, od prvního dne. Všechno žije ve vašich repozitářích a účtech a je zdokumentované tak, aby to váš tým mohl převzít.",
    },
  ],

  products: {
    "hej-forms": {
      tagline: "Formuláře, které působí jako rozhovor.",
      description:
        "Hostované formuláře se 4 kB vložením, chytrými výchozími nastaveními a odpověďmi rovnou ve vašich nástrojích.",
    },
    standup: {
      tagline: "Asynchronní check-iny pro malé týmy.",
      description:
        "Dvouminutová denní poznámka místo patnáctiminutové porady. Shrnutí dorazí každé ráno do Slacku.",
    },
    ledgerline: {
      tagline: "Vytěžování faktur jako API.",
      description:
        "Engine za naší prací pro účetní, zabalený pro vývojáře. Pošlete PDF, dostanete čistý JSON.",
    },
  },

  projects: {
    "northwind-fleet": {
      title: "Dispečink vozového parku, který mají dispečeři opravdu otevřený",
      summary: "Šest tabulek nahrazených jedním živým přehledem 1 400 kamionů.",
      services: ["Produktový design", "Webová aplikace", "Data"],
      challenge:
        "Dispečeři žonglovali se šesti tabulkami a telefonem, aby věděli, kde jsou kamiony. Zpoždění se ukázala až hodiny poté, co nastala, a při každém předání směny se ztrácely souvislosti.",
      approach:
        "Než jsme nakreslili první obrazovku, strávili jsme dva týdny vedle dispečerů. Výsledkem je hutná webová aplikace ovládaná hlavně klávesnicí, s živou mapou, frontou výjimek a poznámkami ke směně, které putují s každým nákladem.",
      outcome:
        "Dispečink jsme spustili na všech regionálních pobočkách za jedenáct týdnů. Dnes je to první záložka, kterou dispečeři ráno otevřou, a poslední, kterou zavřou.",
      results: [
        { value: "−38 %", label: "Čas na vyřešení zpoždění" },
        { from: "6", value: "1", label: "Nástrojů na dispečera" },
        { value: "11 týdnů", label: "Od startu po nasazení" },
      ],
    },
    "fika-booking": {
      title: "Rezervace, které působí jako zpráva kamarádovi",
      summary:
        "Klidná aplikace pro iOS a Android pro síť 40 fyzioterapeutických klinik.",
      services: ["Mobilní aplikace", "Design systém", "Backend"],
      challenge:
        "Pacienti odcházeli v půlce rezervace. Starý postup chtěl dvanáct údajů, než ukázal jediný volný termín.",
      approach:
        "Postup jsme otočili: nejdřív termíny, údaje až potom. Sdílený kód v React Native a malý design systém umožnily týmu kliniky pokračovat ve vývoji i po předání.",
      outcome:
        "Dokončených rezervací v prvním měsíci výrazně přibylo a telefonátů na podporu kvůli termínům ubylo zhruba na polovinu.",
      results: [
        { value: "+52 %", label: "Dokončené rezervace" },
        { value: "4,8", label: "Hodnocení v App Storu" },
        { value: "−47 %", label: "Dotazy na podporu k rezervacím" },
      ],
    },
    "ledger-assistant": {
      title: "AI asistent, který čte faktury, aby nemuseli účetní",
      summary: "Vytěžování, párování a kontrola 200 tisíc faktur měsíčně.",
      services: ["AI a automatizace", "Produktový design", "Integrace"],
      challenge:
        "Účetní trávili většinu týdne přepisováním čísel z PDF do účetnictví a pak si navzájem kontrolovali práci.",
      approach:
        "Postavili jsme vytěžovací pipeline s lidskou kontrolou navrženou od prvního dne: každý návrh ukazuje svůj zdroj, míru jistoty a potvrzení jedinou klávesou.",
      outcome:
        "Kontroloři teď schvalují místo přepisování. Tým zvládne dvojnásobný objem bez nových lidí.",
      results: [
        { value: "2×", label: "Faktur na účetního" },
        { value: "96 %", label: "Polí přijatých beze změny" },
        { value: "< 3 s", label: "Na dokument" },
      ],
    },
    "hej-forms": {
      title: "Hej Forms — formuláře, které působí jako rozhovor",
      summary:
        "Náš vlastní produkt, postavený z řešení, která jsme pro klienty stavěli pořád znovu.",
      services: ["Produkt", "Design", "Vývoj"],
      challenge:
        "Skoro každý klientský projekt potřeboval totéž: formulář, který nepůsobí jako úřední papír. Pořád jsme ho stavěli od nuly.",
      approach:
        "Co fungovalo, jsme převedli do hostovaného produktu s malým vložením, rozumnými výchozími nastaveními a editorem, ve kterém ani nedesignér nevytvoří nic ošklivého.",
      outcome:
        "Hej Forms je teď ve veřejné betě a sbírá poptávky pro několik našich klientů.",
      results: [
        { value: "Beta", label: "Stav" },
        { value: "4 kB", label: "Velikost vložení" },
        { value: "12", label: "Týmů na palubě" },
      ],
    },
  },
};
