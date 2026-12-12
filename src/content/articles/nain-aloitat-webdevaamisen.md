---
title: "Näin aloitat webdevaamisen helposti"
description: "Web-kehityksen aloittaminen kuulostaa helposti siltä, että ennen ensimmäistä sivua pitää ymmärtää kaikki. Alkuun pääsee vähemmällä."
pubDate: 2026-06-29
tags: ["web-kehitys", "aloittelu", "DDEV", "WSL2"]
draft: false
ogImage: "/og/nain-aloitat-webdevaamisen.png"
---

Web-kehityksen aloittaminen kuulostaa helposti siltä, että ennen ensimmäistä sivua pitää ymmärtää HTML, CSS, JavaScript, Git, Linux, Docker, DNS, SSH, hosting, CI/CD, tietoturva, accessibility, Core Web Vitals ja se, miksi yksi npm-paketti tarvitsee 800 muuta pakettia.

Todellisuudessa alkuun pääsee vähemmällä.

Ei täydellisesti.
Ei maagisesti.
Mutta riittävän hyvin, että saat oikeasti jotain tehtyä.

Yksi järkevä tapa aloittaa on tämä:

- Käytä AI:ta apuna.
- Asenna toimiva local dev setup.
- Suosi Ubuntua, jos käytät Windowsia WSL2:n kautta.
- Käytä DDEViä, ettei jokainen projekti sotke koko konetta.
- Tee terminaalista siedettävä Zsh:n ja Starshipin avulla.
- Opettele Git.
- Julkaise yksi oikea sivusto oikeaan hostiin.

Eli tee asioita, älä vain viritä setupia kolme kuukautta.

## Älä aloita asentamalla kaikkea käsin

Ensimmäinen klassinen virhe on asentaa koneelle käsin PHP, MySQL, Apache, Node, Composer ja vielä kolme eri versiota jokaisesta.

Hetken kaikki toimii.

Sitten vaihdat projektia.

Sitten mikään ei toimi.

Sitten huomaat, että yksi projekti tarvitsee PHP 8.1:n, toinen PHP 8.3:n, kolmas vanhan tietokantaversion ja neljäs hajoaa, jos hengität väärään suuntaan.

Tätä varten on DDEV.

DDEV tekee local dev -ympäristöstä vähemmän ärsyttävän. Se pyörittää projektikohtaisia ympäristöjä konttien päällä, mutta sinun ei tarvitse heti muuttua ihmiseksi, joka selittää juhlissa Docker networkingia.

WordPress, PHP, tietokanta, WP-CLI ja muut perusasiat saa pystyyn ilman, että oma kone muuttuu mystiseksi palvelinhirviöksi.

## Jos käytät Macia

Macilla setup on yleensä aika suora.

Asenna Homebrew, DDEV, Codex CLI, Zsh/Starship ja editori. Sen jälkeen tee yksi projekti ja lopeta "vielä yksi työkalu" -kierteen ruokkiminen.

DDEVin voi asentaa Homebrew'llä:

```bash
brew install ddev/ddev/ddev
mkcert -install
```

Codex CLI:n voi asentaa näin:

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

Luo WordPress-projekti DDEVillä:

```bash
mkdir oma-sivusto
cd oma-sivusto

ddev config --project-type=wordpress
ddev start

ddev wp core download
ddev launch
```

Tässä kohtaa sinulla on jo local dev -ympäristö, joka on järkevämpi kuin "tein joskus MAMPilla jotain ja nyt en uskalla koskea mihinkään".

## Jos käytät Windowsia

