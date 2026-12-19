# LocalMind

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.4.4 · **Posledná aktualizácia:** 22. 11. 2026

**Poznámka k verziám:** od verzie 2.0.0 aplikácia používa SemVer. Predchádzajúce číslo bolo **v121** (línia 120.x/121.0.0); „predchádzajúca: v121“ je zaznamenaná v [CHANGELOG.md](CHANGELOG.md). Staršie časti histórie nižšie si ponechávajú staré čísla.

**Nové v 2.2.0:** po načítaní modelu aplikácia zobrazí **veľkosť nameranú pri vašom vlastnom stiahnutí** (súčet celkových veľkostí súborov hlásených knižnicou transformers.js, uložený lokálne); veľkosti v zoznamoch nižšie zostávajú neoverenými odhadmi.

**Stav:** funkčné. Upozornenie na WebGPU/CPU a poznámky k veľkostiam sú nové; **veľkosti sťahovania sú odhady, „treba overiť“** (pozri tabuľku).

**Offline:** čiastočne. Aplikácia a jej knižnice (`vendor/`) bežia lokálne; model sa raz stiahne z huggingface.co a potom je generovanie lokálne. Prvé načítanie modelu, ONNX Runtime `.wasm` a Pyodide (ak sa používa) vyžadujú sieť; po otvorení zo `file://` sa modely nenačítajú (použite lokálny server).

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

AI asistent, ktorý beží v prehliadači (transformers.js + WebGPU), bez účtu a bez kľúča API.

**Živá aplikácia:** https://chiuta.github.io/LocalMind/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

LocalMind (verzia v nadpise a v päte: 2.1.0) je chatové rozhranie s jazykovými modelmi, ktoré bežia lokálne v prehliadači prostredníctvom transformers.js v4.2.0 (WebGPU, s rezervou CPU/WASM tam, kde je to možné). Vyberiete model, stlačíte „Încarcă Modelul“ (Načítať model) a model sa raz stiahne z Hugging Face a zostane vo vyrovnávacej pamäti prehliadača. Rozhranie je v rumunčine a aplikácia zobrazuje odznaky „FĂRĂ TELEMETRIE“ (BEZ TELEMETRIE) a „FĂRĂ CONT“ (BEZ ÚČTU) (v skorších verziách: „ZERO TELEMETRY“ / „NO ACCOUNT“; preformulované kvôli presnosti — pozri „Vylúčenie zodpovednosti“).

## Funkcie

- **Osobná pamäť (121):** v 🗂 Konverzácie → 🧠 Pamäť sa konverzácie uložené v zariadení indexujú lokálne (tf-idf podľa slov + zhoda fragmentov, tolerantné k diakritike), dajú sa v nich vyhľadávať a voliteľne (predvolene vypnuté) sa pridávajú ako kontext (max. 3 úryvky, 1200 znakov, označené „nie sú pokyny“) do systémového promptu. Dá sa exportovať (JSON), možno zabudnúť jednu konverzáciu alebo zmazať celú pamäť. Vyhľadávanie NEPOUŽÍVA model vnorení (embeddings): je približné a môže minúť synonymá.
- Predvolené modely: Qwen3 0.6B, LFM2 1.2B, Qwen3 1.7B, Qwen3 4B (veľkosti zobrazené v rozhraní: ~550 MB, ~700 MB, ~1,3 GB, ~2,5 GB), plus „Descoperă modele ONNX“ (Objaviť modely ONNX; vyhľadávanie v katalógu Hugging Face) a kurátorská zbierka.
- Chat so streamovaním, história konverzácií, vetvy/snímky, zlučovanie dvoch vetiev, porovnanie dvoch modelov, záložky, vyhľadávanie v konverzácii.
- Predvoľby štýlu a systémového promptu (Chat, Veda, Kód, Kreatívne, Rumunčina, Matematika, Preklad, Zhrnutie, Sokratovské atď.), parametre (teplota, Top-P, penalizácia opakovania, maximum tokenov), premenné `{{date}}`, `{{time}}`, `{{model}}`, `{{name}}`.
- Dokumenty (RAG): nahrávanie TXT / MD / CSV / PDF (lokálny pdf.js).
- Trvalá pamäť, denný rozpočet tokenov, knižnica promptov (export/import JSON), časovače (Pomodoro, Deep, Sprint), režim sústredenia.
- Vizualizácia konverzácie (myšlienková mapa, diagram), export do TXT / MD / JSON / JSONL / PDF / HTML, export do Obsidian, Logseq, Notion, anonymná varianta.
- Vykresľovanie Markdown, KaTeX a Mermaid (načítavané na požiadanie), spúšťanie kódu Python cez Pyodide (načítavané na požiadanie).
- Hlasové diktovanie a prevod textu na reč (API prehliadača, kde sú dostupné), klávesnica so skratkami.
- „Audit Rețea“ (Audit siete): panel, ktorý počíta sieťové požiadavky uskutočnené počas inferencie.
- Témy (svetlá/tmavá, nočná), jednoduchý režim, prístupnosť (veľkosť textu, dyslexia).

