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
  technologies: ["WordPress", "WooCommerce", "PHP", "JavaScript", "SQL", "REST API", "ACF", "Gutenberg", "WP-CLI"],
  positioning:
    "Kehitän verkkopalveluita, verkkokauppoja ja integraatioita. Erityisesti minua kiinnostavat järjestelmien välinen tiedonkulku ja haastavien teknisten ongelmien ratkaiseminen.",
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
  metaTitle: "Miikka Mäkelä | WordPress, WooCommerce ja integraatiot",
  metaDescription:
    "Full stack -kehittäjä Jyväskylästä. Kehitän WordPress-sivustoja, WooCommerce-verkkokauppoja ja integraatioita.",
  portfolioMetaTitle: "Miikka Mäkelä | Full stack -kehittäjä Jyväskylästä",
  portfolioMetaDescription:
    "Kehitän verkkopalveluita, verkkokauppoja ja integraatioita. Työnäytteissäni kerron, miten ratkon käytännön ongelmia WordPressissä ja WooCommercessa."
} as const;

export const quickFacts = {
  label: "Lyhyesti",
  role: "Full stack web developer",
  body: "Työskentelen suomeksi ja englanniksi asiakkaiden, kehittäjien ja integraatiokumppaneiden kanssa.",
  strength:
    "Vahvuuteni on epäselvien ongelmien purkaminen: mikä hajoaa, miksi se hajoaa ja miten siitä tehdään ylläpidettävämpi.",
  experienceYears: "5+ vuotta",
  experienceContext:
    "WordPress-sivustojen ja verkkokauppojen jatkokehitys",
  workplace: "Into-Digital",
  location: profile.location,
  currently: "Tällä hetkellä",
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
  headline: "Full stack -kehittäjä",
  support: profile.positioning
} as const;

export const helpSection = {
  title: "WordPress-kehitys käytännössä",
  intro: "Parannan lahjoituspalvelun saavutettavuutta, helpotan yrityssivustojen sisällön muokkaamista ja automatisoin verkkokaupan tuotetuonteja."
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
    title: "WordPressin jatkokehitys",
    body: "Selvitän, mikä asiakkaan arjessa vie turhaan aikaa. Ehdotan muutoksia, jotka helpottavat työtä ja tukevat asiakkaan liiketoimintaa."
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
    label: "Jatkokehitys",
    text: "WordPress-teemat, lisäosat ja sisällönhallinta"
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
  intro: "Työskentelen eniten PHP:n ja JavaScriptin parissa. Iso osa työstäni on nykyään tekoälyagenttien ohjaamista ja niiden tuottaman koodin arviointia."
} as const;

export const technicalSkillGroups = [
  {
    label: "Ohjelmistokehitys",
    items: ["PHP, JavaScript ja SQL", "HTML ja CSS/SCSS", "Bash ja Git", "Rajapinnat ja taustaprosessit"]
  },
  {
    label: "WordPress ja verkkokauppa",
    items: ["Teema- ja lisäosakehitys", "WooCommerce ja Multisite", "Gutenberg ja ACF", "Polylang ja WPML"]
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
    label: "Kehitys- ja tuotantoympäristöt",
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
      "CI/CD ja Playwright"
    ]
  },
  {
    label: "Ohjelmistokehitys tekoälyagenteilla",
    items: [
      "Päivittäisessä käytössä: Codex, OpenCode, GitHub CLI ja GitHubin VS Code -laajennus",
      "Aiempaa kokemusta: Claude Code, Cursor, Antigravity ja OpenHands",
      "MCP-työkalut"
    ]
  }
] as const;

