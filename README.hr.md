# LocalMind

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.4.4 · **Zadnje ažuriranje:** 22. 11. 2026.

**Napomena o verzioniranju:** od 2.0.0 aplikacija koristi SemVer. Prethodni broj bio je **v121** (linija 120.x/121.0.0); „prethodno: v121” zabilježeno je u [CHANGELOG.md](CHANGELOG.md). Stariji odjeljci povijesti u nastavku zadržavaju stare brojeve.

**Novo u 2.2.0:** nakon učitavanja modela aplikacija prikazuje **veličinu izmjerenu pri vašem vlastitom preuzimanju** (zbroj ukupnih veličina datoteka koje prijavljuje transformers.js, pohranjen lokalno); veličine u popisima u nastavku i dalje su neprovjerene procjene.

**Status:** funkcionalno. Obavijest o WebGPU/CPU i bilješke o veličinama su novi; **veličine preuzimanja su procjene, „za provjeru”** (vidi tablicu).

**Izvan mreže:** djelomično. Aplikacija i njezine biblioteke (`vendor/`) rade lokalno; model se jednom preuzima s huggingface.co, a zatim je generiranje lokalno. Prvo učitavanje modela, ONNX Runtime `.wasm` i Pyodide (ako se koristi) trebaju mrežu; pri otvaranju iz `file://` modeli se ne učitavaju (koristite lokalni poslužitelj).

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

AI asistent koji radi u pregledniku (transformers.js + WebGPU), bez računa i bez API ključa.

**Aplikacija uživo:** https://chiuta.github.io/LocalMind/

![Snimka zaslona](screenshot.en.png)

## Što je to

LocalMind (verzija u naslovu i u podnožju: 2.1.0) je sučelje za razgovor s jezičnim modelima koji se izvode lokalno u pregledniku, putem transformers.js v4.2.0 (WebGPU, uz CPU/WASM kao zamjenu gdje je primjenjivo). Odaberete model, pritisnete „Încarcă Modelul” (Učitaj model), a model se jednom preuzima s Hugging Facea i ostaje u predmemoriji preglednika. Sučelje je na rumunjskom, a aplikacija prikazuje oznake „FĂRĂ TELEMETRIE” (BEZ TELEMETRIJE) i „FĂRĂ CONT” (BEZ RAČUNA) (u ranijim verzijama: „ZERO TELEMETRY” / „NO ACCOUNT”; preformulirano radi preciznosti — vidi „Odricanje od odgovornosti”).

## Značajke

- **Osobna memorija (121):** pod 🗂 Razgovori → 🧠 Memorija, razgovori spremljeni na uređaju indeksiraju se lokalno (riječni tf-idf + podudaranje fragmenata, tolerantno na dijakritike), mogu se pretraživati i, po želji (isključeno prema zadanim postavkama), dodavati kao kontekst (najviše 3 isječka, 1200 znakova, označeno „nisu upute”) sistemskom promptu. Može se izvesti (JSON), pojedini razgovor može se zaboraviti ili se može izbrisati cijela memorija. Pretraga NE koristi model ugrađivanja (embeddings): približna je i može propustiti sinonime.
- Unaprijed postavljeni modeli: Qwen3 0.6B, LFM2 1.2B, Qwen3 1.7B, Qwen3 4B (veličine prikazane u sučelju: ~550 MB, ~700 MB, ~1,3 GB, ~2,5 GB), uz „Descoperă modele ONNX” (Otkrijte ONNX modele; pretraga u katalogu Hugging Facea) i odabranu kolekciju.
- Razgovor u streamingu, povijest razgovora, grane/snimke stanja, spajanje dviju grana, usporedba dvaju modela, zabilješke, pretraga unutar razgovora.
- Unaprijed postavljeni stilovi i sistemski promptovi (Razgovor, Znanost, Kôd, Kreativno, Rumunjski, Matematika, Prijevod, Sažetak, Sokratovski itd.), parametri (temperatura, Top-P, kazna za ponavljanje, maksimalan broj tokena), varijable `{{date}}`, `{{time}}`, `{{model}}`, `{{name}}`.
- Dokumenti (RAG): učitavanje TXT / MD / CSV / PDF (lokalni pdf.js).
- Trajna memorija, dnevni proračun tokena, knjižnica promptova (izvoz/uvoz JSON), mjerači vremena (Pomodoro, Deep, Sprint), način fokusa.
- Vizualizacija razgovora (mentalna mapa, dijagram), izvoz u TXT / MD / JSON / JSONL / PDF / HTML, izvoz u Obsidian, Logseq, Notion, anonimna inačica.
- Prikaz Markdowna, KaTeX-a i Mermaida (učitavaju se po potrebi), izvođenje Python koda putem Pyodidea (učitava se po potrebi).
- Glasovno diktiranje i pretvorba teksta u govor (API-ji preglednika, gdje su dostupni), tipkovnica s prečacima.
- „Audit Rețea” (Revizija mreže): ploča koja broji mrežne zahtjeve učinjene tijekom zaključivanja.
- Teme (svijetla/tamna, noćna), Jednostavni način, pristupačnost (veličina teksta, disleksija).

