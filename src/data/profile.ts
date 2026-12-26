const birthday = { year: 1996, month: 10, day: 6 };
const finnishDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "Europe/Helsinki",
  year: "numeric",
  month: "numeric",
  day: "numeric"
});

export function getAge(date = new Date()) {
  const [month, day, year] = finnishDate.format(date).split("/").map(Number);
  const birthdayAhead = month < birthday.month || (month === birthday.month && day < birthday.day);
  return year - birthday.year - Number(birthdayAhead);
}

export const profile = {
  name: "Miikka Mäkelä",
  title: "Full stack -kehittäjä | WordPress, WooCommerce ja integraatiot",
  tagline:
    "Kansainvälinen verkkokauppa · tuotantoympäristöt · tekninen konsultointi",
  positioning:
    "Kehitän verkkokauppoja ja niiden integraatioita. Kun tilaus ei päädy varastolle, jäljitän sen kulun verkkokaupasta taustajärjestelmiin asti.",
  motto: "Parhaat vuodet edessä",
  location: "Jyväskylä, Suomi",
  coordinates: {
    latitude: 62.242,
    longitude: 25.7474,
    display: "62.2420°N, 25.7474°E",
    mapsUrl: "https://www.openstreetmap.org/?mlat=62.242&mlon=25.7474#map=13/62.242/25.7474"
  },
  email: "miikka.mla@gmail.com",
  linkedin: "https://www.linkedin.com/in/miikkamgr/",
  github: "https://github.com/Mgrmjp",
  cvPath: "/miikka-makela-cv.pdf",
  avatar: "/poekemecircle.avif",
  avatarWebp: "/poekemecircle.webp",
  avatarPlaceholder: "/poekemecircle-lq.webp",
  avatarAlt: "Miikka Mäkelän profiilikuva",
  metaTitle: "Miikka Mäkelä | Tuotanto, integraatiot ja WordPress",
  metaDescription:
    "Full stack -kehittäjä Jyväskylästä. WordPress, WooCommerce, järjestelmäintegraatiot ja tuotantoympäristöjen ylläpito.",
  portfolioMetaTitle: "Miikka Mäkelä | Tuotanto, integraatiot ja WordPress",
  portfolioMetaDescription:
    "Kehitän monikielisiä WooCommerce-verkkokauppoja ja integraatioita. Tutustu työnäytteisiin tuotetietojen siirrosta, palvelinten ylläpidosta ja maksujen vianhausta."
} as const;

export const quickFacts = {
  label: "Lyhyesti",
  role: "Full stack web developer",
  body: "Työskentelen suomeksi ja englanniksi asiakkaiden, kehittäjien ja integraatiokumppaneiden kanssa.",
  strength:
    "Vahvuuteni on epäselvien ongelmien purkaminen: mikä hajoaa, miksi se hajoaa ja miten siitä tehdään ylläpidettävämpi.",
  experienceYears: "5+ vuotta",
  experienceContext:
    "Tuotantoympäristöt, ylläpito ja jatkokehitys",
  workplace: "Into-Digital",
  location: profile.location,
  currently: "Tällä hetkellä: Into-Digital",
  cvUpdated: "CV päivitetty 2026"
} as const;

export const cvSections = {
  experience: "Kokemus",
  clients: "Asiakastyötä",
  clientsNote: "Teen asiakastyötä Into-Digitalin Huolenpidossa.",
  personal: "Omat projektit",
  personalNote: "Rakennettu ja ylläpidetty työn ulkopuolella.",
  openSite: "Avaa sivusto",
  skills: "Taidot",
  cases: "Tekniset työnäytteet",
  education: "Koulutus",
  interests: "Kiinnostuksen kohteet",
  languages: "Kielet",
  contact: "Yhteystiedot",
  contactEmail: "Sähköposti",
  contactAge: "Ikä",
  contactLocation: "Sijainti",
  downloadPdf: "Lataa CV (PDF)",
  downloadPdfShort: "Lataa CV (PDF)",
  previewPdf: "Esikatsele CV",
  portfolioLink: "Työnäytteet",
  problem: "Ongelma",
  work: "Mitä tein",
  result: "Lopputulos",
  tech: "Työkalut"
} as const;