Windowsilla älä aloita sillä, että asennat kaiken suoraan `C:\`-levylle ja alat ihmetellä, miksi file permissions, line endings ja polut käyttäytyvät kuin niillä olisi oma poliittinen agenda.

Käytä WSL2:ta.

Ja suosi Ubuntua.

Ei siksi, että mikään muu distro olisi mahdoton. Vaan siksi, että Ubuntu on aloittajalle hyvä oletus: ohjeita löytyy paljon, DDEV-ohjeet sopivat siihen hyvin ja myöhemmin palvelinpuolella Ubuntu tulee vastaan jatkuvasti.

Jos olet aloittamassa, älä tee distrovalinnasta identiteettiprojektia. Valitse Ubuntu ja jatka elämääsi.

DDEVin nykyinen Windows-polku kannattaa tehdä erillisen Ubuntu-distron kautta. PowerShellissä:

```powershell
wsl --install --no-distribution
wsl --update
wsl --install Ubuntu-24.04 --name DDEV
wsl -l -v
```

`DDEV` on vain distron nimi. Se voisi olla muukin, mutta nimi kertoo heti, mihin sitä käytetään.

Avaa sen jälkeen DDEV-niminen Ubuntu Windows Terminalista tai Start-menusta.

Tee projektit Ubuntun sisälle, ei Windowsin levyn alle:

```bash
mkdir -p ~/projects/oma-sivusto
cd ~/projects/oma-sivusto
```

Vältä projektipolkua tyyliin:

```bash
/mnt/c/Users/oma-nimi/projects/oma-sivusto
```

Se voi toimia, mutta se on usein hitaampi ja ärsyttävämpi. Jos haluat lisää pieniä outoja ongelmia elämääsi, niihin löytyy muitakin harrastuksia.

### WSL2:n perusasetukset

Kun Ubuntu on asennettu, tee nämä heti:

Aja päivitykset:

```bash
sudo apt update && sudo apt upgrade -y
```

Asenna peruspaketit:

```bash
sudo apt install -y curl git unzip zsh nano
```

Aseta Git, jos et ole vielä:

```bash
git config --global user.name "Nimi"
git config --global user.email "email@example.com"
```

Luo SSH-avain GitHubia varten:

```bash
ssh-keygen -t ed25519 -C "email@example.com"
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
cat ~/.ssh/id_ed25519.pub
```

Kopioi julkinen avain ja lisää se GitHubiin: Settings → SSH and GPG keys → New SSH key.

Testaa yhteys:

```bash
ssh -T git@github.com
```

Jos näet "Hi username! You've successfully authenticated", kaikki toimii.

### WSL2:n rajoitukset

WSL2 ei ole täydellinen Linux. Muutama juttu, jotka kannattaa tietää:

- GUI-sovellukset toimivat, mutta ne ovat hitaampia kuin natiivissa Linuxissa.
- `systemd` toimii nykyään oletuksena, mutta vanhemmissa WSL2-versioissa se pitää ottaa käyttöön erikseen.
- Verkkoyhteys voi joskus hävitä, jos Windowsin verkkoasetukset muuttuvat. Ratkaisu: `wsl --shutdown` ja käynnistä uudelleen.
- Windows Defender voi hidastaa tiedosto-operaatioita WSL2:n kanssa. Poikkeukset kannattaa lisätä Windows Defenderin asetuksista.

Jos WSL2 tuntuu liian rajoittavalta, Dual Boot on seuraava askel. Mutta aloittelijalle WSL2 riittää hyvin.

## Asenna peruspaketit Ubuntuun

Kun olet Ubuntun sisällä, ensimmäinen `sudo` kysyy salasanaa. Jos et ole vielä asettanut salasanaa, Ubuntu pyytää sitä heti.

Aseta salasana heti ekalla kerralla:

```bash
passwd
```

Tee siitä sellainen, jonka muistat. `sudo` kysyy sitä usein, eikä kukaan halua kaivaa lompakkoa joka kerta kun asennetaan paketti.

Sen jälkeen aloita peruspaketeista:

```bash
sudo apt update
sudo apt install -y curl git unzip zsh nano
```

Asenna Codex CLI:

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

DDEVin asennus Ubuntuun:

```bash
sudo true

sudo apt-get update && sudo apt-get install -y curl
sudo install -m 0755 -d /etc/apt/keyrings

curl -fsSL https://pkg.ddev.com/apt/gpg.key | sudo tee /etc/apt/keyrings/ddev.asc > /dev/null
sudo chmod a+r /etc/apt/keyrings/ddev.asc

sudo rm -f /etc/apt/keyrings/ddev.gpg /etc/apt/sources.list.d/ddev.list

printf "Types: deb\nURIs: https://pkg.ddev.com/apt/\nSuites: *\nComponents: *\nSigned-By: /etc/apt/keyrings/ddev.asc\n" | sudo tee /etc/apt/sources.list.d/ddev.sources >/dev/null