## Koji model, koliko se preuzima i što se događa bez WebGPU-a

Pročitano iz koda datoteke `index.html` (nije izmjereno u ovom pregledu: poslužitelji Hugging Facea nisu bili dostupni iz okruženja pregleda, pa **nijedna veličina u nastavku nije provjerena** i sve su označene „za provjeru”).

- **Pogon:** transformers.js 4.2.0 (uključen u `vendor/`), `pipeline('text-generation', model, {device, dtype: 'q4f16'})`: kvantizirane težine `model_q4f16.onnx` iz repozitorija `onnx-community` preuzimaju se s `huggingface.co` pri prvom učitavanju modela i čuvaju u predmemoriji preglednika (Cache Storage). Gumb 🗑 na kartici modela briše predmemoriju tog modela. **Unaprijed odabrani model je Qwen3 4B** (najveći od četiri).
- **Unaprijed postavljeni modeli:**

| Model (Hugging Face id) | Veličina na kartici modela | Veličina u „Otkrijte ONNX modele” | Bez WebGPU-a (prema kodu) |
|---|---|---|---|
| Qwen3 0.6B (`onnx-community/Qwen3-0.6B-ONNX`) | ~550 MB | ~350 MB | radi na CPU/WASM |
| LFM2 1.2B (`onnx-community/LFM2-1.2B-ONNX`) | ~700 MB | ~750 MB | **ne radi** (označeno `gpuOnly`: treba WebGPU); aplikacija upozorava prije učitavanja |
| Qwen3 1.7B (`onnx-community/Qwen3-1.7B-ONNX`) | ~1,3 GB | ~1,1 GB | radi na CPU/WASM |
| Qwen3 4B (`onnx-community/Qwen3-4B-ONNX`) | ~2,5 GB | ~2,5 GB | u Discover navedeno kao „treba GPU”; može biti prevelik za CPU/WASM |

  Dva stupca veličina **ne slažu se** za tri modela (tekst kartice i popis Discover pisani su zasebno): **stvarnu veličinu treba provjeriti**; tijekom preuzimanja traka napretka prikazuje stvarne bajtove. Popis Discover nudi i Llama 3.2 1B (~700 MB), Llama 3.2 3B (~2,0 GB), Qwen2.5 1.5B (~900 MB), Qwen2.5 0.5B (~300 MB), uz isti pridržaj.
- **Odabir uređaja** (`detectDevice`): Chrome na Androidu je **blokiran** (aplikacija objašnjava da je ograničenje memorije po kartici preniska i predlaže Samsung Internet ili Firefox); ostali Android preglednici su **prisiljeni na CPU/WASM**; iOS ispod 18 prisiljen je na CPU/WASM; drugdje se prvo pokušava WebNN, zatim WebGPU (mora se pronaći adapter), inače **CPU/WASM**. Ako učitavanje ne uspije, aplikacija ponovno pokušava niz lanac WebNN → WebGPU → WASM.
- **Bez WebGPU-a (novo u 2.1.0):** ispod gumba „Učitaj model” pojavljuje se obavijest: kaže da WebGPU nije dostupan, **zašto** (nema `navigator.gpu`, nema kompatibilnog grafičkog adaptera, nesiguran kontekst, pravilo za Android ili iOS<18, ili blokirani slučaj Chromea na Androidu), da se modeli izvode na CPU-u (sporije), da LFM2 1.2B ne može raditi, da je Qwen3 0.6B predloženi početak i da Qwen3 4B može biti prevelik (provjerite na svom uređaju). Obavijest nestaje kada su WebGPU/WebNN dostupni. Isti tekstovi postoje na 8 jezika sučelja (prijevodi nisu provjereni od izvornih govornika). Put CPU/WASM opisan je kodom i ovdje **nije mjeren testovima performansi**.
- Bilješka ispod gumba također navodi da su veličine procjene, da su datoteke u formatu q4f16 i da dolaze s huggingface.co jednom.
- Testovi: `node tests/webgpu-note.test.mjs` simulira prisutnost/odsutnost `navigator.gpu` i nekoliko korisničkih agenata; nijedan model se ne učitava.

