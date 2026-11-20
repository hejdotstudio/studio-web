// Swedish copy. Draft translation — proofread before launch. Uses the informal "du", which
// is the norm in Swedish for studios and companies alike. "Hej" is simply "hi" in Swedish.

import type { Dictionary } from "./en";

export const sv: Dictionary = {
  meta: {
    title: "Hej Studio — Mjukvarustudio",
    description:
      "Hej Studio är en liten mjukvarustudio. Vi designar och bygger produkter för ambitiösa team – och driver några egna.",
    // "#" is the word that types itself in the hero; the first word stands in elsewhere.
    motto: "Vi bygger # som folk håller öppna.",
    mottoWords: ["produkter", "webbplatser", "appar", "AI-verktyg"],
  },

  ui: {
    skipToContent: "Hoppa till innehållet",
    mainNav: "Huvudmeny",
    menu: "Meny",
    close: "Stäng",
    home: "Hem",
    startProject: "Starta ett projekt",
    pauseMotion: "Pausa animationen",
    playMotion: "Spela animationen",
    slideOf: "{current} av {total}",
    seeOurWork: "Se vårt arbete",
    allWork: "Allt arbete",
    allProducts: "Alla produkter",
    viewCase: "Se case",
    visit: "Besök",
    soon: "Snart",
    sample: "Exempel",
    sampleHint: "Platshållarinnehåll — ersätt i src/content",
    placeholderImage: "platshållarbild",
    notifications: "Aviseringar",
    dismiss: "Stäng",
    optional: "valfritt",
    privacy: "Integritetspolicy",
    terms: "Användarvillkor",
    cookies: {
      label: "Om cookies",
      message:
        "Den här webbplatsen använder inga cookies och spårar dig inte. Bara ditt språkval sparas, på din enhet.",
      ok: "Uppfattat",
    },
    language: "Språk",
    to: "till",
  },

  nav: {
    work: "Arbete",
    products: "Produkter",
    about: "Om oss",
    contact: "Kontakt",
  },

  suggestion: {
    message: "Den här sidan finns också på svenska.",
    action: "Byt till svenska",
    dismiss: "Nej tack",
  },

  home: {
    lead: "Hej Studio är ett litet, erfaret team som designar och bygger webb-, mobil- och AI-produkter för ambitiösa företag – och några egna.",
    featured: "Utvalt",
    statement:
      "Ett team, från start till mål. Ett litet, erfaret team som tar produkter från första skiss till drift i produktion – för ambitiösa företag och för oss själva.",
    clients: "De litar på oss",
    work: { label: "Utvalt arbete", title: "Senaste projekten." },
    services: { label: "Tjänster", title: "Fyra saker vi gör bra." },
    process: {
      label: "Så jobbar vi",
      title: "Från hej till lansering på veckor, inte kvartal.",
    },
    products: {
      label: "Våra produkter",
      title: "Vi bygger egna produkter också.",
    },
    reviews: {
      label: "Fina ord",
      title: "Så är det att jobba med oss.",
    },
  },

  cta: {
    title: "Har du något värt att bygga? Säg hej.",
    body: "Berätta vad du jobbar med. En av grundarna hör av sig inom två arbetsdagar.",
  },

  footer: {
    status: {
      label: "Status",
      operational: "Alla system fungerar",
      maintenance: "Underhåll pågår",
      degraded: "Försämrad prestanda",
      partial: "Delvis avbrott",
      major: "Större avbrott",
    },
    general: "Allmänt",
    newProjects: "Nya projekt",
    studio: "Studio",
    services: "Tjänster",
    elsewhere: "På andra ställen",
    imprint:
      "Hej Studio är firmanamnet för {company}, enskild näringsidkare registrerad i det tjeckiska näringsregistret · IČ {companyId} · {address} · Ej momsregistrerad",
  },

  work: {
    metaDescription: "Utvalda kundprojekt och produkter av Hej Studio.",
    label: "Arbete",
    title: "Utvalda projekt och produkter.",
    intro:
      "Några saker vi har designat och byggt nyligen – för kunder och för oss själva.",
    filterLabel: "Filtrera projekt",
    all: "Alla",
    showing: { one: "Visar # projekt", other: "Visar # projekt" },
  },

  caseStudy: {
    client: "Kund",
    year: "År",
    services: "Tjänster",
    challenge: "Utmaning",
    approach: "Angreppssätt",
    outcome: "Resultat",
    hero: "huvudbild",
    detail: "Detalj",
    nextProject: "Nästa projekt",
  },

  productsPage: {
    metaDescription: "Produkter som Hej Studio designar, bygger och driver.",
    label: "Produkter",
    title: "Saker vi bygger åt oss själva.",
    intro:
      "Mellan kundprojekten lanserar vi egna produkter. De börjar som mönster vi byggde om och om igen – och gör till slut vårt kundarbete bättre.",
    visit: "Besök #",
    notify: "Få besked vid lansering",
  },

  about: {
    metaDescription:
      "Hej Studio är en liten, erfaren mjukvarustudio. Möt teamet och se hur vi jobbar.",
    label: "Om oss",
    title: "En liten studio med en svaghet för välgjord mjukvara.",
    photo: "Studio — teamfoto",
    principles: {
      label: "Principer",
      title: "Vad vi tror på, på fyra rader.",
    },
    process: { label: "Process", title: "Så går ett projekt till." },
    team: { label: "Team", title: "Människorna du kommer att jobba med." },
    teammate: "Teammedlem",
  },

  contact: {
    metaDescription: "Berätta om ditt projekt. Vi svarar inom två arbetsdagar.",
    label: "Starta ett projekt",
    title: "Berätta vad du bygger.",
    intro:
      "Några detaljer hjälper oss att komma förberedda. Hellre mejl? Skriv till",
    faqLabel: "FAQ",
    faqTitle: "Vanliga frågor",
    fields: {
      services: "Vad behöver du?",
      budget: "Budget",
      timeline: "Tidsplan",
      name: "Ditt namn",
      email: "E-post",
      company: "Företag",
      details: "Om projektet",
    },
    detailsPlaceholder: "Vad bygger du, och vad skulle göra det till en succé?",
    privacyNote: "Så hanterar vi dina uppgifter:",
    send: "Skicka förfrågan",
    sending: "Skickar…",
    toastTitle: "Tack — meddelandet har kommit fram.",
    toastBody: "Vi återkommer inom två arbetsdagar.",
    errors: {
      services: "Välj minst ett alternativ.",
      name: "Berätta vad du heter.",
      email: "Ange en giltig e-postadress.",
      detailsShort: "En mening eller två hjälper oss att förbereda oss.",
      detailsLong: "Håll det under 5 000 tecken.",
      send: "Vi kunde inte skicka ditt meddelande. Försök igen eller mejla oss på #.",
    },
    options: {
      services: [
        "Produktdesign",
        "Webbapp",
        "Mobilapp",
        "AI & automation",
        "Löpande samarbete",
        "Vet inte än",
      ],
      budgets: [
        "< 10 000 €",
        "10 000 – 30 000 €",
        "30 000 – 60 000 €",
        "60 000 € +",
      ],
      timelines: [
        "Så snart som möjligt",
        "Inom 3 månader",
        "Senare i år",
        "Bara nyfiken",
      ],
    },
  },

  legal: {
    label: "Juridiskt",
    updated: "Senast uppdaterad #",
    contents: "På den här sidan",
  },

  email: {
    subject: "Vi har fått ditt meddelande",
    preview: "Tack för att du hörde av dig. Vi svarar inom två arbetsdagar.",
    greeting: "Hej #!",
    intro:
      "Tack för att du berättade om ditt projekt. Ditt meddelande ligger hos teamet, och någon av oss svarar inom två arbetsdagar, ofta tidigare.",
    replyHint:
      "Glömde du något? Svara bara på det här mejlet så kommer det direkt till oss.",
    summary: "Din förfrågan",
    signoff: "Hörs snart,",
    team: "Teamet på Hej Studio",
    why: "Du får det här mejlet eftersom du skickade en förfrågan via hej.studio. Vi lägger inte till dig på någon e-postlista.",
  },

  notFound: {
    title: "Hej — den här sidan finns inte.",
    body: "Den kan ha flyttats, eller så är länken fel.",
    back: "Tillbaka till start",
  },

  categories: {
    client: "Kundprojekt",
    product: "Våra produkter",
    ai: "AI",
  },

  status: {
    live: "Live",
    beta: "Beta",
    soon: "Kommer snart",
  },

  roles: {
    founder: "Grundare & utvecklare",
    design: "Produktdesign",
    fullstack: "Fullstackutvecklare",
    ai: "AI-utvecklare",
  },

  services: [
    {
      title: "Produktdesign",
      description:
        "Research, flöden och gränssnitt för produkter som används varje dag – inte bara på lanseringsdagen.",
      items: ["Discovery", "UX & UI", "Prototyper", "Designsystem"],
    },
    {
      title: "Webb- & mobilappar",
      description:
        "Snabba, tillgängliga webbappar och mobilappar som känns native, byggda för att lämnas över och hållas vid liv.",
      items: [
        "Next.js & React",
        "React Native",
        "API:er & backend",
        "Infrastruktur",
      ],
    },
    {
      title: "AI & automation",
      description:
        "Praktisk AI som tar bort rutinarbete: dataextraktion, assistenter och agenter med människor i loopen.",
      items: [
        "LLM-funktioner",
        "Agenter & arbetsflöden",
        "Utvärdering",
        "Integrationer",
      ],
    },
    {
      title: "Löpande samarbete",
      description:
        "Ett litet, erfaret team som ansluter till ert – levererar, coachar och håller produkten i rörelse.",
      items: ["Inbäddat team", "Produktstrategi", "Kodgranskning", "Support"],
    },
  ],

  process: [
    {
      title: "Säg hej",
      duration: "Vecka 0",
      description:
        "Ett 30 minuters samtal för att förstå problemet, människorna och begränsningarna. Du får en ärlig bedömning, även om den är ”ni behöver inte oss”.",
      deliverables: [
        "Introsamtal",
        "Ärlig första bedömning",
        "Grov uppskattning",
      ],
    },
    {
      title: "Forma",
      duration: "1–2 veckor",
      description:
        "Vi går på djupet i användare, data och befintliga system och kommer sedan överens om omfattning, plan och ett fast pris för första versionen.",
      deliverables: [
        "Research & workshops",
        "Omfattning & roadmap",
        "Offert till fast pris",
      ],
    },
    {
      title: "Bygga",
      duration: "6–12 veckor",
      description:
        "Demos av fungerande mjukvara varje vecka, inga bildspel. Du ser framstegen, ger feedback och kan byta kurs tidigt.",
      deliverables: [
        "Demo varje vecka",
        "Gemensam kanal",
        "Staging från vecka ett",
      ],
    },
    {
      title: "Lansera & växa",
      duration: "Löpande",
      description:
        "Vi lanserar, mäter och lämnar över ren kod och dokumentation – eller stannar kvar som ert produktteam.",
      deliverables: [
        "Lansering & övervakning",
        "Dokumentation & överlämning",
        "Valfritt löpande avtal",
      ],
    },
  ],

  principles: [
    {
      title: "Små med flit",
      description:
        "Bara erfarna människor. De du träffar är de som gör jobbet.",
    },
    {
      title: "Mjukvara, inte bildspel",
      description:
        "Vi visar fungerande versioner varje vecka. Besluten fattas på riktiga saker.",
    },
    {
      title: "Byggt för att lämnas över",
      description:
        "Läsbar kod, nedskrivna beslut och ingen inlåsning. Allt är ditt.",
    },
    {
      title: "Vi bygger egna också",
      description:
        "Att driva egna produkter håller oss ärliga om vad som krävs för att lansera och underhålla.",
    },
  ],

  faq: [
    {
      question: "Vad kostar ett typiskt projekt?",
      answer:
        "Mindre projekt, som en webbplats, en prototyp eller en automation, börjar på cirka 8 000 €. De flesta första produktversioner landar mellan 25 000 och 80 000 €. Efter en kort formningsfas kommer vi överens om ett fast pris, så det blir inga överraskningar.",
    },
    {
      question: "Hur snabbt kan ni börja?",
      answer:
        "Oftast inom två till fyra veckor. Vi tar bara några projekt åt gången så att vart och ett får vår fulla uppmärksamhet.",
    },
    {
      question: "Jobbar ni med startups i tidig fas?",
      answer:
        "Ja. Vi hjälper gärna grundare från idé till en första version som riktiga användare kan betala för – och vi är ärliga om vad som ska byggas först.",
    },
    {
      question: "Vem äger koden?",
      answer:
        "Du gör det, från dag ett. Allt ligger i dina repon och konton, dokumenterat så väl att ditt eget team kan ta över.",
    },
  ],

  products: {
    "hej-forms": {
      tagline: "Formulär som känns som ett samtal.",
      description:
        "Hostade formulär med en inbäddning på 4 kB, smarta standardval och svar som hamnar direkt i dina verktyg.",
    },
    standup: {
      tagline: "Asynkrona avstämningar för små team.",
      description:
        "En daglig anteckning på två minuter i stället för ett möte på en kvart. Sammanfattningarna landar i Slack varje morgon.",
    },
    ledgerline: {
      tagline: "Fakturaextraktion som API.",
      description:
        "Motorn bakom vårt redovisningsarbete, paketerad för utvecklare. Skicka en PDF, få ren JSON tillbaka.",
    },
  },

  projects: {
    "northwind-fleet": {
      title: "En flottpanel som trafikledarna faktiskt håller öppen",
      summary: "Sex kalkylark ersatta av en livevy över 1 400 lastbilar.",
      services: ["Produktdesign", "Webbapp", "Data"],
      challenge:
        "Trafikledarna jonglerade sex kalkylark och en telefon för att veta var lastbilarna var. Förseningar upptäcktes timmar efteråt, och vid varje skiftbyte gick sammanhang förlorat.",
      approach:
        "Vi satt två veckor bredvid trafikledningen innan vi ritade en enda skärm. Resultatet är en tät webbapp byggd för tangentbordet, med en livekarta, en kö för avvikelser och skiftanteckningar som följer varje last.",
      outcome:
        "Panelen rullades ut till alla regionala nav på elva veckor. Nu är den den första fliken trafikledarna öppnar på morgonen och den sista de stänger.",
      results: [
        { value: "−38 %", label: "Tid att lösa en försening" },
        { from: "6", value: "1", label: "Verktyg per trafikledare" },
        { value: "11 v.", label: "Från kickoff till utrullning" },
      ],
    },
    "fika-booking": {
      title: "Bokning som känns som att sms:a en vän",
      summary:
        "En lugn app för iOS och Android för en kedja med 40 fysioterapikliniker.",
      services: ["Mobilapp", "Designsystem", "Backend"],
      challenge:
        "Patienterna föll bort mitt i bokningen. Det gamla flödet bad om tolv fält innan det visade en enda ledig tid.",
      approach:
        "Vi vände på flödet: tider först, uppgifter sedan. En gemensam React Native-kodbas och ett litet designsystem låter klinikens eget team fortsätta leverera efter överlämningen.",
      outcome:
        "Antalet slutförda bokningar steg kraftigt den första månaden, och supportsamtalen om bokningar ungefär halverades.",
      results: [
        { value: "+52 %", label: "Slutförda bokningar" },
        { value: "4,8", label: "Betyg i App Store" },
        { value: "−47 %", label: "Supportsamtal om bokningar" },
      ],
    },
    "ledger-assistant": {
      title: "En AI-assistent som läser fakturor så att revisorerna slipper",
      summary:
        "Extraktion, matchning och granskning av 200 000 fakturor i månaden.",
      services: ["AI & automation", "Produktdesign", "Integrationer"],
      challenge:
        "Revisorerna ägnade större delen av veckan åt att kopiera siffror från PDF:er till en huvudbok och sedan kontrollera varandras arbete.",
      approach:
        "Vi byggde en extraktionspipeline där mänsklig granskning fanns med från dag ett: varje förslag visar sin källa, sin säkerhet och kan godkännas med en tangent.",
      outcome:
        "Granskarna godkänner nu i stället för att skriva. Teamet hanterar dubbla volymen utan nyanställningar.",
      results: [
        { value: "2×", label: "Fakturor per revisor" },
        { value: "96 %", label: "Fält godkända som de är" },
        { value: "< 3 s", label: "Per dokument" },
      ],
    },
    "hej-forms": {
      title: "Hej Forms — formulär som känns som ett samtal",
      summary:
        "Vår egen produkt, byggd av mönstren vi gång på gång byggde om åt kunder.",
      services: ["Produkt", "Design", "Utveckling"],
      challenge:
        "Nästan varje kundprojekt behövde samma sak: ett formulär som inte känns som byråkrati. Vi byggde det från grunden varje gång.",
      approach:
        "Vi lyfte ut det som fungerade till en hostad produkt med en liten inbäddning, vettiga standardval och en byggare som icke-designer inte kan göra ful.",
      outcome:
        "Hej Forms är nu i öppen beta och tar emot förfrågningar åt flera av våra kunder.",
      results: [
        { value: "Beta", label: "Status" },
        { value: "4 kB", label: "Inbäddningens storlek" },
        { value: "12", label: "Team ombord" },
      ],
    },
  },
};