export const hero = {
  headline:
    "Full stack -kehittäjä WordPressin vaikeaan päähän.",
  support: profile.positioning,
  techStrip: ["WordPress", "WooCommerce", "PHP", "JavaScript", "SQL", "REST API", "Linux"]
} as const;

export const helpSection = {
  title: "Kun WordPress ei ole enää vain sivusto",
  intro: "Asiakas näkee yhden verkkokaupan. Taustalla tuotetiedoista, maksuista ja toimituksista huolehtii monta järjestelmää."
} as const;

export const helpCards = [
  {
    title: "Verkkokauppa ja integraatiot",
    body: "Rakennan monikielisiin WooCommerce-kauppoihin tuotetietojen tuonteja ja selvitän, miksi hinta tai varastosaldo poikkeaa eri kieliversioissa."
  },
  {
    title: "Tekninen konsultointi",
    body: "Selvitän asiakkaan kanssa, mitä muutoksella halutaan saada aikaan. Vertailen vaihtoehtojen kustannuksia ja sovin kumppaneiden kanssa työnjaosta."
  },
  {
    title: "Palvelimet ja ylläpito",
    body: "Siirrän palveluita uuteen ympäristöön, määritän välimuistit ja ajastukset sekä tarkistan julkaisun jälkeen, että palvelu toimii tuotannossa."
  }
] as const;

export const credibilityBlocks = [
  {
    label: "Kokemus",
    text: "Yli 5 vuotta WordPress-kehitystä Into-Digitalin Huolenpidossa"
  },
  {
    label: "Integraatiot",
    text: "WooCommerce sekä ERP-, PIM- ja varastojärjestelmät"
  },
  {
    label: "Tuotanto",
    text: "Linux-palvelimet, tietokannat ja DNS-muutokset"
  }
] as const;

export const proofStrip = {
  label: "Mihin minut yleensä tarvitaan",
  lead: "Minut kutsutaan mukaan, kun WordPress ei ole enää vain sivusto."
} as const;

export const proofPoints = [
  "Kun WooCommerce tarvitsee integraatioita",
  "Kun lomakkeet, maksut ja viennit eivät saa hukata dataa",
  "Kun konversiot laskee mutta kukaan ei tiedä miksi",
  "Kun liidit hukkuu lomakkeen ja CRM:n väliseen aukkoon",
  "Kun suorituskyky, välimuistit tai seuranta käyttäytyvät oudosti",
  "Kun markkinointi ei luota raportteihin koska datat ei täsmää",
  "Kun toistuva työ pitää siirtää automaatioon",
  "Kun Staging toimii mutta Tuotanto ei",
  "Kun ylläpito kaipaa rakennetta eikä sammuttelua",
  "Kun tarvitaan tekijä, joka vie asian maaliin"
] as const;

export const technicalCore = {
  label: "Tekninen osaaminen",
  intro: "Kirjoitan PHP:tä ja JavaScriptiä, tutkin tietokantoja ja automatisoin toistuvia ylläpitotöitä."
} as const;