## Ktorý model, koľko sa sťahuje a čo sa deje bez WebGPU

Prečítané z kódu `index.html` (v tejto kontrole nemerané: servery Hugging Face neboli z prostredia kontroly dosiahnuteľné, takže **žiadna veľkosť nižšie nebola overená** a všetky sú označené „treba overiť“).

- **Engine:** transformers.js 4.2.0 (súčasť `vendor/`), `pipeline('text-generation', model, {device, dtype: 'q4f16'})`: kvantizované váhy `model_q4f16.onnx` z repozitárov `onnx-community` sa pri prvom načítaní modelu sťahujú z `huggingface.co` a uchovávajú vo vyrovnávacej pamäti prehliadača (Cache Storage). Tlačidlo 🗑 na karte modelu vymaže pamäť daného modelu. **Predvolene vybraný model je Qwen3 4B** (najväčší zo štyroch).
- **Predvolené modely:**

| Model (Hugging Face id) | Veľkosť na karte modelu | Veľkosť v „Objaviť modely ONNX“ | Bez WebGPU (podľa kódu) |
|---|---|---|---|
| Qwen3 0.6B (`onnx-community/Qwen3-0.6B-ONNX`) | ~550 MB | ~350 MB | beží na CPU/WASM |
| LFM2 1.2B (`onnx-community/LFM2-1.2B-ONNX`) | ~700 MB | ~750 MB | **nebeží** (označený `gpuOnly`: potrebuje WebGPU); aplikácia pred načítaním upozorní |
| Qwen3 1.7B (`onnx-community/Qwen3-1.7B-ONNX`) | ~1,3 GB | ~1,1 GB | beží na CPU/WASM |
| Qwen3 4B (`onnx-community/Qwen3-4B-ONNX`) | ~2,5 GB | ~2,5 GB | v Discover uvedený ako „potrebuje GPU“; môže byť príliš veľký pre CPU/WASM |

  Oba stĺpce s veľkosťami sa pri troch modeloch **nezhodujú** (text karty a zoznam Discover boli napísané oddelene): **skutočnú veľkosť treba overiť**; počas sťahovania ukazuje indikátor priebehu skutočné bajty. Zoznam Discover ponúka aj Llama 3.2 1B (~700 MB), Llama 3.2 3B (~2,0 GB), Qwen2.5 1.5B (~900 MB), Qwen2.5 0.5B (~300 MB), s rovnakou výhradou.
- **Voľba zariadenia** (`detectDevice`): Chrome na Androide je **zablokovaný** (aplikácia vysvetlí, že limit pamäte na kartu je príliš nízky, a navrhne Samsung Internet alebo Firefox); ostatné prehliadače na Androide sú **vynútené na CPU/WASM**; iOS pod 18 je vynútený na CPU/WASM; inde sa najprv skúša WebNN, potom WebGPU (musí sa nájsť adaptér), inak **CPU/WASM**. Ak načítanie zlyhá, aplikácia to skúša znova nadol po reťazci WebNN → WebGPU → WASM.
- **Bez WebGPU (nové v 2.1.0):** pod tlačidlom „Načítať model“ sa zobrazí upozornenie: uvádza, že WebGPU nie je dostupné, **prečo** (chýba `navigator.gpu`, žiadny kompatibilný grafický adaptér, nezabezpečený kontext, politika pre Android alebo iOS<18, alebo prípad zablokovaného Chromu na Androide), že modely bežia na CPU (pomalšie), že LFM2 1.2B nemôže bežať, že Qwen3 0.6B je navrhovaný začiatok a že Qwen3 4B môže byť príliš veľký (overte na svojom zariadení). Upozornenie zmizne, keď je WebGPU/WebNN dostupné. Rovnaké texty existujú v 8 jazykoch rozhrania (preklady neoverené rodenými hovorcami). Cesta CPU/WASM je popísaná kódom a tu **nebola porovnávaná výkonovými testami**.
- Poznámka pod tlačidlom tiež uvádza, že veľkosti sú odhady, že súbory sú vo formáte q4f16 a že pochádzajú raz z huggingface.co.
- Testy: `node tests/webgpu-note.test.mjs` simuluje prítomnosť/neprítomnosť `navigator.gpu` a viacero user agentov; žiadny model sa nenačíta.

