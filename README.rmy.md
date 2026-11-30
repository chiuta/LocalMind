# LocalMind

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.4.4 · **Ultimo nevipe:** 2026-11-22

**Notsa vash versii:** diz katar 2.0.0 i aplikatsia xasnil SemVer. O purano numero sas **v121** (i linia 120.x/121.0.0); "previous: v121" si pisimo ando [CHANGELOG.md](CHANGELOG.md). E pura kotora andi istoria tele ma-pe xasnin o purane numere.

**Nevo ando 2.2.0:** kana anes jekh model, i aplikatsia sikavel **o baripe so si mesurimo ando ters peskiro isguruimo** (i suma e totalurendi e fajlurenge so dikhavel o transformers.js, ractso ando lokalo); o baripe ando listi tele si ma-pe nasvale mesurimata, na-verifikuime.

**Stari:** funktsionalo. I notsa vash WebGPU/CPU taj e notse vash o baripe si neve; **o baripe e isguruimasko si mesurimata, "te verifikuil"** (dikh i tabela).

**Offline:** dojekhesko. I aplikatsia taj peskere bibliotek (`vendor/`) kamen lokalo; jekh model isgurisjol jekh data katar huggingface.co, pala kodo i generarea si lokalo. O prvo anipe jekhe modelosko, o `.wasm` ONNX Runtime taj o Pyodide (te si xasnuime) kamen e rete; kana putres katar `file://`, o modelurja na anen (xasna jekh lokalo server).

Chhiba e interfatsiake: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh asistento AI so kamel ando brauzeri (transformers.js + WebGPU), bi konto taj bi chavi API.

**Aplikatsia ando trajo:** https://chiuta.github.io/LocalMind/

![Skrinshoto](screenshot.en.png)

## So si

LocalMind (versia ando titlo taj ando pheri: 2.1.0) si jekh interfatsia chat le modelurjenca chhibake so kamen lokalo ando brauzeri, prekal transformers.js v4.2.0 (WebGPU, jekhe CPU/WASM sar zapaso kana si dolaj). Tu alosares jekh model, dines pe "Încarcă Modelul" (Ane o Model), taj o model isgurisjol jekh data katar Hugging Face taj ristil ando keshi le brauzerosko. I interfatsia si ando rumunikani chhib, taj i aplikatsia sikavel e semne "FĂRĂ TELEMETRIE" (BI TELEMETRIA) taj "FĂRĂ CONT" (BI KONTO) (ando purane versii: "ZERO TELEMETRY" / "NO ACCOUNT"; neve phendi te avel eksakto — dikh "Avertismento").

## Shaipe

- **Personalo yaddasht (121):** tela 🗂 Vorbi → 🧠 Yaddasht, e vorbi ractsne ando aparato si indeksuime lokalo (tf-idf pe lavea + pherdo kotorenca, bi dikhimasko e diakritikonge), shaj te rodel pe len taj, sar kamel (ma-pe nasvale, bi-kerdo), si thode sar kontekst (maximum 3 kotora, 1200 semne, markuime "na instruktsie") ando sistemo-prompto. Shaj te exportuil (JSON), shaj te bistrel jekh vorba, vaj te mekel sa o yaddasht. I rodipe NA xasnil jekh model embeddings: si pashe taj shaj te xasarel sinonime.
- Modelurja mothovde angleder: Qwen3 0.6B, LFM2 1.2B, Qwen3 1.7B, Qwen3 4B (o baripe sikado ando interfatsia: ~550 MB, ~700 MB, ~1.3 GB, ~2.5 GB), taj "Descoperă modele ONNX" (Arakh modelurja ONNX; rodipe ando katalogo Hugging Face) taj jekh alosardi kolektsia.
- Chat so zhal sar paj (streaming), istoria e vorbenge, brantsh/snapshot, jekhipe duje brantshengo, paruvipe duje modelurengo, markeri, rodipe andi vorba.
- Mothovde stilurja taj sistemo-prompturja (Chat, Nauka, Kodo, Kreativo, Rumunikano, Matematika, Targhimo, Rezumato, Sokratiko tj.), parametre (temperatura, Top-P, penalizarea e repetsiake, maximum tokenurja), variabile `{{date}}`, `{{time}}`, `{{model}}`, `{{name}}`.
- Dokumentia (RAG): isgurimasko TXT / MD / CSV / PDF (lokalo pdf.js).
- Doruno yaddasht, dilesko buxeto tokenurengo, biblioteka prompturengi (export/import JSON), chasuri (Pomodoro, Deep, Sprint), moduso fokus.
- Vizualizarea e vorbako (karta e gindoski, diagrama), export ando TXT / MD / JSON / JSONL / PDF / HTML, export ando Obsidian, Logseq, Notion, anonimo variant.
- Sikavipe Markdown, KaTeX taj Mermaid (anen kana si trubul), kerdipe kodosko Python prekal Pyodide (ani kana si trubul).
- Dikto dictation taj chhib-ando-glaso (API le brauzerosko, kana si), klaviatura le skurtimenca.
- "Audit Rețea" (Audito e retesko): jekh panel so genel o rete-kamipe kerde dromesa e inferentsiake.
- Temi (sviello/kalo, rat), simplo moduso, dostupnimo (baripe e lekhipaske, disleksia).