export const cvPrintSkills = [
  {
    label: "Ohjelmistokehitys",
    text: "PHP, JavaScript, SQL, HTML, CSS/SCSS, Bash ja Git. Rajapinnat ja taustaprosessit. Lando, Docker, CI/CD ja Playwright."
  },
  {
    label: "WordPress ja verkkokauppa",
    text: "Teema- ja lisäosakehitys, WooCommerce, Multisite, Gutenberg, ACF, Polylang ja WPML. Maksut ja lomakkeet: Stripe ja Gravity Forms."
  },
  {
    label: "Integraatiot ja automaatio",
    text: "REST, SOAP ja webhookit. Tuotteet, saldot ja tilaukset (ERP, PIM, WMS, CRM). Ajastukset ja automaatio: WP-CLI, cron ja Action Scheduler."
  },
  {
    label: "Infrastruktuuri ja tuotanto",
    text: "Linux, SSH, rsync, Apache, LiteSpeed, Redis, MariaDB, MySQL, Cloudflare, DNS ja TLS. Palvelinsiirrot, lokit, välimuistit, palomuurit ja käyttöoikeudet."
  },
  {
    label: "Saavutettavuus ja analytiikka",
    text: "WCAG 2.2 AA ja näppäimistökäyttö. GA4, GTM, Matomo, suostumusten hallinta ja Consent Mode."
  },
  {
    label: "Ohjelmistokehitys tekoälyagenteilla",
    text: "Päivittäin Codex, OpenCode, GitHub CLI ja GitHubin VS Code -laajennus. Käytän myös MCP-työkaluja. Aiemmin Cursor, Claude Code, Antigravity ja OpenHands."
  }
] as const;

export const portfolio = {
  proofSection: {
    title: "Kolme esimerkkiä asiakastyöstä",
    intro:
      "Miten löydän puutteet tuotetiedoista, miksi kuvien lataus katkeaa kuun vaihtuessa ja miten tunnistan maksutietojen erot?"
  },
  experienceSection: {
    title: "Työkokemus",
    intro:
      "Aloitin graafisesta suunnittelusta. Nykyään kehitän WordPress-sivustoja, verkkokauppoja ja integraatioita."
  }
} as const;

export const cvCaseStudies = [
  {
    title: "Yöllinen vertailu paljasti puutteita tuotetiedoissa",
    problem: "Tuotetietojärjestelmän vaihdossa tuotteiden tunnisteiden ja verkko-osoitteiden piti säilyä kaikissa kieliversioissa.",
    work: "Kehitin tuontia, joka päivittää muuttuneet tuotteet ja vertaa öisin koko tuotevalikoimaa lähdejärjestelmän tietoihin.",
    result: "Vertailu osoitti, mitkä tiedot puuttuivat tai olivat ristiriidassa ja vaativat korjausta lähdejärjestelmässä.",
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
    title: "Miten löysin maksutietojen erot viennissä?",
    problem:
      "Stripen, Gravity Formsin ja WP All Exportin maksutiedot eivät aina täsmänneet.",
    work:
      "Jäljitin maksutiedon kulkua Stripen webhookeista Gravity Formsin merkintöihin ja vientiin. Lisäsin WP-CLI-tarkistuksia olemassa olevaan työnkulkuun.",
    result:
      "Pystyin poimimaan tarkistettavaksi maksut, joiden tila viennissä poikkesi Stripen tiedoista.",
    tags: ["Stripe", "Gravity Forms", "WP-CLI", "WP All Export"]
  }
] as const;

export const about = {
  title: "Miten teen töitä",
  intro: "mediatekniikan insinööri Jyväskylästä.",
  paragraphs: [
    "Useimmat pöydälleni päätyvät ongelmat liittyvät järjestelmien välisiin rajapintoihin, eivät yksittäiseen koodiriviin. Aloitan selvittämällä, mitä oikeasti tapahtuu, ennen kuin ehdotan korjausta.",
    "Tekoälyagenttien avulla voin kokeilla ja testata erilaisia toteutustapoja nopeasti. Vertailen ratkaisujen vahvuuksia ja heikkouksia, käyn koodin läpi ja valitsen tilanteeseen parhaiten sopivan toteutuksen."
  ]
} as const;

export const interests = [
  "3D-tulostus",
  "Paikalliset LLM:t",
  "Musiikki",
  "Botaniikka"
] as const;

