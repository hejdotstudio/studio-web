// Czech copy. Draft translation — proofread before launch.
// Non-breaking spaces after one-letter prepositions (v, k, s, z, o, u, a, i) are added by
// `withCzechSpacing` in src/i18n/dictionaries/index.ts, so write normal spaces here.

import type { Dictionary } from "./en";

export const cs: Dictionary = {
  meta: {
    title: "Hej Studio | Weby, e-shopy a marketing",
    description:
      "Hej Studio navrhuje weby, staví e-shopy a dělá marketing pro startupy a malé firmy z celého Česka a zůstává s nimi i po spuštění. Ostrava.",
  },

  ui: {
    skipToContent: "Přeskočit na obsah",
    mainNav: "Hlavní",
    mobileNav: "Mobilní",
    menu: "Menu",
    close: "Zavřít",
    home: "Úvod",
    letsTalk: "Napište nám",
    startProject: "Začít projekt",
    getAudit: "Chci audit zdarma",
    readCase: "Prohlédnout projekt",
    allWork: "Všechny projekty",
    allServices: "Všechny služby",
    allPosts: "Všechny články",
    more: "Zjistit víc",
    dismiss: "Zavřít",
    optional: "nepovinné",
    privacy: "Ochrana osobních údajů",
    privacyShort: "Soukromí",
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
    work: "Případovky",
    about: "Studio",
    blog: "Blog",
    contact: "Kontakt",
  },

  suggestion: {
    message: "Tato stránka je dostupná i v češtině.",
    action: "Přepnout do češtiny",
    dismiss: "Ne, díky",
  },

  home: {
    hero: {
      title: "Weby, e-shopy a marketing, které vám přivedou zákazníky.",
      lede: "Jsme malé studio z Ostravy. Startupům a menším firmám z celého Česka navrhujeme weby, stavíme e-shopy a staráme se o to, aby se o nich vědělo.",
      primary: "Začít projekt",
      secondary: "Co děláme",
    },
    latest: "Nejnovější projekt",
    intro: {
      label: "(studio)",
      text: "Weby neděláme do šuplíku. Stavíme je tak, aby vám nosily poptávky a objednávky, a pak u nich zůstáváme: reklama, SEO, drobné úpravy i rada, když nevíte kudy kam.",
      role: "zakladatel Hej Studia",
      cta: "O studiu",
    },
    services: {
      label: "(co děláme)",
    },
    process: {
      label: "(jak pracujeme)",
      title:
        "Od prvního hovoru přes návrh a vývoj až po spuštění, reklamu a péči. Všechno pod jednou střechou a s jedním člověkem na telefonu.",
      steps: [
        {
          title: "Hovor",
          body: "Půl hodiny o vašich cílech, zákaznících a o tom, kde chcete být za půl roku.",
        },
        {
          title: "Návrh",
          body: "Strategie, struktura a design. Uvidíte ho dřív, než napíšeme první řádek kódu.",
        },
        {
          title: "Spuštění",
          body: "Web nebo e-shop postavíme, vyzkoušíme na skutečných telefonech a pustíme ven.",
        },
        {
          title: "Růst",
          body: "Reklama, SEO a obsah. Každý měsíc report a víc toho, co funguje.",
        },
      ],
    },
    blog: {
      label: "(blog)",
      title: "Poznámky ze studia.",
    },
  },

  services: {
    headAlt:
      "Ilustrace: tramvaj projíždí kolem rozsvícených výloh v centru Ostravy za soumraku",
    metaDescription:
      "Weby, e-shopy, marketing a SEO od Hej Studia, malého studia z Ostravy, pro startupy a malé firmy z celého Česka.",
    label: "(služby)",
    title: "Co pro vás uděláme.",
    lede: "Weby, e-shopy, marketing a péče. Vyberte si jedno, nebo to celé svěřte jednomu partnerovi.",
    more: "Víc o službě",
    audit: {
      title: "Nevíte, kde začít?",
      body: "Pošlete nám svůj web. Do pěti pracovních dnů dostanete tři až pět konkrétních změn, které vám přinesou víc návštěvníků a zákazníků. Zdarma.",
      cta: "Chci audit zdarma",
    },
    pricing: {
      label: "(ceny)",
      title: "Jak účtujeme.",
      items: [
        {
          title: "Weby a e-shopy",
          body: "Pevná cena, domluvená po krátkém hovoru.",
        },
        {
          title: "Marketing a SEO",
          body: "Měsíční poplatek a každý měsíc report.",
        },
        {
          title: "Růstové partnerství",
          body: "Šest měsíců, protože tak dlouho trvá, než se reklamy, SEO a obsah vyplatí.",
        },
      ],
    },
    includes: "Co dostanete.",
    price: "Jak účtujeme.",
    faq: "Dobré vědět.",
    related: "Z případovek.",
    others: "Děláme taky.",
    items: {
      websites: {
        name: "Weby",
        short:
          "Rychlé, na míru a postavené tak, aby z návštěvníků byly poptávky.",
        title: "Web, ze kterého chodí poptávky.",
        lede: "Navržený pro vaši firmu, ne koupený jako šablona. Rychlý na každém telefonu, jasný v tom, co děláte, a postavený tak, aby se vám lidé ozvali.",
        includes: [
          "Design na míru, žádná šablona",
          "Rychlý na telefonu i počítači",
          "Texty a struktura, které vedou k poptávce",
          "Dohledatelný na Googlu od prvního dne",
          "Texty si upravíte sami",
        ],
        price:
          "Pevná cena, domluvená po krátkém hovoru. Samotný web může být jednorázový.",
        cta: "Chci web",
        alt: "Ilustrace: obří okno prohlížeče nad střechami Ostravy",
      },
      "online-shops": {
        name: "E-shopy",
        short:
          "Platby, doprava a produkty nastavené tak, aby nakupování šlo samo.",
        title: "E-shop, kde nakupování jde samo.",
        lede: "Platby, doprava a produkty nastavené pořádně, takže zákazníci najdou, co chtějí, za pár vteřin a objednávky běží samy.",
        includes: [
          "Platby nastavené a vyzkoušené",
          "Doprava, jakou zákazníci čekají",
          "Kategorie a filtry, ve kterých se dá vyznat",
          "E-maily k objednávkám, které odcházejí samy",
          "Nové produkty přidáte sami, bez nás",
        ],
        price:
          "Pevná cena, domluvená po krátkém hovoru. Samotný e-shop může být jednorázový.",
        cta: "Chci e-shop",
        alt: "Ilustrace: rozsvícený obchůdek v ostravském činžáku za soumraku, před ním balíky",
      },
      marketing: {
        name: "Marketing",
        short: "Reklamy, sítě a e-maily pro lidi, kteří opravdu nakoupí.",
        title: "Zákazníci, kteří opravdu nakoupí.",
        lede: "Reklamy, sociální sítě a e-maily mířené na lidi, kteří nakupují, ne jen klikají. Každý měsíc necháme, co funguje, a zahodíme, co ne.",
        includes: [
          "Reklamy mířené na lidi, kteří nakupují",
          "Sociální sítě, díky kterým na vás nezapomenou",
          "E-maily, které zákazníky vracejí",
          "Každý měsíc report, srozumitelně",
        ],
        price:
          "Měsíční poplatek. Růstové partnerství trvá šest měsíců, protože tak dlouho trvá, než se reklamy a obsah vyplatí.",
        cta: "Chci víc zákazníků",
        alt: "Ilustrace: megafon na vrcholu těžní věže volá přes celé město",
      },
      seo: {
        name: "SEO a péče",
        short: "Hosting, úpravy a každý měsíc o kus výš ve vyhledávání.",
        title: "Každý měsíc o kus výš ve vyhledávání.",
        lede: "Postaráme se o váš web, abyste nemuseli vy: hosting, aktualizace, drobné úpravy a soustavná práce na tom, aby vás lidé našli.",
        includes: [
          "Hosting a aktualizace vyřešené",
          "Drobné úpravy, kdykoli je potřebujete",
          "Práce na SEO každý měsíc",
          "Každý měsíc report, srozumitelně",
        ],
        price:
          "Měsíční poplatek. SEO se vyplácí v řádu měsíců, takže plánujeme na půl roku.",
        cta: "Chci, aby mě našli",
        alt: "Ilustrace: světlomet z věže Nové radnice svítí skrz obří lupu",
      },
    },
  },

  cta: {
    title: "Pojďme se pobavit.",
    body: "Napište nám, kde chcete být za půl roku. Viktor čte každou zprávu sám a odpoví do dvou pracovních dnů.",
    email: "Nebo rovnou na e-mail",
  },

  footer: {
    about:
      "Weby, e-shopy a marketing pro startupy a malé firmy. Z Ostravy, pro celé Česko.",
    studio: "Studio",
    contact: "Kontakt",
    follow: "Sledujte nás",
    imprint:
      "Hej Studio je obchodní označení, pod kterým podniká {company}, fyzická osoba zapsaná v živnostenském rejstříku, IČ {companyId}, {address}. Neplátce DPH.",
  },

  work: {
    headAlt:
      "Ilustrace: vysoké pece, Bolt Tower a plynojem v Dolních Vítkovicích za soumraku",
    metaDescription:
      "Weby, e-shopy a marketing od Hej Studia a to, jak s partnery pracujeme.",
    label: "(případovky)",
    title: "Případovky.",
    lede: "Pár projektů, udělaných pořádně. Raději ukážeme jednu věc, na kterou jsme hrdí, než deset, na které ne.",
    next: {
      title: "Další můžete být vy.",
      body: "Bereme jen pár partnerů najednou. Napište nám o tom svém.",
    },
  },

  caseStudy: {
    client: "Klient",
    year: "Rok",
    services: "Co jsme dělali",
    platform: "Postaveno na",
    visit: "Navštívit web",
    outcome: "(co se změnilo)",
    next: "(další případovka)",
    about: "(o projektu)",
    brand: "(barva a písmo)",
    headings: "Nadpisy",
    text: "Text",
    web: "(e-shop)",
    mobile: "(na mobilu)",
    contact: {
      label: "(kontakt)",
      title: "Kam posuneme ten váš?",
      body: "Napište nám, co prodáváte a kde chcete být za půl roku. Viktor čte každou poptávku sám.",
    },
  },

  about: {
    metaDescription:
      "Hej Studio je malé studio z Ostravy pro weby, e-shopy a marketing. Poznejte zakladatele a to, jak pracujeme.",
    label: "(studio)",
    title: "Malé studio na dlouhou trať.",
    lede: "Jsme studio z Ostravy. Děláme weby, e-shopy a marketing pro startupy a malé firmy a zůstáváme s nimi i dlouho po spuštění.",
    alt: "Ilustrace: jediné rozsvícené okno ve starém ostravském činžáku, uvnitř pracovní stůl studia",
    founder: {
      title: "Jsem Viktor a každou poptávku čtu sám.",
      body: "Hej Studio je malé schválně. Bereme jen pár partnerů najednou, takže každý projekt má moji pozornost, od prvního hovoru až dlouho po spuštění. Mluvíte s tím, kdo ho dělá, ne s obchodníkem.",
      role: "zakladatel Hej Studia",
      cta: "Napsat Viktorovi",
    },
    partner: {
      label: "(jak to chodí)",
      title: "Partner, ne dodavatel.",
      items: [
        {
          title: "Přímo s tvůrci",
          body: "Mluvíte přímo s lidmi, kteří to dělají.",
        },
        {
          title: "Pevná cena",
          body: "Domluvená po krátkém hovoru, ještě než začneme.",
        },
        {
          title: "Všechno je vaše",
          body: "Design, kód i účty patří vám.",
        },
      ],
    },
    beliefs: {
      label: "(za čím si stojíme)",
      title: "Tři věci, ve kterých neděláme kompromisy.",
      items: [
        {
          title: "Méně klientů",
          body: "Jen pár partnerů najednou, takže nikdo nečeká ve frontě.",
        },
        {
          title: "Poctivá čísla",
          body: "Každý měsíc report, srozumitelně.",
        },
        {
          title: "Weby, které vydrží",
          body: "Postavené pořádně, abyste za rok nezačínali znovu.",
        },
      ],
    },
    name: {
      label: "(proč hej)",
      body: "„Hej“ je švédsky ahoj a česky tak upoutáte něčí pozornost. Získat vám pozornost je naše práce.",
    },
  },

  blog: {
    headAlt:
      "Ilustrace: Masarykovo náměstí se Starou radnicí a rozsvíceným novinovým stánkem za soumraku",
    metaDescription:
      "Poznámky o webech, e-shopech a o tom, jak se nechat najít. Od Hej Studia.",
    label: "(blog)",
    title: "Blog.",
    lede: "Poznámky o webech, e-shopech a o tom, jak se nechat najít. Píšeme je sami.",
    empty: {
      title: "První článek je na cestě.",
      body: "Právě ho píšeme. Mezitím se nás klidně zeptejte napřímo.",
    },
    minutes: "# min čtení",
    back: "Všechny články",
  },

  contact: {
    metaDescription:
      "Napište nám, kde chcete být za půl roku. Viktor vám odpoví do dvou pracovních dnů.",
    title: "Pojďme se pobavit.",
    lede: "Napište nám, kde chcete být za půl roku. Viktor čte každou zprávu sám a odpoví do dvou pracovních dnů.",
    direct: "Radši e-mailem nebo telefonem?",
    copyEmail: "Zkopírovat e-mail",
    copied: "Zkopírováno",
    formLabel: "Formulář",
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
    // Formulář se ptá na jednu věc po druhé.
    flow: {
      questions: {
        services: "S čím vám můžeme pomoct?",
        name: "Jak se jmenujete?",
        email: "Kam vám máme odpovědět?",
        company: "Pro jakou firmu to bude?",
        details: "Kde chcete být za půl roku?",
      },
      hints: {
        services: "Vyberte, kolik chcete.",
        company: "Obojí je nepovinné.",
        details: "Stačí pár vět.",
      },
      placeholders: {
        name: "Napište odpověď…",
        email: "jmeno@firma.cz",
        company: "Název firmy",
        website: "vasweb.cz",
        details: "Napište odpověď…",
      },
      ok: "OK",
      back: "Předchozí otázka",
      next: "Další otázka",
      press: "stiskněte",
      newLine: "Shift + Enter pro nový řádek",
      progress: "Otázka {0} z {1}",
    },
    privacyNote: "Vaše údaje použijeme jen k odpovědi.",
    send: "Odeslat zprávu",
    sending: "Odesíláme…",
    done: {
      title: "Děkujeme. Zpráva je odeslaná.",
      body: "Viktor vám odpoví do dvou pracovních dnů.",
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
    title: "Tahle stránka se nám v Ostravě ztratila.",
    body: "Možná se přesunula, nebo je odkaz špatně.",
    back: "Zpět na úvod",
  },

  art: {
    city: "Ilustrace Ostravy za soumraku: vysoké pece Vítkovic s Bolt Tower, těžní věže, plynojem, věž Nové radnice a paneláky",
  },

  projects: {
    "koutek-beth": {
      title: "Koutek Beth",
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
        title: "E-shop, který působí jako kartičky samotné.",
        body: "Koutek Beth tvoří kartičky s úkoly a aktivitami pro děti od 2 let: na výlety, do přírody i na chvíle v pohodlí domova. Každá sada je k dispozici jako PDF ke stažení, nebo vytištěná a zalaminovaná k odeslání.",
      },
      look: {
        title: "Lesní zelená, teplá krémová a kulaté písmo, které se usmívá.",
        sample: "Méně vymýšlení, více společných zážitků.",
      },
      approach: {
        title: "Pro rodiče, kteří spěchají.",
        body: "Sady jsou seřazené podle věku, PDF je ke stažení hned po zaplacení a celý e-shop se stejně pohodlně používá i na telefonu.",
      },
      outcome: [
        "Objednávky běží samy.",
        "Správnou sadu najdete za vteřinu.",
        "Nové sady přidá klient sám.",
      ],
      alts: {
        cover: "E-shop Koutek Beth",
        gallery: [
          "Koutek Beth: e-shop seřazený podle věku",
          "Koutek Beth: oblíbené sady kartiček",
        ],
        phones: [
          "Koutek Beth na telefonu: úvodní stránka",
          "Koutek Beth na telefonu: sady pro děti od 4 let",
          "Koutek Beth na telefonu: článek z blogu",
        ],
      },
    },
  },
};