## Savo model, sar but isgurisjol, taj so ladjol bi WebGPU

Genimo andar o kodo e `index.html` (na-mesurimo ando kava dikhipe: e serverurja Hugging Face na sas dostupne andar o ambient le dikhipaske, de-aja **chi jekh baripe tele si verifikuime** taj sa si markuime "te verifikuil").

- **Motoro:** transformers.js 4.2.0 (thodo ando `vendor/`), `pipeline('text-generation', model, {device, dtype: 'q4f16'})`: e kvantizime kilurja `model_q4f16.onnx` andar e repozitorie `onnx-community` isgurisjon katar `huggingface.co` ando prvo ane le modelosko taj ristin ando keshi le brauzerosko (Cache Storage). O buton 🗑 pe karta le modelosko chindol o keshi kodole modelosko. **O mothovdo model angleder si Qwen3 4B** (o majbaro andar e shtar).
- **Modelurja mothovde angleder:**

| Model (id Hugging Face) | Baripe pe karta le modelosko | Baripe ando "Arakh modelurja ONNX" | Bi WebGPU (sar o kodo) |
|---|---|---|---|
| Qwen3 0.6B (`onnx-community/Qwen3-0.6B-ONNX`) | ~550 MB | ~350 MB | kamel pe CPU/WASM |
| LFM2 1.2B (`onnx-community/LFM2-1.2B-ONNX`) | ~700 MB | ~750 MB | **na kamel** (markuime `gpuOnly`: trubul WebGPU); i aplikatsia dil dzhanipe angleder te anel |
| Qwen3 1.7B (`onnx-community/Qwen3-1.7B-ONNX`) | ~1.3 GB | ~1.1 GB | kamel pe CPU/WASM |
| Qwen3 4B (`onnx-community/Qwen3-4B-ONNX`) | ~2.5 GB | ~2.5 GB | ando "Arakh" si lekhado sar "trubul GPU"; shaj te avel buteder baro vash CPU/WASM |

  E duj kolone e baripnaske **na-mothon jekh** vash trin modelurja (o lekhipe pe karta taj i lista Arakh sas lekhade alag): **o chacho baripe te verifikuil**; kana isgurisjol, o rezho sikavel o chache baituri. I lista Arakh del taj Llama 3.2 1B (~700 MB), Llama 3.2 3B (~2.0 GB), Qwen2.5 1.5B (~900 MB), Qwen2.5 0.5B (~300 MB), la ista notsa.
- **Alosaripe e aparatosko** (`detectDevice`): Chrome pe Android si **phandlo** (i aplikatsia sikavel hoj o limit e yaddashtosko pe tab si but tikno taj sovetuil Samsung Internet vaj Firefox); aver brauzerurja Android si **mekle zorales pe CPU/WASM**; iOS tele 18 si zorales pe CPU/WASM; averthe probalinel angleder WebNN, pala WebGPU (trubul te arakhel jekh adapteri), averthe **CPU/WASM**. Kana i anipe nashti, i aplikatsia probalinel palpale pe o ghiv WebNN → WebGPU → WASM.
- **Bi WebGPU (nevo ando 2.1.0):** tela o buton "Load the Model" ikljol jekh notsa: phenel hoj WebGPU nai dostupno, **sostar** (nai `navigator.gpu`, nai kompatibilo grafiko adapteri, nesiguro kontekst, politika Android vaj iOS<18, vaj o than le phandle Chrome pe Android), hoj e modelurja kamen pe CPU (buteder dijilo), hoj LFM2 1.2B nashti te kamel, hoj Qwen3 0.6B si o sovetuime ankhipe taj hoj Qwen3 4B shaj te avel buteder baro (te dikhes pe ke aparato). I notsa nashal kana WebGPU/WebNN si dostupno. E ista lekhipe si ande 8 chhiba e interfatsiake (o targhimata na si verifikuime katar dzhene so vorbin len sar dej). O drom CPU/WASM si mothovdo e kodoske taj **na sas benchmark-uime** kathe.
- Jekh notsa tela o buton phenel taj hoj o baripe si mesurimata, hoj e fajlurja si ando format q4f16 taj aven jekh data katar huggingface.co.
- Testurja: `node tests/webgpu-note.test.mjs` simulil i lipsa/prezentsia `navigator.gpu` taj buten user-agentura; chi jekh model na isgurisjol.

