// Companies we've worked with, shown as a row of logos on the home page ("Trusted by").
// Only add a company with its permission to show the logo.
//
// Entries marked `sample: true` are placeholders. The sample logos are real brands that are
// NOT our clients, so showing them on the live site would claim an endorsement we don't
// have: they appear in development and on staging only (see `shownClients`), and every
// build lists them.

export type Client = {
  name: string;
  /**
   * A single-colour SVG in /public/clients, e.g. "/clients/acme.svg", with a tight viewBox.
   * It's inlined and drawn in currentColor, so its own colours are ignored and CSS can
   * style every path. Without one, the name is shown.
   */
  logo?: string;
  /** The logo is only a symbol, with no name in it: show the name beside it. */
  symbol?: boolean;
  sample?: boolean;
};

export const clients: Client[] = [
  { name: "Google", logo: "/clients/google.svg", symbol: true, sample: true },
  {
    name: "Microsoft",
    logo: "/clients/microsoft.svg",
    symbol: true,
    sample: true,
  },
  { name: "IBM", logo: "/clients/ibm.svg", sample: true },
  { name: "Spotify", logo: "/clients/spotify.svg", symbol: true, sample: true },
  { name: "Stripe", logo: "/clients/stripe.svg", symbol: true, sample: true },
  { name: "Slack", logo: "/clients/slack.svg", symbol: true, sample: true },
];

const showSamples =
  process.env.NODE_ENV !== "production" || process.env.SITE_ENV === "staging";

/** The clients to show: sample entries only in development and on staging. */
export const shownClients = clients.filter(
  (client) => !client.sample || showSamples,
);
