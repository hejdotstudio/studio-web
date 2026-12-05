// English copy: the source every other language is translated from. The shape of this
// object is the `Dictionary` type, so a missing or extra key in cs.ts / de.ts fails the build.
// Plural strings use Intl.PluralRules categories (one, few, many, other); "#" is the count.
//
// Inline marks (see <Rich> in src/components/ui/rich.tsx): *soft second half* of a headline
// (serif italic), **bold** words in running text.

export type Plural = {
  one: string;
  few?: string;
  many?: string;
  other: string;
};

export const en = {
  meta: {
    title: "Hej Studio · Websites, online shops and marketing",
    description:
      "Hej Studio designs websites, builds online shops and runs marketing for startups and small businesses, as a long-term partner. Ostrava, Czech Republic.",
  },

  ui: {
    skipToContent: "Skip to content",
    mainNav: "Main",
    mobileNav: "Mobile",
    menu: "Menu",
    close: "Close",
    home: "Home",
    letsTalk: "Let’s talk",
    startProject: "Start a project",
    getAudit: "Get a free growth audit",
    readCase: "Read the case study",
    allWork: "All work",
    notifications: "Notifications",
    dismiss: "Dismiss",
    optional: "optional",
    privacy: "Privacy policy",
    terms: "Terms of use",
    privacyShort: "Privacy",
    termsShort: "Terms",
    cookies: {
      label: "About cookies",
      message:
        "This site uses no cookies and doesn’t track you. Only your language choice is saved, on your device.",
      ok: "Got it",
    },
    language: "Language",
  },

  nav: {
    services: "Services",
    work: "Work",
    about: "About",
    contact: "Contact",
  },

  suggestion: {
    message: "This page is also available in English.",
    action: "Switch to English",
    dismiss: "No thanks",
  },

  home: {
    announce: {
      chip: "2027",
      text: "Now booking long-term partners",
    },
    hero: {
      // The last word of the headline rotates through `words`.
      title: "Let’s get your brand",
      words: ["known.", "found.", "chosen.", "loved."],
      lede: "We design **websites**, build **online shops** and run the **marketing** that brings customers in. One senior team, by your side for six months and beyond.",
      orAudit: "or get a free growth audit",
      tools: "Tools we build with",
    },
    journey: {
      label: "From zero views to known",
      count: "visitors a month",
      lines: [
        { kicker: "Day one", text: "Most brands launch into *silence.*" },
        {
          kicker: "Months 1–2 · Build",
          text: "We build a site worth *finding.*",
        },
        {
          kicker: "Months 3–4 · Launch",
          text: "Then we bring the *right people.*",
        },
        { kicker: "Month 6 · Grow", text: "Now they *know your name.*" },
      ],
      events: [
        {
          title: "Your new website is live",
          body: "Fast, clear, built to convert",
        },
        { title: "First enquiry", body: "From Google search · just now" },
        { title: "New order", body: "From an Instagram ad · 2 min ago" },
        {
          title: "Top result on Google",
          body: "For the search your customers use",
        },
      ],
    },
    services: {
      eyebrow: "What we do",
      title: "Everything it takes to *get you seen.*",
      cards: [
        {
          title: "Websites",
          body: "Custom-built or on WordPress. Fast, accessible and easy for you to update, built to turn visitors into enquiries.",
        },
        {
          title: "Online shops",
          body: "Shopify, WooCommerce or custom. Payments, shipping and product pages set up so buying feels effortless.",
        },
        {
          title: "Marketing & ads",
          body: "Google and Meta ads, social and email, aimed at the people most likely to buy, and a clear report every month.",
        },
        {
          title: "SEO & care",
          body: "Search optimisation, hosting, updates and small changes every month, so you keep showing up where customers look.",
        },
      ],
      // The small product-style panels on the cards: example content, not real data.
      scores: {
        title: "yourbrand.com · launch check",
        labels: ["Performance", "Accessibility", "SEO"],
      },
      checkout: {
        product: "Everyday mug",
        variant: "Sand · 1 ×",
        price: "€24.00",
        shipping: "Shipping",
        free: "Free",
        total: "Total",
        methods: ["Card", "Apple Pay", "Google Pay"],
        pay: "Pay €24.00",
      },
      campaigns: {
        head: ["Campaign", "Channel", "Status"],
        rows: [
          "Spring collection",
          "New customers",
          "Welcome series",
          "Retargeting",
        ],
        active: "Active",
        scheduled: "Scheduled",
      },
      search: {
        site: "yourbrand.com",
        otherSite: "marketplace.com",
        query: "handmade mugs ostrava",
        title: "Handmade mugs from Ostrava | Your Brand",
        snippet: "Free delivery over €50. Made by hand, shipped in 2 days.",
        other: "Mugs – thousands of results",
      },
    },
    work: {
      eyebrow: "Our work",
      title: "Real shops. *Real customers.*",
      sub: "For Koutek Beth we designed and built a shop where parents find the right card set in seconds, and buy it as an instant PDF or a printed pack.",
    },
    why: {
      eyebrow: "Why a partner",
      title: "A partner, *not a supplier.*",
      sub: "We work with a few businesses at a time, for six months or more, and stay accountable for the results.",
      items: [
        {
          title: "Senior people only",
          body: "The people on your first call do the work.",
        },
        {
          title: "One point of contact",
          body: "A founder who knows your business.",
        },
        {
          title: "Monthly reports",
          body: "Visitors, enquiries and sales, in plain words.",
        },
        {
          title: "Fixed-price builds",
          body: "Agreed before we start. No surprises.",
        },
        {
          title: "Brand, web, marketing",
          body: "One team, so nothing gets lost between agencies.",
        },
        {
          title: "You own everything",
          body: "Your site, your accounts, your data.",
        },
      ],
    },
  },

  cta: {
    eyebrow: "Let’s talk",
    title: "Ready when *you are.*",
    body: "Tell us where you want to be in six months. A founder replies within two working days.",
  },

  footer: {
    about:
      "Websites, online shops and marketing for startups and small businesses. From Ostrava, for anywhere.",
    studio: "Studio",
    contact: "Contact",
    audit: "Free growth audit",
    imprint:
      "Hej Studio is the trade name of {company}, sole trader registered in the Czech Trade Register · IČ {companyId} · {address} · Not a VAT payer",
  },

  work: {
    metaDescription:
      "Websites, online shops and marketing by Hej Studio, and how we work with our partners.",
    eyebrow: "Our work",
    title: "Real shops. *Real customers.*",
    lede: "A few projects, done properly. We’d rather show one thing we’re proud of than ten we’re not.",
    featured: "Featured case",
    process: {
      eyebrow: "How we work",
      title: "Every partnership, *three stages.*",
      sub: "Most partners stay with us for six months or more.",
      steps: [
        {
          title: "Build",
          body: "Strategy, brand and a website or shop that converts.",
        },
        {
          title: "Launch",
          body: "Campaigns, SEO and content go live. First real data.",
        },
        {
          title: "Grow",
          body: "We double down on what works and report every month.",
        },
      ],
    },
    next: {
      title: "Your brand *could be next.*",
      body: "We take on a few partners at a time. Tell us where you want to be in six months.",
    },
  },

  caseStudy: {
    facts: {
      client: "Client",
      year: "Year",
      services: "Services",
      platform: "Platform",
      live: "Live site",
    },
    challenge: "The challenge",
    approach: "What we did",
    outcome: "What changed",
    gallery: "The shop",
    next: "Next project",
  },

  about: {
    metaDescription:
      "Hej Studio is a small studio from Ostrava for websites, online shops and marketing. Meet the founder and see how we work.",
    eyebrow: "About our studio",
    title: "A small studio for the *long run.*",
    lede: "Hej Studio is a studio from Ostrava for websites, online shops and marketing. We work with startups and small businesses, and we stay long after launch.",
    facts: [
      {
        title: "Founder-led",
        body: "You work with the founder from the first call.",
      },
      {
        title: "Few partners",
        body: "A handful at a time, so each gets real attention.",
      },
      { title: "One team", body: "Brand, web and marketing under one roof." },
      { title: "Ostrava, CZ", body: "Working with clients across Europe." },
    ],
    founder: {
      eyebrow: "Founder",
      role: "Founder, design and strategy",
      body: [
        "I started Hej Studio because most small brands get a website and are then left alone with it. I wanted to do it differently: fewer clients, one senior team, and staying until the work actually brings people in.",
        "Every enquiry is read by me, and every project gets my full attention.",
      ],
      cta: "Talk to Viktor",
    },
    timeline: {
      eyebrow: "How a partnership runs",
      title: "Six months, *step by step.*",
      sub: "A clear plan from the first call, and a report every month after launch.",
      steps: [
        {
          title: "A short call",
          body: "Your goals, your customers, and where you want to be.",
        },
        {
          title: "Build",
          body: "Strategy, brand and a website or shop that converts.",
        },
        {
          title: "Launch",
          body: "Campaigns, SEO and content go live.",
        },
        {
          title: "Grow",
          body: "Monthly reports, and more of what works.",
        },
      ],
    },
    beliefs: {
      eyebrow: "What we believe",
      title: "Four things we *won’t compromise on.*",
      items: [
        {
          title: "Fewer clients, deeper work",
          body: "We take on a few partners at a time, so each one gets real attention.",
        },
        {
          title: "Senior people only",
          body: "The people you meet are the people who do the work. No hand-offs.",
        },
        {
          title: "Honest numbers",
          body: "Monthly reports that show what worked, and what didn’t.",
        },
        {
          title: "Built to last",
          body: "Fast, accessible sites you can update yourself, on tools that won’t trap you.",
        },
      ],
    },
    name: {
      eyebrow: "The name",
      text: "“Hej” is how you say hi in Swedish, and how you catch someone’s attention in Czech. *That’s the job.*",
    },
  },

  contact: {
    metaDescription:
      "Tell us where you want to be in six months. A founder replies within two working days.",
    eyebrow: "Contact",
    title: "Let’s *talk.*",
    lede: "Tell us where you want to be in six months. You’ll hear back from a founder within two working days.",
    copyEmail: "Copy email address",
    copied: "Copied",
    faqLabel: "Good to know",
    faq: [
      {
        question: "How much does it cost?",
        answer:
          "We agree on a plan and price after a short call. Websites and shops are a fixed price; marketing and SEO are a monthly fee.",
      },
      {
        question: "Do I have to commit to six months?",
        answer:
          "For a growth partnership, yes: that’s how long ads, SEO and content need to pay off. A website or shop on its own can be a one-off.",
      },
      {
        question: "Can you work with my existing website?",
        answer:
          "Often, yes. We start with a review and tell you honestly whether to improve it or start fresh.",
      },
      {
        question: "How quickly can we start?",
        answer:
          "Usually within two to four weeks. We take on a few partners at a time, so get in touch early.",
      },
      {
        question: "What’s in the free growth audit?",
        answer:
          "Send us your site. Within five working days you get three to five concrete changes that will bring you more visitors and customers.",
      },
    ],
    available: "Booking new partners for 2027",
    reply: "A founder replies within two working days",
    fields: {
      services: "What do you need?",
      name: "Your name",
      email: "Email",
      company: "Company",
      website: "Website",
      details: "Where do you want to be in six months?",
      // Not asked on the form any more; still used to label older enquiries in emails.
      budget: "Budget",
      timeline: "Timeline",
    },
    privacyNote: "We only use your details to reply.",
    send: "Send message",
    sending: "Sending…",
    done: {
      title: "Thank you. *Message sent.*",
      body: "You’ll hear back from a founder within two working days.",
    },
    errors: {
      services: "Pick at least one.",
      name: "Please tell us your name.",
      email: "Please enter a valid email address.",
      detailsShort: "Tell us a little about your goals.",
      detailsLong: "Please keep it under 5,000 characters.",
      send: "We couldn’t send your message. Please try again, or email us at #.",
    },
    options: {
      // The last one is the free growth audit (?service=audit picks it).
      services: [
        "Website",
        "Online shop",
        "Marketing & ads",
        "SEO & care",
        "Free growth audit",
      ],
      budgets: ["< €3k", "€3k – €8k", "€8k – €20k", "€20k +"],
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
    title: "Hej, this page *doesn’t exist.*",
    body: "It may have moved, or the link might be wrong.",
    back: "Back to home",
  },

  projects: {
    "koutek-beth": {
      title: "Koutek *Beth.*",
      summary:
        "An online shop for children’s activity cards, sold as instant PDFs and printed, laminated packs.",
      lede: "An online shop for children’s activity cards, for parents who want less time on screens and more time playing together.",
      services: ["E-commerce", "Web design", "SEO"],
      platform: "WordPress & WooCommerce",
      // The three short facts under the shot on the home page.
      facts: [
        {
          title: "2 ways to buy",
          body: "Instant PDF or a printed, laminated pack",
        },
        {
          title: "From age 2",
          body: "Card sets sorted by age, found in seconds",
        },
        {
          title: "Run by the client",
          body: "New sets and posts go live without us",
        },
      ],
      challenge: {
        title: "A shop that feels like the *cards themselves.*",
        body: "Koutek Beth makes activity cards that turn ordinary moments into small adventures, on trips, outdoors or at home. They needed a shop as warm and playful as the cards, that made buying simple for busy parents, and that they could run on their own.",
      },
      approach: {
        title: "Built for parents *in a hurry.*",
        body: "Every card set sells two ways: as an instant PDF to print at home, or as a printed, laminated pack sent by PPL. Sets are sorted by age, so parents find the right one in seconds, and free cards let new visitors try before they buy.",
        deliverables: [
          "Brand-led design",
          "WooCommerce shop",
          "Instant PDF downloads",
          "PPL shipping",
          "Sets sorted by age",
          "Free cards to download",
          "Blog",
          "SEO foundations",
        ],
      },
      outcome: {
        title: "A shop that *runs itself.*",
        items: [
          {
            title: "Orders and downloads are automatic",
            body: "A PDF arrives the moment a parent pays; printed packs go straight to shipping.",
          },
          {
            title: "The right set in seconds",
            body: "Sorting by age replaced long product lists.",
          },
          {
            title: "New sets go live in minutes",
            body: "The client adds products and blog posts without us.",
          },
        ],
      },
      // Alt text for the screenshots.
      alts: {
        cover: "The Koutek Beth online shop",
        // One per gallery screenshot in projects.ts, in the same order.
        gallery: [
          "Koutek Beth: the shop, sorted by age",
          "Koutek Beth: favourite card sets",
        ],
      },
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