## Nevi shaipe (120.1.0)

- **🛡 Verifikuime anonimo (.txt):** angleder te exportuil jekh vorba, i aplikatsia skanil la lokalo (`FFF.pii`) taj sikavel so arakhlas; shaj te maskuis e markuime elementurja vaj te exportuis sar si. Te chi arakhel khanchi, phenel putrimasa hoj i arakhipe si evristiko taj shaj te xasarel nesavo.
- **🔎 Rode sa:** lokalo rodipe (BM25, diakritike, pashe formi; `FFF.search`) ande sa e vorbi ractsne ando kava aparato, kotorenca sikade, putripe vorbako taj leskiro sterdipe. Chi jekh chiz na bichhalol.
- **🔐 Shifrime kopia:** putrel i etiketa e transparentsiake vash export/import `.fff.json` parolasa (AES-GCM, PBKDF2) taj sterdipe le datenge e aplikatsiake.
- **Semno "🔒 Chi jekh chiz na mekel o aparato":** zhal pe o log e retesko e aplikatsiako (o audito so si) taj ker "⚠ N rete-kamipe pe averen hostos" te ikljol vareso avri katar `huggingface.co` / `cdn.jsdelivr.net`. Limit: dikhel numai e kamipe kerde prekal `fetch` e pagineske, na sa o trafiko le brauzerosko; dikh taj ando tab Network.
- **🧪 Evaluarea kvalitetosko (chacho):** kerel te kamel o **chacho isguruimo model** pe 8 tikne buti kodole phendipasa so shaj te verifikuil korkoro (aritmetika, valido JSON, chachipnasa trin lava, extragerimo, chhib, chacho kopiajipe, dedutsia, bi-phenipe), dekodarea determinista. Sikavel o rezultato le **95% intervalosa Wilson**, o vreme paj-o prvo token taj i zor (mediani mesurime pe ke aparato), detalia pe buti, export JSON. Kana e intervalurja duje modelurengo pashon pe, i aplikatsia phenel hoj nashti te phirel savo si mishto. Chi jekh chiz na simulil: bi isguruimo model, o buton si phandlo.

### Limiturja
- 8 buti si jekh chorro semno, na jekh generalo rangsiralo e modelurengo; e buti si ando rumunikani chhib, taj e tikne shaj te xasaren ando format, na ando "achhipe".
- I zor pendjarel katar o aparato, WebGPU/WASM, temperatura taj averi putrime tabs.
- I arakhipe e personale datenge si evristiko.

**Kit FFF.** Katar `fff-kit` (thodo ando `index.html`, bi rete) xasnil e modulurja `core, label, bundle, pii, search`: jekh etiketa e transparentsiake (dines pe i versia ando pheri), export/import/sterdipe `.fff.json` shifrimasa AES-GCM + PBKDF2 sar kamel, lokalo arakhipe e personale datenge taj lokalo rodipe BM25. I politika CSP **na paruvilo** katar i angli versia, avri katar e hashurja `sha256` e skriptengo andar o kod (e neve stilurja si ando `<style>`, so si zakoniso le `style-src 'unsafe-inline'` so si dija; chi jekh nevo host na sas thodo). E targhimata e neve lekhipaske ando fr/it/es/pt/hu/de si automatike taj **na si verifikuime katar dzhene so vorbin len sar dej**. I arakhipe e personale datenge si evristiko: shaj te xasarel vaj te markuil na-chache; na thovel tiri korkori kontrola.

## Sikavipe vash xasnitori