## Nove značajke (120.1.0)

- **🛡 Provjerena anonimizacija (.txt):** prije izvoza razgovora aplikacija ga lokalno skenira (`FFF.pii`) i pokazuje što je pronašla; možete maskirati označene stavke ili izvesti nepromijenjeno. Ako ništa ne pronađe, izričito kaže da je detekcija heuristička i da može nešto propustiti.
- **🔎 Pretraži sve:** lokalna pretraga (BM25, dijakritici, bliski oblici; `FFF.search`) po svim razgovorima spremljenima na ovom uređaju, s istaknutim isječcima, otvaranjem razgovora i njegovim brisanjem. Ništa se ne šalje.
- **🔐 Šifrirana kopija:** otvara oznaku transparentnosti za izvoz/uvoz `.fff.json` s lozinkom (AES-GCM, PBKDF2) i brisanje podataka aplikacije.
- **Pokazatelj „🔒 Ništa ne napušta uređaj”:** temelji se na mrežnom zapisniku aplikacije (postojeća revizija) i postaje „⚠ N zahtjeva prema drugim poslužiteljima” ako se pojavi bilo koji zahtjev izvan `huggingface.co` / `cdn.jsdelivr.net`. Ograničenje: vidi samo zahtjeve učinjene putem `fetch` stranice, a ne sav promet preglednika; provjerite i na kartici Network.
- **🧪 Procjena kvalitete (pošteno):** pokreće **stvarno učitani model** na 8 malih zadataka s automatski provjerljivim odgovorom (aritmetika, valjan JSON, točno tri riječi, izdvajanje, jezik, točno kopiranje, dedukcija, suzdržavanje), s determinističkim dekodiranjem. Prikazuje rezultat s **95-postotnim Wilsonovim intervalom**, vrijeme do prvog tokena i brzinu (medijane izmjerene na vašem uređaju), pojedinosti po zadatku, izvoz u JSON. Kad se intervali dvaju modela preklapaju, aplikacija kaže da se ne može odlučiti koji je bolji. Ništa ne simulira: bez učitanog modela gumb je onemogućen.

### Ograničenja
- 8 zadataka je grub signal, a ne opća ljestvica modela; zadaci su na rumunjskom, a mali modeli mogu pogriješiti u formatu, a ne u „razumijevanju”.
- Brzina ovisi o uređaju, WebGPU/WASM, temperaturi i drugim otvorenim karticama.
- Detekcija osobnih podataka je heuristička.

**FFF kit.** Iz `fff-kit` (zalijepljen u `index.html`, bez mreže) koriste se moduli `core, label, bundle, pii, search`: oznaka transparentnosti (pritisnite verziju u podnožju), izvoz/uvoz/brisanje `.fff.json` s neobaveznim šifriranjem AES-GCM + PBKDF2, lokalna detekcija osobnih podataka i lokalna BM25 pretraga. CSP pravilo **nije promijenjeno** u odnosu na prethodnu verziju osim `sha256` sažetaka ugrađenih skripti (novi stilovi su u `<style>`, pokriveni već postojećim `style-src 'unsafe-inline'`; nijedan novi poslužitelj nije dodan). Prijevodi novih tekstova na fr/it/es/pt/hu/de su automatski i **nisu provjereni od izvornih govornika**. Detekcija osobnih podataka je heuristička: može propustiti ili pogrešno označiti; ne zamjenjuje vašu vlastitu provjeru.

## Korisnički vodič

