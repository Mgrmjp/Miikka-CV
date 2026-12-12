---
title: "Koodi halpeni. Vastuu ei."
description: "AI-agentit tekevät koodista nopeaa ja kokeiluista halpoja. Samalla kehittäjän tärkein työ siirtyy kirjoittamisesta valintoihin, tarkistamiseen ja vastuuseen."
pubDate: 2026-07-15
tags: ["ohjelmistokehitys", "tekoäly", "AI-agentit"]
draft: false
---

AI-agentit tekevät koodista nopeaa ja kokeiluista halpoja. Samalla kehittäjän tärkein työ siirtyy kirjoittamisesta valintoihin, tarkistamiseen ja vastuuseen.

[Cory LaViska pohtii kirjoituksessaan Software Has Changed](https://www.abeautifulsite.net/posts/software-has-changed/), miten nopeasti ohjelmistotyön rytmi on muuttunut. Tunnistan saman muutoksen.

Se kuulostaa helpotukselta.

Onkin.

Mutta ohjelmistotyön vaikein osa ei kadonnut. Se vain vaihtoi paikkaa.

## Koodia syntyy nopeammin kuin sitä ehtii ymmärtää

Vielä hetki sitten iso osa kehittäjän työpäivästä kului siihen, että ajatus muutettiin koodiksi tiedosto kerrallaan.

Nyt agentille voi kuvata tavoitteen, antaa projektin tutkittavaksi ja saada hetken päästä valmiin näköisen muutoksen. Mukana voi tulla toteutus, testit, dokumentaatio ja pari korjausta ongelmiin, joita et vielä ehtinyt itse huomata.

Se on aidosti hyödyllistä.

Samalla syntyy uusi ongelma: koodia voi tulla enemmän kuin ihminen ehtii kunnolla lukea. Toteutuskaista levenee, mutta ymmärtämisen kaista ei.

Pull request voi valmistua viidessä minuutissa. Sen vaikutusten ymmärtäminen voi edelleen viedä tunnin.

Valmiin näköinen ei tarkoita valmista. Se tarkoittaa lähinnä sitä, että keskeneräisyys osaa nykyään pukeutua siististi.

## Nopeus ei ole sama asia kuin eteneminen

Väärä ominaisuus voidaan nyt rakentaa ennen lounasta.

Se on silti väärä ominaisuus.

Jos tavoite on epäselvä, AI ei poista epäselvyyttä. Se tekee siitä nopeasti toimivan demon. Jos tehtävä on rajattu huonosti, agentti voi toteuttaa täsmällisesti juuri sen asian, jota ei olisi kannattanut tehdä ollenkaan.

Siksi ennen toteutusta pitää kysyä ainakin:

- Mitä ongelmaa ratkaistaan?
- Kenelle tämä on hyödyllinen?
- Mistä tiedämme, että muutos toimii?
- Mihin tämän tehtävän ei kuulu koskea?
- Voisiko ongelman ratkaista pienemmin?

Nämä eivät ole prompttitekniikkaa. Ne ovat ohjelmistokehitystä.

Kun koodin tuottaminen halpenee, huonon päätöksen hinta ei pienene samassa suhteessa. Huono päätös vain ehtii tuotantoon nopeammin.

## Kehittäjän työ siirtyi kirjoittamisesta päätöksiin

Kehittäjän arvoa on ollut helppo yhdistää näkyvään tekemiseen: riveihin, committeihin, tiketteihin ja ominaisuuksiin.

AI tekee tästä ajattelusta entistä huonompaa.

Jos koodia saa pyytämällä lisää, koodimäärä ei kerro enää edes epätarkasti, kuinka vaikea ongelma ratkaistiin tai kuinka hyvä lopputulos on. Tuhat riviä voi syntyä hetkessä. Yhden turhan abstraktion poistaminen voi vaatia enemmän asiantuntemusta.

Työ alkaa muistuttaa enemmän päätoimittamista kuin puhtaaksikirjoittamista.

Kehittäjä rajaa tehtävän, antaa kontekstin, vertailee vaihtoehtoja, kyseenalaistaa ratkaisut ja päättää, mikä julkaistaan. Agentti voi ehdottaa. Ihmisen pitää edelleen tietää, mikä ehdotuksista sopii tähän tuotteeseen, tähän arkkitehtuuriin ja näille käyttäjille.

Hyvä kehittäjä ei erotu sillä, kuinka paljon koodia hän saa syntymään.

Hän erottuu sillä, kuinka vähän turhaa, epäselvää tai epäluotettavaa koodia päätyy tuotantoon.

## Review on nyt ydintyötä

Koodikatselmointi on totuttu näkemään toteutuksen jälkeisenä tarkistuksena. AI-avusteisessa työssä se on suuri osa itse toteutusta.

Katselmoinnin tarkoitus ei kuitenkaan ole todistaa, että ihminen ymmärtää jokaisen rivin. Täydellinen ymmärrys ei ole realistinen tavoite. Eikä aina tarpeellinen.

Pieni, rajattu ja helposti peruttava muutos ei tarvitse yhtä vahvaa näyttöä kuin muutos, joka koskee käyttäjien dataa, rahaa tai käyttöoikeuksia.

Varmistusten pitää kasvaa riskin mukana. Luottamusta rakennetaan hyväksymiskriteereillä, testeillä, todellisen käyttäytymisen tarkistamisella, tuotannon seurannalla ja toimivalla rollbackilla. Yksikään niistä ei yksin todista kaikkea.

Ei todista myöskään ihmisen tekemä diffikatselmointi.

Käytännöllisempi kysymys on tämä:

Onko muutoksen riski rajattu, havaittavissa ja peruttavissa?

Luottamus ei tarkoita sitä, että tiedämme varmasti kaiken. Se tarkoittaa, että tiedämme riittävästi suhteessa riskiin ja pystymme reagoimaan nopeasti, jos olimme väärässä.

## Halpa kokeilu vaatii kykyä poistaa

AI:n parhaita puolia on kokeilemisen matala kynnys.

Voit testata vaihtoehtoista rakennetta, tehdä prototyypin tai verrata kahta toteutustapaa ilman, että jokaiseen kokeeseen kuluu päivä. Aiemmin liian kalliilta tuntunut idea voidaan nyt tarkistaa käytännössä.

Kaikkia kokeita ei silti pidä säästää.

Generointi on halpaa. Ylläpito ei ole.

Jokainen tuotantoon jätetty vaihtoehto kasvattaa testattavaa pintaa, dokumentoitavaa käytöstä ja tulevien muutosten määrää. Jos jokainen nopeasti rakennettu idea jää elämään, kokeilun säästämä aika maksetaan myöhemmin korkojen kanssa.

Hyvä AI-työtapa tarvitsee siis myös roskakorin.

Kokeile erillisessä branchissa. Katso mitä opit. Säilytä toimiva ajatus ja poista loput. Git ei pahastu, vaikka hienon näköinen kokeilu kuolee nuorena.

## Käytä säästynyt aika laatuun

Nopeammasta toteutuksesta saatava aika voidaan käyttää kahdella tavalla.

Voidaan tehdä enemmän ominaisuuksia.

Tai voidaan tehdä sama määrä paremmin.

Jälkimmäinen on usein arvokkaampaa. Säästyneellä ajalla voi:

- kirjoittaa testit myös virhetilanteille
- yksinkertaistaa rakennetta
- tarkistaa saavutettavuuden
- mitata suorituskykyä oikeassa ympäristössä
- parantaa virheilmoituksia
- päivittää dokumentaation
- poistaa teknistä velkaa ennen kuin se päätyy `main`-haaraan

AI ei takaa näistä mitään. Se antaa mahdollisuuden ehtiä tehdä ne.

Jos säästynyt aika käytetään vain uuden koodin tuottamiseen, lopputulos on lähinnä suurempi järjestelmä nopeammin. Se ei ole automaattisesti saavutus. Joskus se on vain isompi tuleva ongelma, jolla on hieno demo.

## Työtapa saa muuttua. Omistajuus ei.

Onko sillä lopulta väliä, kirjoittiko jokaisen rivin ihminen vai AI?

Ei välttämättä.

Käyttäjää kiinnostaa, että tuote toimii. Tiimiä kiinnostaa, että sitä voi ylläpitää. Yritystä kiinnostaa, että ratkaisu tuottaa arvoa eikä uusia yllätyslaskuja. Yksikään näistä asioista ei parane sillä, että koodi on naputeltu käsin jonkinlaisen ammatillisen puhtauden vuoksi.

Mutta syntytapaa ei voi käyttää syynä laskea vaatimuksia.

Jonkun pitää määritellä, mikä näyttö riittää muutoksen riskitasolla. Jonkun pitää päättää, että se kuuluu tuotteeseen. Ja jonkun pitää kantaa vastuu, kun se kohtaa oikeat käyttäjät, oikean datan ja oikean maanantaiaamun.

Se joku ei ole agentti.

Koodi halpeni.

Vastuu ei.