1. Putr i pagina ande jekh brauzeri le WebGPU (i aplikatsia arakhel o aparato ando kapo).
2. Alos jekh model andar i lista "Model" (sar misal Qwen3 0.6B vash jekh sigo ankhipe) taj din pe "⬇ Încarcă Modelul". O prvo ane isgurel o model katar huggingface.co.
3. Lekh ando than e vorbako taj bichhal le `Enter` (`Shift+Enter` vash nevi rig). `Escape` mekel i generarea.
4. Paruv o stilo, o sistemo-prompto taj e parametre ando rigako panel.
5. Vash dokumentia, ghos jekh fajli ando than "Documente (RAG)" vaj din pe leste; zhutil "RAG activ".
6. Ractsar taj exportuin i vorba le butonenca vash export (vaj `Ctrl+Shift+S`, `Ctrl+Shift+X`, `Ctrl+Shift+J`).
7. Skurtimata so si jekhe: `?` o fereastra e skurtimengi, `Alt+M` meniu, `Alt+S` simplo moduso, `Alt+N` moduso rat, `Alt+L` sviello tema, `Alt+V` dictation, `Alt+C` nevi vorba, `Alt+H` istoria, `Alt+D` statistika, `Ctrl+F` rodipe, `Ctrl+B` zhalipe ko markeri, `Alt+1–5` sigo paruvipe e modelosko.
8. Putr "Audit Rețea" te dikhes e rete-kamipe ando generarea.

## Privatnimo taj rete

- **Lokalo ractsaripe:** `localStorage` (cheile le prefiksosa `localmind.`: preferintsie, vorbi ractsne, biblioteka prompturengi, yaddasht, buxeto, benchmark tj.) taj Cache Storage (modelurja isgurde katar transformers.js taj e verifikuime binarurja Pyodide/ONNX Runtime taj jekh tikno service worker vash e fajlurja e aplikatsiake). O lekhipe e vorbenge na bichhalol khatar i aplikatsia.
- **Rete (hostos katar averen):**
  - `huggingface.co` (taj `*.huggingface.co`, `hf.co`): isguripe modelurengo ONNX taj rodipe ando katalogo, numai kana anes jekh model vaj rodes modelurja.
  - `cdn.jsdelivr.net`: numai e binarurja Pyodide 0.27.0 (`.wasm`, `python_stdlib.zip`, lock-fajli; e duj skripturja anen SRI-sa) taj `.wasm` ONNX Runtime Web (pin-uime npm versia), anen numai kana si trubul (kerdipe kodosko Python, anipe jekhe modelosko). Sar jekh fajli si verifikuime SHA-256 angleder te xasnil taj si denimasa pale kana na si chacho; i CSP andi pagina muklol numai kala URL.
  - transformers.js, pdf.js, KaTeX 0.16.47, Mermaid 11.15.0, qrcode.js taj e loaderurja ONNX Runtime Web si lokalo ando direktorio `vendor/` le repozitoriosko (anen katar o ista origin; KaTeX taj Mermaid SRI-sa).
- I aplikatsia phenel "zero rete-kamipe ando inferentsia": pala kana o model si anlo, i generarea si lokalo.

## Avertismento

E zhanimata e tikne modelurengo shaj te avel nachache, na-kompleta vaj kerde andar o shero ("halutsinatsie"); verifikuin len. I aplikatsia na del sovetura doktorikane, zakonikane vaj financiale. E semne "FĂRĂ TELEMETRIE" / "FĂRĂ CONT" (o tooltip e semneski phenel o ista) merin hoj i aplikatsia na bichhalol vorbi vaj datenge vash xasnaripe kaj jekh server le autoreski; i pagina, ba, kontaktuil huggingface.co (isguripe modelurengo, rodipe) taj cdn.jsdelivr.net (Pyodide, ONNX Runtime), sar si mothovdo opre.

## Komponentia katar averen

O direktorio `vendor/` ladjol kopie bibliotekenge peskere licentsienca, averenge katar MIT: pdf.js (Mozilla, Apache-2.0 — i notsa si ando kapo e fajlako), transformers.js 4.2.0 (Hugging Face, Apache-2.0 sar o upstream proiekto; i minimizime fajli na ladjol i notsa) taj `qrcode.min.js` (qrcodejs, MIT sar o upstream proiekto; xasnuime vash kerdipe QR-kodurengo). I licentsia MIT zhal pe o kodo le autoreski, na pe e komponentia katar averen. E modelurja isgurde katar Hugging Face si peskere licentsienca (sar misal Qwen3 tela Apache-2.0, LFM2 tela licentsia Liquid AI). Taj ando `vendor/` (dikh `NOTICE.md`): KaTeX 0.16.47 (MIT), Mermaid 11.15.0 (MIT) taj e loaderurja ONNX Runtime Web (MIT). Pyodide 0.27.0 (MPL-2.0) taj e fajlurja `.wasm` ONNX Runtime na si ando repozitorio: isgurisjon katar pin-uime URL taj si verifikuime SHA-256.