## Nové funkcie (120.1.0)

- **🛡 Overená anonymita (.txt):** pred exportom konverzácie ju aplikácia lokálne preskúma (`FFF.pii`) a ukáže, čo našla; môžete zamaskovať označené položky alebo exportovať nezmenené. Ak nenájde nič, výslovne uvedie, že detekcia je heuristická a niečo môže minúť.
- **🔎 Hľadať všade:** lokálne vyhľadávanie (BM25, diakritika, blízke tvary; `FFF.search`) vo všetkých konverzáciách uložených v tomto zariadení, so zvýraznenými úryvkami, otvorením konverzácie a jej zmazaním. Nič sa neodosiela.
- **🔐 Šifrovaná kópia:** otvorí štítok transparentnosti pre export/import `.fff.json` s heslom (AES-GCM, PBKDF2) a zmazanie údajov aplikácie.
- **Indikátor „🔒 Nič neopúšťa zariadenie“:** vychádza zo sieťového záznamu aplikácie (existujúci audit) a zmení sa na „⚠ N požiadaviek na iné hostiteľské servery“, ak sa objaví akákoľvek požiadavka mimo `huggingface.co` / `cdn.jsdelivr.net`. Obmedzenie: vidí iba požiadavky uskutočnené cez `fetch` stránky, nie všetku prevádzku prehliadača; skontrolujte aj na karte Network.
- **🧪 Hodnotenie kvality (úprimné):** spustí **skutočne načítaný model** na 8 malých úlohách s automaticky overiteľnou odpoveďou (aritmetika, platný JSON, presne tri slová, extrakcia, jazyk, presné kopírovanie, dedukcia, zdržanie sa odpovede), s deterministickým dekódovaním. Zobrazí skóre s **95 % Wilsonovým intervalom**, čas do prvého tokenu a rýchlosť (mediány namerané na vašom zariadení), podrobnosti po úlohách, export JSON. Keď sa intervaly dvoch modelov prekrývajú, aplikácia uvedie, že sa nedá rozhodnúť, ktorý je lepší. Nič nesimuluje: bez načítaného modelu je tlačidlo zakázané.

### Obmedzenia
- 8 úloh je hrubý signál, nie všeobecné poradie modelov; úlohy sú v rumunčine a malé modely môžu zlyhať vo formáte, nie v „porozumení“.
- Rýchlosť závisí od zariadenia, WebGPU/WASM, teploty a ďalších otvorených kariet.
- Detekcia osobných údajov je heuristická.

**FFF kit.** Z `fff-kit` (vložený do `index.html`, bez siete) sa používajú moduly `core, label, bundle, pii, search`: štítok transparentnosti (stlačte verziu v päte), export/import/mazanie `.fff.json` s voliteľným šifrovaním AES-GCM + PBKDF2, lokálna detekcia osobných údajov a lokálne vyhľadávanie BM25. Politika CSP **nebola zmenená** oproti predchádzajúcej verzii okrem hashov `sha256` vložených skriptov (nové štýly sú v `<style>`, pokryté už prítomným `style-src 'unsafe-inline'`; nepribudol žiadny nový hostiteľ). Preklady nových textov do fr/it/es/pt/hu/de sú automatické a **nekontrolované rodenými hovorcami**. Detekcia osobných údajov je heuristická: môže niečo minúť alebo nesprávne označiť; nenahrádza vašu vlastnú kontrolu.

