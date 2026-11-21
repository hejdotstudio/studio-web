import type { LegalDocs } from "./types";

// Návrh — před spuštěním nechte zkontrolovat právníkem. Odpovídá anglické verzi v en.ts.

export const cs: LegalDocs = {
  privacy: {
    title: "Ochrana osobních údajů",
    description: "Jak Hej Studio na tomto webu zachází s osobními údaji.",
    intro:
      "Sbíráme co nejméně údajů a nezobrazujeme žádnou reklamu. Google Analytics se spustí, jen pokud s tím souhlasíte; jinak od vás dostáváme jen to, co nám pošlete e-mailem.",
    sections: [
      {
        heading: "Kdo jsme",
        blocks: [
          "Hej Studio je obchodní označení, pod kterým podniká {company}, fyzická osoba zapsaná v živnostenském rejstříku, IČ {companyId}, s místem podnikání {address} („Hej Studio“, „my“). Provozujeme tento web ({site}) a jsme správcem osobních údajů popsaných na této stránce.",
          "S čímkoli, co se týká vašich údajů, nám napište na {email}.",
        ],
      },
      {
        heading: "Co shromažďujeme a proč",
        blocks: [
          "Když nám napíšete e-mail, dostaneme vaši e-mailovou adresu, vaše jméno, pokud ho uvedete, a vše, co napíšete.",
          "Používáme je jen k tomu, abychom vám odpověděli, připravili nabídku a v případě spolupráce realizovali projekt. Právním základem je provedení opatření před uzavřením smlouvy na vaši žádost (čl. 6 odst. 1 písm. b) GDPR) a náš oprávněný zájem odpovídat na poptávky (čl. 6 odst. 1 písm. f) GDPR).",
          "Vaše údaje nikdy nepoužíváme pro newslettery ani marketing a nikdy je neprodáváme.",
        ],
      },
      {
        heading: "Serverové logy",
        blocks: [
          "Jako u každého webu servery, které tento web doručují, krátce zaznamenávají technické údaje o každém požadavku, například vaši IP adresu, požadovanou stránku, čas a typ prohlížeče. Náš poskytovatel hostingu tyto logy používá k zajištění bezpečnosti a provozu webu na základě našeho oprávněného zájmu (čl. 6 odst. 1 písm. f) GDPR). Nepoužívají se k vaší identifikaci a po krátké době se mažou.",
        ],
      },
      {
        id: "analytics",
        heading: "Analytika",
        blocks: [
          "Pokud v liště o cookies kliknete na „Přijmout“, používáme Google Analytics 4 od společnosti Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irsko, abychom věděli, jak se web používá: které stránky lidé navštěvují, jak nás našli a jaké zařízení a prohlížeč používají. Pomáhá nám to web zlepšovat.",
          "Google Analytics ukládá cookies (_ga a _ga_…) s náhodným identifikátorem, které vyprší nejpozději za dva roky. IP adresy nezaznamenává ani neukládá. Shromážděná data uchováváme nejvýše 14 měsíců, signály Google a reklamní funkce máme vypnuté a data nepoužíváme k tomu, abychom vás identifikovali.",
          "Google může data zpracovávat ve Spojených státech. Společnost Google LLC je certifikována v rámci EU–US Data Privacy Framework, takže předání pokrývá rozhodnutí Evropské komise o odpovídající ochraně.",
          "Právním základem je váš souhlas (čl. 6 odst. 1 písm. a) GDPR a § 89 odst. 3 zákona o elektronických komunikacích). Bez něj se Google Analytics vůbec nenačte. Svou volbu můžete kdykoli změnit v „Nastavení cookies“ v patičce každé stránky; odvolání souhlasu nemá vliv na zpracování, které proběhlo před ním.",
        ],
      },
      {
        id: "cookies",
        heading: "Cookies a místní úložiště",
        blocks: [
          "Tento web ukládá cookies, jen pokud souhlasíte s analytikou (viz „Analytika“ výše). Bez vašeho souhlasu neukládá žádné.",
          "Vaše volby — zvolený jazyk, zavřený návrh na změnu jazyka a vaši odpověď v liště o cookies — si pamatuje místní úložiště vašeho prohlížeče. Zůstávají ve vašem zařízení, nikdy se nám neposílají a kdykoli je můžete smazat v nastavení prohlížeče.",
          "Písma načítáme z naší vlastní domény, takže načtení stránky nekontaktuje Google ani žádnou jinou třetí stranu.",
        ],
      },
      {
        heading: "Kdo další má k údajům přístup",
        blocks: [
          "Osobní údaje sdílíme jen s poskytovateli, kteří nám pomáhají provozovat web a studio, a jen v rozsahu, který potřebují:",
          {
            list: [
              "náš poskytovatel hostingu, který web provozuje;",
              "náš poskytovatel e-mailu, který doručuje naši poštu;",
              "Google pro analytiku, a to jen s vaším souhlasem.",
            ],
          },
          "Údaje zpracovávají naším jménem na základě smluv o zpracování osobních údajů. Pokud některý poskytovatel zpracovává údaje mimo Evropský hospodářský prostor, spoléháme na rozhodnutí Evropské komise o odpovídající ochraně nebo na standardní smluvní doložky.",
        ],
      },
      {
        heading: "Jak dlouho údaje uchováváme",
        blocks: [
          "Poptávky, ze kterých nevznikne projekt, mažeme do 24 měsíců od posledního kontaktu.",
          "Pokud spolu spolupracujeme, uchováváme projektovou korespondenci po dobu, kterou vyžaduje smlouva, a faktury a účetní záznamy po dobu, kterou vyžaduje český zákon (v současnosti až 10 let).",
        ],
      },
      {
        heading: "Vaše práva",
        blocks: [
          "Podle GDPR máte právo:",
          {
            list: [
              "na přístup k osobním údajům, které o vás máme;",
              "na jejich opravu nebo výmaz;",
              "na omezení zpracování nebo vznesení námitky proti němu;",
              "na jejich přenositelnost.",
            ],
          },
          "Svá práva můžete uplatnit e-mailem na {email}. Odpovíme do jednoho měsíce.",
          "Stížnost můžete podat také u Úřadu pro ochranu osobních údajů (www.uoou.gov.cz) nebo u dozorového úřadu ve vaší zemi.",
        ],
      },
      {
        heading: "Změny těchto zásad",
        blocks: [
          "Pokud se změní, co s údaji děláme, upravíme tuto stránku a datum výše dříve, než změna začne platit.",
        ],
      },
    ],
  },
  terms: {
    title: "Podmínky užívání",
    description: "Podmínky užívání webu Hej Studio.",
    intro:
      "Tyto podmínky upravují užívání tohoto webu. Nevztahují se na projekty pro klienty — ty vždy sjednáváme samostatnou písemnou smlouvou.",
    sections: [
      {
        heading: "Kdo jsme",
        blocks: [
          "Tento web ({site}) provozuje {company} pod obchodním označením Hej Studio, fyzická osoba zapsaná v živnostenském rejstříku, IČ {companyId}, s místem podnikání {address}. Nejsme plátci DPH. Napsat nám můžete na {email}.",
        ],
      },
      {
        heading: "Užívání webu",
        blocks: [
          "Web si můžete volně prohlížet, odkazovat na něj a sdílet ho. Nesnažte se ho prosím narušit, získat k němu neoprávněný přístup ani ho používat k čemukoli protiprávnímu.",
        ],
      },
      {
        heading: "Obsah a ochranné známky",
        blocks: [
          "Pokud není uvedeno jinak, texty, design, kód, obrázky i název a logo Hej Studio na tomto webu patří nám. Názvy a loga klientů patří jejich vlastníkům a zobrazujeme je s jejich svolením.",
          "Krátké úryvky můžete citovat s odkazem zpět. Pro cokoli dalšího se nás nejdřív zeptejte.",
        ],
      },
      {
        heading: "Informace, ne nabídka",
        blocks: [
          "Vše na tomto webu, včetně uvedených cen a termínů, je obecná informace, nikoli závazná nabídka. Projekt začíná až tehdy, když oba podepíšeme písemnou smlouvu, která určí rozsah, cenu a podmínky.",
        ],
      },
      {
        heading: "Odkazy na jiné weby",
        blocks: [
          "Odkazujeme na jiné weby, například na naše produkty, klienty a sociální sítě. Za jejich obsah ani zacházení s osobními údaji neodpovídáme.",
        ],
      },
      {
        heading: "Odpovědnost",
        blocks: [
          "Snažíme se, aby byl web přesný a dostupný, ale nemůžeme zaručit, že bude vždy bez chyb a online. V rozsahu, který zákon dovoluje, neodpovídáme za škody vzniklé užíváním webu nebo spoléháním na jeho obsah.",
          "Nic v těchto podmínkách neomezuje odpovědnost, kterou zákon omezit nedovoluje, ani vaše práva spotřebitele.",
        ],
      },
      {
        heading: "Změny",
        blocks: [
          "Tyto podmínky můžeme čas od času aktualizovat. Datum výše ukazuje, kdy se naposledy změnily.",
        ],
      },
      {
        heading: "Rozhodné právo",
        blocks: [
          "Tyto podmínky se řídí právem České republiky a spory řeší české soudy. Pokud jste spotřebitel, zůstává vám i ochrana, kterou poskytují kogentní předpisy země, kde žijete.",
        ],
      },
    ],
  },
};