## Kamipe lokalo / offline

Isgur sa o direktorio (na numai `index.html`, so e skripturja transformers.js taj pdf.js si ando `vendor/`) taj dikh les prekal jekh lokalo web-server (sar misal `python3 -m http.server 8080`, pala `http://localhost:8080/`). **Putripe `index.html` direkto katar o sistemo e fajlengo (`file://`):** i interfatsia akana lel ankhipe normalo, ba o anipe modelurengo si phandlo katar o brauzeri (moduli ES katar `vendor/`, politika CORS); i aplikatsia sikavel jekh aches notsa le shtepenca vash o lokalo server, ando than jekhe merdo interfatsia (verifikuime 2026-10-11). Firefox taj Safari shaj te si lenge sama limiturja. O internet trubul o prvo ters kana xasnil sar jekh model; pala kodo o model si ando keshi. KaTeX, Mermaid taj Pyodide trubun internet ando prvo xasnaripe.

Dikh taj: [VENDOR-README.md](VENDOR-README.md) — notse vash vendoring (so si lokalo, sar te zhas sa offline; ando rumunikani chhib).

## Licentsia

MIT — dikh i fajli LICENSE. O kapo e `index.html` phenelas taj "TRADE-FREE LICENSE v1.0" (te ristin e derivatsie trade-free); si jekhetani kerdi (akana MIT), taj o duxo trade-free ristil sar kamipe, na sar zakoniko kondiitsia. E komponentia ando `vendor/` ristin tela peskere licentsie (dikh "Komponentia katar averen").

## Audito

2026-10-11 (runda 2): licentsia jekhetani kerdi ando kapo (akana MIT); e semne neve phende; sviello tema thodi mishto (e variabile `--sf`, `--sf2`, `--tx3` definuime vash `body.light-mode`: e butonurja e sugestiengo, `kbd` taj aver sipsa na ristin kale); o panel "Parametre avansime" (CSS muklo ando jekh bloko bi-xasnuime) akana garavel pe mishto, chachipnasa `aria-hidden`.

2026-10-10: verifikuime ando brauzeri (0 errori JS ando anipe; chi jekh rete-kamipe na ikljol ando anipe) taj i CSP andi pagina. Thode nave dostupne anava, jekh notsa vash o patjipe e modelurengo taj e notse vash i licentsia opre.

## Istoria / Changelog

### 120.2.13 — 2026-10-23

- Mishto kerde: jekh xasardo kheyi `localStorage` (`templates`, `personas`, `expanders`) mekhelas sa o modulo ando ankhipe (but funktsie nedefinuime); e anava/rezumatia e personenge katar o ractsaripe si thode sar HTML (akana sar lekhipe); Markdown ando chat: e formule `$$…$$` sikavenas jekh placeholder "KD0" avri-than taj sas xasarde andre ando blokurja kodoske, `_`/`*` ando inline kodo taj ando URL ginesas kursivo, jekh semno NUL ande jekh vorbako kerelas te na ladjol i vorba; `$5 and $10` na ginjol buteder sar matematika; e vorbi ractsne akana sikaven KaTeX.

### 120.2.12 — 2026-10-23

- Ractsaripe: e kheyi akana si le prefikso e aplikatsiako (`localmind.*`); e datenca so si migruin korkoro ando ankhipe katar o puro/e puri kheyi (`lm_*`), taj e purane tutele `.fff.json` import-uin pale (fff-kit 1.2.0).

### 120.2.10 — 2026-10-22
Layout: o rigako kapo na peil buteder avri maj 769 taj 1500 px (o ultimo buton sas chindo pe 1366 px); e lekhipaske than kam-dar 24 px baro; e butonurja genipe, steluca, glaso taj sigo-zhanipe 44 px pe tehnolojia tactila. Pale-audito pe 360 taj 1366 px: chi jekh ciljo tele 24 px taj chi jekh lekhipe tele 12 px.