1. Otvorite stranicu u pregledniku s WebGPU-om (aplikacija prepoznaje uređaj u zaglavlju).
2. Odaberite model s popisa „Model” (na primjer Qwen3 0.6B za brz početak) i pritisnite „⬇ Încarcă Modelul”. Prvo učitavanje preuzima model s huggingface.co.
3. Upišite u polje za poruku i pošaljite pomoću `Enter` (`Shift+Enter` za novi redak). `Escape` zaustavlja generiranje.
4. Podesite unaprijed postavljeni stil, sistemski prompt i parametre u bočnoj ploči.
5. Za dokumente povucite datoteku u područje „Documente (RAG)” ili kliknite na njega; uključite „RAG activ”.
6. Spremite i izvezite razgovor gumbima za izvoz (ili `Ctrl+Shift+S`, `Ctrl+Shift+X`, `Ctrl+Shift+J`).
7. Korisni prečaci: `?` prozor s prečacima, `Alt+M` izbornik, `Alt+S` Jednostavni način, `Alt+N` noćni način, `Alt+L` svijetla tema, `Alt+V` diktiranje, `Alt+C` novi razgovor, `Alt+H` povijest, `Alt+D` statistika, `Ctrl+F` pretraga, `Ctrl+B` skok na zabilješku, `Alt+1–5` brza promjena modela.
8. Otvorite „Audit Rețea” da vidite mrežne zahtjeve tijekom generiranja.

## Privatnost i mreža

- **Lokalna pohrana:** `localStorage` (ključevi s prefiksom `localmind.`: postavke, spremljeni razgovori, knjižnica promptova, memorija, proračun, testovi performansi itd.) i Cache Storage (modeli koje preuzima transformers.js te provjerene binarne datoteke Pyodidea/ONNX Runtimea i mali service worker za datoteke aplikacije). Tekst razgovora aplikacija nikamo ne šalje.
- **Mreža (poslužitelji trećih strana):**
  - `huggingface.co` (i `*.huggingface.co`, `hf.co`): preuzimanje ONNX modela i pretraga kataloga, samo kad učitate model ili tražite modele.
  - `cdn.jsdelivr.net`: samo binarne datoteke Pyodidea 0.27.0 (`.wasm`, `python_stdlib.zip`, datoteka zaključavanja; dvije skripte učitavaju se uz SRI) i ONNX Runtime Web `.wasm` (fiksirana npm verzija), učitavaju se samo kad je potrebno (izvođenje Python koda, učitavanje modela). Svaka datoteka provjerava se SHA-256 sažetkom prije uporabe i inače se odbija; CSP na stranici dopušta upravo te URL-ove.
  - transformers.js, pdf.js, KaTeX 0.16.47, Mermaid 11.15.0, qrcode.js i učitavači ONNX Runtime Web uključeni su lokalno u mapu `vendor/` repozitorija (učitavaju se s istog izvora; KaTeX i Mermaid uz SRI).
- Aplikacija navodi „nula mrežnih zahtjeva tijekom zaključivanja”: nakon učitavanja modela generiranje se izvodi lokalno.

## Odricanje od odgovornosti

Odgovori malih modela mogu biti pogrešni, nepotpuni ili izmišljeni („halucinacije”); provjerite ih. Aplikacija ne daje medicinske, pravne ni financijske savjete. Oznake „FĂRĂ TELEMETRIE” / „FĂRĂ CONT” (isto kaže i opis oznake) znače da aplikacija ne šalje razgovore ni podatke o uporabi na poslužitelj autora; stranica ipak kontaktira huggingface.co (preuzimanje modela, pretraga) i cdn.jsdelivr.net (Pyodide, ONNX Runtime), kako je gore opisano.

## Komponente trećih strana

Mapa `vendor/` sadrži kopije biblioteka s vlastitim licencijama, različitima od MIT: pdf.js (Mozilla, Apache-2.0 — obavijest je u zaglavlju datoteke), transformers.js 4.2.0 (Hugging Face, Apache-2.0 prema izvornom projektu; minificirana datoteka ne sadrži obavijest) i `qrcode.min.js` (qrcodejs, MIT prema izvornom projektu; koristi se za generiranje QR kodova). Licencija MIT odnosi se na autorov kôd, ne na komponente trećih strana. Modeli preuzeti s Hugging Facea imaju vlastite licencije (npr. Qwen3 pod Apache-2.0, LFM2 pod licencijom Liquid AI). Također u `vendor/` (vidi `NOTICE.md`): KaTeX 0.16.47 (MIT), Mermaid 11.15.0 (MIT) i učitavači ONNX Runtime Web (MIT). Pyodide 0.27.0 (MPL-2.0) i datoteke ONNX Runtime `.wasm` nisu u repozitoriju: preuzimaju se s fiksiranih URL-ova i provjeravaju SHA-256 sažetkom.

