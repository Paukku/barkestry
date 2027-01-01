# Barkestry: vaatimusmäärittely

Version 1 säännöt on päätetty. Myöhempien versioiden säännöt on hyväksytty
lähtökohdaksi, ja ne tarkistetaan uudestaan ennen kunkin version aloittamista.
Kaikkia numeroita voi säätää myöhemmin.

## 1. Pelin idea

Pelaaja hoitaa, kouluttaa ja kasvattaa koiria sukupolvesta toiseen. Tavoitteena on
pentue pentueelta parempi kanta ja lopulta oma rotu.

**Pelin kierto:** hoida → kouluta → ikäännytä → valitse pari → valitse ja nimeä
pentu → jatka pennulla.

### Suhde Howrseen
Howrsesta tulee pelisysteemin runko: päivittäinen hoito, nukkumaanmeno,
ikääntymispisteet, koulutus, periytyminen ja jalostusindeksi. Barkestry eroaa näin:

- Koirat, niiden oikeat rodut ja elinkaari.
- Ulkonäkö periytyy geeneinä. Howrsessa varsan väri arvotaan rodun sallituista
  väreistä.
- Pentueessa on 1–3 pentua, ja pelaaja valitsee niistä yhden.
- Sukulaisuudella on hinta, ja vieraan veren hankkiminen on osa peliä.
- Omat nimet, tekstit, kuvat ja laskukaavat. Mitään ei kopioida Howrsesta.

## 2. Nykytila

- Neljä aloituskoiraa: Luna (husky), Apollo (collie), Nova (valkoinenpaimenkoira)
  ja Rocky (husky).
- Leikkiminen, ruokinta ja lepo. Koiralla on energia ja nälkä. Ikä on täysiä vuosia.
- Vanhempi ja lapsi tai sisarukset eivät voi saada pentuja keskenään.
- Kaikki pennut syntyvät heti ja liittyvät kenneliin nimillä "Puppy 1–3".
- **Peli päättyy yhteen sukupolveen.** Vain Luna ja Rocky ovat sopiva pari, ja
  heidän pentunsa ovat keskenään sisaruksia.

## 3. Versio 1: kasvatuksen kierto

### Aika ja ikä
- V1.1 Syntymäpäivä on oikea päivämäärä.
- V1.2 Aloituskoirien syntymäpäivä on päivä, jona peli aloitettiin.
  Ne ovat silti heti 2-vuotiaita, koska ikä kertyy pelissä eikä kalenterissa.
- V1.3 Ikä tallennetaan kuukausina ja näytetään muodossa "2 y 3 mo".
- V1.4 "Next day" päivittää kaikki koirat: jokainen vanhenee 3 kuukautta ja energia
  palautuu.
- V1.5 Jos energiaa on vähintään 20, se palautuu 100:aan. Jos sitä on
  vähemmän, uusi energia on 50 + 2,5 × energia: 0 → 50 ja 10 → 75.

### Ikääntymispisteet
- V1.6 Yksi piste antaa yhdelle koiralle saman kuin "Next day": 3 kuukautta lisää
  ikää ja yöunet.
- V1.7 Käyttämättömät pisteet säilyvät.
- V1.8 Pisteitä saa yhden joka "Next day", ja peli alkaa 4 pisteellä.

### Tiineys ja pentue
- V1.9 Narttu ei synnytä heti. Pentue syntyy, kun narttu seuraavan kerran vanhenee
  uuden päivän tai pisteen takia. (Koiran oikea tiineys on noin
  2 kuukautta, joten yksi 3 kuukauden askel riittää.)
- V1.10 Tiinettä narttua ei voi astuttaa.
- V1.11 Kun pentue on syntynyt, kyseiselle nartulle ei voi tehdä mitään ennen kuin
  pentu on valittu. Muita koiria voi hoitaa ja astuttaa.
- V1.12 Jos pelaaja painaa "Next day" ennen valintaa, tämä narttu jää väliin: se ei
  vanhene eikä sen energia palaudu.
- V1.13 Pelaaja valitsee yhden pennun ja antaa sille nimen. Tyhjä nimi ei kelpaa.
- V1.14 Muut pennut muuttavat uusiin koteihin eli katoavat pelistä.

