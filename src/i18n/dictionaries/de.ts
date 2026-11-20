// German copy. Draft translation — proofread before launch. Uses the informal "du",
// which fits the studio's tone ("hej") and is common for studios and startups.

import type { Dictionary } from "./en";

export const de: Dictionary = {
  meta: {
    title: "Hej Studio — Softwarestudio",
    description:
      "Hej Studio ist ein kleines Softwarestudio. Wir gestalten und entwickeln Produkte für ambitionierte Teams – und betreiben ein paar eigene.",
    // "#" is the word that types itself in the hero; the first word stands in elsewhere.
    motto: "Wir bauen #, die Menschen geöffnet lassen.",
    mottoWords: ["Produkte", "Websites", "Apps", "KI-Tools"],
  },

  ui: {
    skipToContent: "Zum Inhalt springen",
    mainNav: "Hauptmenü",
    menu: "Menü",
    close: "Schließen",
    home: "Start",
    startProject: "Projekt starten",
    pauseMotion: "Animation pausieren",
    playMotion: "Animation abspielen",
    slideOf: "{current} von {total}",
    seeOurWork: "Unsere Arbeit",
    allWork: "Alle Projekte",
    allProducts: "Alle Produkte",
    viewCase: "Projekt ansehen",
    visit: "Besuchen",
    soon: "Bald",
    sample: "Beispiel",
    sampleHint: "Platzhalterinhalt – in src/content ersetzen",
    placeholderImage: "Platzhalterbild",
    notifications: "Benachrichtigungen",
    dismiss: "Schließen",
    optional: "optional",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
    cookies: {
      label: "Hinweis zu Cookies",
      message:
        "Diese Website verwendet keine Cookies und kein Tracking. Gespeichert wird nur deine Sprachwahl – auf deinem Gerät.",
      ok: "Verstanden",
    },
    language: "Sprache",
    to: "auf",
  },

  nav: {
    work: "Arbeiten",
    products: "Produkte",
    about: "Über uns",
    contact: "Kontakt",
  },

  suggestion: {
    message: "Diese Seite gibt es auch auf Deutsch.",
    action: "Auf Deutsch wechseln",
    dismiss: "Nein, danke",
  },

  home: {
    lead: "Hej Studio ist ein kleines, erfahrenes Team, das Web-, Mobile- und KI-Produkte für ambitionierte Unternehmen gestaltet und entwickelt – und ein paar eigene.",
    featured: "Im Fokus",
    statement:
      "Ein Team, von Anfang bis Ende. Ein kleines, erfahrenes Team, das Produkte von der ersten Skizze bis in den laufenden Betrieb bringt\u00a0– für ambitionierte Unternehmen und für uns selbst.",
    clients: "Sie vertrauen uns",
    work: { label: "Ausgewählte Arbeiten", title: "Aktuelle Projekte." },
    services: { label: "Leistungen", title: "Vier Dinge, die wir gut können." },
    process: {
      label: "So arbeiten wir",
      title: "Von hej bis live in Wochen, nicht Quartalen.",
    },
    products: {
      label: "Unsere Produkte",
      title: "Wir bauen auch eigene Produkte.",
    },
    reviews: { label: "Stimmen", title: "Wie es ist, mit uns zu arbeiten." },
  },

  cta: {
    title: "Lust, etwas zu bauen? Sag hej.",
    body: "Erzähl uns, woran du arbeitest. Innerhalb von zwei Werktagen meldet sich einer der Gründer bei dir.",
  },

  footer: {
    status: {
      label: "Status",
      operational: "Alle Systeme laufen",
      maintenance: "Wartung läuft",
      degraded: "Eingeschränkte Leistung",
      partial: "Teilweiser Ausfall",
      major: "Größerer Ausfall",
    },
    general: "Allgemein",
    newProjects: "Neue Projekte",
    studio: "Studio",
    services: "Leistungen",
    elsewhere: "Anderswo",
    imprint:
      "Hej Studio ist der Handelsname von {company}, Einzelunternehmer im tschechischen Gewerberegister · IČ {companyId} · {address} · Nicht umsatzsteuerpflichtig",
  },

  work: {
    metaDescription: "Ausgewählte Kundenprojekte und Produkte von Hej Studio.",
    label: "Arbeiten",
    title: "Ausgewählte Projekte und Produkte.",
    intro:
      "Ein paar Dinge, die wir zuletzt gestaltet und gebaut haben – für Kunden und für uns selbst.",
    filterLabel: "Projekte filtern",
    all: "Alle",
    showing: { one: "# Projekt angezeigt", other: "# Projekte angezeigt" },
  },

  caseStudy: {
    client: "Kunde",
    year: "Jahr",
    services: "Leistungen",
    challenge: "Herausforderung",
    approach: "Vorgehen",
    outcome: "Ergebnis",
    hero: "Titelbild",
    detail: "Detail",
    nextProject: "Nächstes Projekt",
  },

  productsPage: {
    metaDescription:
      "Produkte, die Hej Studio gestaltet, entwickelt und betreibt.",
    label: "Produkte",
    title: "Dinge, die wir für uns selbst bauen.",
    intro:
      "Zwischen Kundenprojekten bringen wir eigene Produkte heraus. Sie entstehen aus Lösungen, die wir immer wieder gebaut haben – und machen am Ende auch unsere Kundenarbeit besser.",
    visit: "# besuchen",
    notify: "Zum Start benachrichtigen",
  },

  about: {
    metaDescription:
      "Hej Studio ist ein kleines, erfahrenes Softwarestudio. Lerne das Team kennen und erfahre, wie wir arbeiten.",
    label: "Über uns",
    title: "Ein kleines Studio mit einer Schwäche für gut gemachte Software.",
    photo: "Studio – Teamfoto",
    principles: {
      label: "Prinzipien",
      title: "Woran wir glauben, in vier Sätzen.",
    },
    process: { label: "Ablauf", title: "So läuft ein Projekt." },
    team: { label: "Team", title: "Die Menschen, mit denen du arbeitest." },
    teammate: "Teammitglied",
  },

  contact: {
    metaDescription:
      "Erzähl uns von deinem Projekt. Wir antworten innerhalb von zwei Werktagen.",
    label: "Projekt starten",
    title: "Erzähl uns, was du baust.",
    intro:
      "Ein paar Details helfen uns, gut vorbereitet zu sein. Lieber per E-Mail? Schreib an",
    faqLabel: "FAQ",
    faqTitle: "Häufige Fragen",
    fields: {
      services: "Wobei brauchst du Hilfe?",
      budget: "Budget",
      timeline: "Zeitrahmen",
      name: "Dein Name",
      email: "E-Mail",
      company: "Unternehmen",
      details: "Projektdetails",
    },
    detailsPlaceholder:
      "Was baust du, und was würde es zu einem Erfolg machen?",
    privacyNote: "Wie wir mit deinen Daten umgehen:",
    send: "Anfrage senden",
    sending: "Wird gesendet…",
    toastTitle: "Danke – Nachricht ist angekommen.",
    toastBody: "Wir melden uns innerhalb von zwei Werktagen.",
    errors: {
      services: "Wähle mindestens eine Option.",
      name: "Bitte nenne uns deinen Namen.",
      email: "Bitte gib eine gültige E-Mail-Adresse ein.",
      detailsShort: "Ein, zwei Sätze helfen uns bei der Vorbereitung.",
      detailsLong: "Bitte bleib unter 5.000 Zeichen.",
      send: "Deine Nachricht konnte nicht gesendet werden. Bitte versuch es noch einmal oder schreib an #.",
    },
    options: {
      services: [
        "Produktdesign",
        "Web-App",
        "Mobile App",
        "KI & Automatisierung",
        "Langfristige Zusammenarbeit",
        "Noch unklar",
      ],
      budgets: [
        "< 10.000 €",
        "10.000 – 30.000 €",
        "30.000 – 60.000 €",
        "60.000 € +",
      ],
      timelines: [
        "So bald wie möglich",
        "Innerhalb von 3 Monaten",
        "Später in diesem Jahr",
        "Nur am Umschauen",
      ],
    },
  },

  legal: {
    label: "Rechtliches",
    updated: "Zuletzt aktualisiert am #",
    contents: "Auf dieser Seite",
  },

  email: {
    subject: "Deine Nachricht ist angekommen",
    preview:
      "Danke für deine Anfrage. Wir antworten innerhalb von zwei Werktagen.",
    greeting: "Hej #!",
    intro:
      "Danke, dass du uns von deinem Projekt erzählst. Deine Nachricht ist beim Team, und jemand von uns meldet sich innerhalb von zwei Werktagen, oft schon früher.",
    replyHint:
      "Etwas vergessen? Antworte einfach auf diese E-Mail – sie landet direkt bei uns.",
    summary: "Deine Anfrage",
    signoff: "Bis bald,",
    team: "Das Team von Hej Studio",
    why: "Du bekommst diese E-Mail, weil du über hej.studio eine Anfrage gesendet hast. Wir nehmen dich in keinen Verteiler auf.",
  },

  notFound: {
    title: "Hej – diese Seite gibt es nicht.",
    body: "Vielleicht wurde sie verschoben, oder der Link ist falsch.",
    back: "Zur Startseite",
  },

  categories: {
    client: "Kundenprojekte",
    product: "Eigene Produkte",
    ai: "KI",
  },

  status: {
    live: "Live",
    beta: "Beta",
    soon: "Demnächst",
  },

  roles: {
    founder: "Gründer & Entwickler",
    design: "Produktdesign",
    fullstack: "Full-Stack-Entwicklung",
    ai: "KI-Entwicklung",
  },

  services: [
    {
      title: "Produktdesign",
      description:
        "Research, Abläufe und Interfaces für Produkte, die Menschen jeden Tag nutzen – nicht nur am Launch-Tag.",
      items: ["Discovery", "UX & UI", "Prototyping", "Designsysteme"],
    },
    {
      title: "Web- & Mobile-Apps",
      description:
        "Schnelle, barrierefreie Web-Apps und Mobile-Apps, die sich nativ anfühlen – gebaut, um übergeben und weiterentwickelt zu werden.",
      items: [
        "Next.js & React",
        "React Native",
        "APIs & Backends",
        "Infrastruktur",
      ],
    },
    {
      title: "KI & Automatisierung",
      description:
        "Praktische KI, die Routinearbeit abnimmt: Datenextraktion, Assistenten und Agenten mit Menschen im Loop.",
      items: [
        "LLM-Funktionen",
        "Agenten & Workflows",
        "Evaluation",
        "Integrationen",
      ],
    },
    {
      title: "Langfristige Zusammenarbeit",
      description:
        "Ein kleines, erfahrenes Team, das sich deinem anschließt – entwickelt, begleitet und das Produkt in Bewegung hält.",
      items: ["Team bei dir", "Produktstrategie", "Code-Reviews", "Support"],
    },
  ],

  process: [
    {
      title: "Sag hej",
      duration: "Woche 0",
      description:
        "Ein 30-minütiges Gespräch, um das Problem, die Menschen und die Rahmenbedingungen zu verstehen. Du bekommst eine ehrliche Einschätzung – auch wenn sie „ihr braucht uns nicht“ lautet.",
      deliverables: [
        "Kennenlerngespräch",
        "Ehrliche Ersteinschätzung",
        "Grobe Schätzung",
      ],
    },
    {
      title: "Konzept",
      duration: "1–2 Wochen",
      description:
        "Wir schauen uns Nutzer, Daten und das bestehende System an und einigen uns dann auf Umfang, Plan und einen Festpreis für die erste Version.",
      deliverables: [
        "Research & Workshops",
        "Umfang & Roadmap",
        "Festpreisangebot",
      ],
    },
    {
      title: "Entwicklung",
      duration: "6–12 Wochen",
      description:
        "Jede Woche eine Demo funktionierender Software statt Folien. Du siehst den Fortschritt, gibst Feedback und kannst früh umsteuern.",
      deliverables: [
        "Wöchentliche Demos",
        "Gemeinsamer Kanal",
        "Staging ab Woche eins",
      ],
    },
    {
      title: "Launch & Wachstum",
      duration: "Laufend",
      description:
        "Wir gehen live, messen und übergeben sauberen Code samt Doku – oder bleiben als dein Produktteam.",
      deliverables: [
        "Launch & Monitoring",
        "Doku & Übergabe",
        "Optionale Betreuung",
      ],
    },
  ],

  principles: [
    {
      title: "Bewusst klein",
      description:
        "Nur erfahrene Leute. Die Menschen, die du kennenlernst, machen auch die Arbeit.",
    },
    {
      title: "Software statt Folien",
      description:
        "Wir zeigen jede Woche lauffähige Versionen. Entschieden wird an echten Dingen.",
    },
    {
      title: "Gebaut zum Übergeben",
      description:
        "Lesbarer Code, dokumentierte Entscheidungen und kein Lock-in. Alles gehört dir.",
    },
    {
      title: "Wir bauen auch Eigenes",
      description:
        "Eigene Produkte zu betreiben hält uns ehrlich darüber, was Launch und Wartung wirklich bedeuten.",
    },
  ],

  faq: [
    {
      question: "Was kostet ein typisches Projekt?",
      answer:
        "Kleinere Projekte wie eine Website, ein Prototyp oder eine Automatisierung beginnen bei etwa 8.000 €. Die meisten ersten Produktversionen liegen zwischen 25.000 und 80.000 €. Nach einer kurzen Konzeptphase vereinbaren wir einen Festpreis – so gibt es keine Überraschungen.",
    },
    {
      question: "Wie schnell könnt ihr starten?",
      answer:
        "Meist innerhalb von zwei bis vier Wochen. Wir arbeiten an wenigen Projekten gleichzeitig, damit jedes unsere volle Aufmerksamkeit bekommt.",
    },
    {
      question: "Arbeitet ihr auch mit jungen Start-ups?",
      answer:
        "Ja. Wir helfen Gründern gern von der Idee zu einer ersten Version, für die echte Nutzer bezahlen – und sagen ehrlich, was zuerst gebaut werden sollte.",
    },
    {
      question: "Wem gehört der Code?",
      answer:
        "Dir, vom ersten Tag an. Alles liegt in deinen Repositories und Accounts und ist so dokumentiert, dass dein eigenes Team übernehmen kann.",
    },
  ],

  products: {
    "hej-forms": {
      tagline: "Formulare, die sich wie ein Gespräch anfühlen.",
      description:
        "Gehostete Formulare mit 4-kB-Embed, klugen Voreinstellungen und Antworten, die direkt in deinen Tools landen.",
    },
    standup: {
      tagline: "Asynchrone Check-ins für kleine Teams.",
      description:
        "Eine zweiminütige Notiz am Tag statt eines fünfzehnminütigen Meetings. Zusammenfassungen kommen jeden Morgen in Slack an.",
    },
    ledgerline: {
      tagline: "Rechnungsextraktion als API.",
      description:
        "Die Engine hinter unserer Arbeit für Buchhaltungen, verpackt für Entwickler. PDF rein, sauberes JSON raus.",
    },
  },

  projects: {
    "northwind-fleet": {
      title: "Ein Flotten-Dashboard, das Disponenten wirklich offen lassen",
      summary: "Sechs Tabellen ersetzt durch eine Live-Ansicht von 1.400 Lkw.",
      services: ["Produktdesign", "Web-App", "Daten"],
      challenge:
        "Disponenten jonglierten mit sechs Tabellen und einem Telefon, um zu wissen, wo die Lkw waren. Verspätungen fielen erst Stunden später auf, und bei jeder Schichtübergabe ging Kontext verloren.",
      approach:
        "Bevor wir den ersten Screen gezeichnet haben, saßen wir zwei Wochen neben dem Dispo-Team. Das Ergebnis ist eine dichte, tastaturorientierte Web-App mit Live-Karte, Ausnahme-Warteschlange und Schichtnotizen, die mit jeder Ladung mitreisen.",
      outcome:
        "Das Dashboard ging in elf Wochen an allen Regionalstandorten live. Heute ist es der erste Tab, den die Disponenten morgens öffnen, und der letzte, den sie schließen.",
      results: [
        { value: "−38 %", label: "Zeit bis zur Lösung einer Verspätung" },
        { from: "6", value: "1", label: "Tools pro Disponent" },
        { value: "11 Wo.", label: "Vom Kickoff bis zum Rollout" },
      ],
    },
    "fika-booking": {
      title: "Termine buchen wie eine Nachricht an Freunde",
      summary:
        "Eine ruhige iOS- und Android-App für eine Kette von 40 Physiotherapie-Praxen.",
      services: ["Mobile App", "Designsystem", "Backend"],
      challenge:
        "Patienten brachen die Buchung auf halbem Weg ab. Der alte Ablauf verlangte zwölf Angaben, bevor er einen einzigen freien Termin zeigte.",
      approach:
        "Wir haben den Ablauf umgedreht: erst Termine, dann Details. Eine gemeinsame React-Native-Codebasis und ein kleines Designsystem lassen das Team der Praxen auch nach der Übergabe weiterentwickeln.",
      outcome:
        "Abgeschlossene Buchungen stiegen schon im ersten Monat deutlich, und Support-Anrufe zu Terminen haben sich etwa halbiert.",
      results: [
        { value: "+52 %", label: "Abgeschlossene Buchungen" },
        { value: "4,8", label: "App-Store-Bewertung" },
        { value: "−47 %", label: "Support-Anrufe zu Buchungen" },
      ],
    },
    "ledger-assistant": {
      title:
        "Ein KI-Assistent, der Rechnungen liest, damit Buchhalter es nicht müssen",
      summary:
        "Extraktion, Abgleich und Prüfung von 200.000 Rechnungen im Monat.",
      services: ["KI & Automatisierung", "Produktdesign", "Integrationen"],
      challenge:
        "Buchhalter verbrachten den Großteil ihrer Woche damit, Zahlen aus PDFs ins Hauptbuch abzutippen und danach gegenseitig ihre Arbeit zu prüfen.",
      approach:
        "Wir haben eine Extraktions-Pipeline gebaut, bei der die menschliche Prüfung von Anfang an mitgedacht ist: Jeder Vorschlag zeigt seine Quelle, seine Sicherheit und lässt sich mit einer Taste übernehmen.",
      outcome:
        "Prüfer bestätigen jetzt, statt abzutippen. Das Team schafft das doppelte Volumen ohne neue Stellen.",
      results: [
        { value: "2×", label: "Rechnungen pro Buchhalter" },
        { value: "96 %", label: "Felder unverändert übernommen" },
        { value: "< 3 s", label: "Pro Dokument" },
      ],
    },
    "hej-forms": {
      title: "Hej Forms – Formulare, die sich wie ein Gespräch anfühlen",
      summary:
        "Unser eigenes Produkt, entstanden aus Lösungen, die wir für Kunden immer wieder gebaut haben.",
      services: ["Produkt", "Design", "Entwicklung"],
      challenge:
        "Fast jedes Kundenprojekt brauchte dasselbe: ein Formular, das sich nicht nach Papierkram anfühlt. Wir haben es jedes Mal neu gebaut.",
      approach:
        "Was funktioniert hat, haben wir in ein gehostetes Produkt überführt – mit winzigem Embed, sinnvollen Voreinstellungen und einem Editor, mit dem auch Nicht-Designer nichts Hässliches bauen können.",
      outcome:
        "Hej Forms ist jetzt in der öffentlichen Beta und nimmt bei mehreren unserer Kunden Anfragen entgegen.",
      results: [
        { value: "Beta", label: "Status" },
        { value: "4 kB", label: "Embed-Größe" },
        { value: "12", label: "Teams an Bord" },
      ],
    },
  },
};