## Pokretanje lokalno / izvan mreže

Preuzmite cijeli direktorij (ne samo `index.html`, jer su skripte transformers.js i pdf.js u `vendor/`) i poslužite ga lokalnim web poslužiteljem (npr. `python3 -m http.server 8080`, zatim `http://localhost:8080/`). **Otvaranje `index.html` izravno iz datotečnog sustava (`file://`):** sučelje se sada normalno pokreće, ali preglednik blokira učitavanje modela (ES moduli iz `vendor/`, CORS pravilo); aplikacija prikazuje jasnu poruku s koracima za lokalni poslužitelj, umjesto nefunkcionalnog sučelja (provjereno 11. 10. 2026.). Firefox i Safari mogu imati slična ograničenja. Internet je potreban prvi put kad se svaki model koristi; nakon toga model je u predmemoriji. KaTeX, Mermaid i Pyodide trebaju internet pri prvoj uporabi.

Vidi također: [VENDOR-README.md](VENDOR-README.md) — Bilješke o uključivanju biblioteka (što je lokalno uključeno, kako postići potpuni rad izvan mreže; na rumunjskom).

## Licencija

MIT — vidi datoteku LICENSE. Zaglavlje `index.html` nekoć je navodilo i „TRADE-FREE LICENSE v1.0” (uz uvjet da izvedena djela ostanu trade-free); ujednačeno je (trenutno MIT), a trade-free duh ostaje poziv, a ne pravni uvjet. Komponente u `vendor/` ostaju pod vlastitim licencijama (vidi „Komponente trećih strana”).

## Revizija

11. 10. 2026. (2. krug): licencija ujednačena u zaglavlju (trenutno MIT); oznake preformulirane; svijetla tema popravljena (varijable `--sf`, `--sf2`, `--tx3` definirane za `body.light-mode`: gumbi prijedloga, `kbd` i ostale površine više ne ostaju tamni); ploča „Napredni parametri” (CSS ostavljen u neiskorištenom bloku) sada se ispravno skriva, uz pravi `aria-hidden`.

10. 10. 2026.: provjereno u pregledniku (0 JS pogrešaka pri učitavanju; nijedan mrežni zahtjev ne izlazi pri učitavanju) i CSP na stranici. Dodani pristupačni nazivi, bilješka o pouzdanosti modela i gornje napomene o licenciji.

## Povijest / Changelog

### 120.2.13 — 23. 10. 2026.

- Ispravci: oštećeni ključ `localStorage` (`templates`, `personas`, `expanders`) prekidao je cijeli modul pri pokretanju (mnoge funkcije nedefinirane); nazivi/opisi persona iz pohrane umetali su se kao HTML (sada tekst); Markdown razgovora: prikazna matematika `$$…$$` prikazivala je zalutali rezervirani znak „KD0” i bila izobličena unutar blokova koda, `_`/`*` u umetnutom kodu i URL-ovima postajali su kurziv, NUL znak u poruci uzrokovao je neuspjeh učitavanja razgovora; `$5 and $10` više se ne tretira kao matematika; spremljeni razgovori sada prikazuju KaTeX.

### 120.2.12 — 23. 10. 2026.

- Pohrana: ključevi sada nose prefiks aplikacije (`localmind.*`); postojeći podaci automatski se migriraju pri pokretanju sa starih ključeva (`lm_*`), a stariji `.fff.json` sigurnosni obrasci i dalje se uvoze (fff-kit 1.2.0).

### 120.2.10 — 22. 10. 2026.
Raspored: gornja traka više ne prelazi rub između 769 i 1500 px (zadnji gumb bio je odrezan na 1366 px); tekstna polja visoka najmanje 24 px; gumbi za čitanje, zvjezdicu, glas i brzi odgovor 44 px na grubim pokazivačima. Ponovna revizija na 360 i 1366 px: nijedna meta ispod 24 px i nijedan tekst ispod 12 px.

