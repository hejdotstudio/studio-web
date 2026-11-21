import type { LegalDocs } from "./types";

// Swedish translation of en.ts. Draft — have a lawyer review before launch; en.ts is the source.

export const sv: LegalDocs = {
  privacy: {
    title: "Integritetspolicy",
    description:
      "Så hanterar Hej Studio personuppgifter på den här webbplatsen.",
    intro:
      "Vi samlar in så lite som möjligt och visar ingen reklam. Google Analytics körs bara om du godkänner det; annars får vi bara de personuppgifter du skickar till oss via e-post.",
    sections: [
      {
        heading: "Vilka vi är",
        blocks: [
          "Hej Studio är firmanamnet för {company}, enskild näringsidkare registrerad i det tjeckiska näringsregistret, organisationsnummer (IČ) {companyId}, verksamhetsadress {address}, Tjeckien (”Hej Studio”, ”vi”). Vi driver den här webbplatsen ({site}) och är personuppgiftsansvariga för de personuppgifter som beskrivs här.",
          "För frågor om dina uppgifter, skriv till {email}.",
        ],
      },
      {
        heading: "Vad vi samlar in och varför",
        blocks: [
          "När du mejlar oss får vi din e-postadress, ditt namn om du anger det, och det du skriver.",
          "Vi använder dem bara för att svara dig, ta fram ett förslag och, om vi börjar samarbeta, genomföra projektet. Den rättsliga grunden är åtgärder på din begäran innan ett avtal ingås (art. 6.1 b i dataskyddsförordningen, GDPR) och vårt berättigade intresse av att besvara förfrågningar (art. 6.1 f GDPR).",
          "Vi använder aldrig dina uppgifter för nyhetsbrev eller marknadsföring, och vi säljer dem aldrig.",
        ],
      },
      {
        heading: "Serverloggar",
        blocks: [
          "Som på alla webbplatser registrerar servrarna som levererar den här webbplatsen kortvarigt tekniska uppgifter för varje förfrågan, till exempel din IP-adress, den begärda sidan, tidpunkten och din webbläsartyp. Vår hostingleverantör använder loggarna för att hålla webbplatsen säker och i drift, med stöd av vårt berättigade intresse (art. 6.1 f GDPR). De används inte för att identifiera dig och raderas efter en kort tid.",
        ],
      },
      {
        id: "analytics",
        heading: "Analys",
        blocks: [
          "Om du klickar på ”Godkänn” i cookie-rutan använder vi Google Analytics 4 från Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland, för att förstå hur webbplatsen används: vilka sidor som besöks, hur besökare hittade oss och vilken typ av enhet och webbläsare de använder. Det hjälper oss att förbättra webbplatsen.",
          "Google Analytics sätter cookies (_ga och _ga_…) med en slumpmässig identifierare som upphör efter högst två år. IP-adresser loggas eller lagras inte. Vi sparar insamlade uppgifter i högst 14 månader, Google-signaler och annonsfunktioner är avstängda, och vi använder inte uppgifterna för att identifiera dig.",
          "Google kan behandla uppgifterna i USA. Google LLC är certifierat enligt EU–US Data Privacy Framework, så överföringen omfattas av Europeiska kommissionens beslut om adekvat skyddsnivå.",
          "Den rättsliga grunden är ditt samtycke (art. 6.1 a GDPR och § 89(3) i den tjeckiska lagen om elektronisk kommunikation). Utan det laddas Google Analytics inte alls. Du kan ändra ditt val när som helst under ”Cookie-inställningar” längst ned på varje sida; att återkalla samtycket påverkar inte behandling som skett innan.",
        ],
      },
      {
        id: "cookies",
        heading: "Cookies och lokal lagring",
        blocks: [
          "Den här webbplatsen sätter cookies bara om du godkänner analys (se ”Analys” ovan). Utan ditt samtycke sätter den inga.",
          "Dina val – språket du väljer, ett avfärdat språkförslag och ditt svar i cookie-rutan – sparas i webbläsarens lokala lagring. De stannar på din enhet, skickas aldrig till oss och du kan rensa dem när som helst i webbläsarens inställningar.",
          "Våra typsnitt levereras från vår egen domän, så när en sida laddas kontaktas varken Google eller någon annan tredje part.",
        ],
      },
      {
        heading: "Vem mer som ser dina uppgifter",
        blocks: [
          "Vi delar personuppgifter bara med leverantörer som hjälper oss att driva webbplatsen och vår studio, och bara i den mån de behöver dem:",
          {
            list: [
              "vår webbhotellsleverantör, som levererar webbplatsen;",
              "vår e-postleverantör, som levererar vår e-post;",
              "Google, för analys, bara om du godkänner det.",
            ],
          },
          "De behandlar uppgifterna för vår räkning enligt personuppgiftsbiträdesavtal. Om en leverantör behandlar uppgifter utanför Europeiska ekonomiska samarbetsområdet stödjer vi oss på ett beslut om adekvat skyddsnivå från Europeiska kommissionen eller på standardavtalsklausuler.",
        ],
      },
      {
        heading: "Hur länge vi sparar dem",
        blocks: [
          "Förfrågningar som inte leder till ett projekt raderas inom 24 månader efter vår senaste kontakt.",
          "Om vi samarbetar sparar vi projektkorrespondens så länge avtalet kräver det, och fakturor och bokföringsunderlag så länge tjeckisk lag kräver det (för närvarande upp till 10 år).",
        ],
      },
      {
        heading: "Dina rättigheter",
        blocks: [
          "Enligt GDPR har du rätt att:",
          {
            list: [
              "få tillgång till de personuppgifter vi har om dig;",
              "få dem rättade eller raderade;",
              "begränsa eller invända mot hur vi behandlar dem;",
              "få ut dem i ett portabelt format.",
            ],
          },
          "För att använda någon av dessa rättigheter, skriv till {email}. Vi svarar inom en månad.",
          "Du kan också lämna in ett klagomål till den tjeckiska dataskyddsmyndigheten, Úřad pro ochranu osobních údajů (www.uoou.gov.cz), eller till myndigheten i ditt eget land, i Sverige Integritetsskyddsmyndigheten (www.imy.se).",
        ],
      },
      {
        heading: "Ändringar i den här policyn",
        blocks: [
          "Om det vi gör med uppgifter ändras uppdaterar vi den här sidan och datumet ovan innan ändringen börjar gälla.",
        ],
      },
    ],
  },
  terms: {
    title: "Användarvillkor",
    description: "Villkoren för att använda Hej Studios webbplats.",
    intro:
      "De här villkoren gäller din användning av den här webbplatsen. De gäller inte projekt vi gör för kunder; dem kommer vi alltid överens om i ett separat skriftligt avtal.",
    sections: [
      {
        heading: "Vilka vi är",
        blocks: [
          "Den här webbplatsen ({site}) drivs av {company}, verksam under namnet Hej Studio, enskild näringsidkare registrerad i det tjeckiska näringsregistret, organisationsnummer (IČ) {companyId}, verksamhetsadress {address}, Tjeckien. Vi är inte momsregistrerade. Du når oss på {email}.",
        ],
      },
      {
        heading: "Att använda webbplatsen",
        blocks: [
          "Du får gärna surfa på webbplatsen, länka till den och dela den. Försök inte störa den, skaffa obehörig åtkomst till den eller använda den för något olagligt.",
        ],
      },
      {
        heading: "Innehåll och varumärken",
        blocks: [
          "Om inget annat anges tillhör texterna, designen, koden, bilderna samt namnet och logotypen Hej Studio på den här webbplatsen oss. Kunders namn och logotyper tillhör sina ägare och visas med tillstånd.",
          "Du får citera korta utdrag med en länk tillbaka. För allt annat, fråga oss först.",
        ],
      },
      {
        heading: "Information, inte ett erbjudande",
        blocks: [
          "Allt på den här webbplatsen, inklusive de priser och tidsplaner som nämns, är allmän information och inget bindande erbjudande. Ett projekt startar först när vi båda har undertecknat ett skriftligt avtal, som då anger omfattning, pris och villkor.",
        ],
      },
      {
        heading: "Länkar till andra webbplatser",
        blocks: [
          "Vi länkar till andra webbplatser, till exempel våra produkter, kunder och profiler i sociala medier. Vi ansvarar inte för deras innehåll eller hur de hanterar personuppgifter.",
        ],
      },
      {
        heading: "Ansvar",
        blocks: [
          "Vi är noga med att hålla webbplatsen korrekt och tillgänglig, men vi kan inte garantera att den alltid är felfri eller online. I den utsträckning lagen tillåter ansvarar vi inte för förluster som uppstår av att använda webbplatsen eller lita på dess innehåll.",
          "Inget i de här villkoren begränsar ansvar som enligt lag inte kan begränsas, eller dina rättigheter som konsument.",
        ],
      },
      {
        heading: "Ändringar",
        blocks: [
          "Vi kan uppdatera de här villkoren då och då. Datumet ovan visar när de senast ändrades.",
        ],
      },
      {
        heading: "Tillämplig lag",
        blocks: [
          "De här villkoren regleras av tjeckisk lag, och tvister avgörs av tjeckiska domstolar. Om du är konsument behåller du även skyddet i den tvingande lagstiftningen i landet där du bor.",
        ],
      },
    ],
  },
};