export const technicalSkillGroups = [
  {
    label: "Ohjelmistokehitys",
    items: ["PHP, JavaScript ja SQL", "HTML ja CSS/SCSS", "Bash ja Git", "Rajapinnat ja taustaprosessit"]
  },
  {
    label: "WordPress ja verkkokauppa",
    items: ["Omat teemat ja lisäosat", "WooCommerce ja Multisite", "Gutenberg ja ACF", "Polylang ja WPML"]
  },
  {
    label: "Integraatiot",
    items: [
      "REST, SOAP ja webhookit",
      "ERP, PIM, WMS ja CRM",
      "Tuotteet, saldot ja tilaukset",
      "Stripe ja Gravity Forms"
    ]
  },
  {
    label: "Palvelimet ja tuotanto",
    items: [
      "Linux, SSH ja rsync",
      "Apache, LiteSpeed ja Redis",
      "MariaDB ja MySQL",
      "Cloudflare, DNS ja TLS",
      "Palvelinsiirrot ja lokit"
    ]
  },
  {
    label: "Laatu ja toimintavarmuus",
    items: [
      "Välimuistit, palomuurit ja käyttöoikeudet",
      "Saavutettavuus ja näppäimistökäyttö (WCAG 2.2 AA)",
      "GA4, GTM ja Matomo",
      "Suostumusten hallinta ja Consent Mode"
    ]
  },
  {
    label: "Automaatio ja työkalut",
    items: [
      "WP-CLI ja cron",
      "Action Scheduler",
      "Lando ja Docker",
      "CI/CD ja Playwright",
      "Codex ja OpenCode",
      "Pi ja MCP-työkalut",
      "Kokemusta myös Claude Codesta"
    ]
  }
] as const;

export const portfolio = {
  proofSection: {
    title: "Kolme esimerkkiä asiakastyöstä",
    intro:
      "Miten tuote säilyttää osoitteensa, miksi kuvien lataus katkeaa kuun vaihtuessa ja mihin tieto maksusta katoaa?"
  },
  experienceSection: {
    title: "Työkokemus",
    intro:
      "Aloitin graafisesta suunnittelusta. Nykyään työni ulottuu käyttöliittymistä palvelinten ylläpitoon."
  }
} as const;

export const cvCaseStudies = [
  {
    title: "Tuotetiedon lähde vaihtuu, osoitteiden pitää säilyä",
    problem: "Tuotetietojärjestelmän vaihdossa tuotteiden tunnisteiden ja verkko-osoitteiden piti säilyä kaikissa kieliversioissa.",
    work: "Kehitin tuontia, joka päivittää muuttuneet tuotteet ja vertaa öisin koko tuotevalikoimaa lähdejärjestelmän tietoihin.",
    result: "Tunnistin puuttuvia ja ristiriitaisia tuotetietoja, jotka piti korjata lähdejärjestelmässä.",
    tags: ["PHP", "WordPress Multisite", "PIM"]
  },
  {
    title: "Miksi kuvien lataus epäonnistui aina kuun vaihtuessa?",
    problem: "Kuvia ei pystynyt lisäämään WordPressin mediakirjastoon kuukauden alussa.",
    work: "Jäljitin vian ajastettuun tehtävään, joka ajettiin väärän Linux-käyttäjän tunnuksella. Vaihdoin suorittavan käyttäjän ja lisäsin lokituksen.",
    result: "Kuvien lataus alkoi taas toimia. Seuraavat ajot pystyi tarkistamaan lokista.",
    tags: ["Linux", "Cron", "WordPress"]
  },
  {
    title: "Maksu oli onnistunut, mutta vienti ei aina tiennyt sitä",
    problem:
      "Stripen, Gravity Formsin ja WP All Exportin maksutiedot eivät aina täsmänneet.",
    work:
      "Jäljitin maksutiedon kulkua Stripen webhookeista Gravity Formsin merkintöihin ja vientiin. Lisäsin WP-CLI-tarkistuksia olemassa olevaan työnkulkuun.",
    result:
      "Tarkistuksilla pystyin vertaamaan maksun tilaa eri järjestelmissä ja tunnistamaan ristiriitaiset merkinnät.",
    tags: ["Stripe", "Gravity Forms", "WP-CLI", "WP All Export"]
  }
] as const;

