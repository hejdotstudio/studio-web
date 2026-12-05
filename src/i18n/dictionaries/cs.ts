// Czech copy. Draft translation — proofread before launch.
// Non-breaking spaces after one-letter prepositions (v, k, s, z, o, u, a, i) are added by
// `withCzechSpacing` in src/i18n/dictionaries/index.ts, so write normal spaces here.

import type { Dictionary } from "./en";

export const cs: Dictionary = {
  meta: {
    title: "Hej Studio · Weby, e-shopy a marketing",
    description:
      "Hej Studio navrhuje weby, staví e-shopy a dělá marketing pro startupy a malé firmy, jako dlouhodobý partner. Ostrava.",
  },

  ui: {
    skipToContent: "Přeskočit na obsah",
    mainNav: "Hlavní",
    mobileNav: "Mobilní",
    menu: "Menu",
    close: "Zavřít",
    home: "Úvod",
    letsTalk: "Ozvěte se",
    startProject: "Začít projekt",
    getAudit: "Růstový audit zdarma",
    readCase: "Přečíst případovou studii",
    allWork: "Všechny projekty",
    notifications: "Oznámení",
    dismiss: "Zavřít",
    optional: "nepovinné",
    privacy: "Ochrana osobních údajů",
    terms: "Podmínky užívání",
    privacyShort: "Soukromí",
    termsShort: "Podmínky",
    cookies: {
      label: "Informace o cookies",
      message:
        "Tento web nepoužívá cookies a nesleduje vás. Ukládá se jen zvolený jazyk, a to ve vašem zařízení.",
      ok: "Rozumím",
    },
    language: "Jazyk",
  },

  nav: {
    services: "Služby",
    work: "Práce",
    about: "O nás",
    contact: "Kontakt",
  },

  suggestion: {
    message: "Tato stránka je dostupná i v češtině.",
    action: "Přepnout do češtiny",
    dismiss: "Ne, díky",
  },

  home: {
    announce: {
      chip: "2027",
      text: "Hledáme dlouhodobé partnery",
    },
    hero: {
      title: "Ať vaši značku",
      words: ["znají.", "najdou.", "vyberou.", "milují."],
      lede: "Navrhujeme **weby**, stavíme **e-shopy** a děláme **marketing**, který přivádí zákazníky. Jeden zkušený tým po vašem boku půl roku i déle.",
      orAudit: "nebo si řekněte o růstový audit zdarma",
      tools: "Nástroje, se kterými pracujeme",
    },
    journey: {
      label: "Od nuly návštěv k tomu, že vás znají",
      count: "návštěv měsíčně",
      lines: [
        { kicker: "Den první", text: "Většina značek startuje do *ticha.*" },
        {
          kicker: "Měsíc 1–2 · Stavíme",
          text: "Postavíme web, který stojí za *nalezení.*",
        },
        {
          kicker: "Měsíc 3–4 · Spouštíme",
          text: "Pak přivedeme *ty správné lidi.*",
        },
        { kicker: "Měsíc 6 · Rosteme", text: "Teď už *znají vaše jméno.*" },
      ],
      events: [
        {
          title: "Váš nový web je venku",
          body: "Rychlý, srozumitelný, stavěný na prodej",
        },
        { title: "První poptávka", body: "Z vyhledávání Google · právě teď" },
        {
          title: "Nová objednávka",
          body: "Z reklamy na Instagramu · před 2 min",
        },
        {
          title: "První výsledek na Googlu",
          body: "Na to, co hledají vaši zákazníci",
        },
      ],
    },
    services: {
      eyebrow: "Co děláme",
      title: "Všechno, co potřebujete, abyste *byli vidět.*",
      cards: [
        {
          title: "Weby",
          body: "Na míru nebo na WordPressu. Rychlé, přístupné a snadno upravitelné, postavené tak, aby z návštěvníků byly poptávky.",
        },
        {
          title: "E-shopy",
          body: "Shopify, WooCommerce nebo na míru. Platby, doprava a produktové stránky nastavené tak, aby nakupování šlo samo.",
        },
        {
          title: "Marketing a reklama",
          body: "Reklamy na Googlu a Metě, sociální sítě a e-maily, mířené na lidi, kteří nejspíš nakoupí, a každý měsíc jasný report.",
        },
        {
          title: "SEO a péče",
          body: "Optimalizace pro vyhledávače, hosting, aktualizace a drobné úpravy každý měsíc, abyste byli vidět tam, kde zákazníci hledají.",
        },
      ],
      scores: {
        title: "vaseznacka.cz · kontrola před spuštěním",
        labels: ["Výkon", "Přístupnost", "SEO"],
      },
      checkout: {
        product: "Hrnek na každý den",
        variant: "Písková · 1 ×",
        price: "590 Kč",
        shipping: "Doprava",
        free: "Zdarma",
        total: "Celkem",
        methods: ["Karta", "Apple Pay", "Google Pay"],
        pay: "Zaplatit 590 Kč",
      },
      campaigns: {
        head: ["Kampaň", "Kanál", "Stav"],
        rows: [
          "Jarní kolekce",
          "Noví zákazníci",
          "Uvítací série",
          "Retargeting",
        ],
        active: "Aktivní",
        scheduled: "Naplánováno",
      },
      search: {
        site: "vaseznacka.cz",
        otherSite: "trziste.cz",
        query: "ručně dělané hrnky ostrava",
        title: "Ručně dělané hrnky z Ostravy | Vaše značka",
        snippet:
          "Doprava zdarma nad 1 500 Kč. Dělané ručně, odesíláme do 2 dnů.",
        other: "Hrnky – tisíce výsledků",
      },
    },
    work: {
      eyebrow: "Naše práce",
      title: "Reálné e-shopy. *Reální lidé.*",
      sub: "Pro Koutek Beth jsme navrhli a postavili e-shop, kde rodiče najdou správnou sadu kartiček za pár vteřin a koupí ji jako PDF nebo v tištěné podobě.",
    },
    why: {
      eyebrow: "Proč partner",
      title: "Partner, *ne dodavatel.*",
      sub: "Pracujeme s několika firmami najednou, půl roku i déle, a za výsledky ručíme.",
      items: [
        {
          title: "Jen zkušení lidé",
          body: "Kdo je s vámi na prvním hovoru, ten na projektu pracuje.",
        },
        {
          title: "Jeden kontakt",
          body: "Zakladatel, který zná vaše podnikání.",
        },
        {
          title: "Měsíční reporty",
          body: "Návštěvy, poptávky a prodeje, srozumitelně.",
        },
        {
          title: "Weby za pevnou cenu",
          body: "Dohodnutou před začátkem. Žádná překvapení.",
        },
        {
          title: "Značka, web, marketing",
          body: "Jeden tým, takže se nic neztratí mezi agenturami.",
        },
        {
          title: "Všechno je vaše",
          body: "Váš web, vaše účty, vaše data.",
        },
      ],
    },
  },

  cta: {
    eyebrow: "Ozvěte se",
    title: "Jsme připraveni, *až budete vy.*",
    body: "Napište nám, kde chcete být za půl roku. Zakladatel vám odpoví do dvou pracovních dnů.",
  },

  footer: {
    about:
      "Weby, e-shopy a marketing pro startupy a malé firmy. Z Ostravy, pro kohokoli.",
    studio: "Studio",
    contact: "Kontakt",
    audit: "Audit zdarma",
    imprint:
      "Hej Studio je obchodní označení, pod kterým podniká {company}, fyzická osoba zapsaná v živnostenském rejstříku · IČ {companyId} · {address} · Neplátce DPH",
  },

  work: {
    metaDescription:
      "Weby, e-shopy a marketing od Hej Studio a to, jak s partnery pracujeme.",
    eyebrow: "Naše práce",
    title: "Reálné e-shopy. *Reální lidé.*",
    lede: "Pár projektů, udělaných pořádně. Raději ukážeme jednu věc, na kterou jsme hrdí, než deset, na které ne.",
    featured: "Vybraný projekt",
    process: {
      eyebrow: "Jak pracujeme",
      title: "Každé partnerství, *tři fáze.*",
      sub: "Většina partnerů s námi zůstává půl roku i déle.",
      steps: [
        {
          title: "Stavíme",
          body: "Strategie, značka a web nebo e-shop, který prodává.",
        },
        {
          title: "Spouštíme",
          body: "Kampaně, SEO a obsah jdou ven. První skutečná data.",
        },
        {
          title: "Rosteme",
          body: "Přidáme tam, kde to funguje, a každý měsíc reportujeme.",
        },
      ],
    },
    next: {
      title: "Další můžete *být vy.*",
      body: "Bereme jen několik partnerů najednou. Napište nám, kde chcete být za půl roku.",
    },
  },

  caseStudy: {
    facts: {
      client: "Klient",
      year: "Rok",
      services: "Služby",
      platform: "Platforma",
      live: "Web",
    },
    challenge: "Zadání",
    approach: "Co jsme udělali",
    outcome: "Co se změnilo",
    gallery: "E-shop",
    next: "Další projekt",
  },

  about: {
    metaDescription:
      "Hej Studio je malé studio z Ostravy pro weby, e-shopy a marketing. Poznejte zakladatele a to, jak pracujeme.",
    eyebrow: "O našem studiu",
    title: "Malé studio *na dlouhou trať.*",
    lede: "Hej Studio je studio z Ostravy pro weby, e-shopy a marketing. Pracujeme se startupy a malými firmami a zůstáváme i dlouho po spuštění.",
    facts: [
      {
        title: "Přímo zakladatel",
        body: "Se zakladatelem mluvíte od prvního hovoru.",
      },
      {
        title: "Pár partnerů",
        body: "Jen několik najednou, aby každý dostal skutečnou pozornost.",
      },
      {
        title: "Jeden tým",
        body: "Značka, web a marketing pod jednou střechou.",
      },
      { title: "Ostrava", body: "Pracujeme s klienty po celé Evropě." },
    ],
    founder: {
      eyebrow: "Zakladatel",
      role: "Zakladatel, design a strategie",
      body: [
        "Hej Studio jsem založil, protože většina malých značek dostane web a pak na něj zůstane sama. Chtěl jsem to dělat jinak: méně klientů, jeden zkušený tým a zůstat, dokud práce opravdu nepřivádí lidi.",
        "Každou poptávku čtu sám a každý projekt má moji plnou pozornost.",
      ],
      cta: "Napište Viktorovi",
    },
    timeline: {
      eyebrow: "Jak probíhá partnerství",
      title: "Půl roku, *krok za krokem.*",
      sub: "Jasný plán od prvního hovoru a po spuštění report každý měsíc.",
      steps: [
        {
          title: "Krátký hovor",
          body: "Vaše cíle, vaši zákazníci a kam se chcete dostat.",
        },
        {
          title: "Stavíme",
          body: "Strategie, značka a web nebo e-shop, který prodává.",
        },
        {
          title: "Spouštíme",
          body: "Kampaně, SEO a obsah jdou ven.",
        },
        {
          title: "Rosteme",
          body: "Měsíční reporty a víc toho, co funguje.",
        },
      ],
    },
    beliefs: {
      eyebrow: "Čemu věříme",
      title: "Čtyři věci, ve kterých *neděláme kompromisy.*",
      items: [
        {
          title: "Méně klientů, hlubší práce",
          body: "Bereme jen pár partnerů najednou, aby každý dostal skutečnou pozornost.",
        },
        {
          title: "Jen zkušení lidé",
          body: "Lidé, se kterými se potkáte, na projektu opravdu pracují. Nic nepředáváme dál.",
        },
        {
          title: "Poctivá čísla",
          body: "Měsíční reporty, které ukážou, co fungovalo a co ne.",
        },
        {
          title: "Postavené, aby vydrželo",
          body: "Rychlé, přístupné weby, které si upravíte sami, na nástrojích, které vás nesvážou.",
        },
      ],
    },
    name: {
      eyebrow: "Jméno",
      text: "„Hej“ je švédsky ahoj a česky tak upoutáte něčí pozornost. *To je naše práce.*",
    },
  },

  contact: {
    metaDescription:
      "Napište nám, kde chcete být za půl roku. Zakladatel vám odpoví do dvou pracovních dnů.",
    eyebrow: "Kontakt",
    title: "Napište *nám.*",
    lede: "Napište nám, kde chcete být za půl roku. Zakladatel vám odpoví do dvou pracovních dnů.",
    copyEmail: "Zkopírovat e-mail",
    copied: "Zkopírováno",
    faqLabel: "Dobré vědět",
    faq: [
      {
        question: "Kolik to stojí?",
        answer:
          "Plán a cenu domluvíme po krátkém hovoru. Weby a e-shopy jsou za pevnou cenu, marketing a SEO za měsíční poplatek.",
      },
      {
        question: "Musím se zavázat na půl roku?",
        answer:
          "U růstového partnerství ano: tak dlouho trvá, než se reklamy, SEO a obsah vyplatí. Samotný web nebo e-shop může být jednorázový.",
      },
      {
        question: "Umíte pracovat s mým stávajícím webem?",
        answer:
          "Často ano. Začneme revizí a upřímně vám řekneme, jestli ho vylepšit, nebo začít znovu.",
      },
      {
        question: "Jak rychle můžeme začít?",
        answer:
          "Obvykle do dvou až čtyř týdnů. Bereme jen pár partnerů najednou, takže se ozvěte včas.",
      },
      {
        question: "Co obsahuje růstový audit zdarma?",
        answer:
          "Pošlete nám svůj web. Do pěti pracovních dnů dostanete tři až pět konkrétních změn, které vám přinesou víc návštěvníků a zákazníků.",
      },
    ],
    available: "Bereme nové partnery na rok 2027",
    reply: "Zakladatel odpoví do dvou pracovních dnů",
    fields: {
      services: "Co potřebujete?",
      name: "Vaše jméno",
      email: "E-mail",
      company: "Firma",
      website: "Web",
      details: "Kde chcete být za půl roku?",
      budget: "Rozpočet",
      timeline: "Termín",
    },
    privacyNote: "Vaše údaje použijeme jen k odpovědi.",
    send: "Odeslat zprávu",
    sending: "Odesíláme…",
    done: {
      title: "Děkujeme. *Zpráva je odeslaná.*",
      body: "Zakladatel vám odpoví do dvou pracovních dnů.",
    },
    errors: {
      services: "Vyberte alespoň jednu možnost.",
      name: "Napište nám prosím své jméno.",
      email: "Zadejte prosím platnou e-mailovou adresu.",
      detailsShort: "Napište nám pár slov o svých cílech.",
      detailsLong: "Vejděte se prosím do 5 000 znaků.",
      send: "Zprávu se nepodařilo odeslat. Zkuste to prosím znovu, nebo nám napište na #.",
    },
    options: {
      services: [
        "Web",
        "E-shop",
        "Marketing a reklama",
        "SEO a péče",
        "Růstový audit zdarma",
      ],
      budgets: [
        "< 3 000 €",
        "3 000 – 8 000 €",
        "8 000 – 20 000 €",
        "20 000 € +",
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
    title: "Hej, tahle stránka *neexistuje.*",
    body: "Možná se přesunula, nebo je odkaz špatně.",
    back: "Zpět na úvod",
  },

  projects: {
    "koutek-beth": {
      title: "Koutek *Beth.*",
      summary:
        "E-shop s aktivitními kartičkami pro děti, jako PDF ke stažení i tištěné laminované balíčky.",
      lede: "E-shop s aktivitními kartičkami pro děti, pro rodiče, kteří chtějí méně času u obrazovek a víc času spolu.",
      services: ["E-shop", "Webdesign", "SEO"],
      platform: "WordPress a WooCommerce",
      facts: [
        {
          title: "2 způsoby nákupu",
          body: "PDF hned ke stažení, nebo tištěný laminovaný balíček",
        },
        {
          title: "Od 2 let",
          body: "Sady seřazené podle věku, najdete je za pár vteřin",
        },
        {
          title: "Spravuje si ho klient",
          body: "Nové sady a články zveřejní bez nás",
        },
      ],
      challenge: {
        title: "E-shop, který působí jako *kartičky samotné.*",
        body: "Koutek Beth dělá kartičky s aktivitami, které z obyčejných chvil dělají malá dobrodružství, na výletech, venku i doma. Potřebovali e-shop stejně hřejivý a hravý jako kartičky, ve kterém zaneprázdnění rodiče snadno nakoupí a který si zvládnou spravovat sami.",
      },
      approach: {
        title: "Pro rodiče, kteří *spěchají.*",
        body: "Každá sada se prodává dvěma způsoby: jako PDF k vytištění doma, nebo jako tištěný laminovaný balíček poslaný přes PPL. Sady jsou seřazené podle věku, takže rodiče najdou tu pravou za pár vteřin, a kartičky zdarma nechají nové návštěvníky vyzkoušet, než nakoupí.",
        deliverables: [
          "Design podle značky",
          "E-shop na WooCommerce",
          "PDF ihned ke stažení",
          "Doprava přes PPL",
          "Sady podle věku",
          "Kartičky zdarma",
          "Blog",
          "Základy SEO",
        ],
      },
      outcome: {
        title: "E-shop, který *běží sám.*",
        items: [
          {
            title: "Objednávky i stahování běží samy",
            body: "PDF dorazí ve chvíli, kdy rodič zaplatí; tištěné balíčky jdou rovnou k odeslání.",
          },
          {
            title: "Správná sada za vteřinu",
            body: "Řazení podle věku nahradilo dlouhé seznamy produktů.",
          },
          {
            title: "Nové sady jsou venku za pár minut",
            body: "Klient přidává produkty i články na blog bez nás.",
          },
        ],
      },
      // Alt text for the screenshots.
      alts: {
        cover: "E-shop Koutek Beth",
        // One per gallery screenshot in projects.ts, in the same order.
        gallery: [
          "Koutek Beth: e-shop seřazený podle věku",
          "Koutek Beth: oblíbené sady kartiček",
        ],
      },
    },
  },
};