sudo apt-get update && sudo apt-get install -y ddev

mkcert -install
```

Tarkista, että DDEV löytyy:

```bash
ddev version
```

Luo WordPress-projekti:

```bash
mkdir -p ~/projects/oma-sivusto
cd ~/projects/oma-sivusto

ddev config --project-type=wordpress
ddev start

ddev wp core download
ddev launch
```

Nyt sinulla on Windowsilla Ubuntu-pohjainen dev setup, joka on paljon lähempänä oikeaa web-kehitysympäristöä kuin kasa satunnaisia Windows-asennuksia.

Ei täydellinen persoonallisuuskorjaus, mutta hyvä alku.

## Käytä Codexia, mutta älä ulkoista ajattelua

AI-työkalut ovat web-kehityksen aloittajalle hyödyllisiä.

Codexin voi ottaa käyttöön ChatGPT-tilillä tai API-avaimella. Käytännössä idea on tämä: saat projektin sisään työkalun, jolta voit pyytää apua muutoksiin, bugien etsimiseen, koodin selittämiseen ja pienten tehtävien tekemiseen.

Eli kyllä: käytä Codexia sopivan ChatGPT-paketin kautta tai API-avaimella sen mukaan, miten haluat käyttää työkalua ja maksaa siitä.

Ei siksi, että AI tekisi sinusta automaattisesti kehittäjän.

Vaan siksi, että aloittaminen on mukavampaa, kun vieressä on työkalu, jolta voi kysyä myös tyhmiä kysymyksiä ilman että kukaan huokailee vieressä.

Hyvä tapa käyttää Codexia:

```text
Selitä, mitä tämä tiedosto tekee.
```

```text
Etsi tästä bugi, mutta älä muuta mitään vielä.
```

```text
Tee tästä funktiosta selkeämpi ilman että käytös muuttuu.
```

```text
Lisää tähän virheenkäsittely ja kerro, mitä muutit.
```

```text
Tee tästä WordPress-shortcode, mutta pidä koodi pienenä ja helposti luettavana.
```

Huono tapa käyttää Codexia:

```text
Tee mulle koko webbisivu.
```

Tuo on hyvä tapa saada ulos jotain, joka näyttää netin keskiarvolta ja tuntuu siltä, että se on rakennettu viidestä eri tutorialista.

## Lisää OpenAI API -avain vain jos tarvitset sitä

Jos käytät Codexia ChatGPT-tilillä, et välttämättä tarvitse API-avainta ollenkaan.

Jos käytät OpenAI API:a tai haluat kirjautua Codexiin API-avaimella, lisää avain ympäristömuuttujaksi.

Älä laita API-avainta projektiin.
Älä laita sitä frontend-koodiin.
Älä laita sitä WordPress-teeman JavaScriptiin.
Älä laita sitä GitHubiin.
Älä laita sitä "poistan tämän kohta" -committiin.

API-avain on salasana, jolla voi syntyä laskua.

Avaa `.zshrc`:

```bash
nano ~/.zshrc
```

Lisää tiedoston loppuun:

```bash
export OPENAI_API_KEY="sk-proj-OMA_AVAIN_TAHAN"
```

Lataa asetukset uudelleen:

```bash
source ~/.zshrc
```

Tarkista, että muuttuja löytyy:

```bash
printenv OPENAI_API_KEY
```

Kirjaudu Codexiin API-avaimella:

```bash
printenv OPENAI_API_KEY | codex login --with-api-key
```

Hieman siistimpi tapa on pitää salaisuudet erillisessä tiedostossa:

```bash
mkdir -p ~/.config/secrets
nano ~/.config/secrets/openai.env
```

Lisää tiedostoon:

```bash
export OPENAI_API_KEY="sk-proj-OMA_AVAIN_TAHAN"
```

Lisää sitten `.zshrc`:hen:

```bash
[ -f ~/.config/secrets/openai.env ] && source ~/.config/secrets/openai.env
```

Tämä ei tee avaimesta maagisesti turvallista, mutta pitää `.zshrc`:n siistimpänä.

Git muistaa. Internet muistaa. Laskutus muistaa.

## AI tekee helposti geneeristä tavaraa

Codex ja muut AI-työkalut ovat hyviä apureita, mutta niillä on yksi ärsyttävä oletusasetus: ne tekevät helposti geneeristä tavaraa.

Jos pyydät:

```text
Tee moderni nettisivu.
```

Saat helposti saman hero-sectionin, pyöreät kortit, gradienttinapin, "Build better experiences" -otsikon ja layoutin, joka voisi olla minkä tahansa SaaS-startupin etusivu.

Eli juuri sitä samaa kamaa, jota internet on jo täynnä.

AI:ta pitää osata ohjata.

Ei riitä, että kirjoitat:

```text
Tee tästä parempi.
```

Kirjoita mieluummin:

```text
Käytä rohkeampaa typografiaa.
```

```text
Älä tee geneeristä SaaS-layoutia.
```

```text
Vältä sinivioletteja gradientteja.
```

```text
Käytä eri fontteja. Ei sitä samaa turvallista Inter/Arial-fiilistä.
```

```text
Ota visuaalista suuntaa sivustosta X, mutta älä kopioi sitä.
```

```text
Tee tästä vähemmän template.
```

```text
Anna kolme vaihtoehtoa: turvallinen, rohkea ja outo.
```

```text
Poista kaikki, mikä näyttää default landing pagelta.
```

```text
Tee tästä vähemmän corporate.
```

```text
Pidä rakenne yksinkertaisena, mutta tee ilmeestä tunnistettava.
```

AI toimii parhaiten silloin, kun et pyydä siltä vain lopputulosta, vaan annat sille suunnan.

Sama pätee koodiin.

Huono prompti:

```text
Tee WordPress-teema.
```

Parempi prompti:

```text
Tee WordPressiin yksinkertainen hero-komponentti, jossa on otsikko, ingressi, kaksi nappia ja taustakuva. Pidä markup selkeänä, älä käytä ylimääräisiä wrapper-div-elementtejä ja kirjoita CSS niin, että sitä on helppo muokata myöhemmin.
```

Tässä kohtaa AI muuttuu taikakoneesta työkaluksi.

Se ei päätä puolestasi, mikä on hyvää. Sinun pitää katsoa lopputulosta ja sanoa, mikä on tylsää, mikä on turhaa ja mikä ei sovi siihen, mitä ollaan tekemässä.

Jos et ohjaa AI:ta, saat internetin keskiarvon.

Ja internetin keskiarvo on aika usein beige nappi pyöreillä kulmilla.

## Tee terminaalista oma

Terminaalin ulkonäöllä ei periaatteessa ole väliä.

Käytännössä vietät siellä kuitenkin niin paljon aikaa, että siitä kannattaa tehdä siedettävä.

Jos prompt näyttää samalta harmaalta mössöltä joka kansiossa, et näe nopeasti, missä projektissa olet, mikä Git-branch on käytössä tai epäonnistuiko edellinen komento.

Tähän hyvä ratkaisu on Starship.

Starship on prompt, joka toimii monessa shellissä. Se näyttää hyödyllisiä tietoja kuten projektikansion, Git-branchin, Node-version, PHP-version ja komennon statuksen.

Asenna Starship:

```bash
curl -sS https://starship.rs/install.sh | sh
```

Lisää Zsh:n asetuksiin:

```bash
echo 'eval "$(starship init zsh)"' >> ~/.zshrc
```

Käynnistä shell uudelleen:

```bash
exec zsh
```

Jos ikonit näyttävät rikkinäisiltä neliöiltä, asenna Nerd Font ja valitse se Windows Terminalissa, iTermissä tai siinä terminaalissa, jota käytät.

Luo Starship-config:

```bash
mkdir -p ~/.config
nano ~/.config/starship.toml
```

Pieni aloitusconfig:

```toml
add_newline = true

