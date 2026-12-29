# 🎲 Večer igara

Društvene igre za cijelu obitelj na pametnom TV-u. TV je ploča, a mobiteli su kontroleri.
Nema instalacije ni registracije: otvoriš stranicu na TV-u, skeniraš QR kod mobitelom i igraš.

Sve radi kao obična web-stranica (HTML + JavaScript), pa se može besplatno objaviti na **GitHub Pages**.

---

## Igre

| Igra | Igrača | Ukratko |
|---|---|---|
| **Država, grad, selo** | 1+ | Klasika na papiru ili na mobitelima: slovo, odbrojavanje, rječnik koji sam provjerava odgovore, glasanje i bodovi za brzinu. |
| **Jamb** | 1–8 | 6 kockica (broji se 5 najboljih). Stupci Dolje, Gore, Slobodno, Najava i Kontra najava. Upisuje se u **bilo koji stupac** (Dolje odozgo, Gore odozdo). Igra se sprema i može se nastaviti. |
| **Čovječe, ne ljuti se** | 2–4 | Klasična ploča: šestica za izlazak, 3 pokušaja, izbacivanje kući. Kockica se baca na mobitelu, a prazna mjesta može popuniti računalo. |
| **Crtaj i pogađaj** | 3+ | Jedan crta na mobitelu, ostali pogađaju. Više od 1700 riječi u tri težine. |
| **Tko laže?** | 3–8 | Svi izmisle lažni odgovor na čudno pitanje, a onda traže istinu. |
| **Mafija** | 4–12 | Tajne uloge (mafija, doktor, detektiv, građani). TV vodi noć i dan, a glasa se na mobitelu. |
| **Pogodi po emojijima** | 2–8 | Film, bajka, izreka ili mjesto u sličicama. Prvi pogodak nosi najviše bodova. |
| **Više ili manje** | 2–8 | Koji je grad veći, vrh viši, rijeka duža? Pitanja su sve teža iz kruga u krug. |
| **Tko je to rekao?** | 3–8 | Svi tajno odgovore na isto pitanje, a zatim pogađaju tko je što napisao. |
| **Mlin** | 2 | Dvoje ili jedan igrač protiv računala. 9 figura: postavljanje, pomicanje, skakanje s tri figure. Mlin uzima protivniku figuru. Potezi se igraju dodirom na ploči na mobitelu. |
| **Pogodi broj** | 1+ | Pitanja s brojem kao odgovorom (godine, udaljenosti, stanovnici…). Svi upisuju procjenu na mobitelu, bodovi ovise o tome koliko je blizu, a najbliži dobiva bonus. |
| **Najbrži prst** | 1–8 | Brzinski izazovi koji se igraju i mjere na mobitelu: reakcija, štoperica na 5,00 s, tapkanje, boje i brzi račun. |
| **Potapanje brodova** | 2 | Dvoje ili jedan igrač protiv računala. Tajna flota na mobitelu, gađanje dodirom, pogodak znači još jedan hitac. TV prikazuje obje mreže bez brodova. |
| **Tko je pojeo tortu?** | 2–6 | Detektivska igra kao Cluedo: 6 sumnjivaca, 6 pribora, 9 soba. Sumnjaš, drugi ti tajno pokažu kartu, a bilježnica na mobitelu sama bilježi tragove. Kriva optužba izbacuje iz pogađanja. |
| **Pikado** | 1–8 | Mobitel je strelica: uperiš ga u TV, ciljaš i zamahneš. Na bodove ili 301 do nule. |
| **Kuglanje** | 1–6 | Namjestiš kuglu, zamahneš mobitelom i pustiš prst. Pravo bodovanje (strike, spare), a zakretom zgloba dobiješ falš. |
| **Labirint s kuglicom** | 1–8 | Svi istodobno nagibom mobitela kotrljaju svoju kuglicu do cilja i izbjegavaju rupe. |
| **Utrka autića** | 1–8 | Mobitel je volan, dodir je turbo. Četiri staze, a računalo popunjava do četiri autića. |
| **Lov na boje** | 1–8 | TV zada boju, a igrači po stanu traže predmet te boje i snime ga kamerom. |
| **Vikni i skoči** | 1–8 | Lik skače na glas iz mikrofona: što glasnije, to više. |
| **Pogodi ton** | 1–8 | Poslušaš ton ili kratku melodiju i otpjevaš je, a TV uživo crta koliko si blizu. |