export const earlyExperience =
  "Nuorena opettelin graafista suunnittelua itse. Käytin vuosia Photoshopia ja Illustratoria, kunnes löysin niille toimivat korvaajat ja vaihdoin Affinity Photoon ja Affinity Designeriin. Tein striimaajille lähetysgrafiikkaa ja sisällöntuottajille YouTube-pikkukuvia. Huoltoasemalla siivosin ja ruokin eläimiä. Olin myös kesätöissä valomainosyrityksessä.";

export const experiences = [
  {
    company: "Into-Digital Oy",
    url: "https://into-digital.fi/",
    role: "Verkkokehittäjä · Full-Stack Care / Huolenpito",
    period: "helmi 2021 –",
    location: "Jyväskylä",
    bullets: [
      "Kehitän ja ylläpidän yrityssivustoja, lahjoitussivuja ja WooCommerce-verkkokauppoja.",
      "Toteutan tuotetietojen tuonteja ja selvitän tilausten ja varastosaldojen siirtymistä verkkokaupan, toiminnanohjauksen ja varastonhallinnan välillä.",
      "Selvitän virheitä koodista ja lokeista sekä automatisoin toistuvia tarkistuksia. Testaan korjaukset ja seuraan niiden vaikutuksia tuotannossa.",
      "Käytän tekoälyagentteja päivittäin. Rajaan niille tehtävät, ohjaan toteutusta ja tarkistan koodin.",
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
    preview: "/suomalaiset-nhlssa.webp",
    description:
      "Suomalaisten NHL-pelaajien seuranta yhdestä paikasta: ottelukohtaiset maalit, syötöt ja pisteet päivittyvät pelien aikana.",
    tags: ["NHL API", "Live-data", "WordPress"]
  },
  {
    name: "Lukko kokoonpano",
    url: "https://lukkokokoonpano.koubou.eu/",
    hostname: "lukkokokoonpano.koubou.eu",
    preview: "/lukko-kokoonpano.webp",
    description:
      "Rauman Lukon fanityökalu: hyökkäysketjut, puolustajaparit ja ottelupäivän kokoonpano yhdessä näkymässä.",
    tags: ["Liiga", "Fanityökalu", "UI"]
  }
] as const;

export const featuredClients = [
  {
    name: "Verkkokaupan tuotetuonti",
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
      "Vastasin aiemmin lahjoituspalvelun ylläpidosta, ja olen edelleen mukana jatkokehityksessä sekä saavutettavuuden, tietoturvan ja sisällönhallinnan parantamisessa."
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
  title: "Ohjelmistokehittäjä",
  intro: [
    "Olen työskennellyt WordPress-sivustojen ja WooCommerce-verkkokauppojen parissa yli viisi vuotta.",
    "Erityisosaamistani ovat järjestelmäintegraatiot, teknisten ongelmien selvittäminen ja olemassa olevien verkkopalveluiden jatkokehitys.",
    "Työhöni kuuluu myös tekninen konsultointi, suorituskyvyn optimointi ja verkkopalveluiden toimintavarmuuden parantaminen."
  ],
  printIntro: [
    "Olen kehittänyt WordPress-sivustoja ja WooCommerce-verkkokauppoja yli viisi vuotta.",
    "Rakennan integraatioita ja selvitän teknisiä ongelmia.",
    "Konsultoin asiakkaita ja parannan verkkopalveluiden suorituskykyä ja toimintavarmuutta."
  ]
} as const;

export const rinkPlays = [
  {
    id: "play-1",
    zone: "vasen",
    title: "Ylläpito ja kehitys",
    hook: "Plan, Burger King, World Vision: ylläpito ja kehitys",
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
  title: "Mitä haluat saada aikaan?",
  support:
    "Kerro ideastasi tai ongelmasta, johon kaipaat apua. Mietitään yhdessä, mistä kannattaa aloittaa.",
  links: [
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
  { href: "/#tyonaytteet", label: "Työnäytteet" },
  { href: "/cv", label: "CV" },
  { href: profile.cvPath, label: "PDF", download: true }
] as const;