export const about = {
  title: "Miten teen töitä",
  intro:
    "mediatekniikan insinööri Jyväskylästä. Opin koodaamalla ja dokumentoin sen verran, että seuraavalla tekijällä on helpompaa.",
  paragraphs: [
    "Kun asiakas kertoo, että tilaus puuttuu, aloitan yhdestä tilausnumerosta. Seuraan sen kulkua lokeista ja tietokannasta, kunnes tiedän, missä vaiheessa tieto jäi matkalle. Sitten kerron asiakkaalle, mitä löysin ja kuka voi korjata asian.",
    "Käytän Codexia ja OpenCodea sekä MCP-työkaluja lähdekoodin tutkimiseen, vianhakuun ja dokumentointiin. Olen käyttänyt myös Claude Codea. Tarkistan muutokset ennen julkaisua."
  ]
} as const;

export const interests = [
  "3D-tulostus",
  "Paikalliset LLM:t",
  "Musiikki",
  "Botaniikka"
] as const;

export const experiences = [
  {
    company: "Into-Digital Oy",
    url: "https://into-digital.fi/",
    role: "Verkkokehittäjä · Full-Stack Care / Huolenpito",
    period: "helmi 2021 –",
    location: "Jyväskylä",
    bullets: [
      "Kehitän WordPress-teemoja ja lisäosia sekä ylläpidän kansainvälisiä WooCommerce-verkkokauppoja.",
      "Toteutan tuotetietojen tuonteja ja selvitän tilausten ja varastosaldojen siirtymistä verkkokaupan, toiminnanohjauksen ja varastonhallinnan välillä.",
      "Siirrän palveluita, tutkin tuotantovikoja ja automatisoin tarkistuksia WP-CLI:llä ja Bashilla. Testaan korjaukset ennen julkaisua ja varmistan niiden toiminnan tuotannossa.",
      "Arvioin työmäärät, kustannukset ja tekniset riskit. Sovin asiakkaiden ja integraatiokumppaneiden kanssa toteutuksesta ja vastuunjaosta."
    ]
  },
  {
    company: "Zaibatsu Interactive Inc.",
    url: "https://zaibatsu.fi/",
    role: "Harjoittelija · suunnittelu ja kehitys",
    period: "syys 2019 – touko 2020",
    location: "Jyväskylä",
    bullets: [
      "Tein graafista suunnittelua ja 3D-mallinnusta sekä kehitin käyttöliittymiä JavaScriptillä (Vue ja React)."
    ]
  }
] as const;

export const personalProjectsSection = {
  title: "Rakennettu työn ulkopuolella",
  intro:
    "Näissä yhdistyvät kiinnostukseni jääkiekkoon ja fanityökaluihin. Vastaan itse suunnittelusta, toteutuksesta ja ylläpidosta. Nämä eivät ole Into-Digitalin asiakasprojekteja."
} as const;

export const personalProjects = [
  {
    name: "Suomalaiset NHL:ssä",
    url: "https://suomalaisetnhlssa.fi/",
    hostname: "suomalaisetnhlssa.fi",
    description:
      "Suomalaisten NHL-pelaajien seuranta yhdestä paikasta: ottelukohtaiset maalit, syötöt ja pisteet päivittyvät pelien aikana.",
    tags: ["NHL API", "Live-data", "WordPress"]
  },
  {
    name: "Lukko kokoonpano",
    url: "https://lukkokokoonpano.koubou.eu/",
    hostname: "lukkokokoonpano.koubou.eu",
    description:
      "Rauman Lukon fanityökalu: hyökkäysketjut, puolustajaparit ja ottelupäivän kokoonpano yhdessä näkymässä.",
    tags: ["Liiga", "Fanityökalu", "UI"]
  }
] as const;