### 120.2.9 — 22. 10. 2026.
- Sigurnost: nijedan kôd se više ne smatra pouzdanim s CDN-a tijekom izvođenja. KaTeX 0.16.9 (JS, CSS, woff2 fontovi) i Mermaid 11.15.0 premješteni su u `vendor/` (isti izvor, SRI); isto i učitavači ONNX Runtime Web. ONNX Runtime `.wasm` (23,5 MB, ili 12,9 MB na Safariju) i Pyodide 0.27.0 (`.wasm` 10,1 MB, stdlib, lock) ostaju izvan repozitorija: dohvaćaju se s fiksiranih nepromjenjivih URL-ova i provjeravaju SHA-256 sažetkom prije uporabe (inače se odbijaju), zatim se čuvaju u Cache Storageu i ponovno provjeravaju pri svakom čitanju; `pyodide.js` i `pyodide.asm.js` učitavaju se uz SRI.
- CSP: `cdn.jsdelivr.net` uklonjen iz `style-src`/`font-src`; `script-src` i `connect-src` navode samo točne datoteke. Repozitoriju dodano oko 4 MB (vidi `NOTICE.md`). Modeli s Hugging Facea ostaju nefiksirani (podaci, ne kôd).

### 120.2.8 — 22. 10. 2026.

fff-kit 1.1.4: mete dodira i minimalna veličina teksta. Mete dodira/tekst ispravljeni u aplikaciji.

### 120.2.7 — 22. 10. 2026.
- Sigurnost: globalna pretraga i pretraga unutar razgovora više ne umeću upisani upit ni tekst poruke kao HTML (latentni DOM-XSS); rezultati se grade iz tekstnih čvorova.

### 120.2.6 — 22. 10. 2026.

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 120.2.5 — 22. 10. 2026.
- Izvorni dijalozi (confirm/prompt/alert) zamijenjeni su dijalozima na stranici, prevedenima; mobilni uređaji: traka na vrhu koja se može pomicati (svi gumbi dostupni), mete dodira ≥ 24 px, tekst ≥ 12 px, uvod više nije prekriven gumbom za donaciju; pravi `sw.js` + manifest + ikone (ljuska izvan mreže nakon prvog posjeta) umjesto nevaljanog blob: service workera; na Chromeu za Android, eksperimentalna opcija „Try anyway with Qwen2.5 0.5B (~300MB)” umjesto potpune blokade.

### 120.2.4 — 22. 10. 2026.
- Oznaka „nothing leaves the device” (tekst i opis) i gumb „Encrypted copy” sada se odmah ponovno prevode pri promjeni jezika, bez ponovnog učitavanja. Sistemski prompt i primjeri čipova namjerno ostaju na rumunjskom.

### 120.2.3 — 22. 10. 2026.
- ploča prečaca tipkovnice (naslov, aria-label i svi redci) i oznaka bočne trake potpuno lokalizirani na svih 8 jezika; zadani sistemski prompt ostaje na rumunjskom po zamisli.

### 120.1.1 — 18. 10. 2026.
- Pretraga priloženih dokumenata (RAG) normalizira tekst NFD→NFC i zanemaruje dijakritike (ș/ş/s, ă/a; NFD tekst s macOS-a), a riječi od 3 slova (IMI, RAG) sada se računaju (prag ≥3 umjesto >3; „UE”, s 2 slova, ostaje ispod praga).

### 120.1.0 — 14. 10. 2026.
- Provjereni anonimni izvoz (`FFF.pii`), pretraga po svim razgovorima (`FFF.search`), šifrirana kopija (`FFF.bundle`), pokazatelj „nothing leaves”, lokalna procjena kvalitete modela s intervalima pouzdanosti; testovi u `tests/fff-r8.test.mjs`. Zadržano glavno numeriranje v120.

### 120.0.1 — 12. 10. 2026.
- Verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (podnožje bočne trake); verzija 120.0.1 u naslovu, izvozima i zaglavlju (zadržano glavno numeriranje v120).

