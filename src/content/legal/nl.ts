import type { LegalDocs } from "./types";

// Dutch translation of en.ts. Draft — have a lawyer review before launch; en.ts is the source.

export const nl: LegalDocs = {
  privacy: {
    title: "Privacybeleid",
    description: "Hoe Hej Studio omgaat met persoonsgegevens op deze website.",
    intro:
      "We verzamelen zo weinig mogelijk en tonen geen advertenties. Google Analytics draait alleen als je daarmee instemt; anders ontvangen we alleen de persoonsgegevens die je ons per e-mail stuurt.",
    sections: [
      {
        heading: "Wie we zijn",
        blocks: [
          "Hej Studio is de handelsnaam van {company}, eenmanszaak ingeschreven in het Tsjechische handelsregister, bedrijfsnummer (IČ) {companyId}, vestigingsadres {address}, Tsjechië (“Hej Studio”, “wij”). Wij beheren deze website ({site}) en zijn de verwerkingsverantwoordelijke voor de persoonsgegevens die hier worden beschreven.",
          "Voor alles over je gegevens kun je mailen naar {email}.",
        ],
      },
      {
        heading: "Wat we verzamelen, en waarom",
        blocks: [
          "Als je ons mailt, ontvangen we je e-mailadres, je naam als je die vermeldt, en wat je schrijft.",
          "We gebruiken ze alleen om je te antwoorden, een voorstel te maken en, als we gaan samenwerken, het project uit te voeren. De grondslag is het nemen van maatregelen op jouw verzoek voordat een overeenkomst wordt gesloten (art. 6 lid 1 sub b AVG) en ons gerechtvaardigd belang bij het beantwoorden van aanvragen (art. 6 lid 1 sub f AVG).",
          "We gebruiken je gegevens nooit voor nieuwsbrieven of marketing, en we verkopen ze nooit.",
        ],
      },
      {
        heading: "Serverlogs",
        blocks: [
          "Zoals bij elke website leggen de servers die deze site leveren bij elk verzoek kort technische gegevens vast, zoals je IP-adres, de opgevraagde pagina, het tijdstip en je type browser. Onze hostingprovider gebruikt deze logs om de site veilig en online te houden, op basis van ons gerechtvaardigd belang (art. 6 lid 1 sub f AVG). Ze worden niet gebruikt om je te identificeren en worden na korte tijd verwijderd.",
        ],
      },
      {
        id: "analytics",
        heading: "Analyse",
        blocks: [
          "Als je in de cookiemelding op ‘Accepteren’ klikt, gebruiken we Google Analytics 4 van Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ierland, om te begrijpen hoe de site wordt gebruikt: welke pagina’s worden bezocht, hoe bezoekers ons vonden en welk soort apparaat en browser ze gebruiken. Zo kunnen we de site verbeteren.",
          "Google Analytics plaatst cookies (_ga en _ga_…) met een willekeurige ID die na hoogstens twee jaar verlopen. IP-adressen worden niet gelogd of opgeslagen. We bewaren de verzamelde gegevens hoogstens 14 maanden, Google-signalen en advertentiefuncties staan uit, en we gebruiken de gegevens niet om je te identificeren.",
          "Google kan de gegevens in de Verenigde Staten verwerken. Google LLC is gecertificeerd onder het EU-VS Data Privacy Framework, zodat de doorgifte valt onder het adequaatheidsbesluit van de Europese Commissie.",
          "De rechtsgrond is je toestemming (art. 6, lid 1, onder a AVG en § 89(3) van de Tsjechische wet op de elektronische communicatie). Zonder toestemming wordt Google Analytics helemaal niet geladen. Je kunt je keuze altijd wijzigen via ‘Cookie-instellingen’ onderaan elke pagina; intrekken heeft geen invloed op verwerking die daarvoor plaatsvond.",
        ],
      },
      {
        id: "cookies",
        heading: "Cookies en lokale opslag",
        blocks: [
          "Deze site plaatst alleen cookies als je instemt met analyse (zie ‘Analyse’ hierboven). Zonder je toestemming plaatst hij er geen.",
          "Je keuzes – de taal die je kiest, een weggeklikte taalsuggestie en je antwoord in de cookiemelding – worden onthouden in de lokale opslag van je browser. Ze blijven op je apparaat, worden nooit naar ons gestuurd en je kunt ze altijd wissen in je browserinstellingen.",
          "Onze lettertypen worden vanaf ons eigen domein geladen, dus bij het laden van een pagina wordt geen contact gemaakt met Google of een andere derde partij.",
        ],
      },
      {
        heading: "Wie je gegevens nog meer ziet",
        blocks: [
          "We delen persoonsgegevens alleen met dienstverleners die ons helpen de site en onze studio te runnen, en alleen voor zover zij ze nodig hebben:",
          {
            list: [
              "onze hostingprovider, die de website levert;",
              "onze e-mailprovider, die onze e-mail bezorgt;",
              "Google, voor analyse, alleen als je daarmee instemt.",
            ],
          },
          "Zij verwerken gegevens namens ons onder verwerkersovereenkomsten. Als een dienstverlener gegevens buiten de Europese Economische Ruimte verwerkt, baseren we ons op een adequaatheidsbesluit van de Europese Commissie of op modelcontractbepalingen.",
        ],
      },
      {
        heading: "Hoe lang we ze bewaren",
        blocks: [
          "Aanvragen die niet tot een project leiden, verwijderen we binnen 24 maanden na ons laatste contact.",
          "Als we samenwerken, bewaren we projectcorrespondentie zo lang als de overeenkomst vereist, en facturen en boekhouding zo lang als de Tsjechische wet vereist (momenteel tot 10 jaar).",
        ],
      },
      {
        heading: "Je rechten",
        blocks: [
          "Onder de AVG heb je het recht om:",
          {
            list: [
              "de persoonsgegevens in te zien die we over je hebben;",
              "ze te laten corrigeren of verwijderen;",
              "de verwerking te laten beperken of er bezwaar tegen te maken;",
              "ze in een overdraagbaar formaat te ontvangen.",
            ],
          },
          "Wil je een van deze rechten gebruiken, mail dan naar {email}. We reageren binnen een maand.",
          "Je kunt ook een klacht indienen bij de Tsjechische toezichthouder, de Úřad pro ochranu osobních údajů (www.uoou.gov.cz), of bij de toezichthouder in je eigen land, in Nederland de Autoriteit Persoonsgegevens (www.autoriteitpersoonsgegevens.nl).",
        ],
      },
      {
        heading: "Wijzigingen in dit beleid",
        blocks: [
          "Als er verandert wat we met gegevens doen, werken we deze pagina en de datum hierboven bij voordat de wijziging ingaat.",
        ],
      },
    ],
  },
  terms: {
    title: "Gebruiksvoorwaarden",
    description:
      "De voorwaarden voor het gebruik van de website van Hej Studio.",
    intro:
      "Deze voorwaarden gaan over je gebruik van deze website. Ze gelden niet voor projecten die we voor klanten doen; die leggen we altijd vast in een aparte schriftelijke overeenkomst.",
    sections: [
      {
        heading: "Wie we zijn",
        blocks: [
          "Deze website ({site}) wordt beheerd door {company}, handelend onder de naam Hej Studio, eenmanszaak ingeschreven in het Tsjechische handelsregister, bedrijfsnummer (IČ) {companyId}, vestigingsadres {address}, Tsjechië. We zijn niet btw-plichtig. Je bereikt ons via {email}.",
        ],
      },
      {
        heading: "Gebruik van de site",
        blocks: [
          "Je mag de site gerust bekijken, ernaar linken en hem delen. Probeer hem niet te verstoren, er zonder toestemming toegang toe te krijgen of hem voor iets onwettigs te gebruiken.",
        ],
      },
      {
        heading: "Inhoud en merken",
        blocks: [
          "Tenzij anders vermeld zijn de teksten, het ontwerp, de code, de afbeeldingen en de naam en het logo van Hej Studio op deze site van ons. Namen en logo's van klanten zijn van hun eigenaars en worden met toestemming getoond.",
          "Je mag korte fragmenten citeren met een link terug. Voor al het andere: vraag het ons eerst.",
        ],
      },
      {
        heading: "Informatie, geen aanbod",
        blocks: [
          "Alles op deze site, inclusief de genoemde prijzen en planningen, is algemene informatie en geen bindend aanbod. Een project begint pas als we allebei een schriftelijke overeenkomst hebben ondertekend, waarin dan de scope, prijs en voorwaarden staan.",
        ],
      },
      {
        heading: "Links naar andere sites",
        blocks: [
          "We linken naar andere websites, zoals onze producten, klanten en sociale profielen. We zijn niet verantwoordelijk voor hun inhoud of hun privacybeleid.",
        ],
      },
      {
        heading: "Aansprakelijkheid",
        blocks: [
          "We doen ons best om de site juist en beschikbaar te houden, maar we kunnen niet garanderen dat hij altijd foutloos of online is. Voor zover de wet dat toestaat, zijn we niet aansprakelijk voor verliezen die voortkomen uit het gebruik van de site of uit het vertrouwen op de inhoud ervan.",
          "Niets in deze voorwaarden beperkt aansprakelijkheid die volgens de wet niet kan worden beperkt, of je rechten als consument.",
        ],
      },
      {
        heading: "Wijzigingen",
        blocks: [
          "We kunnen deze voorwaarden af en toe bijwerken. De datum hierboven laat zien wanneer ze voor het laatst zijn gewijzigd.",
        ],
      },
      {
        heading: "Toepasselijk recht",
        blocks: [
          "Op deze voorwaarden is Tsjechisch recht van toepassing, en geschillen worden voorgelegd aan de Tsjechische rechter. Ben je consument, dan behoud je ook de bescherming van het dwingende recht van het land waar je woont.",
        ],
      },
    ],
  },
};