export const featuredClients = [
  {
    name: "Kansainvälinen verkkokauppa",
    summary: "Jäljitin, miksi ajastettu tuotetuonti piilotti tuotteita osasta kieliversioita. Korjasin näkyvyyslogiikkaa niin, että tuotteet pysyivät myynnissä tuonnin jälkeen."
  },
  {
    name: "Järjestön palvelinsiirto",
    summary: "Osallistuin WordPress-palvelun siirtoon uuteen ympäristöön. Määritin PHP- ja tietokanta-asetuksia, Redis-välimuistia ja ajastuksia sekä tein DNS-muutoksia Cloudflaressa."
  },
  {
    name: "Festivaalin analytiikka",
    summary: "Selvitin Matomo-seurannan toimintaa ja suunnittelin, miten suostumusten hallinnan vaihto vaikuttaisi seurantaan ja ulkopuolisiin mediasisältöihin."
  },
  {
    name: "World Vision Suomi",
    url: "https://www.worldvision.fi/",
    summary:
      "Ylläpidän lahjoituspalvelua ja kehitän sivuston saavutettavuutta, tietoturvaa ja sisällönhallintaa."
  },
  {
    name: "Burger King Suomi",
    url: "https://www.burgerking.fi/",
    summary:
      "Ylläpidän tuote- ja ravintolatietoja sekä kehitän sivuston analytiikkaa ja suorituskykyä."
  },
  {
    name: "Plan Suomi",
    url: "https://www.plan.fi/",
    summary:
      "Ylläpidän ja kehitän digitaalisen varainhankinnan ja viestinnän WordPress-palvelua."
  }
] as const;

export const languages = [
  { name: "Suomi", level: "Äidinkieli" },
  { name: "Englanti", level: "Ammattitaitoinen työkieli" },
  { name: "Ruotsi", level: "Perustaso, työn alla" }
] as const;

export const educationEntries = [
  {
    title: "Insinööri (AMK), mediatekniikka / tieto- ja viestintätekniikka",
    org: "Jyväskylän ammattikorkeakoulu (JAMK)",
    period: "2016 – 2020"
  },
  {
    title: "Ylioppilas",
    org: "Vammalan lukio"
  },
  {
    title: "Varusmiespalvelus",
    org: "Niinisalo"
  }
] as const;

export const cvPage = {
  intro:
    "Olen kehittänyt ja ylläpitänyt WordPress-palveluita yli viisi vuotta. Rakennan integraatioita ja jäljitän tuotantovikoja sovelluskoodista, palvelimilta ja taustajärjestelmistä."
} as const;

export const rinkPlays = [
  {
    id: "play-1",
    zone: "vasen",
    title: "Ylläpito ja kehitys",
    hook: "World Vision, Plan, Burger King: jatkuva ylläpito",
    tools: "WordPress · GA4"
  },
  {
    id: "play-2",
    zone: "keski",
    title: "Stripe + GF",
    hook: "Maksustatus vs. vientiajoitus",
    tools: "Stripe · WP-CLI"
  },
  {
    id: "play-3",
    zone: "oikea",
    title: "Woo + WPML",
    hook: "Varasto ja aikavyöhyke",
    tools: "WooCommerce · WPML"
  },
  {
    id: "play-4",
    zone: "maali",
    title: "Lando & WP-CLI",
    hook: "Local → Staging → Tuotanto",
    tools: "Lando · Docker"
  }
] as const;

export const contactCta = {
  title: "Kerro, mikä sotku siellä on",
  support:
    "Selvitetään nopeasti, onko tässä jotain, missä voin auttaa.",
  links: [
    { key: "A", label: "Sähköposti", href: `mailto:${profile.email}` },
    { key: "B", label: "LinkedIn", href: profile.linkedin, external: true },
    { key: "C", label: "GitHub", href: profile.github, external: true },
    { key: "D", label: "CV (PDF)", href: profile.cvPath, download: true }
  ]
} as const;

export const navPortfolio = [
  { href: "#tyonaytteet", label: "Työnäytteet" },
  { href: "/ajatuksia", label: "Ajatuksia" },
  { href: "/cv", label: "CV" },
  { href: "#omat", label: "Projektit" },
  { href: "#yhteys", label: "Yhteys" }
] as const;

export const navCv = [
  { href: "/", label: "Työnäytteet" },
  { href: "/cv", label: "CV" },
  { href: profile.cvPath, label: "PDF", download: true }
] as const;