---

## Kako se igra

1. Na TV-u otvori adresu stranice, npr. `https://TVOJE-IME.github.io/IME-REPOZITORIJA/`.
2. Odaberi igru **daljinskim** ili **mobitelom**: izbornik ima mali QR kod „Biraj igru mobitelom”.
3. Igrači skeniraju QR kod (ili upišu kod od 5 slova) i upišu ime.
4. Igra kreće gumbom **Počni igru** na TV-u ili na mobitelu.

**Upravljanje s mobitela:** u svakoj igri dolje desno je gumb **📺 TV**. Preko njega se pokreće igra, ide dalje, završava igra ili se prelazi u drugu igru. Svi mobiteli tada prelaze zajedno, bez ponovnog skeniranja.

> Savjet: na TV-u pritisni **Cijeli zaslon**. TV i mobiteli trebaju internet jer se spajaju preko PeerJS posrednika, ali ne moraju biti na istoj Wi-Fi mreži.

---

## Objava na GitHub Pages

1. Napravi novi **javni** repozitorij na GitHubu.
2. Učitaj sve datoteke iz ove mape u korijen repozitorija (**Add file → Upload files**).
3. Otvori **Settings → Pages** i pod *Build and deployment* odaberi **Deploy from a branch**, granu `main` i mapu `/ (root)`.
4. Nakon minutu-dvije stranica je na `https://TVOJE-IME.github.io/IME-REPOZITORIJA/`.

Kad mijenjaš neku datoteku, samo je ponovno učitaj (zamijeni staru). Promjena se vidi za minutu-dvije. Ako TV prikazuje staru verziju, osvježi stranicu.

---

## Datoteke

### Izbornik i zajedničko

| Datoteka | Čemu služi |
|---|---|
| `index.html` | Izbornik igara na TV-u (s QR kodom za biranje mobitelom) |
| `izbor.html` | Izbornik igara na mobitelu |
| `daljinski.js`, `daljinski-mob.js` | Upravljanje TV-om s mobitela i zajednički prelazak u drugu igru |
| `senzori.js` | Nagib, zamah, mikrofon i kamera mobitela (za igre sa senzorima) |
| `peerjs.min.js` | Povezivanje TV-a i mobitela (PeerJS) |
| `qrcode.js` | Izrada QR koda |

### Igre (TV + mobitel + podaci)

| Igra | TV | Mobitel | Podaci |
|---|---|---|---|
| Država, grad, selo | `dgs.html` | `play.html` | `rjecnik.js` |
| Jamb | `jamb.html` | `jamb-igrac.html` | `jamb-pravila.js` |
| Čovječe, ne ljuti se | `covjece.html` | `covjece-igrac.html` | – |
| Crtaj i pogađaj | `crtanje.html` | `crtanje-igrac.html` | `crtanje-rijeci.js` |
| Tko laže? | `laze.html` | `laze-igrac.html` | `laze-pitanja.js` |
| Mafija | `mafija.html` | `mafija-igrac.html` | – |
| Pogodi po emojijima | `emoji.html` | `emoji-igrac.html` | `emoji-zagonetke.js` |
| Više ili manje | `vise-manje.html` | `vise-manje-igrac.html` | `vise-manje-podaci.js` |
| Tko je to rekao? | `tko-rekao.html` | `tko-rekao-igrac.html` | `tko-rekao-pitanja.js` |
| Mlin | `mlin.html` | `mlin-igrac.html` | – |
| Pogodi broj | `pogodi-broj.html` | `pogodi-broj-igrac.html` | `pogodi-broj-pitanja.js` |
| Najbrži prst | `prst.html` | `prst-igrac.html` | – |
| Potapanje brodova | `brodovi.html` | `brodovi-igrac.html` | – |
| Tko je pojeo tortu? | `torta.html` | `torta-igrac.html` | – |
| Pikado | `pikado.html` | `pikado-igrac.html` | `senzori.js` |
| Kuglanje | `kuglanje.html` | `kuglanje-igrac.html` | `senzori.js` |
| Labirint s kuglicom | `labirint.html` | `labirint-igrac.html` | `senzori.js` |
| Utrka autića | `auti.html` | `auti-igrac.html` | `senzori.js` |
| Lov na boje | `boje.html` | `boje-igrac.html` | `senzori.js` |
| Vikni i skoči | `skok.html` | `skok-igrac.html` | `senzori.js` |
| Pogodi ton | `ton.html` | `ton-igrac.html` | `senzori.js` |

