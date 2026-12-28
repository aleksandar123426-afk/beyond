# BEYOND

BEYOND je dvojezični interaktivni vodič kroz svemir. Sadrži 104 članka, Sunčev sistem, 11 NASA modela, simulaciju crne rupe, multiverzum i alate za istraživanje. Projekat koristi Next.js, TypeScript, React Three Fiber i Three.js.

## Pokretanje iz GitHub repozitorijuma

Potrebni su Node.js 22 ili 24, npm i pregledač sa podrškom za WebGL 2. Nakon prijave na GitHub pokrenite sledeće komande.

```sh
git clone https://github.com/aleksandar123426-afk/beyond.git
cd beyond
npm ci
npm run dev
```

Otvorite [razvojni server](http://localhost:3000/). Ako je port zauzet, pratite adresu koju Next.js ispiše u terminalu.

## Produkcijska verzija

```sh
npm run check
npm run build
python3 serve.py
```

Komanda za izgradnju pravi direktorijum `out` sa gotovim sajtom. Taj direktorijum se generiše lokalno i nije deo Git istorije. Sadržaj direktorijuma može se objaviti u korenu statičkog HTTP servera.

Lokalni pokretač koristi Python 3 i otvara [sajt](http://localhost:3187/) ili prvi slobodan port. Na Mac računaru nakon izgradnje može se koristiti i **Pokreni BEYOND.command**. Za zaustavljanje servera pritisnite Control+C u terminalu.

## Istraživanje

- U vrhu izaberite EN pa Srpski. Meni sadrži sve sekcije, istoriju, omiljene teme, kalkulatore, kviz i izvore materijala.
- Miš ili dodir rotiraju 3D prikaze. Točkić ili dva prsta menjaju zum. Taster C menja filmski režim, / otvara pretragu, a Esc vraća na prethodni nivo.
- U Sunčevom sistemu birajte telo klikom ili iz liste. Brzina je izražena u simuliranim danima po sekundi. Kada su male planete ispod rezolucije ekrana, koristite listu. Uključite zvuk u donjem levom uglu. Jačinu podesite u podešavanjima.
- Omiljene teme, istorija i jezik čuvaju se u pregledaču po adresi i portu. Za ponovni pristup sačuvanim podacima koristite istu adresu.
- WebGL 2 je potreban. Statički sadržaj i modeli rade bez interneta kada je uključen lokalni server. Internet je potreban za spoljne izvore i [NASA sliku dana](https://science.nasa.gov/apod/). Izvorna objava ostaje na engleskom, uz autorstvo iz API-ja kada je dostupno. Upit se osvežava pri svakom otvaranju i jednom na sat dok je prozor slike otvoren.

## Kako tumačiti simulacije

Kružne putanje koriste srednja rastojanja i približne periode. Početni uglovi su odabrani radi preglednosti. Prava razmera koristi razmere prečnika i orbitalnih rastojanja. Položaji nisu efemeride. Pojas asteroida, rotacije i završno putovanje su ilustrativni. Mapa kandidata za život prikazuje šematske položaje i umetničke površine. Ne potvrđuje život ni na jednom svetu.

Crna rupa koristi približno optičko savijanje i Doplerovo pojačanje. Sat računa vreme posmatrača koji lebdi u Švarcšildovoj geometriji prema udaljenom satu, prema formuli Δτ = Δt √(1 − Rs/r). Prikaz ne integriše relativističke putanje zraka. Prolazak izvan horizonta je fikcija. Arhiva je urednički izbor javnih izvora. Fotografije daju kontekst, status se odnosi na opisanu tvrdnju.

## Izvori i zasluge

Svaki članak ima sopstvene izvore. [Poreklo NASA modela i izmene](public/models/credits.txt) uključuju reprezentativni lunarni modul, zajedničku geometriju sondi Voyager, ilustrativne boje SLS i Oriona i približan položaj motora šatla. BEYOND je nezavisan edukativni projekat.

Mape planeta, oblaka i prstenova potiču iz [Solar System Scope](https://www.solarsystemscope.com/textures/) pod licencom [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Promenjeni su veličina, kompresija i boje pri renderovanju. [Pluton](https://science.nasa.gov/resource/pluto-global-color-map/) je zasnovan na mapi NASA/JHUAPL/SwRI. Pozadina magline i ambijentalna muzika generisane su za BEYOND. Web Audio pravi efekte i menja zvučnu podlogu po sekciji. Fontovi su Manrope i Space Grotesk. Velike teksture, osvetljenje i broj čestica mogu uticati na brzinu. FPS je vidljiv u podešavanjima.