### 120.2.9 — 2026-10-22
- Siguripe: chi jekh kodo na patjal buteder katar CDN ando vreme e kamipaske. KaTeX 0.16.9 (JS, CSS, fonturja woff2) taj Mermaid 11.15.0 zhane ando `vendor/` (ista origin, SRI); taj e loaderurja ONNX Runtime Web. O `.wasm` ONNX Runtime (23.5 MB, vaj 12.9 MB pe Safari) taj Pyodide 0.27.0 (`.wasm` 10.1 MB, stdlib, lock) ristin avri katar o repozitorio: anen katar pin-uime nepenimi URL taj si verifikuime SHA-256 angleder te xasnil (aver-the si denimasa pale), pala ristin ando Cache Storage taj verifikuin pale pe sar genipe; `pyodide.js` taj `pyodide.asm.js` anen SRI-sa.
- CSP: `cdn.jsdelivr.net` tradino katar `style-src`/`font-src`; `script-src` taj `connect-src` lekhaven numai e exakte fajlurja. Thodo avri 4 MB ando repozitorio (dikh `NOTICE.md`). E modelurja katar Hugging Face ristin bi-pin (datenca, na kodo).

### 120.2.8 — 2026-10-22

fff-kit 1.1.4: ciljuri tactile taj minimo baripe e lekhipaske. Ciljuri/lekhipe mishto kerde ando aplikatsia.

### 120.2.7 — 2026-10-22
- Siguripe: o globalo rodipe taj o rodipe andi vorba na thon buteder o lekhado rodipe vaj o lekhipe e vorbako sar HTML (garavdo DOM-XSS); e rezultatura kerdon katar nodurja lekhipaske.

### 120.2.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 le 600.000 iteratsienca, arakhipe kontra clickjacking.

### 120.2.5 — 2026-10-22
- E nativne dialogurja (confirm/prompt/alert) si thode e dialogurjenca andi pagina, targhime; mobilo: rigako kapo so shaj te phirel (sa e butonurja shaj te lel), ciljuri tactile ≥ 24 px, lekhipe ≥ 12 px, onboarding na tegel buteder katar o buton vash donatsia; chacho `sw.js` + manifest + ikone (offline skeleto pala o prvo dikhipe) ando than le nechachi service worker blob:; pe Chrome Android, jekh eksperimentalo alosaripe “Try anyway with Qwen2.5 0.5B (~300MB)” ando than jekhe zoralo phandipe.

### 120.2.4 — 2026-10-22
- O semno “chi jekh chiz na mekel o aparato” (lekhipe taj tooltip) taj o buton “Shifrime kopia” akana targhin pale odata kana paruvel i chhib, bi pale-anipe. O sistemo-prompto taj e misalurja chip ristin sar zor ando rumunikani chhib.

### 120.2.3 — 2026-10-22
- o panel e skurtimenge klaviaturake (titlo, aria-label taj sa e rigi) taj o lekhipe le rigako panelosko lokalizuime sa ande 8 chhiba; o sistemo-prompto mothovdo angleder ristil ando rumunikani chhib sar zor.

### 120.1.1 — 2026-10-18
- O rodipe ando dokumentia thode (RAG) normalizuil o lekhipe NFD→NFC taj na dikhel e diakritike (ș/ş/s, ă/a; lekhipe NFD katar macOS), taj e lava le 3 literenca (IMI, RAG) akana ginjon (limit ≥3 ando than >3; "UE", le 2 literenca, ristil tele o limit).

### 120.1.0 — 2026-10-14
- Verifikuime anonimo export (`FFF.pii`), rodipe ande sa e vorbi (`FFF.search`), shifrime kopia (`FFF.bundle`), semno "chi jekh chiz na mekel", lokalo evaluarea kvalitetosko e modelosko intervalurenca patjakere; testurja ando `tests/fff-r8.test.mjs`. I major numerotatsia v120 ristilas.

### 120.0.1 — 2026-10-12
- I versia taj i data e ultime nevipaske si sikade ando aplikatsia (pheri le rigako panelosko); versia 120.0.1 ando titlo, exporturja taj kapo (i major numerotatsia v120 ristilas).

