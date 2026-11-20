// English copy: the source every other language is translated from. The shape of this
// object is the `Dictionary` type, so a missing or extra key in cs.ts / de.ts fails the build.
// Plural strings use Intl.PluralRules categories (one, few, many, other); "#" is the count.

export type Plural = {
  one: string;
  few?: string;
  many?: string;
  other: string;
};
/** A case-study figure. `from` turns it into a before → after pair (6 → 1). */
type Result = { from?: string; value: string; label: string };

export const en = {
  meta: {
    title: "Hej Studio — Software studio",
    description:
      "Hej Studio is a small software studio. We design and build products for ambitious teams, and ship a few of our own.",
    // "#" is the word that types itself in the hero; the first word stands in elsewhere.
    motto: "We build # people keep open.",
    mottoWords: ["products", "websites", "apps", "AI tools"],
  },

  ui: {
    skipToContent: "Skip to content",
    mainNav: "Main",
    menu: "Menu",
    close: "Close",
    home: "Home",
    startProject: "Start a project",
    pauseMotion: "Pause animation",
    playMotion: "Play animation",
    slideOf: "{current} of {total}",
    seeOurWork: "See our work",
    allWork: "All work",
    allProducts: "All products",
    viewCase: "View case",
    visit: "Visit",
    soon: "Soon",
    sample: "Sample",
    sampleHint: "Placeholder content — replace in src/content",
    placeholderImage: "placeholder image",
    notifications: "Notifications",
    dismiss: "Dismiss",
    optional: "optional",
    privacy: "Privacy policy",
    terms: "Terms of use",
    cookies: {
      label: "About cookies",
      message:
        "This site uses no cookies and doesn’t track you. Only your language choice is saved, on your device.",
      ok: "Got it",
    },
    language: "Language",
    to: "to",
  },

  nav: {
    work: "Work",
    products: "Products",
    about: "About",
    contact: "Contact",
  },

  suggestion: {
    message: "This page is also available in English.",
    action: "Switch to English",
    dismiss: "No thanks",
  },

  home: {
    lead: "Hej Studio is a small, senior team designing and building web, mobile and AI products for ambitious companies — and a few of our own.",
    featured: "Featured",
    statement:
      "One team, start to finish. A small, senior team that takes products from first sketch to running in production\u00a0— for ambitious companies, and for ourselves.",
    clients: "Trusted by",
    work: { label: "Selected work", title: "Recent projects." },
    services: { label: "Services", title: "Four things we do well." },
    process: {
      label: "How we work",
      title: "From hej to shipped in weeks, not quarters.",
    },
    products: {
      label: "Our products",
      title: "We build our own products, too.",
    },
    reviews: { label: "Kind words", title: "What it’s like to work with us." },
  },

  cta: {
    title: "Got something worth building? Say hej.",
    body: "Tell us what you’re working on. You’ll hear back from a founder within two working days.",
  },

  footer: {
    status: {
      label: "Status",
      operational: "All systems operational",
      maintenance: "Maintenance in progress",
      degraded: "Degraded performance",
      partial: "Partial outage",
      major: "Major outage",
    },
    general: "General",
    newProjects: "New projects",
    studio: "Studio",
    services: "Services",
    elsewhere: "Elsewhere",
    imprint:
      "Hej Studio is the trade name of {company}, sole trader registered in the Czech Trade Register · IČ {companyId} · {address} · Not a VAT payer",
  },

  work: {
    metaDescription: "Selected client projects and products by Hej Studio.",
    label: "Work",
    title: "Selected projects and products.",
    intro:
      "A few things we’ve designed and built recently — for clients, and for ourselves.",
    filterLabel: "Filter projects",
    all: "All",
    showing: {
      one: "Showing # project",
      other: "Showing # projects",
    } as Plural,
  },

  caseStudy: {
    client: "Client",
    year: "Year",
    services: "Services",
    challenge: "Challenge",
    approach: "Approach",
    outcome: "Outcome",
    hero: "hero",
    detail: "Detail",
    nextProject: "Next project",
  },

  productsPage: {
    metaDescription: "Products designed, built and run by Hej Studio.",
    label: "Products",
    title: "Things we build for ourselves.",
    intro:
      "Between client projects we ship our own products. They start as patterns we kept rebuilding — and end up making our client work better.",
    visit: "Visit #",
    notify: "Get notified at launch",
  },

  about: {
    metaDescription:
      "Hej Studio is a small, senior software studio. Meet the team and how we work.",
    label: "About",
    title: "A small studio with a soft spot for well-made software.",
    photo: "Studio — team photo",
    principles: {
      label: "Principles",
      title: "What we believe, in four lines.",
    },
    process: { label: "Process", title: "How a project runs." },
    team: { label: "Team", title: "The people you’ll work with." },
    teammate: "Teammate",
  },

  contact: {
    metaDescription:
      "Tell us about your project. We reply within two working days.",
    label: "Start a project",
    title: "Tell us what you’re building.",
    intro: "A few details help us come prepared. Prefer email? Write to",
    faqLabel: "FAQ",
    faqTitle: "Questions, answered",
    fields: {
      services: "What do you need?",
      budget: "Budget",
      timeline: "Timeline",
      name: "Your name",
      email: "Email",
      company: "Company",
      details: "Project details",
    },
    detailsPlaceholder:
      "What are you building, and what would make it a success?",
    privacyNote: "How we handle your details:",
    send: "Send enquiry",
    sending: "Sending…",
    toastTitle: "Thanks — message received.",
    toastBody: "We’ll get back to you within two working days.",
    errors: {
      services: "Pick at least one.",
      name: "Please tell us your name.",
      email: "Please enter a valid email address.",
      detailsShort: "A sentence or two helps us prepare.",
      detailsLong: "Please keep it under 5,000 characters.",
      send: "We couldn’t send your message. Please try again, or email us at #.",
    },
    options: {
      services: [
        "Product design",
        "Web app",
        "Mobile app",
        "AI & automation",
        "Ongoing partnership",
        "Not sure yet",
      ],
      budgets: ["< €10k", "€10k – €30k", "€30k – €60k", "€60k +"],
      timelines: [
        "As soon as possible",
        "Within 3 months",
        "Later this year",
        "Just exploring",
      ],
    },
  },

  legal: {
    label: "Legal",
    updated: "Last updated #",
    contents: "On this page",
  },

  // The confirmation email sent to whoever submits the contact form ("#" is their name).
  email: {
    subject: "We’ve got your message",
    preview:
      "Thanks for getting in touch. We’ll reply within two working days.",
    greeting: "Hej #!",
    intro:
      "Thanks for telling us about your project. Your message is with the team, and one of us will reply within two working days, often sooner.",
    replyHint:
      "Forgot something? Just reply to this email and it reaches us directly.",
    summary: "Your enquiry",
    signoff: "Talk soon,",
    team: "The Hej Studio team",
    why: "You’re getting this email because you sent an enquiry through hej.studio. We won’t add you to any mailing list.",
  },

  notFound: {
    title: "Hej — this page doesn’t exist.",
    body: "It may have moved, or the link might be wrong.",
    back: "Back to home",
  },

  categories: {
    client: "Client work",
    product: "Our products",
    ai: "AI",
  },

  status: {
    live: "Live",
    beta: "Beta",
    soon: "Coming soon",
  },

  roles: {
    founder: "Founder & Engineer",
    design: "Product Design",
    fullstack: "Full-stack Engineer",
    ai: "AI Engineer",
  },

  services: [
    {
      title: "Product design",
      description:
        "Research, flows and interfaces for products people use every day — not just on launch day.",
      items: ["Discovery", "UX & UI", "Prototyping", "Design systems"],
    },
    {
      title: "Web & mobile apps",
      description:
        "Fast, accessible web apps and native-feeling mobile apps, built to be handed over and kept alive.",
      items: [
        "Next.js & React",
        "React Native",
        "APIs & backends",
        "Infrastructure",
      ],
    },
    {
      title: "AI & automation",
      description:
        "Practical AI that removes busywork: extraction, assistants and agents with humans in the loop.",
      items: [
        "LLM features",
        "Agents & workflows",
        "Evaluation",
        "Integrations",
      ],
    },
    {
      title: "Ongoing partnership",
      description:
        "A small senior team that joins yours — shipping, mentoring and keeping the product moving.",
      items: ["Embedded team", "Product strategy", "Code reviews", "Support"],
    },
  ],

  process: [
    {
      title: "Say hej",
      duration: "Week 0",
      description:
        "A 30-minute call to understand the problem, the people and the constraints. You get an honest take, even if it’s “you don’t need us”.",
      deliverables: ["Intro call", "Honest first take", "Rough estimate"],
    },
    {
      title: "Shape",
      duration: "1–2 weeks",
      description:
        "We dig into users, data and the existing system, then agree on scope, a plan and a fixed price for the first release.",
      deliverables: [
        "Research & workshops",
        "Scope & roadmap",
        "Fixed-price proposal",
      ],
    },
    {
      title: "Build",
      duration: "6–12 weeks",
      description:
        "Weekly demos of working software, not slide decks. You see progress, give feedback and can change course early.",
      deliverables: ["Weekly demos", "Shared channel", "Staging from week one"],
    },
    {
      title: "Ship & grow",
      duration: "Ongoing",
      description:
        "We launch, measure and hand over clean code and docs — or stay on as your product team.",
      deliverables: [
        "Launch & monitoring",
        "Docs & handover",
        "Optional retainer",
      ],
    },
  ],

  principles: [
    {
      title: "Small on purpose",
      description:
        "Senior people only. The people you meet are the people who do the work.",
    },
    {
      title: "Software, not slides",
      description:
        "We show working builds every week. Decisions get made on real things.",
    },
    {
      title: "Built to hand over",
      description:
        "Readable code, written-down decisions and no lock-in. You own everything.",
    },
    {
      title: "We make our own, too",
      description:
        "Running our own products keeps us honest about what it takes to ship and maintain.",
    },
  ],

  faq: [
    {
      question: "What does a typical project cost?",
      answer:
        "Smaller projects, like a website, a prototype or an automation, start from about €8k. Most first product releases land between €25k and €80k. After a short shaping phase we agree on a fixed price, so there are no surprises.",
    },
    {
      question: "How quickly can you start?",
      answer:
        "Usually within two to four weeks. We take on a small number of projects at a time so each one gets our full attention.",
    },
    {
      question: "Do you work with early-stage startups?",
      answer:
        "Yes. We like helping founders get from idea to a first version real users can pay for — and we’re honest about what to build first.",
    },
    {
      question: "Who owns the code?",
      answer:
        "You do, from day one. Everything lives in your repositories and accounts, documented well enough for your own team to take over.",
    },
  ],

  products: {
    "hej-forms": {
      tagline: "Forms that feel like a conversation.",
      description:
        "Hosted forms with a 4 kB embed, smart defaults and answers that land straight in your tools.",
    },
    standup: {
      tagline: "Async check-ins for small teams.",
      description:
        "A two-minute daily note instead of a fifteen-minute meeting. Summaries land in Slack every morning.",
    },
    ledgerline: {
      tagline: "Invoice extraction as an API.",
      description:
        "The engine behind our accounting work, packaged for developers. Send a PDF, get clean JSON back.",
    },
  },

  projects: {
    "northwind-fleet": {
      title: "A fleet dashboard dispatchers actually keep open",
      summary: "Replacing six spreadsheets with one live view of 1,400 trucks.",
      services: ["Product design", "Web app", "Data"],
      challenge:
        "Dispatchers were juggling six spreadsheets and a phone to know where trucks were. Delays surfaced hours after they happened, and every handover between shifts lost context.",
      approach:
        "We spent two weeks sitting next to the dispatch team before drawing a single screen. The result is a dense, keyboard-first web app with a live map, an exceptions queue and shift notes that travel with each load.",
      outcome:
        "The dashboard went live to all regional hubs in eleven weeks. It is now the first tab dispatchers open in the morning and the last one they close.",
      results: [
        { value: "−38%", label: "Time to resolve a delay" },
        { from: "6", value: "1", label: "Tools per dispatcher" },
        { value: "11 wks", label: "Kickoff to rollout" },
      ] as Result[],
    },
    "fika-booking": {
      title: "Booking that feels like texting a friend",
      summary: "A calm iOS and Android app for a chain of 40 physio clinics.",
      services: ["Mobile app", "Design system", "Backend"],
      challenge:
        "Patients dropped off halfway through booking. The old flow asked for twelve fields before showing a single available time.",
      approach:
        "We flipped the flow: times first, details later. A shared React Native codebase and a small design system let the clinic’s own team keep shipping after handover.",
      outcome:
        "Completed bookings rose sharply in the first month, and support calls about appointments roughly halved.",
      results: [
        { value: "+52%", label: "Completed bookings" },
        { value: "4.8", label: "App Store rating" },
        { value: "−47%", label: "Booking support calls" },
      ] as Result[],
    },
    "ledger-assistant": {
      title: "An AI assistant that reads invoices so accountants don’t have to",
      summary: "Extraction, matching and review for 200k invoices a month.",
      services: ["AI & automation", "Product design", "Integrations"],
      challenge:
        "Accountants spent most of their week copying numbers from PDFs into a ledger, then checking each other’s work.",
      approach:
        "We built an extraction pipeline with a human review step designed in from day one: every suggestion shows its source, confidence and a one-key accept.",
      outcome:
        "Reviewers now approve instead of type. The team handles twice the volume without new hires.",
      results: [
        { value: "2×", label: "Invoices per accountant" },
        { value: "96%", label: "Fields accepted as-is" },
        { value: "< 3s", label: "Per document" },
      ] as Result[],
    },
    "hej-forms": {
      title: "Hej Forms — forms that feel like a conversation",
      summary:
        "Our own product, built from the patterns we kept rebuilding for clients.",
      services: ["Product", "Design", "Engineering"],
      challenge:
        "Almost every client project needed the same thing: a form that doesn’t feel like paperwork. We kept building it from scratch.",
      approach:
        "We extracted what worked into a hosted product with a tiny embed, sensible defaults and a builder that non-designers can’t make ugly.",
      outcome:
        "Hej Forms is now in public beta and powers intake for several of our clients.",
      results: [
        { value: "Beta", label: "Status" },
        { value: "4 kB", label: "Embed size" },
        { value: "12", label: "Teams onboard" },
      ] as Result[],
    },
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
