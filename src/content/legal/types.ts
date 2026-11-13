// Legal documents. A block is a paragraph or a bulleted list. Text may contain tokens that
// are filled in from `company` and `site` in src/content/site.ts when the page renders:
// {company} {companyId} {address} {email} {site}

export type LegalBlock = string | { list: string[] };

export type LegalDoc = {
  title: string;
  description: string;
  intro: string;
  // `id` gives a section a stable anchor (e.g. /privacy#cookies); otherwise it is #section-N.
  sections: { id?: string; heading: string; blocks: LegalBlock[] }[];
};

export type LegalDocs = { privacy: LegalDoc; terms: LegalDoc };