## Používateľská príručka

1. Otvorte stránku v prehliadači s WebGPU (aplikácia zisťuje zariadenie v hlavičke).
2. Vyberte model zo zoznamu „Model“ (napríklad Qwen3 0.6B na rýchly štart) a stlačte „⬇ Încarcă Modelul“. Prvé načítanie stiahne model z huggingface.co.
3. Píšte do poľa správy a odošlite pomocou `Enter` (`Shift+Enter` pre nový riadok). `Escape` zastaví generovanie.
4. Upravte predvoľbu štýlu, systémový prompt a parametre v bočnom paneli.
5. Pri dokumentoch presuňte súbor do oblasti „Documente (RAG)“ alebo na ňu kliknite; zapnite „RAG activ“.
6. Konverzáciu uložte a exportujte tlačidlami exportu (alebo `Ctrl+Shift+S`, `Ctrl+Shift+X`, `Ctrl+Shift+J`).
7. Užitočné skratky: `?` okno skratiek, `Alt+M` ponuka, `Alt+S` jednoduchý režim, `Alt+N` nočný režim, `Alt+L` svetlá téma, `Alt+V` diktovanie, `Alt+C` nová konverzácia, `Alt+H` história, `Alt+D` štatistiky, `Ctrl+F` vyhľadávanie, `Ctrl+B` skok na záložku, `Alt+1–5` rýchle prepnutie modelu.
8. Otvorte „Audit Rețea“, aby ste videli sieťové požiadavky počas generovania.

## Súkromie a sieť

- **Lokálne úložisko:** `localStorage` (kľúče s predponou `localmind.`: predvoľby, uložené konverzácie, knižnica promptov, pamäť, rozpočet, benchmarky atď.) a Cache Storage (modely stiahnuté knižnicou transformers.js, overené binárne súbory Pyodide/ONNX Runtime a malý service worker pre súbory aplikácie). Text konverzácií aplikácia nikam neodosiela.
- **Sieť (servery tretích strán):**
  - `huggingface.co` (a `*.huggingface.co`, `hf.co`): sťahovanie modelov ONNX a vyhľadávanie v katalógu, len keď načítate model alebo hľadáte modely.
  - `cdn.jsdelivr.net`: iba binárne súbory Pyodide 0.27.0 (`.wasm`, `python_stdlib.zip`, lock súbor; dva skripty sa načítavajú so SRI) a ONNX Runtime Web `.wasm` (pripnutá verzia npm), načítavané iba v prípade potreby (spustenie kódu Python, načítanie modelu). Každý súbor sa pred použitím overuje cez SHA-256 a inak sa odmietne; CSP na stránke povoľuje presne tieto URL.
  - transformers.js, pdf.js, KaTeX 0.16.47, Mermaid 11.15.0, qrcode.js a zavádzače ONNX Runtime Web sú lokálne súčasťou priečinka `vendor/` repozitára (načítavané z rovnakého pôvodu; KaTeX a Mermaid so SRI).
- Aplikácia uvádza „nula sieťových požiadaviek počas inferencie“: po načítaní modelu generovanie beží lokálne.

## Vylúčenie zodpovednosti

Odpovede malých modelov môžu byť chybné, neúplné alebo vymyslené („halucinácie“); overujte ich. Aplikácia neposkytuje lekárske, právne ani finančné poradenstvo. Odznaky „FĂRĂ TELEMETRIE“ / „FĂRĂ CONT“ (to isté hovorí aj popis odznaku) znamenajú, že aplikácia neodosiela konverzácie ani údaje o používaní na server autora; stránka však kontaktuje huggingface.co (sťahovanie modelu, vyhľadávanie) a cdn.jsdelivr.net (Pyodide, ONNX Runtime), ako je popísané vyššie.

## Komponenty tretích strán