### Kasvatuksen rajat
- V1.15 Kasvatusikä alkaa 2 vuodesta.
- V1.16 Narttu voidaan astuttaa uudelleen, kun se on vähintään 12 kuukautta vanhempi
  kuin synnyttäessään.
- V1.17 Narttua ei astuteta enää 8-vuotiaana. Uroksella ei ole yläikärajaa eikä
  pentueiden enimmäismäärää. Tavoite on 2–3 pentuetta nartulle, katso laskelma.
- V1.18 Lomakkeessa näkyvät vain sopivat koirat. Emoksi voi valita vain nartun, jonka
  voi astuttaa nyt, ja isäksi vain uroksen, joka sopii valitulle emälle. Jos ketään
  ei ole, lomake kertoo sen.

**Ehtiikö narttu saada 2–3 pentuetta?** Pentueiden väli on vähintään 15 kuukautta:
12 kuukautta lepoa ja yksi 3 kuukauden askel tiineyttä.

| Ensimmäinen astutus | Mahdolliset astutukset | Pentueita enintään | Koulutuspäiviä sitä ennen |
|---|---|---|---|
| 2 v | 24, 39, 54, 69 ja 84 kk | 5 | 4 |
| 4 v | 48, 63, 78 ja 93 kk | 4 | 12 |
| 5 v | 60, 75 ja 90 kk | 3 | 16 |
| 6 v | 72 ja 87 kk | 2 | 20 |

Tavoite toteutuu, jos koulutus kestää 5–6 ikävuoteen. Koulutuksen teho säädetään
tämän mukaan versiossa 5.

### Uutta verta kenneliin
Tämä pitää olla jo versiossa 1, koska muuten kasvatus loppuu ensimmäisiin pentuihin.

- V1.19 Kennelin ulkopuolelta voi ottaa 2-vuotiaan koiran, joka ei ole sukua
  millekään koiralle. Pelaaja valitsee rodun ja sukupuolen.
- V1.20 Uuden koiran voi ottaa kerran neljässä päivässä eli kerran koiran vuodessa.
  Kun peliin tulee raha, raja korvataan hinnalla.

## 4. Versio 2: tallennus

- V2.1 Peli tallentuu selaimeen jokaisen muutoksen jälkeen.
- V2.2 Tallennuksessa on versionumero. Jos tallennusta ei voi avata, pelaajalle
  kerrotaan siitä ennen uuden pelin aloittamista.
- V2.3 Pelaaja voi aloittaa alusta. Peli kysyy ensin varmistuksen.

## 5. Versio 3: koiran oma sivu

- V3.1 Koiran nimestä pääsee sen omalle sivulle ja sieltä takaisin.
- V3.2 Sivulla näkyvät perustiedot, syntymäpäivä, vanhemmat, pennut ja toiminnot.
- V3.3 Etusivun kortissa näkyvät vain kuva, nimi, ikä, energia ja tärkein ilmoitus,
  esimerkiksi "Choose a puppy".
- V3.4 Koiran nimen voi vaihtaa.

## 6. Versio 4: hoito, terveys ja elinkaari

### Nukkumaanmeno
- V4.1 Jokainen koira laitetaan nukkumaan erikseen. Päivän vaihtuessa vain nukkuvat
  koirat vanhenevat 3 kuukautta ja saavat energiansa takaisin.
- V4.2 Päivän vaihtuessa kaikki hoidot nollautuvat.
- V4.3 Nukkuvalle koiralle ei voi tehdä mitään ennen uutta päivää.

### Terveys ja motivaatio
- V4.4 Nälkä poistuu. Tilalle tulevat terveys ja motivaatio, kumpikin 0–100.
- V4.5 Motivaatio laskee 10 joka päivä, jona koiraa ei harjattu. Alle 20 motivaatio
  laskee myös terveyttä.
- V4.6 Rajaton "Rest" poistuu, koska energia palautuu nukkumalla.

| Toiminto | Energia | Motivaatio | Terveys | Raja |
|---|---|---|---|---|
| Leikki | −10 | +10 | 0 | |
| Kävely | −15 | +5 | +5 | |
| Harjaus | 0 | +10 | 0 | kerran päivässä |
| Ruokinta | +20 | 0 | 0 | kerran päivässä |
| Herkku | 0 | +10 | −5 | |
| Eläinlääkäri | −20 | −10 | +40 | kerran päivässä |
| Koulutus | −20 | −10 | 0 | ks. versio 5 |

