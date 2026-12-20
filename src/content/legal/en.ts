import type { LegalDocs } from "./types";

// Draft — have a lawyer review before launch. Written to match what the site actually does:
// no cookies, no analytics, self-hosted fonts, one localStorage key, and the contact form.

export const en: LegalDocs = {
  privacy: {
    title: "Privacy policy",
    description: "How Hej Studio handles personal data on this website.",
    intro:
      "We collect as little as we can. This site has no tracking, no analytics and no advertising. The only personal data we receive is what you send us through the contact form or by email.",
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
          "When you send an enquiry through the contact form, we receive the details you enter: your name, email address, company (if given), the services, budget and timeline you pick, and your message.",
          "We use them only to reply to you, prepare a proposal and, if we work together, run the project. The legal basis is taking steps at your request before entering into a contract (Art. 6(1)(b) GDPR) and our legitimate interest in answering enquiries (Art. 6(1)(f) GDPR).",
          "The same applies when you email us directly.",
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
        id: "cookies",
        heading: "Cookies and local storage",
        blocks: [
          "This site doesn’t use cookies.",
          "If you choose a language, dismiss the suggestion to switch language, or close the note about cookies, your browser remembers that choice in its local storage. It stays on your device, is never sent to us, and you can clear it at any time in your browser settings.",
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
              "our email provider, which delivers contact-form enquiries and our replies.",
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
          "If what we do with data changes, for example if we add analytics, we’ll update this page and the date above before the change takes effect.",
        ],
      },
    ],
  },
};