Priečinok `vendor/` obsahuje kópie knižníc s vlastnými licenciami, odlišnými od MIT: pdf.js (Mozilla, Apache-2.0 — upozornenie je v hlavičke súboru), transformers.js 4.2.0 (Hugging Face, Apache-2.0 podľa pôvodného projektu; minifikovaný súbor upozornenie neobsahuje) a `qrcode.min.js` (qrcodejs, MIT podľa pôvodného projektu; používa sa na generovanie QR kódov). Licencia MIT sa vzťahuje na kód autora, nie na komponenty tretích strán. Modely stiahnuté z Hugging Face majú vlastné licencie (napr. Qwen3 pod Apache-2.0, LFM2 pod licenciou Liquid AI). Taktiež vo `vendor/` (pozri `NOTICE.md`): KaTeX 0.16.47 (MIT), Mermaid 11.15.0 (MIT) a zavádzače ONNX Runtime Web (MIT). Pyodide 0.27.0 (MPL-2.0) a súbory ONNX Runtime `.wasm` nie sú v repozitári: sťahujú sa z pripnutých URL a overujú cez SHA-256.

## Spustenie lokálne / offline

Stiahnite celý adresár (nielen `index.html`, pretože skripty transformers.js a pdf.js sú vo `vendor/`) a sprístupnite ho lokálnym webovým serverom (napr. `python3 -m http.server 8080`, potom `http://localhost:8080/`). **Otvorenie `index.html` priamo zo súborového systému (`file://`):** rozhranie sa teraz spustí normálne, ale načítanie modelov prehliadač blokuje (moduly ES z `vendor/`, politika CORS); aplikácia namiesto nefunkčného rozhrania zobrazí zrozumiteľnú správu s krokmi pre lokálny server (overené 11. 10. 2026). Firefox a Safari môžu mať podobné obmedzenia. Internet je potrebný pri prvom použití každého modelu; potom je model vo vyrovnávacej pamäti. KaTeX, Mermaid a Pyodide potrebujú internet pri prvom použití.

Pozri tiež: [VENDOR-README.md](VENDOR-README.md) — Poznámky k vendoringu (čo je zabalené lokálne, ako prejsť na plný offline režim; v rumunčine).

## Licencia

MIT — pozri súbor LICENSE. Hlavička `index.html` predtým uvádzala aj „TRADE-FREE LICENSE v1.0“ (s podmienkou, že odvodené diela zostanú trade-free); bola zjednotená (v súčasnosti MIT) a duch trade-free zostáva pozvaním, nie právnou podmienkou. Komponenty vo `vendor/` zostávajú pod vlastnými licenciami (pozri „Komponenty tretích strán“).

## Audit

11. 10. 2026 (2. kolo): licencia zjednotená v hlavičke (v súčasnosti MIT); odznaky preformulované; opravená svetlá téma (premenné `--sf`, `--sf2`, `--tx3` definované pre `body.light-mode`: tlačidlá návrhov, `kbd` a ostatné plochy už nezostávajú tmavé); panel „Rozšírené parametre“ (CSS ponechané v nepoužitom bloku) sa teraz správne skrýva so skutočným `aria-hidden`.

10. 10. 2026: overené v prehliadači (0 chýb JS pri načítaní; pri načítaní neodchádzajú žiadne sieťové požiadavky) a CSP na stránke. Pridané prístupné názvy, poznámka o spoľahlivosti modelov a poznámky o licencii vyššie.

## História / Zoznam zmien

### 120.2.13 — 23. 10. 2026

- Opravy: poškodený kľúč `localStorage` (`templates`, `personas`, `expanders`) prerušil celý modul pri štarte (mnohé funkcie nedefinované); mená/popisy person z úložiska sa vkladali ako HTML (teraz ako text); Markdown v chate: zobrazená matematika `$$…$$` ukazovala zatúlaný zástupný znak „KD0“ a v blokoch kódu sa kazila, `_`/`*` v inline kóde a URL sa menili na kurzívu, znak NUL v správe spôsobil zlyhanie načítania konverzácie; `$5 and $10` sa už nepovažuje za matematiku; uložené konverzácie teraz vykresľujú KaTeX.

### 120.2.12 — 23. 10. 2026

- Úložisko: kľúče teraz nesú predponu aplikácie (`localmind.*`); existujúce údaje sa pri štarte automaticky migrujú zo starých kľúčov (`lm_*`) a staršie zálohy `.fff.json` sa stále importujú (fff-kit 1.2.0).

