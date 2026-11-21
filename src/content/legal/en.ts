import type { LegalDocs } from "./types";

// Draft — have a lawyer review before launch. Written to match what the site actually does:
// no cookies unless a visitor accepts Google Analytics, self-hosted fonts, a few
// localStorage keys, and enquiries by email.

export const en: LegalDocs = {
  privacy: {
    title: "Privacy policy",
    description: "How Hej Studio handles personal data on this website.",
    intro:
      "We collect as little as we can and show no advertising. Google Analytics runs only if you agree to it; otherwise the only personal data we receive is what you send us by email.",
    sections: [
      {
        heading: "Who we are",
        blocks: [
          "Hej Studio is the trade name of {company}, a sole trader registered in the Czech Trade Register, company ID (IČ) {companyId}, business address {address}, Czech Republic (“Hej Studio”, “we”). We run this website ({site}) and are the controller of the personal data described here.",
          "For anything about your data, write to {email}.",
        ],
      },
      {
        heading: "What we collect, and why",
        blocks: [
          "When you email us, we receive your email address, your name if you give it, and whatever you write.",
          "We use them only to reply to you, prepare a proposal and, if we work together, run the project. The legal basis is taking steps at your request before entering into a contract (Art. 6(1)(b) GDPR) and our legitimate interest in answering enquiries (Art. 6(1)(f) GDPR).",
          "We never use your details for newsletters or marketing, and we never sell them.",
        ],
      },
      {
        heading: "Server logs",
        blocks: [
          "Like any website, the servers that deliver this site briefly record technical data for each request, such as your IP address, the page requested, the time and your browser type. Our hosting provider uses these logs to keep the site secure and running, based on our legitimate interest (Art. 6(1)(f) GDPR). They are not used to identify you and are deleted after a short period.",
        ],
      },
      {
        id: "analytics",
        heading: "Analytics",
        blocks: [
          "If you click “Accept” in the cookie banner, we use Google Analytics 4, provided by Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland, to understand how the site is used: which pages are visited, how visitors found us, and which kind of device and browser they use. This helps us improve the site.",
          "Google Analytics sets cookies (_ga and _ga_…) with a random identifier that expire after at most two years. It doesn’t log or store IP addresses. We keep the collected data for at most 14 months, Google signals and advertising features are turned off, and we don’t use the data to identify you.",
          "Google may process the data in the United States. Google LLC is certified under the EU–US Data Privacy Framework, so the transfer is covered by the European Commission’s adequacy decision.",
          "The legal basis is your consent (Art. 6(1)(a) GDPR and Section 89(3) of the Czech Electronic Communications Act). Without it, Google Analytics isn’t loaded at all. You can change your choice at any time under “Cookie settings” at the bottom of every page; withdrawing consent doesn’t affect processing that happened before.",
        ],
      },
      {
        id: "cookies",
        heading: "Cookies and local storage",
        blocks: [
          "This site sets cookies only if you agree to analytics (see “Analytics” above). Without your consent it sets none.",
          "Your choices — the language you pick, a dismissed language suggestion, and your answer in the cookie banner — are remembered in your browser’s local storage. They stay on your device, are never sent to us, and you can clear them at any time in your browser settings.",
          "Our fonts are served from our own domain, so loading a page doesn’t contact Google or any other third party.",
        ],
      },
      {
        heading: "Who else sees your data",
        blocks: [
          "We share personal data only with providers that help us run the site and our studio, and only as far as they need it:",
          {
            list: [
              "our hosting provider, which serves the website;",
              "our email provider, which delivers our email;",
              "Google, for analytics, only if you agree to it.",
            ],
          },
          "They process data on our behalf under data processing agreements. If a provider processes data outside the European Economic Area, we rely on an adequacy decision of the European Commission or on Standard Contractual Clauses.",
        ],
      },
      {
        heading: "How long we keep it",
        blocks: [
          "Enquiries that don’t lead to a project are deleted within 24 months of our last contact.",
          "If we work together, we keep project correspondence for as long as the contract requires, and invoices and accounting records for as long as Czech law requires (currently up to 10 years).",
        ],
      },
      {
        heading: "Your rights",
        blocks: [
          "Under the GDPR you have the right to:",
          {
            list: [
              "access the personal data we hold about you;",
              "have it corrected or deleted;",
              "restrict or object to how we process it;",
              "receive it in a portable format.",
            ],
          },
          "To use any of these rights, write to {email}. We’ll reply within one month.",
          "You can also lodge a complaint with the Czech data protection authority, the Úřad pro ochranu osobních údajů (www.uoou.gov.cz), or with the authority in your own country.",
        ],
      },
      {
        heading: "Changes to this policy",
        blocks: [
          "If what we do with data changes, we’ll update this page and the date above before the change takes effect.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of use",
    description: "The terms for using the Hej Studio website.",
    intro:
      "These terms cover your use of this website. They don’t cover projects we do for clients; those are always agreed in a separate written contract.",
    sections: [
      {
        heading: "Who we are",
        blocks: [
          "This website ({site}) is run by {company}, trading as Hej Studio, a sole trader registered in the Czech Trade Register, company ID (IČ) {companyId}, business address {address}, Czech Republic. We are not registered for VAT. You can reach us at {email}.",
        ],
      },
      {
        heading: "Using the site",
        blocks: [
          "You’re welcome to browse the site, link to it and share it. Please don’t try to disrupt it, gain unauthorised access to it, or use it for anything unlawful.",
        ],
      },
      {
        heading: "Content and trademarks",
        blocks: [
          "Unless stated otherwise, the text, design, code, images and the Hej Studio name and logo on this site belong to us. Client names and logos belong to their owners and are shown with permission.",
          "You may quote short excerpts with a link back. For anything more, ask us first.",
        ],
      },
      {
        heading: "Information, not an offer",
        blocks: [
          "Everything on this site, including the prices and timelines mentioned, is general information and not a binding offer. A project starts only when we both sign a written agreement, which then sets out the scope, price and terms.",
        ],
      },
      {
        heading: "Links to other sites",
        blocks: [
          "We link to other websites, such as our products, clients and social profiles. We aren’t responsible for their content or privacy practices.",
        ],
      },
      {
        heading: "Liability",
        blocks: [
          "We take care to keep the site accurate and available, but we can’t guarantee that it is always error-free or online. To the extent the law allows, we aren’t liable for losses that come from using the site or relying on its content.",
          "Nothing in these terms limits liability that can’t be limited by law, or your rights as a consumer.",
        ],
      },
      {
        heading: "Changes",
        blocks: [
          "We may update these terms from time to time. The date above shows when they last changed.",
        ],
      },
      {
        heading: "Governing law",
        blocks: [
          "These terms are governed by the laws of the Czech Republic, and disputes go to the Czech courts. If you’re a consumer, you also keep the protection of the mandatory laws of the country where you live.",
        ],
      },
    ],
  },
};
