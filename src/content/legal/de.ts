import type { LegalDocs } from "./types";

// Entwurf — vor dem Launch juristisch prüfen lassen. Entspricht der englischen Fassung in en.ts.
// Rechtstexte sind hier bewusst in der Sie-Form gehalten, anders als der übrige Website-Text.

export const de: LegalDocs = {
  privacy: {
    title: "Unser *Datenschutz.*",
    description:
      "Wie Hej Studio auf dieser Website mit personenbezogenen Daten umgeht.",
    intro:
      "Wir erheben so wenig wie möglich. Diese Website verwendet kein Tracking, keine Analyse-Tools und keine Werbung. Die einzigen personenbezogenen Daten, die wir erhalten, sind die, die Sie uns über das Kontaktformular oder per E-Mail senden.",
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
          "Wenn Sie uns über das Kontaktformular eine Anfrage senden, erhalten wir die Angaben, die Sie eintragen: Name, E-Mail-Adresse, Unternehmen (falls angegeben), die gewählten Leistungen, Budget und Zeitrahmen sowie Ihre Nachricht.",
          "Wir verwenden sie nur, um Ihnen zu antworten, ein Angebot zu erstellen und – falls wir zusammenarbeiten – das Projekt umzusetzen. Rechtsgrundlage sind vorvertragliche Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. b DSGVO) und unser berechtigtes Interesse, Anfragen zu beantworten (Art. 6 Abs. 1 lit. f DSGVO).",
          "Dasselbe gilt, wenn Sie uns direkt per E-Mail schreiben.",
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
        id: "cookies",
        heading: "Cookies und lokaler Speicher",
        blocks: [
          "Diese Website verwendet keine Cookies.",
          "Wenn Sie eine Sprache wählen, den Hinweis zum Sprachwechsel oder den Hinweis zu Cookies schließen, merkt sich Ihr Browser diese Wahl im lokalen Speicher. Ebenso merkt er sich, dass Sie unsere Eröffnungsanimation schon gesehen haben, damit sie nur beim ersten Besuch läuft. Das bleibt auf Ihrem Gerät, wird nie an uns übertragen und kann jederzeit in den Browsereinstellungen gelöscht werden.",
          "Unsere Schriften werden von unserer eigenen Domain geladen, sodass beim Aufruf einer Seite keine Verbindung zu Google oder anderen Dritten entsteht.",
        ],
      },
      {
        heading: "Wer Ihre Daten noch sieht",
        blocks: [
          "Wir geben personenbezogene Daten nur an Dienstleister weiter, die uns beim Betrieb der Website und des Studios helfen, und nur soweit sie diese benötigen:",
          {
            list: [
              "unseren Hosting-Anbieter, der die Website bereitstellt;",
              "unseren E-Mail-Anbieter, der Anfragen aus dem Kontaktformular und unsere Antworten zustellt.",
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
          "Ändert sich, was wir mit Daten tun – zum Beispiel, wenn wir ein Analyse-Tool einführen –, aktualisieren wir diese Seite und das Datum oben, bevor die Änderung wirksam wird.",
        ],
      },
    ],
  },

  terms: {
    title: "Unsere *Bedingungen.*",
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
          "Wir verlinken auf andere Websites, etwa auf die Websites unserer Kunden und unsere Social-Media-Profile. Für deren Inhalte und Datenschutz sind wir nicht verantwortlich.",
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