[character]
success_symbol = "[➜](bold green)"
error_symbol = "[➜](bold red)"

[directory]
truncation_length = 3
truncate_to_repo = true

[git_branch]
symbol = "git: "

[nodejs]
symbol = "node: "

[php]
symbol = "php: "
```

Tämä ei tee sinusta parempaa kehittäjää.

Mutta ainakin näet, missä olet, ennen kuin ajat väärän komennon väärässä kansiossa.

Se on jo jotain.

## Lisää hyödylliset aliakset

Omaan `.zshrc`:hen kannattaa lisätä aliaksia. Ei siksi, että se näyttää hackerilta, vaan koska samojen komentojen kirjoittaminen uudestaan ja uudestaan on tylsää.

Avaa `.zshrc`:

```bash
nano ~/.zshrc
```

Lisää esimerkiksi:

```bash
alias ll="ls -lah"
alias gs="git status"
alias ga="git add ."
alias gc="git commit -m"
alias gp="git push"
alias gl="git log --oneline --decorate --graph --all"

alias dstart="ddev start"
alias dstop="ddev stop"
alias drestart="ddev restart"
alias dssh="ddev ssh"
alias dwp="ddev wp"
alias dcomposer="ddev composer"
```

Lataa asetukset:

```bash
source ~/.zshrc
```

Nyt voit kirjoittaa:

```bash
gs
dstart
dwp plugin list
```

Sen sijaan, että naputat samoja pitkiä komentoja kuin rangaistuksena siitä, että valitsit alan.

## Opettele Git heti alussa

Git ei ole lisäosa. Git on turvavyö.

Aloita näillä:

```bash
git init
git status
git add .
git commit -m "Initial commit"
git log --oneline
git diff
```

Tee committeja usein.

Ei näin:

```bash
git commit -m "changes"
```

Mieluummin näin:

```bash
git commit -m "Add hero section"
git commit -m "Fix mobile menu spacing"
git commit -m "Add contact form validation"
```

Hyvä commit-viesti on pieni palvelus tulevalle sinulle.

Ja tuleva sinä tarvitsee kaiken avun, koska nykyinen sinä kirjoittaa kuitenkin jotain outoa perjantaina klo 16.42.

## Tee yksi oikea sivusto

Tutorialit ovat hyödyllisiä, mutta niihin voi myös jäädä asumaan.

Jossain kohtaa pitää tehdä yksi oikea sivusto.

Ei täydellinen.
Ei palkittu.
Ei "case study tulossa pian" -portfoliohaamu.

Vaan oikea sivusto.

Se voi olla oma portfolio, pieni yrityssivu, blogi, yhdistyksen sivu tai testiprojekti, jolla on oma domain ja oikea hosting.

Tässä kohtaa opit asioita, joita local dev ei opeta:

- Miten domain osoitetaan palvelimelle.
- Miten SSH toimii.
- Miten HTTPS otetaan käyttöön.
- Miten varmuuskopiot tehdään.
- Miten deploy tehdään ilman paniikkia.
- Miten huomaat, että "toimii omalla koneella" ei ole tuotantostrategia.

Tämä on se kohta, jossa web-kehitys muuttuu oikeammaksi.

Valitettavasti se tarkoittaa myös, että asiat voivat mennä oikeasti rikki.

Hyvä. Siitä oppii.

## Hostaa sivusto vaikka Hetznerissä

Kun haluat oppia, miten sivusto toimii oikeassa maailmassa, ota pieni VPS vaikka Hetzneriltä.

Sinun ei tarvitse rakentaa täydellistä pilviarkkitehtuuria. Alussa riittää pieni palvelin, SSH-yhteys, domain, HTTPS ja yksi sivusto.

Minimiharjoitus:

- Luo VPS.
- Valitse Ubuntu.
- Lisää SSH-avain.
- Kirjaudu palvelimelle.
- Päivitä paketit.
- Asenna web server.
- Aseta domain osoittamaan palvelimelle.
- Ota HTTPS käyttöön.
- Julkaise sivusto.
- Tee varmuuskopio.
- Riko jokin pieni asia.
- Korjaa se.

### Aloituspalvelin ja root-salasana

Kun luot VPS:n Hetznerissä tai DigitalOceanissa, saat yleensä sähköpostiin root-käyttäjän salasanan tai SSH-avaimen.

Vaihda root-salasana heti ensimmäisellä kerralla:

```bash
passwd
```

Luo oma käyttäjä, ettei kaikkea tehdä rootilla:

```bash
adduser oma-nimi
usermod -aG sudo oma-nimi
```

Kirjaudu ulos ja kirjaudu takaisin omalla käyttäjällä:

```bash
ssh oma-nimi@SERVERIN_IP
```

Root-kirjautuminen kannattaa poistaa käytöstä. Avaa SSH-config:

```bash
sudo nano /etc/ssh/sshd_config
```

Muuta:

```text
PermitRootLogin no
PasswordAuthentication no
```

Käynnistä SSH uudelleen:

```bash
sudo systemctl restart sshd
```

Nyt palvelimelle pääsee vain SSH-avaimella, ei salasanalla.

SSH-yhteys näyttää esimerkiksi tältä:

```bash
ssh root@SERVERIN_IP
```

Paketit päivittyvät Ubuntu/Debian-palvelimella näin:

```bash
apt update
apt upgrade -y
```

Tässä ei ole tarkoitus, että sinusta tulee sysadmin yhdessä illassa.

Tarkoitus on ymmärtää, mitä tapahtuu sen jälkeen kun koodi ei enää elä vain omalla koneella.

Se tekee sinusta paremman web-kehittäjän, vaikka käyttäisit myöhemmin hallittua hostausta, kuten Kinstaa, Seravoa, WP Engineä tai mitä tahansa muuta.

## Älä aloita liian isosti

Älä aloita Kubernetesista.

Älä aloita mikropalveluista.

Älä aloita omasta frameworkista.

Älä käytä kolmea viikkoa dotfiles-repoon ennen kuin olet tehnyt yhden sivun.

Älä rakenna täydellistä design systemiä projektille, jossa on etusivu ja yhteystiedot.

Tee tylsä perusputki ensin:

- Local dev.
- Git.
- Editori.
- Terminaali.
- AI apuna.
- Yksi pieni projekti.
- Yksi oikea julkaisu.
- Yksi oikea korjaus.

Siinä on jo tarpeeksi.

Kun tämä toimii, voit lisätä vaikeustasoa.

## Mitä kannattaa opetella ensin?

Jos olet vasta aloittamassa webdevaamista, opettele nämä:

- HTML, jotta ymmärrät sivun rakenteen.
- CSS, jotta ymmärrät, miksi kaikki näyttää oudolta ja miksi `z-index: 999999` ei ole elämänhallintakeino.
- JavaScript, jotta ymmärrät, mitä selaimessa tapahtuu.
- PHP tai Node, jotta ymmärrät server-puolen perusteet.
- Git, jotta et elä vaarallisesti.
- Terminaali, jotta et pelkää omaa työkalupakkiasi.
- WSL2 ja Ubuntu, jos käytät Windowsia.
- DDEV, jotta local dev ei ole kaaos.
- Codex, jotta saat apua nopeammin.
- Starship ja `.zshrc`, jotta setup tuntuu omalta.
- Hosting, jotta ymmärrät, miten sivusto toimii oikeassa maailmassa.

Tämän jälkeen voit opetella Reactia, WordPressiä, Laravelia, Next.js:ää, testejä, CI/CD:tä, integraatioita ja kaikkea muuta, millä yksinkertaisista asioista saadaan kuulostamaan kalliimmilta.

## Lopuksi

Web-kehityksen aloittaminen ei vaadi täydellistä setupia.

Se vaatii toimivan setupin.

Käytä DDEViä. Käytä WSL2:ta ja Ubuntua Windowsilla. Tee Zsh:sta ja Starshipista itsellesi mukava. Käytä Codexia apuna, mutta älä anna sen ajatella kaikkea puolestasi. Lisää API-avain oikein, jos tarvitset sitä. Tee pieniä promptteja. Ohjaa AI:ta pois geneerisestä template-mössöstä. Hostaa yksi oikea sivusto jossain, vaikka Hetznerissä.

Tärkein neuvo on tämä:

Tee pieniä oikeita asioita alusta loppuun.

Rakenna jotain.
Julkaise se.
Riko jotain.
Korjaa se.
Tee seuraava paremmin.

Tervetuloa web-kehitykseen.

Se on välillä ärsyttävää, mutta ainakin ongelmat vaihtuvat tarpeeksi usein.