### Vanhuus
- V4.7 Terveyden yläraja on 100. Se alkaa laskea 9-vuotiaana joka kerta, kun koira
  vanhenee, hyvästä hoidosta huolimatta. Eläinlääkäri ei nosta terveyttä ylärajan yli.
- V4.8 Koira kuolee, kun sen terveys on 0. Elinikää ei arvota, vaan se seuraa hoidosta:

| Hoito 9 vuoden iästä alkaen | Yläraja laskee kerralla | Koira elää noin |
|---|---|---|
| erinomainen | 4 | 15 v |
| hyvä | 5 | 14 v |
| välttävä | 6 | 13 v |

- V4.9 Kuollut koira poistuu pihalta, mutta jää sukutauluun ja muistojen listaan.
  Sukutaulua tarvitaan sukulaisuuden laskemiseen.
- V4.10 Huono hoito laskee terveyttä minkä ikäisenä tahansa, joten koira voi kuolla
  myös nuorena. Huonoa hoitoa on esimerkiksi se, että koira menee nukkumaan liian
  väsyneenä. Peli varoittaa, kun terveys on alle 30.

### Päivän kello (myöhemmin, jos peli etenee)
- V4.11 Jokainen toiminto vie aikaa koiran päivästä, joten kaikkea ei ehdi tehdä.
- V4.12 Liian myöhään nukkumaan mennyt koira menettää terveyttä.

## 7. Versio 5: taidot ja jalostus

### Kolme eri lukua
| Luku | Mitä se on | Muuttuuko? |
|---|---|---|
| **Potentiaali** | synnynnäinen raja, johon taidon voi kouluttaa | ei koskaan |
| **Aloitustaito** | osa taidosta, joka on valmiina syntyessä | ei koskaan |
| **Taito** | tämänhetkinen osaaminen | nousee koulutuksella |

- V5.1 Taidot ovat aluksi nopeus, ketteryys ja tottelevaisuus. Kun rotuja ja
  kilpailuja tulee lisää, taitoja lisätään ja jokainen rotu saa oman taitojakaumansa.
- V5.2 Koulutus nostaa yhtä taitoa. Koulutus alkaa 12 kuukauden iässä.
- V5.3 Pieni motivaatio pienentää koulutuksen hyötyä.

### Jalostusindeksi (BLUP)
Oikea BLUP on tilastollinen arvio eläimen periytyvästä tasosta, ja siinä käytetään
myös sukulaisten tuloksia. Howrsen BLUP on pelattava versio siitä: se vaihtelee
välillä −100…+100, ja siihen vaikuttavat koulutus, kilpailuvoitot ja ikä.

- V5.4 Barkestryssä on oma "Breeding index", 0–100.
- V5.5 Se koostuu aluksi koulutuksesta (enintään 70) ja iästä (enintään 30, täynnä
  5-vuotiaana). Kilpailut tulevat mukaan myöhemmin.
- V5.6 5 vuotta on valittu siksi, että silloin narttu ehtii saada täydellä indeksillä
  enintään 3 pentuetta.

### Periytyminen
- V5.7 Pennun potentiaali = vanhempien keskiarvo + jalostusbonus + arvonta.
  Bonus on 0–3 vanhempien indeksien keskiarvon mukaan, ja arvonta on −5…+5.
 
- V5.8 Aloitustaito on 0–10 % potentiaalista vanhempien indeksin mukaan.
- V5.9 Koulutettu taito ei siirry pennulle suoraan. Esimerkki: emän nopeuden
  potentiaali on 60, ja se on koulutettu arvosta 5 arvoon 60. Pentu ei synny
  nopeudella 60, vaan sen pitää harjoitella itse. Koulutus ei silti mene hukkaan: se
  nostaa emän indeksiä, ja siksi pentu saa paremman potentiaalin ja aloitustaidon.

Kokeilin lukuja simulaatiolla: 10 sukupolvea, pelaaja valitsee aina parhaan pennun,
ja kumppani on samaa tasoa.

