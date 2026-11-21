// English copy: the source every other language is translated from. The shape of this
// object is the `Dictionary` type, so a missing or extra key in another language fails the
// build. Plural strings use Intl.PluralRules categories (one, few, many, other).

export type Plural = {
  one: string;
  few?: string;
  many?: string;
  other: string;
};

export const en = {
  meta: {
    title: "Hej Studio — Software studio",
    description:
      "Hej Studio is a small software studio. We design and build products for ambitious teams, and ship a few of our own.",
  },
  ui: {
    skipToContent: "Skip to content",
    mainNav: "Main",
    home: "Home",
    services: "Services",
    about: "About",
    sayHej: "Say hej",
    shelf: "Services",
    from: "From",
    sample: "Sample",
    sampleHint: "Placeholder content — replace in src/content",
    privacy: "Privacy policy",
    terms: "Terms of use",
    language: "Language",
    cookies: {
      label: "About cookies",
      message:
        "This site uses no cookies and doesn’t track you. Only your language choice is saved, on your device.",
      ok: "Got it",
      consentMessage:
        "We’d like to use Google Analytics to see how the site is used. It sets cookies, so it only runs if you accept.",
      accept: "Accept",
      reject: "Reject",
      settings: "Cookie settings",
    },
  },
  suggestion: {
    message: "This page is also available in English.",
    action: "Switch to English",
    dismiss: "No thanks",
  },
  home: {
    intro: "Hej Studio is a software studio for startups and small teams,",
    introMuted: "by Viktor Čierňava.",
    about: "A small, senior team in Czechia.",
    aboutMuted:
      "We design and build apps, websites and AI tools for ambitious teams — and ship a few of our own.",
    contact: "Got something worth building? Say hej.",
    reply:
      "Tell us what you’re working on. You’ll hear back from a founder within two working days.",
    process: "How we work",
  },
  services: [
    {
      title: "Product design",
      line: "Research, flows and interfaces for products people use every day — not just on launch day.",
      items: ["Discovery", "UX & UI", "Prototyping", "Design systems"],
      price: "€6k",
      duration: "2–4 weeks",
    },
    {
      title: "Web & mobile apps",
      line: "Fast, accessible web apps and native-feeling mobile apps, built to be handed over and kept alive.",
      items: [
        "Next.js & React",
        "React Native",
        "APIs & backends",
        "Infrastructure",
      ],
      price: "€15k",
      duration: "6–12 weeks",
    },
    {
      title: "AI & automation",
      line: "Practical AI that removes busywork: extraction, assistants and agents with humans in the loop.",
      items: [
        "LLM features",
        "Agents & workflows",
        "Evaluation",
        "Integrations",
      ],
      price: "€8k",
      duration: "4–8 weeks",
    },
    {
      title: "Ongoing partnership",
      line: "A small senior team that joins yours — shipping, mentoring and keeping the product moving.",
      items: ["Embedded team", "Product strategy", "Code reviews", "Support"],
      price: "€4k / month",
      duration: "Monthly, cancel any time",
    },
  ],
  process: [
    {
      title: "Say hej",
      duration: "Week 0",
      description:
        "A 30-minute call to understand the problem, the people and the constraints. You get an honest take, even if it’s “you don’t need us”.",
    },
    {
      title: "Shape",
      duration: "1–2 weeks",
      description:
        "We dig into users, data and the existing system, then agree on scope, a plan and a fixed price for the first release.",
    },
    {
      title: "Build",
      duration: "6–12 weeks",
      description:
        "Weekly demos of working software, not slide decks. You see progress, give feedback and can change course early.",
    },
    {
      title: "Ship & grow",
      duration: "Ongoing",
      description:
        "We launch, measure and hand over clean code and docs — or stay on as your product team.",
    },
  ],
  footer: {
    line: "Hej Studio is a small software studio in Czechia, founded by #.",
    imprint:
      "Hej Studio is the trade name of {company}, sole trader registered in the Czech Trade Register · IČ {companyId} · {address} · Not a VAT payer",
  },
  legal: {
    label: "Legal",
    updated: "Last updated #",
    contents: "On this page",
  },
  notFound: {
    title: "Hej — this page doesn’t exist.",
    body: "It may have moved, or the link might be wrong.",
    back: "Back to home",
  },
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T;

export type Dictionary = Widen<typeof en>;
