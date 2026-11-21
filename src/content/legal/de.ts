import type { LegalDocs } from "./types";

// Entwurf — vor dem Launch juristisch prüfen lassen. Entspricht der englischen Fassung in en.ts.
// Rechtstexte sind hier bewusst in der Sie-Form gehalten, anders als der übrige Website-Text.

export const de: LegalDocs = {
  privacy: {
    title: "Datenschutzerklärung",
    description:
      "Wie Hej Studio auf dieser Website mit personenbezogenen Daten umgeht.",
    intro:
      "Wir erheben so wenig wie möglich und zeigen keine Werbung. Google Analytics läuft nur, wenn Sie zustimmen; andernfalls erhalten wir nur die personenbezogenen Daten, die Sie uns per E-Mail senden.",
    sections: [
      {
        heading: "Wer wir sind",
        blocks: [
          "Hej Studio ist der Handelsname von {company}, Einzelunternehmer, eingetragen im tschechischen Gewerberegister, Identifikationsnummer (IČ) {companyId}, Geschäftsanschrift {address}, Tschechien („Hej Studio“, „wir“). Wir betreiben diese Website ({site}) und sind Verantwortliche für die hier beschriebenen personenbezogenen Daten.",
          "Bei allen Fragen zu Ihren Daten schreiben Sie uns an {email}.",
        ],
      },
      {
        heading: "Was wir erheben und warum",
        blocks: [
          "Wenn Sie uns eine E-Mail schreiben, erhalten wir Ihre E-Mail-Adresse, Ihren Namen, falls Sie ihn angeben, und alles, was Sie schreiben.",
          "Wir verwenden sie nur, um Ihnen zu antworten, ein Angebot zu erstellen und – falls wir zusammenarbeiten – das Projekt umzusetzen. Rechtsgrundlage sind vorvertragliche Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. b DSGVO) und unser berechtigtes Interesse, Anfragen zu beantworten (Art. 6 Abs. 1 lit. f DSGVO).",
          "Wir verwenden Ihre Daten nie für Newsletter oder Marketing und verkaufen sie nie.",
        ],
      },
      {
        heading: "Server-Logs",
        blocks: [
          "Wie bei jeder Website zeichnen die Server, die diese Seite ausliefern, zu jeder Anfrage kurzzeitig technische Daten auf, etwa Ihre IP-Adresse, die aufgerufene Seite, die Uhrzeit und den Browsertyp. Unser Hosting-Anbieter nutzt diese Logs, um die Website sicher und funktionsfähig zu halten, auf Grundlage unseres berechtigten Interesses (Art. 6 Abs. 1 lit. f DSGVO). Sie werden nicht zu Ihrer Identifizierung verwendet und nach kurzer Zeit gelöscht.",
        ],
      },
      {
        id: "analytics",
        heading: "Analyse",
        blocks: [
          "Wenn Sie im Cookie-Banner auf „Akzeptieren“ klicken, nutzen wir Google Analytics 4 der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland, um zu verstehen, wie die Website genutzt wird: welche Seiten aufgerufen werden, wie Besucher uns gefunden haben und welches Gerät und welchen Browser sie verwenden. Das hilft uns, die Website zu verbessern.",
          "Google Analytics setzt Cookies (_ga und _ga_…) mit einer zufälligen Kennung, die nach spätestens zwei Jahren ablaufen. IP-Adressen werden weder protokolliert noch gespeichert. Wir bewahren die erhobenen Daten höchstens 14 Monate auf, Google-Signale und Werbefunktionen sind deaktiviert, und wir nutzen die Daten nicht, um Sie zu identifizieren.",
          "Google kann die Daten in den Vereinigten Staaten verarbeiten. Google LLC ist unter dem EU-US Data Privacy Framework zertifiziert, sodass die Übermittlung durch den Angemessenheitsbeschluss der Europäischen Kommission abgedeckt ist.",
          "Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und § 89 Abs. 3 des tschechischen Gesetzes über elektronische Kommunikation). Ohne sie wird Google Analytics gar nicht geladen. Sie können Ihre Wahl jederzeit unter „Cookie-Einstellungen“ unten auf jeder Seite ändern; der Widerruf berührt nicht die Verarbeitung, die vorher stattgefunden hat.",
        ],
      },
      {
        id: "cookies",
        heading: "Cookies und lokaler Speicher",
        blocks: [
          "Diese Website setzt Cookies nur, wenn Sie der Analyse zustimmen (siehe „Analyse“ oben). Ohne Ihre Einwilligung setzt sie keine.",
          "Ihre Auswahl – die gewählte Sprache, ein geschlossener Sprachvorschlag und Ihre Antwort im Cookie-Banner – wird im lokalen Speicher Ihres Browsers gespeichert. Sie bleibt auf Ihrem Gerät, wird nie an uns gesendet und kann jederzeit in den Browsereinstellungen gelöscht werden.",
          "Unsere Schriften werden von unserer eigenen Domain geladen, sodass beim Aufruf einer Seite keine Verbindung zu Google oder anderen Dritten entsteht.",
        ],
      },
      {
        heading: "Wer Ihre Daten noch sieht",
        blocks: [
          "Wir geben personenbezogene Daten nur an Dienstleister weiter, die uns beim Betrieb der Website und des Studios helfen, und nur soweit sie diese benötigen:",
          {
            list: [
              "unser Hosting-Anbieter, der die Website bereitstellt;",
              "unser E-Mail-Anbieter, der unsere E-Mails zustellt;",
              "Google für die Analyse, nur wenn Sie zustimmen.",
            ],
          },
          "Sie verarbeiten die Daten in unserem Auftrag auf Grundlage von Auftragsverarbeitungsverträgen. Verarbeitet ein Anbieter Daten außerhalb des Europäischen Wirtschaftsraums, stützen wir uns auf einen Angemessenheitsbeschluss der Europäischen Kommission oder auf Standardvertragsklauseln.",
        ],
      },
      {
        heading: "Wie lange wir Daten speichern",
        blocks: [
          "Anfragen, aus denen kein Projekt entsteht, löschen wir innerhalb von 24 Monaten nach dem letzten Kontakt.",
          "Wenn wir zusammenarbeiten, bewahren wir die Projektkorrespondenz so lange auf, wie der Vertrag es erfordert, und Rechnungen und Buchhaltungsunterlagen so lange, wie es das tschechische Recht vorschreibt (derzeit bis zu 10 Jahre).",
        ],
      },
      {
        heading: "Ihre Rechte",
        blocks: [
          "Nach der DSGVO haben Sie das Recht auf:",
          {
            list: [
              "Auskunft über die personenbezogenen Daten, die wir über Sie gespeichert haben;",
              "Berichtigung oder Löschung dieser Daten;",
              "Einschränkung der Verarbeitung oder Widerspruch dagegen;",
              "Datenübertragbarkeit.",
            ],
          },
          "Um diese Rechte auszuüben, schreiben Sie an {email}. Wir antworten innerhalb eines Monats.",
          "Sie können sich außerdem bei der tschechischen Datenschutzbehörde, dem Úřad pro ochranu osobních údajů (www.uoou.gov.cz), oder bei der Aufsichtsbehörde in Ihrem Land beschweren.",
        ],
      },
      {
        heading: "Änderungen dieser Erklärung",
        blocks: [
          "Wenn sich ändert, was wir mit Daten tun, aktualisieren wir diese Seite und das Datum oben, bevor die Änderung wirksam wird.",
        ],
      },
    ],
  },
  terms: {
    title: "Nutzungsbedingungen",
    description: "Die Bedingungen für die Nutzung der Website von Hej Studio.",
    intro:
      "Diese Bedingungen regeln die Nutzung dieser Website. Sie gelten nicht für Projekte, die wir für Kunden umsetzen – diese werden immer in einem separaten schriftlichen Vertrag vereinbart.",
    sections: [
      {
        heading: "Wer wir sind",
        blocks: [
          "Diese Website ({site}) wird betrieben von {company}, handelnd als Hej Studio, Einzelunternehmer, eingetragen im tschechischen Gewerberegister, Identifikationsnummer (IČ) {companyId}, Geschäftsanschrift {address}, Tschechien. Wir sind nicht umsatzsteuerpflichtig registriert. Sie erreichen uns unter {email}.",
        ],
      },
      {
        heading: "Nutzung der Website",
        blocks: [
          "Sie können die Website gern besuchen, auf sie verlinken und sie teilen. Bitte versuchen Sie nicht, sie zu stören, sich unbefugt Zugang zu verschaffen oder sie für rechtswidrige Zwecke zu nutzen.",
        ],
      },
      {
        heading: "Inhalte und Marken",
        blocks: [
          "Sofern nicht anders angegeben, gehören die Texte, das Design, der Code, die Bilder sowie der Name und das Logo von Hej Studio auf dieser Website uns. Namen und Logos von Kunden gehören ihren Inhabern und werden mit deren Erlaubnis gezeigt.",
          "Kurze Auszüge dürfen Sie mit einem Link zu uns zitieren. Für alles Weitere fragen Sie uns bitte vorher.",
        ],
      },
      {
        heading: "Information, kein Angebot",
        blocks: [
          "Alles auf dieser Website, einschließlich genannter Preise und Zeiträume, ist allgemeine Information und kein verbindliches Angebot. Ein Projekt beginnt erst, wenn wir beide einen schriftlichen Vertrag unterzeichnen, der Umfang, Preis und Bedingungen festlegt.",
        ],
      },
      {
        heading: "Links zu anderen Websites",
        blocks: [
          "Wir verlinken auf andere Websites, etwa auf unsere Produkte, Kunden und Social-Media-Profile. Für deren Inhalte und Datenschutz sind wir nicht verantwortlich.",
        ],
      },
      {
        heading: "Haftung",
        blocks: [
          "Wir achten darauf, dass die Website korrekt und erreichbar ist, können aber nicht garantieren, dass sie immer fehlerfrei oder online ist. Soweit gesetzlich zulässig, haften wir nicht für Schäden, die aus der Nutzung der Website oder dem Vertrauen auf ihre Inhalte entstehen.",
          "Nichts in diesen Bedingungen beschränkt eine Haftung, die gesetzlich nicht beschränkt werden kann, oder Ihre Rechte als Verbraucher.",
        ],
      },
      {
        heading: "Änderungen",
        blocks: [
          "Wir können diese Bedingungen von Zeit zu Zeit aktualisieren. Das Datum oben zeigt, wann sie zuletzt geändert wurden.",
        ],
      },
      {
        heading: "Anwendbares Recht",
        blocks: [
          "Diese Bedingungen unterliegen dem Recht der Tschechischen Republik, zuständig sind die tschechischen Gerichte. Als Verbraucher behalten Sie zusätzlich den Schutz der zwingenden Vorschriften des Landes, in dem Sie leben.",
        ],
      },
    ],
  },
};