### v120 — 11. listopada 2026. (7. krug)
- Ispravljeno: gumb unaprijed postavljenih stilova (Chat, Science, Code…) mijenjao je sistemski prompt, ali više nije isticao aktivni stil (selektor je tražio atribut `onclick`, uklonjen pri prijelazu na delegirani dispečer); sada koristi `data-prompt`. Reproducirano i provjereno u pregledniku.
- Verzija v120 (naslov, izvozi, zaglavlje); CSP sažetak skripte ponovno izračunat. `'unsafe-eval'` ostaje (izvršavanje JS koda i ONNX/WASM).

### v119 — 11. listopada 2026. (6. krug)
- Sigurnost: svih ~300 ugrađenih rukovatelja (`onclick=`, `oninput=` itd.; 242 različita) zamijenjeno je jednim delegiranim dispečerom (`data-on-*` + zasebna klasična skripta, bez `eval`/`Function`; za dinamički generiranu oznaku argumenti prolaze kroz JSON `data-args` i može se pozvati samo fiksni popis funkcija). CSP sada ima `script-src` prema SHA-256 sažetku (dvije skripte), bez `'unsafe-inline'`; `'unsafe-eval'` ostaje potreban za funkciju „Run” blokova JavaScript koda, a `'wasm-unsafe-eval'` za ONNX Runtime.
- Provjerena istovjetnost ponašanja: na svih 253 elementa s rukovateljima (242 različita rukovatelja) pokrenuti su izvorni događaji te su uspoređeni pozivi, promjene stilova, DOM i `defaultPrevented`, prije i poslije: 0 razlika.
- Ispravljeno: osam funkcija koje koriste rukovatelji (`_highlightSearch`, `_seekTimelineDebounced`, `_checkPromptLength`, `_updateGhostText`, `_trackWPM`, `_checkExpander`, `_updateTypingTokens`, `_runGlobSearch`) bilo je definirano samo u modulu, pa su ugrađeni rukovatelji bacali `ReferenceError` (pretraga s isticanjem, klizač položaja u razgovoru, globalna pretraga i provjere tipkanja nisu radili); sada su izložene na `window`.

### v118 — 11. listopada 2026.
- Ispravljeno: na `file://` sučelje više nije nefunkcionalno (ReferenceError doLoad/setTemp/useChip): transformers.js učitava se po potrebi (dinamički import), a „Încarcă Modelul” prikazuje objašnjavajuću poruku.
- Ispravljeno: blok CSS-a i HTML-a za ~24 ploče (povijest razgovora, QR, statistika, analize, kartice za učenje, test performansi, globalna pretraga, mapa itd.), koji je greškom bio umetnut u predložak `exportAsHTML()`, sada je u `<head>`/`<body>`; njihove funkcije više nisu nefunkcionalne, a polje naslova razgovora više se ne prikazuje kao bijeli pravokutnik.
- Ispravljeno: na mobilnim uređajima područje razgovora više nije prekriveno statusnom trakom (kompaktna traka s 3 retka, uvodni zaslon se pomiče umjesto da gura polje za poruke); natpis „Install” i traka reprodukcije više se ne prikazuju trajno.
- Ispravljeno: oštećeno CSS pravilo, `<h1>` za naslov aplikacije, `<header>`/`<footer>` i oznaka za polje ID-a modela; 0 povreda axe-core na 1280 i 360 px.
- Nepromijenjeno: ugrađeni rukovatelji `onclick` (≈300) i `eval`/`new Function` iz izvođenja blokova koda ostaju (CSP dopušta `'unsafe-inline'`); njihovo uklanjanje zahtijeva opsežnije preoblikovanje.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak na engleskom

LocalMind je preglednički chat sučelje za male jezične modele (Qwen3, LFM2) koji rade putem transformers.js i WebGPU-a, s RAG-om nad lokalnim dokumentima, grananjem razgovora, izvozima i pločom za reviziju mreže. Modeli se jednom preuzimaju s huggingface.co; Pyodide i ONNX Runtime `.wasm` učitavaju se po potrebi s fiksiranih URL-ova cdn.jsdelivr.net i provjeravaju SHA-256 sažetkom; transformers.js, pdf.js, KaTeX i Mermaid uključeni su lokalno. Postavke i razgovori nalaze se u localStorage (ključevi `lm_`). Sučelje je na rumunjskom.