| Vanhempien indeksi | Nousu sukupolvessa | Pentueet, joissa paraskin pentu jää vanhempien tasosta |
|---|---|---|
| 0 | 0,8 | 29 % |
| 33 | 1,8 | 13 % |
| 67 | 2,8 | 5 % |
| 100 | 3,8 | 1 % |

Hyvin koulutettu pari parantaa kantaa siis lähes joka pentueessa.

### Pennun valinta
- V5.10 Jokaisesta pennusta näkyvät sukupuoli, väri, potentiaali ja aloitustaidot.
 

## 8. Versio 6: ulkonäön genetiikka

Koiralla on jokaisesta geenistä kaksi kopiota, yksi kummaltakin vanhemmalta. Piilevä
ominaisuus voi siis tulla esiin vasta lapsenlapsissa.

| Ominaisuus | Yksinkertaistus peliin |
|---|---|
| Pohjaväri | musta on hallitseva, ruskea peittyvä |
| Laimennus | peittyvä: musta → sininen, ruskea → vaaleanruskea |
| Punainen tai valkea turkki | peittyvä, peittää muut värit |
| Valkoiset merkit | ei, vähän tai paljon |
| Merle | hallitseva, laikukas turkki |
| Karvan pituus | lyhyt on hallitseva, pitkä peittyvä |
| Korvat | pysty, taittuva tai luppa |
| Häntä | suora tai kippura |

- V6.1 Oikeasti korviin ja häntään vaikuttaa monta geeniä. Pelissä riittää yksi.
- V6.2 Kahden merlen pari on oikeasti riski pentujen kuulolle ja näölle. Peli estää
  sen ja kertoo syyn.
- V6.3 Jokaisella rodulla on lista sallituista ominaisuuksista.
- V6.4 Koiran kuva piirretään geenien mukaan. Nyt se piirretään rodun mukaan, joten
  piirtäminen pitää muuttaa. Sen tekee Claude Code, eivät agentit.

## 9. Versio 7: sukulaisuus ja uusi veri

Nykyinen kielto "sukulaiset eivät käy" on liian karkea, kun sukupolvia kertyy. Tilalle
tulee **sukusiitosprosentti**, joka lasketaan sukutaulusta.

| Pari | Pentujen sukusiitos |
|---|---|
| Vanhempi ja lapsi, täyssisarukset | 25 % |
| Puolisisarukset, isovanhempi ja lapsenlapsi | 12,5 % |
| Serkukset | 6,25 % |
| Ei yhteisiä sukulaisia | 0 % |

- V7.1 Yli 12,5 % on kielletty. Puolisisarukset ovat nyt kiellettyjä, ja
  tämä sallisi ne haitan kanssa.
- V7.2 Jokainen täysi prosentti vähentää pennun potentiaalia 0,3 pistettä.
  Serkuksilla haitta on siis 1,8 ja puolisisaruksilla 3,6.
- V7.3 Lomake näyttää prosentin ja haitan ennen astutusta.

Uutta verta saa kolmesta paikasta:

1. **Toinen kennel:** ota aikuinen koira omaksi (versiosta 1 alkaen).
2. **Vieras uros:** astuta oma narttu ulkopuolisella uroksella. Uros ei muuta
   kenneliin. Näin toimitaan myös oikeasti.
3. **Löytökoira:** harvinainen tapahtuma, jossa koiralla on yllättävä ominaisuus.

- V7.4 Ulkopuolisen koiran potentiaali on noin 90 % pelaajan saman rodun keskiarvosta.
  Jos taso olisi aina sama kuin alussa, uusi veri pilaisi pitkälle viedyn kannan. Jos
  taso olisi sama kuin omilla koirilla, sukulaisuudella ei olisi merkitystä.

## 10. Versio 8: oma rotu

- V8.1 Pelaajalla on taso, joka nousee pentueista, koulutuksesta ja potentiaalista.
  Oman rodun luominen aukeaa tietyllä tasolla. (taso avoin)
- V8.2 Siihen asti vain saman rodun koirat voivat saada pentuja. Luvan jälkeen
  pelaaja voi risteyttää rotuja omassa rotuohjelmassaan.