### v120 — 11 oktombri 2026 (runda 7)
- Mishto kerdo: o buton e stilurengo-mothovde (Chat, Science, Code…) paruvelas o sistemo-prompto, ba na sikavelas buteder o aktivo preset (o selektori rodelas o atribut `onclick`, tradino kana zhanas ko delegato dispetcheri); akana xasnil `data-prompt`. Kerdo palpale taj verifikuime ando brauzeri.
- Versia v120 (titlo, exporturja, kapo); o hash CSP e skriptosko pale-kalkuluime. `'unsafe-eval'` ristil (kerdipe kodosko JS taj ONNX/WASM).

### v119 — 11 oktombri 2026 (runda 6)
- Siguripe: sa e ~300 handlerurja andar o kodo (`onclick=`, `oninput=` tj.; 242 alag) si thode jekhe delegato dispetcherosa (`data-on-*` + jekh alag klasiko skripti, bi `eval`/`Function`; vash e dinamikane kerde markupurja, e argumentia zhan prekal JSON `data-args` taj numai jekh fiksi lista funktsiengi shaj te vilgyil). I CSP akana si la `script-src` hash-osa SHA-256 (duj skripturja), bi `'unsafe-inline'`; `'unsafe-eval'` ristil trubunes vash i funktsia "Run" e blokurengi kodoske JavaScript taj `'wasm-unsafe-eval'` vash ONNX Runtime.
- Verifikuime o jekhipe e butjako: pe sa e 253 elementurja le handlerurjenca (242 alag handlerurja) si kerde e originale eventurja taj paruvdine o kamipe, o paruvipe e stilurengo, o DOM taj `defaultPrevented`, angleder taj pala: 0 diferentsie.
- Mishto kerdo: ohto funktsie xasnuime katar handlerurja (`_highlightSearch`, `_seekTimelineDebounced`, `_checkPromptLength`, `_updateGhostText`, `_trackWPM`, `_checkExpander`, `_updateTypingTokens`, `_runGlobSearch`) sas definuime numai ando modulo, de-aja e handlerurja andar o kodo denas `ReferenceError` (rodipe le sikavipasa, o glisiero e pozitsiako andi vorba, o globalo rodipe taj e kontrole e lekhipaske na kamenas); akana si putrime pe `window`.

### v118 — 11 oktombri 2026
- Mishto kerdo: pe `file://` i interfatsia na si buteder merdi (ReferenceError doLoad/setTemp/useChip): transformers.js ladjol kana si trubul (dinamiko import), taj "Încarcă Modelul" sikavel jekh notsa so sikavel.
- Mishto kerdo: o bloko CSS taj HTML vash ~24 panelurja (istoria e vorbenge, QR, statistika, analize, flashcardurja, benchmark, globalo rodipe, harta tj.), so sas thodo na-kamasa ando shablon `exportAsHTML()`, akana si ando `<head>`/`<body>`; e funktsie lengi na si buteder merde, taj o than e vorbako titlo na dikhel buteder sar jekh parno chorokhano.
- Mishto kerdo: pe mobilo, o than e chatosko na tegel buteder katar i rig e starengi (kompakto rigako kapo le 3 rigenca, o ekrano le bashavipasko skrolil ando than te thol pe o than e vorbako); o banero "Instalo" taj o rigako kapo le sikavipasko na sikavel pe zhi sa.
- Mishto kerdo: jekh xasardi CSS regula, `<h1>` vash o anav e aplikatsiako, `<header>`/`<footer>` taj jekh etiketa vash o than e ID-osko e modelosko; 0 xarime axe-core pe 1280 taj 360 px.
- Na paruvilo: e handlerurja `onclick` andar o kodo (≈300) taj `eval`/`new Function` katar o kerdipe e blokurengo kodoske ristin (CSP muklol `'unsafe-inline'`); te tradel len trubul jekh buteder bari refaktorizarea.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato

LocalMind si jekh chat-interfatsia ando brauzeri vash tikne chhibake modelurja (Qwen3, LFM2) so kamen prekal transformers.js taj WebGPU, le RAG pe lokale dokumentia, brantshuripe e vorbako, exporturja taj jekh panel vash audito e retesko. E modelurja isgurisjon jekh data katar huggingface.co; Pyodide taj `.wasm` ONNX Runtime anen kana si trubul katar pin-uime URL cdn.jsdelivr.net taj si verifikuime SHA-256; transformers.js, pdf.js, KaTeX taj Mermaid si lokalo ando vendor. E setingurja taj e chaturja bashon ando localStorage (kheyi `lm_`). I interfatsia si ando rumunikani chhib.
