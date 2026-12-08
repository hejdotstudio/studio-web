import type { LegalDocs } from "./types";

// Draft — have a lawyer review before launch. Written to match what the site actually does:
// no cookies, no analytics, self-hosted fonts, one localStorage key, and the contact form.

export const en: LegalDocs = {
  privacy: {
    title: "Our *privacy policy.*",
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
          "If you choose a language, dismiss the suggestion to switch language, or close the note about cookies, your browser remembers that choice in its local storage. It also remembers that you’ve seen our opening animation, so it only plays on your first visit. This stays on your device, is never sent to us, and you can clear it at any time in your browser settings.",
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

  terms: {
    title: "Our *terms of use.*",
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
          "We link to other websites, such as our clients’ websites and our social profiles. We aren’t responsible for their content or privacy practices.",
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