Datoteke `putovanje*.html`, `putovanje-karta.js`, `putovanje-pitanja.js` i `putovanje-reljef.jpg` pripadaju staroj igri Putovanje po Hrvatskoj. Izbornik ih više ne koristi, pa se mogu obrisati.

---

## Dodavanje vlastitih pitanja i riječi

Svi podaci su u običnim `.js` datotekama i mogu se uređivati izravno na GitHubu (ikona olovke). Novi redak dodaj **prije** zadnjeg `];` i pazi na zareze i navodnike.

**Tko laže?** (`laze-pitanja.js`): kategorija, pitanje s `___`, istina, pa dvije rezervne laži. Više prihvaćenih oblika istine odvoji s `|`.
```js
["Hrvatska","Na otoku Susku žene tradicionalno nose vrlo kratke ___.","suknje|suknjice","pregače","rukave"],
```

**Pogodi po emojijima** (`emoji-zagonetke.js`): kategorija, emojiji, odgovor (više oblika odvojenih s `|`).
```js
["Film","🦁👑","Kralj lavova"],
```

**Tko je to rekao?** (`tko-rekao-pitanja.js`): samo pitanje.
```js
"Najbolja stvar kod ljeta?",
```

**Više ili manje** (`vise-manje-podaci.js`): u postojeću temu dodaj `["naziv", broj]`.
```js
["Šibenik",42599],
```

**Pogodi broj** (`pogodi-broj-pitanja.js`): kategorija, pitanje, točan broj i jedinica (`"g"` znači godina).
```js
["Hrvatska","Koliko stanovnika ima Zagreb prema popisu 2021.?",767131,"stanovnika"],
```

**Crtaj i pogađaj** (`crtanje-rijeci.js`): riječi su odvojene zarezima, a ima tri popisa: `1:` lako, `2:` srednje i `3:` teško.

**Država, grad, selo** (`rjecnik.js`): rječnik je velik i generiran programom, pa ga je najlakše ne dirati ručno. Odgovori kojih nema u rječniku ionako idu na glasanje.

---

## Igre sa senzorima

Pikado, Kuglanje, Labirint, Utrka autića, Lov na boje, Vikni i skoči i Pogodi ton koriste senzore mobitela.

- Igrač na mobitelu dodirne **Uključi senzor / mikrofon / kameru** i odabere „Dopusti”. To treba ponoviti u svakoj igri.
- Rade samo preko `https` adrese (GitHub Pages to ima), ne i kad se datoteka otvori izravno s diska.
- Ako mobitel nema senzor ili ga ne dopušta, igre s pokretom i Vikni i skoči mogu se igrati i dodirom.
- Zvuk se ne snima i ne šalje. U Lovu na boje na TV ide samo mali isječak snimljenog predmeta.
- Kod zamaha čvrsto drži mobitel!

---

## Napomene

- Stanje igre čuva TV. Ako se mobitel odspoji, samo ponovno otvori isti link i spojit će se pod istim imenom.
- Pitanja se pamte na TV-u i ne ponavljaju se dok se ne potroše sva iz kategorije.
- Igre rade u modernim preglednicima: Chrome, Edge, Firefox, Safari i preglednici na Android TV-u.
- Za veću preglednost TV-a dobro je smanjiti zoom preglednika na TV-u ili uključiti cijeli zaslon.

Ugodnu večer igara! 🎉
