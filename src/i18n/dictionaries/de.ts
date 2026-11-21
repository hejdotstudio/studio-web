// German copy. Draft translation — proofread before launch. Uses the informal "du",
// which fits the studio's tone ("hej") and is common for studios and startups.

import type { Dictionary } from "./en";

export const de: Dictionary = {
  meta: {
    title: "Hej Studio — Softwarestudio",
    description:
      "Hej Studio ist ein kleines Softwarestudio. Wir gestalten und entwickeln Produkte für ambitionierte Teams – und betreiben ein paar eigene.",
  },
  ui: {
    skipToContent: "Zum Inhalt springen",
    mainNav: "Hauptmenü",
    home: "Start",
    services: "Leistungen",
    about: "Über uns",
    sayHej: "Sag hej",
    shelf: "Leistungen",
    from: "Ab",
    sample: "Beispiel",
    sampleHint: "Platzhalterinhalt – in src/content ersetzen",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
    language: "Sprache",
    cookies: {
      label: "Hinweis zu Cookies",
      message:
        "Diese Website verwendet keine Cookies und kein Tracking. Gespeichert wird nur deine Sprachwahl – auf deinem Gerät.",
      ok: "Verstanden",
      consentMessage:
        "Wir würden gern Google Analytics nutzen, um zu sehen, wie die Website genutzt wird. Es setzt Cookies und läuft daher nur, wenn du zustimmst.",
      accept: "Akzeptieren",
      reject: "Ablehnen",
      settings: "Cookie-Einstellungen",
    },
  },
  suggestion: {
    message: "Diese Seite gibt es auch auf Deutsch.",
    action: "Auf Deutsch wechseln",
    dismiss: "Nein, danke",
  },
  home: {
    intro: "Hej Studio ist ein Softwarestudio für Startups und kleine Teams,",
    introMuted: "von Viktor Čierňava.",
    about: "Ein kleines, erfahrenes Team aus Tschechien.",
    aboutMuted:
      "Wir gestalten und entwickeln Apps, Websites und KI-Tools für ambitionierte Teams – und betreiben ein paar eigene.",
    contact: "Lust, etwas zu bauen? Sag hej.",
    reply:
      "Erzähl uns, woran du arbeitest. Innerhalb von zwei Werktagen meldet sich einer der Gründer bei dir.",
    process: "So arbeiten wir",
  },
  services: [
    {
      title: "Produktdesign",
      line: "Research, Abläufe und Interfaces für Produkte, die Menschen jeden Tag nutzen – nicht nur am Launch-Tag.",
      items: ["Discovery", "UX & UI", "Prototyping", "Designsysteme"],
      price: "6.000 €",
      duration: "2–4 Wochen",
    },
    {
      title: "Web- & Mobile-Apps",
      line: "Schnelle, barrierefreie Web-Apps und Mobile-Apps, die sich nativ anfühlen – gebaut, um übergeben und weiterentwickelt zu werden.",
      items: [
        "Next.js & React",
        "React Native",
        "APIs & Backends",
        "Infrastruktur",
      ],
      price: "15.000 €",
      duration: "6–12 Wochen",
    },
    {
      title: "KI & Automatisierung",
      line: "Praktische KI, die Routinearbeit abnimmt: Datenextraktion, Assistenten und Agenten mit Menschen im Loop.",
      items: [
        "LLM-Funktionen",
        "Agenten & Workflows",
        "Evaluation",
        "Integrationen",
      ],
      price: "8.000 €",
      duration: "4–8 Wochen",
    },
    {
      title: "Langfristige Zusammenarbeit",
      line: "Ein kleines, erfahrenes Team, das sich deinem anschließt – entwickelt, begleitet und das Produkt in Bewegung hält.",
      items: ["Team bei dir", "Produktstrategie", "Code-Reviews", "Support"],
      price: "4.000 € / Monat",
      duration: "Monatlich, jederzeit kündbar",
    },
  ],
  process: [
    {
      title: "Sag hej",
      duration: "Woche 0",
      description:
        "Ein 30-minütiges Gespräch, um das Problem, die Menschen und die Rahmenbedingungen zu verstehen. Du bekommst eine ehrliche Einschätzung – auch wenn sie „ihr braucht uns nicht“ lautet.",
    },
    {
      title: "Konzept",
      duration: "1–2 Wochen",
      description:
        "Wir schauen uns Nutzer, Daten und das bestehende System an und einigen uns dann auf Umfang, Plan und einen Festpreis für die erste Version.",
    },
    {
      title: "Entwicklung",
      duration: "6–12 Wochen",
      description:
        "Jede Woche eine Demo funktionierender Software statt Folien. Du siehst den Fortschritt, gibst Feedback und kannst früh umsteuern.",
    },
    {
      title: "Launch & Wachstum",
      duration: "Laufend",
      description:
        "Wir gehen live, messen und übergeben sauberen Code samt Doku – oder bleiben als dein Produktteam.",
    },
  ],
  footer: {
    line: "Hej Studio ist ein kleines Softwarestudio aus Tschechien, gegründet von #.",
    imprint:
      "Hej Studio ist der Handelsname von {company}, Einzelunternehmer im tschechischen Gewerberegister · IČ {companyId} · {address} · Nicht umsatzsteuerpflichtig",
  },
  legal: {
    label: "Rechtliches",
    updated: "Zuletzt aktualisiert am #",
    contents: "Auf dieser Seite",
  },
  notFound: {
    title: "Hej – diese Seite gibt es nicht.",
    body: "Vielleicht wurde sie verschoben, oder der Link ist falsch.",
    back: "Zur Startseite",
  },
};