- V8.3 Pelaaja antaa rodulle nimen ja valitsee tavoitteen: väri, karva, korvat, häntä.
- V8.4 Rotu hyväksytään, kun kolmannen polven koirat täyttävät tavoitteen ja rodulla
  on vähintään kuusi kantakoiraa, jotka eivät ole sukua.

**Miten uusi rotu saa jatkoa?**
- Kuusi kantakoiraa antaa alun, jossa on monta eri linjaa.
- Rotukirja pysyy auki: kantarotujen koiria saa käyttää myöhemminkin. Risteytyksen
  pennut ovat rodun "ehdokkaita", ja niiden kolmas polvi hyväksytään taas rotuun.
- Kun rotu on hyväksytty, muutkin kennelit alkavat kasvattaa sitä. Silloin siitä on
  tarjolla vieraita koiria samoin kuin muista roduista.

## 11. Myöhempiä ideoita

- **Kilpailut ja raha.** Kilpailut täydentäisivät jalostusindeksin. Kaikki koirat eivät
  voi kilpailla samoissa lajeissa: laji riippuu rodusta ja taidoista.
- **Grand Prix.** Harvoin järjestettävä suurkilpailu, johon pitää päästä karsinnoista.
- **Näyttelyt.** Avoin kysymys. Niissä ulkonäön genetiikalla olisi merkitystä myös
  ennen omaa rotua.
- **Pelaajien välinen kauppa.** Ei vielä mukana. Se vaatii palvelimen, käyttäjätilit ja
  suojan huijaamista vastaan, eli se on oma iso projektinsa. Huolesi siitä, että valmiin
  huippukoiran voi vain ostaa, voi ratkaista niin, että ostettu koira ei kerrytä
  kasvattajan tasoa.

## 12. Yhteiset säännöt

- Koirien arvot muuttuvat vain pelaajan toiminnoista. Oikeaa kalenteria käytetään vain
  syntymäpäivään.
- Satunnaisuus ja päivämäärä annetaan säännöille parametreina, jotta ne voi testata.
- Pelin tekstit ovat englanniksi.
- Peliä voi käyttää puhelimella ja näppäimistöllä.

## 13. Version 1 tehtävät agenteille

Esityö (Claude Code): testeille yhteinen apufunktio, joka tekee koiran. Nyt 14
testitiedostoa kirjoittaa koiran kaikki kentät itse.

1. Muuta ikä kuukausiksi.
2. Näytä ikä muodossa "2 y 3 mo".
3. Lisää koiralle syntymäpäivä.
4. Laske energia yön jälkeen.
5. Vanhenna yhtä koiraa: 3 kuukautta ja yöunet.
6. Lisää nartulle tiineys: astutus tallentaa tulevan pentueen.
7. Synnytä pentue, kun narttu vanhenee, ja muista sen ikä silloin.
8. Estä astutus: tiine, valinta kesken, alle vuosi synnytyksestä tai 8 vuotta täynnä.
9. Näytä lomakkeessa vain sopivat koirat.
10. Valitse ja nimeä pentu: se liittyy kenneliin ja muut katoavat.
11. Lisää kenneliin ikääntymispisteet ja käytä niistä yksi.
12. Vaihda päivä koko kennelille ja ohita narttu, jonka valinta on kesken.
13. Ota koira toisesta kennelistä, enintään kerran neljässä päivässä.
14. Näkymät: päivä ja pisteet, ikä ja syntymäpäivä, pennun valinta, uusi koira.
    Jokainen on oma tehtävänsä.

## Lähteet

- Howrsen ohjekirja: [aika ja ikääntyminen](https://www.howrse.co.uk/aide/manuelEleveur/),
  [kunto](https://www.howrse.co.uk/aide/manuelEleveur/?type=section-2-3),
  [lisääntyminen](https://www.howrse.co.uk/aide/manuelEleveur/?type=section-4-1),
  [genetiikka ja BLUP](https://www.howrse.co.uk/aide/manuelEleveur/?type=section-4-2)
- Turkin genetiikka: [UC Davis](https://vgl.ucdavis.edu/resources/dog-coat-color),
  [VCA](https://vcahospitals.com/know-your-pet/coat-color-genetics-in-dogs)
- Sukusiitos: [Embark](https://embarkvet.com/resources/oedipus-rex-inbreeding-its-consequences-and-its-quantification/)