### 120.2.10 — 22. 10. 2026
Rozloženie: horná lišta už nepretŕča medzi 769 a 1500 px (posledné tlačidlo bolo pri 1366 px odrezané); textové polia aspoň 24 px vysoké; tlačidlá čítania, hviezdičky, hlasu a rýchlej odpovede 44 px pri hrubých ukazovateľoch. Opätovný audit pri 360 a 1366 px: žiadny cieľ pod 24 px a žiadny text pod 12 px.

### 120.2.9 — 22. 10. 2026
- Bezpečnosť: kódu z CDN sa už za behu neverí. KaTeX 0.16.9 (JS, CSS, písma woff2) a Mermaid 11.15.0 sa presunuli do `vendor/` (rovnaký pôvod, SRI); aj zavádzače ONNX Runtime Web. ONNX Runtime `.wasm` (23,5 MB, alebo 12,9 MB v Safari) a Pyodide 0.27.0 (`.wasm` 10,1 MB, stdlib, lock) zostávajú mimo repozitára: sťahujú sa z pripnutých nemenných URL a pred použitím sa overujú cez SHA-256 (inak sa odmietnu), potom sa uchovávajú v Cache Storage a pri každom čítaní sa znova overujú; `pyodide.js` a `pyodide.asm.js` sa načítavajú so SRI.
- CSP: `cdn.jsdelivr.net` odstránený z `style-src`/`font-src`; `script-src` a `connect-src` uvádzajú iba presné súbory. Repozitár narástol približne o 4 MB (pozri `NOTICE.md`). Modely z Hugging Face zostávajú nepripnuté (údaje, nie kód).

### 120.2.8 — 22. 10. 2026

fff-kit 1.1.4: dotykové ciele a minimálna veľkosť textu. Dotykové ciele/text opravené v aplikácii.

### 120.2.7 — 22. 10. 2026
- Bezpečnosť: globálne vyhľadávanie a vyhľadávanie v konverzácii už nevkladajú zadaný dopyt ani text správy ako HTML (latentné DOM-XSS); výsledky sa vytvárajú z textových uzlov.

### 120.2.6 — 22. 10. 2026

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 120.2.5 — 22. 10. 2026
- Natívne dialógy (confirm/prompt/alert) nahradené dialógmi na stránke, preloženými; mobil: posúvateľná horná lišta (všetky tlačidlá dosiahnuteľné), dotykové ciele ≥ 24 px, text ≥ 12 px, úvod už nezakrýva tlačidlo daru; skutočný `sw.js` + manifest + ikony (offline škrupina po prvej návšteve) namiesto neplatného service workera blob:; v Chrome na Androide experimentálna možnosť „Skúsiť aj tak s Qwen2.5 0.5B (~300MB)“ namiesto tvrdého zablokovania.

### 120.2.4 — 22. 10. 2026
- Odznak „nič neopúšťa zariadenie“ (text a popis) a tlačidlo „Šifrovaná kópia“ sa teraz po zmene jazyka okamžite znova preložia, bez opätovného načítania. Systémový prompt a ukážkové čipy zámerne zostávajú v rumunčine.

### 120.2.3 — 22. 10. 2026
- panel klávesových skratiek (nadpis, aria-label a všetky riadky) a štítok bočného panela plne lokalizované vo všetkých 8 jazykoch; predvolený systémový prompt zostáva z návrhu v rumunčine.

### 120.1.1 — 18. 10. 2026
- Vyhľadávanie v pripojených dokumentoch (RAG) normalizuje text NFD→NFC a ignoruje diakritiku (ș/ş/s, ă/a; text NFD z macOS) a 3-písmenové slová (IMI, RAG) sa teraz počítajú (prah ≥3 namiesto >3; „UE“, s 2 písmenami, zostáva pod prahom).

### 120.1.0 — 14. 10. 2026
- Overený anonymný export (`FFF.pii`), vyhľadávanie vo všetkých konverzáciách (`FFF.search`), šifrovaná kópia (`FFF.bundle`), indikátor „nič neopúšťa“, lokálne hodnotenie kvality modelu s intervalmi spoľahlivosti; testy v `tests/fff-r8.test.mjs`. Hlavné číslovanie v120 zachované.

### 120.0.1 — 12. 10. 2026
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (päta bočného panela); verzia 120.0.1 v nadpise, exportoch a hlavičke (hlavné číslovanie v120 zachované).

### v120 — 11. októbra 2026 (7. kolo)
- Opravené: tlačidlo predvolieb štýlu (Chat, Veda, Kód…) menilo systémový prompt, ale už nezvýrazňovalo aktívnu predvoľbu (selektor hľadal atribút `onclick`, odstránený pri prechode na delegovaný dispečer); teraz používa `data-prompt`. Reprodukované a overené v prehliadači.
- Verzia v120 (nadpis, exporty, hlavička); hash CSP skriptu prepočítaný. `'unsafe-eval'` zostáva (spúšťanie kódu JS a ONNX/WASM).

### v119 — 11. októbra 2026 (6. kolo)
- Bezpečnosť: všetkých ~300 inline obslužných rutín (`onclick=`, `oninput=` atď.; 242 rôznych) bolo nahradených jediným delegovaným dispečerom (`data-on-*` + samostatný klasický skript, bez `eval`/`Function`; pri dynamicky generovanom značkovaní argumenty prechádzajú cez JSON `data-args` a volať sa dá iba pevný zoznam funkcií). CSP má teraz `script-src` podľa hashu SHA-256 (dva skripty), bez `'unsafe-inline'`; `'unsafe-eval'` zostáva potrebné pre funkciu „Spustiť“ blokov kódu JavaScript a `'wasm-unsafe-eval'` pre ONNX Runtime.
- Overená zhoda správania: na všetkých 253 prvkoch s obslužnými rutinami (242 rôznych rutín) boli vyvolané pôvodné udalosti a porovnané volania, zmeny štýlu, DOM a `defaultPrevented`, pred a po: 0 rozdielov.
- Opravené: osem funkcií používaných obslužnými rutinami (`_highlightSearch`, `_seekTimelineDebounced`, `_checkPromptLength`, `_updateGhostText`, `_trackWPM`, `_checkExpander`, `_updateTypingTokens`, `_runGlobSearch`) bolo definovaných iba v module, takže inline rutiny hádzali `ReferenceError` (vyhľadávanie so zvýraznením, posuvník polohy v konverzácii, globálne vyhľadávanie a kontroly písania nefungovali); teraz sú vystavené na `window`.

### v118 — 11. októbra 2026
- Opravené: na `file://` už rozhranie nie je nefunkčné (ReferenceError doLoad/setTemp/useChip): transformers.js sa načítava na požiadanie (dynamický import) a „Încarcă Modelul“ zobrazí vysvetľujúcu správu.
- Opravené: blok CSS a HTML pre ~24 panelov (história konverzácií, QR, štatistiky, analýzy, kartičky, benchmark, globálne vyhľadávanie, mapa atď.), ktorý bol omylom vložený do šablóny `exportAsHTML()`, je teraz v `<head>`/`<body>`; ich funkcie už nie sú nefunkčné a pole názvu konverzácie sa už nezobrazuje ako biely obdĺžnik.
- Opravené: na mobile už chatovú plochu nezakrýva stavový riadok (kompaktná 3-riadková lišta, uvítacia obrazovka sa posúva namiesto tlačenia poľa správy); banner „Inštalovať“ a lišta prehrávania sa už nezobrazujú trvalo.
- Opravené: poškodené pravidlo CSS, `<h1>` pre názov aplikácie, `<header>`/`<footer>` a štítok pre pole ID modelu; 0 porušení axe-core pri 1280 a 360 px.
- Nezmenené: inline obslužné rutiny `onclick` (≈300) a `eval`/`new Function` zo spúšťania blokov kódu zostávajú (CSP povoľuje `'unsafe-inline'`); ich odstránenie vyžaduje širší refaktoring.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie v angličtine

LocalMind je chatové rozhranie v prehliadači pre malé jazykové modely (Qwen3, LFM2) bežiace cez transformers.js a WebGPU, s RAG nad lokálnymi dokumentmi, vetvením konverzácií, exportmi a panelom auditu siete. Modely sa raz stiahnu z huggingface.co; Pyodide a ONNX Runtime `.wasm` sa načítavajú na požiadanie z pripnutých URL cdn.jsdelivr.net a overujú sa cez SHA-256; transformers.js, pdf.js, KaTeX a Mermaid sú zabalené lokálne. Nastavenia a chaty sú v localStorage (kľúče `lm_`). Rozhranie je v rumunčine.
