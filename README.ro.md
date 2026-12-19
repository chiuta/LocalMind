# LocalMind

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiune:** 2.4.6 · **Ultima actualizare:** 2026-12-13

**Notă de versionare:** din 2.0.0 aplicația folosește SemVer. Numărul anterior era **v121** (linia 120.x/121.0.0); „anterior: v121” este consemnat în [CHANGELOG.md](CHANGELOG.md). Secțiunile mai vechi din istoricul de mai jos păstrează numerele vechi.

**Nou în 2.2.0:** după încărcarea unui model, aplicația arată **dimensiunea măsurată la propria descărcare** (suma totalurilor de fișier raportate de transformers.js, păstrată local); dimensiunile din listă rămân estimări neverificate.

**Stare:** funcțională. Mesajul despre WebGPU/CPU și notele despre dimensiuni sunt noi; **dimensiunile de descărcare sunt estimări, „de verificat”** (vezi tabelul).

**Offline:** parțial. Aplicația și bibliotecile ei (`vendor/`) rulează local; un model se descarcă o singură dată de pe huggingface.co, apoi generarea este locală. Prima încărcare a unui model, `.wasm`-ul ONNX Runtime și Pyodide (dacă se folosește) cer rețea; deschisă din `file://`, modelele nu se încarcă (folosește un server local).

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Asistent AI care rulează în browser (transformers.js + WebGPU), fără cont și fără cheie API.

**Live:** https://chiuta.github.io/LocalMind/

![Captura de ecran](screenshot.ro.png)

## Ce este

LocalMind (versiunea din titlu și din subsol: 2.1.0) este o interfață de chat cu modele de limbaj care rulează local în browser, prin transformers.js v4.2.0 (WebGPU, cu alternativă CPU/WASM acolo unde este cazul). Alegi un model, apeși „Încarcă Modelul”, iar modelul se descarcă o singură dată de la Hugging Face și rămâne în cache-ul browserului. Interfața este în română, iar aplicația afișează insigne „FĂRĂ TELEMETRIE” și „FĂRĂ CONT” (în versiunile anterioare: „ZERO TELEMETRY” / „NO ACCOUNT”; reformulate pentru a fi precise — vezi „Avertisment”).

## Funcții

- **Memorie personală (121):** în 🗂 Conversații → 🧠 Memorie, conversațiile salvate pe dispozitiv sunt indexate local (tf-idf pe cuvinte + potrivire pe fragmente, tolerantă la diacritice), căutabile și, opțional (implicit oprit), adăugate ca context (max. 3 fragmente, 1200 caractere, marcate „nu instrucțiuni”) în promptul de sistem. Se poate exporta (JSON), se poate uita o conversație sau se poate șterge toată memoria. Căutarea NU folosește un model de embeddings: e aproximativă și poate rata sinonime.
- Modele predefinite: Qwen3 0.6B, LFM2 1.2B, Qwen3 1.7B, Qwen3 4B (dimensiuni afișate în interfață: ~550 MB, ~700 MB, ~1.3 GB, ~2.5 GB), plus „Descoperă modele ONNX” (căutare în catalogul Hugging Face) și o colecție curată.
- Chat cu streaming, istoric de conversații, ramuri/snapshot-uri, fuzionarea a două ramuri, comparare a două modele, bookmark-uri, căutare în conversație.
- Presetări de stil și de system prompt (Chat, Știință, Cod, Creativ, Română, Mate, Traducere, Rezumat, Socratic etc.), parametri (temperature, Top-P, penalizare de repetiție, max tokens), variabile `{{date}}`, `{{time}}`, `{{model}}`, `{{name}}`.
- Documente (RAG): încărcare TXT / MD / CSV / PDF (pdf.js local).
- Memorie persistentă, buget zilnic de tokeni, bibliotecă de prompturi (export/import JSON), temporizatoare (Pomodoro, Deep, Sprint), mod focus.
- Vizualizare conversație (mind map, diagramă), export TXT / MD / JSON / JSONL / PDF / HTML, export către Obsidian, Logseq, Notion, varianta anonimă.
- Randare Markdown, KaTeX și Mermaid (încărcate la nevoie), rulare de cod Python prin Pyodide (încărcat la nevoie).
- Dictare vocală și citire cu voce (API-urile browserului, acolo unde există), tastatură cu scurtături.
- „Audit Rețea”: panou care numără cererile de rețea făcute în timpul inferenței.
- Teme (luminos/întunecat, nocturn), mod Simplu, accesibilitate (mărime text, dislexie).

## Ce model, cât se descarcă și ce se întâmplă fără WebGPU

Citit din codul din `index.html` (nemăsurat în această recenzie: serverele Hugging Face nu au fost accesibile din mediul recenziei, deci **nicio dimensiune de mai jos nu a fost verificată**; toate sunt marcate „de verificat”).

- **Motor:** transformers.js 4.2.0 (vendorizat în `vendor/`), `pipeline('text-generation', model, {device, dtype: 'q4f16'})`: ponderile cuantizate `model_q4f16.onnx` din depozitele `onnx-community` se descarcă de pe `huggingface.co` la prima încărcare a unui model și rămân în cache-ul browserului (Cache Storage). Butonul 🗑 de pe cardul unui model șterge cache-ul acelui model. **Modelul preselectat este Qwen3 4B** (cel mai mare dintre cele patru).
- **Modele presetate:**

| Model (id Hugging Face) | Dimensiune pe cardul modelului | Dimensiune în „Descoperă modele ONNX” | Fără WebGPU (după cod) |
|---|---|---|---|
| Qwen3 0.6B (`onnx-community/Qwen3-0.6B-ONNX`) | ~550 MB | ~350 MB | rulează pe CPU/WASM |
| LFM2 1.2B (`onnx-community/LFM2-1.2B-ONNX`) | ~700 MB | ~750 MB | **nu rulează** (marcat `gpuOnly`: cere WebGPU); aplicația avertizează înainte de încărcare |
| Qwen3 1.7B (`onnx-community/Qwen3-1.7B-ONNX`) | ~1,3 GB | ~1,1 GB | rulează pe CPU/WASM |
| Qwen3 4B (`onnx-community/Qwen3-4B-ONNX`) | ~2,5 GB | ~2,5 GB | în Descoperă apare „necesită GPU”; poate fi prea mare pentru CPU/WASM |

  Cele două coloane de dimensiuni **nu coincid** la trei modele (textul cardului și lista Descoperă au fost scrise separat): **dimensiunea reală este de verificat**; în timpul descărcării, bara de progres arată octeții reali. Lista Descoperă mai oferă Llama 3.2 1B (~700 MB), Llama 3.2 3B (~2,0 GB), Qwen2.5 1.5B (~900 MB), Qwen2.5 0.5B (~300 MB), cu aceeași rezervă.
- **Alegerea dispozitivului** (`detectDevice`): Chrome pe Android este **blocat** (aplicația explică limita de memorie pe filă și recomandă Samsung Internet sau Firefox); celelalte browsere Android sunt **forțate pe CPU/WASM**; iOS sub 18 este forțat pe CPU/WASM; în rest se încearcă întâi WebNN, apoi WebGPU (trebuie găsit un adaptor), altfel **CPU/WASM**. Dacă încărcarea eșuează, aplicația reîncearcă pe lanțul WebNN → WebGPU → WASM.
- **Fără WebGPU (nou în 2.1.0):** sub butonul „Încarcă Modelul” apare o notă: spune că WebGPU nu e disponibil, **de ce** (fără `navigator.gpu`, fără adaptor grafic compatibil, context nesecurizat, politica Android sau iOS<18, sau cazul blocat Chrome pe Android), că modelele rulează pe CPU (mai lent), că LFM2 1.2B nu poate rula, că Qwen3 0.6B e începutul recomandat și că Qwen3 4B poate fi prea mare (de verificat pe dispozitivul tău). Nota dispare când există WebGPU/WebNN. Aceleași texte există în cele 8 limbi ale interfeței (traducerile nu sunt verificate nativ). Calea CPU/WASM este descrisă de cod și **nu a fost măsurată** aici.
- O notă sub buton spune și că dimensiunile sunt estimări, că fișierele sunt în format q4f16 și vin o singură dată de pe huggingface.co.
- Teste: `node tests/webgpu-note.test.mjs` simulează prezența/absența lui `navigator.gpu` și mai multe user-agenturi; nu se încarcă niciun model.

## Funcții noi (120.1.0)

- **🛡 Anonim verificat (.txt):** înainte de a exporta o conversație, aplicația o scanează local (`FFF.pii`) și îți arată ce a găsit; poți masca elementele bifate sau exporta neschimbat. Dacă nu găsește nimic, spune explicit că detecția e euristică și poate rata ceva.
- **🔎 Caută tot:** căutare locală (BM25, diacritice, forme apropiate; `FFF.search`) în toate conversațiile salvate pe acest dispozitiv, cu fragmente evidențiate, deschiderea unei conversații și ștergerea ei. Nimic nu este trimis.
- **🔐 Copie criptată:** deschide eticheta de transparență pentru export/import `.fff.json` cu parolă (AES-GCM, PBKDF2) și ștergerea datelor aplicației.
- **Indicator „🔒 Nimic nu pleacă din dispozitiv”:** se bazează pe jurnalul de rețea al aplicației (auditul existent) și devine „⚠ N cereri către alte gazde” dacă apare vreo cerere în afara `huggingface.co` / `cdn.jsdelivr.net`. Limită: vede doar cererile făcute prin `fetch` ale paginii, nu orice trafic al browserului; verifică și în fila Rețea.
- **🧪 Evaluare calitate (onestă):** rulează **modelul real încărcat** pe 8 sarcini mici cu răspuns verificabil automat (aritmetică, JSON valid, exact trei cuvinte, extragere, limbă, copiere exactă, deducție, abținere), cu decodare deterministă. Afișează scorul cu **interval Wilson 95%**, timpul până la primul token și viteza (mediane măsurate pe dispozitivul tău), detalii pe sarcină, export JSON. Când intervalele a două modele se suprapun, aplicația spune că nu se poate decide care e mai bun. Nu simulează nimic: fără model încărcat, butonul e dezactivat.

### Limite
- 8 sarcini sunt un semnal grosier, nu un clasament general al modelelor; sarcinile sunt în română, iar cele mici pot pica pe format, nu pe „înțelegere”.
- Viteza depinde de dispozitiv, WebGPU/WASM, temperatură și alte file deschise.
- Detecția de date personale este euristică.

**Kit FFF.** Din `fff-kit` (lipit în `index.html`, fără rețea) se folosesc modulele `core, label, bundle, pii, search`: etichetă de transparență (apasă versiunea din subsol), export/import/ștergere `.fff.json` cu criptare opțională AES-GCM + PBKDF2, detecția locală de date personale și căutarea locală BM25. Politica CSP **nu a fost schimbată** față de versiunea anterioară în afară de hash-urile `sha256` ale scripturilor inline (stilurile noi sunt în `<style>`, acoperit de `style-src 'unsafe-inline'` deja prezent; nu s-a adăugat nicio gazdă nouă). Traducerile textelor noi în fr/it/es/pt/hu/de sunt automate și **neverificate nativ**. Detecția de date personale este euristică: poate rata sau semnala greșit; nu înlocuiește verificarea ta.

## Manual de utilizare

1. Deschide pagina într-un browser cu WebGPU (aplicația detectează dispozitivul în antet).
2. Alege un model din lista „Model” (de exemplu Qwen3 0.6B pentru pornire rapidă) și apasă „⬇ Încarcă Modelul”. Prima încărcare descarcă modelul de pe huggingface.co.
3. Scrie în câmpul de mesaj și trimite cu `Enter` (`Shift+Enter` pentru linie nouă). `Escape` oprește generarea.
4. Ajustează presetarea de stil, system prompt-ul și parametrii în panoul lateral.
5. Pentru documente, trage un fișier în zona „Documente (RAG)” sau fă click pe ea; activează „RAG activ”.
6. Salvează și exportă conversația din butoanele de export (sau `Ctrl+Shift+S`, `Ctrl+Shift+X`, `Ctrl+Shift+J`).
7. Scurtături utile: `?` fereastra de scurtături, `Alt+M` meniu, `Alt+S` modul Simplu, `Alt+N` modul nocturn, `Alt+L` temă luminoasă, `Alt+V` dictare, `Alt+C` conversație nouă, `Alt+H` istoric, `Alt+D` statistici, `Ctrl+F` caută, `Ctrl+B` salt la bookmark, `Alt+1–5` schimb rapid de model.
8. Deschide „Audit Rețea” pentru a vedea cererile de rețea din timpul generării.

## Confidențialitate și rețea

- **Stocare locală:** `localStorage` (chei cu prefixul `localmind.`: preferințe, conversații salvate, bibliotecă de prompturi, memorie, buget, benchmark-uri etc.) și Cache Storage (modele descărcate de transformers.js și binarele Pyodide/ONNX Runtime verificate și un service worker mic pentru fișierele aplicației). Textul conversațiilor nu este trimis nicăieri de aplicație.
- **Rețea (hosturi terțe):**
  - `huggingface.co` (și `*.huggingface.co`, `hf.co`): descărcarea modelelor ONNX și căutarea în catalog, doar când încarci un model sau cauți modele.
  - `cdn.jsdelivr.net`: doar binarele Pyodide 0.27.0 (`.wasm`, `python_stdlib.zip`, fișierul lock; cele două scripturi se încarcă cu SRI) și `.wasm`-ul ONNX Runtime Web (versiune npm fixată), încărcate doar când sunt necesare (rulare de cod Python, încărcarea unui model). Fiecare fișier se verifică SHA-256 înainte de folosire și se refuză altfel; CSP-ul din pagină permite exact aceste URL-uri.
  - transformers.js, pdf.js, KaTeX 0.16.47, Mermaid 11.15.0, qrcode.js și încărcătoarele ONNX Runtime Web sunt incluse local în folderul `vendor/` din repository (încărcate din aceeași origine; KaTeX și Mermaid cu SRI).
- Aplicația afirmă „zero cereri de rețea în inferență”: după ce modelul este încărcat, generarea rulează local.

## Securitate: Content-Security-Policy (CSP)

Pagina își declară CSP-ul într-o etichetă `<meta>`. `script-src` permite fișierele paginii (`'self'`), sumele SHA-256 ale scripturilor inline și cele două scripturi Pyodide, la URL exact (încărcate cu SRI); nu există `'unsafe-inline'` pentru scripturi, iar `connect-src` listează fișiere și hosturi exacte (vezi „Confidențialitate și rețea"). În `script-src` rămân, intenționat, două cuvinte-cheie speciale:

- `'wasm-unsafe-eval'`: permite doar compilarea WebAssembly (ONNX Runtime Web, Pyodide); nu permite `eval()`.
- `'unsafe-eval'` (declarat ca excepția `script-unsafe-eval` în `fff.config.json`). E necesar în trei locuri, toate verificate în browser:
  1. butonul **▶ Run** al blocurilor de cod JavaScript: codul rulează cu `eval()` într-un `Worker` creat dintr-un URL `blob:` (API-urile de rețea și de stocare sunt scoase întâi din Worker). Un Worker `blob:` moștenește CSP-ul paginii, deci fără cuvântul-cheie rularea se oprește cu „Evaluating a string as JavaScript violates the following Content Security Policy directive…";
  2. **ONNX Runtime Web pe calea WebNN**: aplicația încearcă întâi WebNN, când browserul îl expune (`navigator.ml`), iar codul Emscripten (embind) al ONNX Runtime își creează apelanții de metode cu `new Function`. Fără cuvântul-cheie, încărcarea unui model pe WebNN eșuează cu același mesaj, iar revenirea la WebGPU/CPU nu se reface în aceeași încărcare a paginii;
  3. codul Python care apelează `js.eval(...)` sau `js.Function(...)` prin modulul `js` al Pyodide.

**Verificat la 2026-12-19** în Chrome 158 (Linux, headless, pagina servită de pe localhost): pagina neschimbată comparată cu o copie al cărei CSP nu are `'unsafe-eval'`, ascultând `securitypolicyviolation`, erorile din consolă și erorile de pagină. Acestea **nu** au nevoie de cuvântul-cheie (rezultate identice, nicio încălcare): Pyodide 0.27.0 (pornire, rulare Python, 47 de module din biblioteca standard importate, interoperare cu JS), transformers.js + ONNX Runtime Web pe CPU/WASM (SmolLM2-135M-Instruct încărcat și folosit în chat: ieșire identică), crearea sesiunii WebGPU, pdf.js (extragerea textului dintr-un PDF), Mermaid, KaTeX, QR, cele 16 funcții de export, panourile de setări, copia `.fff.json`, căutarea de modele și service worker-ul. **Neacoperit:** inferența WebGPU și WebNN pe hardware real (GPU-ul de test e SwiftShader: inferența eșuează cu o eroare GPU în ambele variante), Firefox și Safari, modelele mari, dictarea vocală.

Pentru a scoate `'unsafe-eval'` mai târziu, rularea JavaScript trebuie mutată într-un document separat, izolat (un `<iframe sandbox="allow-scripts">` încărcat dintr-un fișier propriu, cu CSP propriu; un document `blob:` sau `srcdoc` moștenește mereu CSP-ul paginii), iar dispozitivul WebNN trebuie scos din alegerea automată.

## Avertisment

Răspunsurile modelelor mici pot fi greșite, incomplete sau inventate („halucinații"); verificați-le. Aplicația nu oferă sfaturi medicale, juridice sau financiare. Insignele „FĂRĂ TELEMETRIE” / „FĂRĂ CONT” (tooltip-ul insignei spune același lucru) se referă la faptul că aplicația nu trimite conversațiile sau date de utilizare către un server al autorului; pagina contactează totuși huggingface.co (descărcare modele, căutare) și cdn.jsdelivr.net (Pyodide, ONNX Runtime), după cum este descris mai sus.

## Componente terțe

Folderul `vendor/` conține copii ale unor biblioteci cu licențe proprii: pdf.js (Mozilla, Apache-2.0 — notificarea este în antetul fișierului), transformers.js 4.2.0 (Hugging Face, Apache-2.0 conform proiectului upstream; fișierul minificat nu conține notificarea) și `qrcode.min.js` (qrcodejs, MIT conform proiectului upstream; folosit la generarea de coduri QR). Licența Apache-2.0 se aplică codului autorului, nu componentelor terțe. Modelele descărcate de la Hugging Face au licențele lor (de ex. Qwen3 sub Apache-2.0, LFM2 sub licența Liquid AI). Tot în `vendor/` (vezi `NOTICE.md`): KaTeX 0.16.47 (MIT), Mermaid 11.15.0 (MIT) și încărcătoarele ONNX Runtime Web (MIT). Pyodide 0.27.0 (MPL-2.0) și fișierele `.wasm` ONNX Runtime nu sunt în repository: se descarcă de la URL-uri fixate și se verifică SHA-256.

## Rulare locală / offline

Descarcă întregul director (nu doar `index.html`, deoarece scripturile transformers.js și pdf.js sunt în `vendor/`) și servește-l cu un server web local (de ex. `python3 -m http.server 8080`, apoi `http://localhost:8080/`). **Deschiderea directă a `index.html` din sistemul de fișiere (`file://`):** interfața pornește acum normal, dar încărcarea modelelor este blocată de browser (module ES din `vendor/`, politica CORS); aplicația afișează un mesaj clar cu pașii pentru serverul local, în loc de o interfață inertă (verificat 2026-10-11). Firefox și Safari pot avea restricții similare. Pentru prima utilizare a fiecărui model este nevoie de internet; după aceea modelul este în cache. KaTeX, Mermaid și Pyodide au nevoie de internet la prima folosire.

Vezi și: [VENDOR-README.md](VENDOR-README.md) — Note despre vendorizare (ce este inclus local, cum se ajunge la offline complet).

## Licență

Apache-2.0 — vezi fișierul LICENSE. Antetul `index.html` spunea anterior și „TRADE-FREE LICENSE v1.0” (cu condiția ca derivatele să rămână trade-free); a fost unificat (în prezent Apache-2.0), iar spiritul trade-free rămâne o invitație, nu o condiție legală. Componentele din `vendor/` rămân sub licențele lor (vezi „Componente terțe”).

## Audit

2026-10-11 (rundă 2): licență unificată în antet (în prezent Apache-2.0); insigne reformulate; tema luminoasă reparată (variabilele `--sf`, `--sf2`, `--tx3` definite pentru `body.light-mode`: butoanele-sugestie, `kbd` și celelalte suprafețe nu mai rămân întunecate); panoul „Parametri avansați” (CSS rămas într-un bloc nefolosit) se ascunde acum corect, cu `aria-hidden` adevărat.

2026-10-10: verificat în browser (0 erori JS la încărcare; la încărcare nu pleacă cereri de rețea) și CSP-ul din pagină. Adăugate nume accesibile, o notă despre fiabilitatea modelelor și notele de mai sus despre licențe.

## Istoric / Changelog

### 120.2.13 — 2026-10-23

- Remedieri: o cheie `localStorage` coruptă (`templates`, `personas`, `expanders`) oprea tot modulul la pornire (multe funcții nedefinite); numele/descrierile personalităților din stocare erau inserate ca HTML (acum text); Markdown în chat: matematica `$$…$$` afișa un marcaj „KD0” și era alterată în blocurile de cod, `_`/`*` din cod inline și URL deveneau italice, un caracter NUL într-un mesaj făcea ca încărcarea conversației să eșueze; „$5 și $10” nu mai e tratat ca matematică; conversațiile salvate randează acum KaTeX.

### 120.2.12 — 2026-10-23

- Stocare: cheile poartă acum prefixul aplicației (`localmind.*`); datele existente se mută automat la pornire din cheile vechi (`lm_*`), iar copiile `.fff.json` mai vechi se importă în continuare (fff-kit 1.2.0).

### 120.2.10 — 2026-10-22
Aspect: bara de sus nu mai iese din ecran între 769 și 1500 px (ultimul buton era tăiat la 1366 px); câmpurile text au cel puțin 24 px înălțime; butoanele de citire, stea, voce și răspunsuri rapide au 44 px pe pointer grosier. Re-audit la 360 și 1366 px: nicio țintă sub 24 px și niciun text sub 12 px.

### 120.2.9 — 2026-10-22
- Securitate: nu se mai încarcă niciun cod de pe un CDN la rulare. KaTeX 0.16.9 (JS, CSS, fonturi woff2) și Mermaid 11.15.0 au trecut în `vendor/` (aceeași origine, SRI), la fel încărcătoarele ONNX Runtime Web. `.wasm`-ul ONNX Runtime (23,5 MB, sau 12,9 MB pe Safari) și Pyodide 0.27.0 (`.wasm` 10,1 MB, stdlib, lock) rămân în afara depozitului: se descarcă de la URL-uri imuabile fixate și se verifică SHA-256 înainte de folosire (altfel refuzate; apoi se păstrează în Cache Storage și se re-verifică la fiecare citire); `pyodide.js` și `pyodide.asm.js` se încarcă cu SRI.
- CSP: `cdn.jsdelivr.net` scos din `style-src`/`font-src`; `script-src` și `connect-src` listează doar fișierele exacte. Aproximativ 4 MB adăugați în depozit (vezi `NOTICE.md`). Modelele de pe Hugging Face rămân nefixate (date, nu cod).

### 120.2.8 — 2026-10-22

fff-kit 1.1.4: ținte tactile și text minim. Ținte tactile/text corectate în aplicație.

### 120.2.7 — 2026-10-22
- Securitate: căutarea globală și căutarea în conversație nu mai inserează interogarea tastată sau textul mesajelor ca HTML (DOM-XSS latent); rezultatele se construiesc din noduri de text.

### 120.2.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 600 000 iterații, protecție anti-clickjacking.

### 120.2.5 — 2026-10-22
- Dialogurile native (confirm/prompt/alert) înlocuite cu dialoguri în pagină, traduse; mobil: bară de sus derulabilă (toate butoanele accesibile), ținte tactile ≥ 24 px, text ≥ 12 px, onboarding-ul nu mai e acoperit de butonul de donații; `sw.js` real + manifest + icoane (shell offline după prima vizită) în loc de service worker-ul invalid din blob:; pe Chrome Android, opțiune experimentală „Încearcă oricum cu Qwen2.5 0.5B (~300MB)” în loc de blocare totală.

### 120.2.4 — 2026-10-22
- Insigna „nimic nu pleacă din dispozitiv” (text și tooltip) și butonul „Copie criptată” se retraduc acum imediat la schimbarea limbii, fără reload. Promptul de sistem și chip-urile rămân intenționat în română.

### 120.2.3 — 2026-10-22
- panoul de scurtături de tastatură (titlu, aria-label și toate rândurile) și eticheta barei laterale sunt localizate complet în cele 8 limbi; promptul de sistem implicit rămâne în română, intenționat.

### 120.1.1 — 2026-10-18
- Căutarea în documentele atașate (RAG) normalizează textul NFD→NFC și ignoră diacriticele (ș/ş/s, ă/a; text NFD de pe macOS), iar cuvintele de 3 litere (IMI, RAG) intră acum în calcul (prag ≥3 în loc de >3; „UE”, de 2 litere, rămâne sub prag).

### 120.1.0 — 2026-10-14
- Export anonim verificat (`FFF.pii`), căutare în toate conversațiile (`FFF.search`), copie criptată (`FFF.bundle`), indicator „nimic nu pleacă”, evaluare de calitate a modelului local cu intervale de încredere; testele în `tests/fff-r8.test.mjs`. Numerotarea majoră v120 păstrată.

### 120.0.1 — 2026-10-12
- Versiunea și data ultimei actualizări sunt afișate în aplicație (subsolul barei laterale); versiunea 120.0.1 în titlu, exporturi și antet (numerotare majoră v120 păstrată).

### v120 — 11 octombrie 2026 (runda 7)
- Reparat: butonul preseturilor de stil (Chat, Știință, Cod…) schimba promptul de sistem, dar nu mai evidenția presetul activ (selectorul căuta atributul `onclick`, eliminat la trecerea la dispatcher delegat); acum folosește `data-prompt`. Reprodus și verificat în browser.
- Versiune v120 (titlu, exporturi, antet); hash-ul CSP al scriptului recalculat. `'unsafe-eval'` rămâne (rulare cod JS și ONNX/WASM).

### v119 — 11 octombrie 2026 (runda 6)
- Securitate: toate cele ~300 de handlere inline (`onclick=`, `oninput=` etc.; 242 distincte) au fost înlocuite cu un singur dispecer delegat (`data-on-*` + un script clasic separat, fără `eval`/`Function`; pentru markup generat dinamic, argumentele trec prin `data-args` JSON și doar o listă fixă de funcții poate fi apelată). CSP-ul are acum `script-src` pe hash SHA-256 (două scripturi), fără `'unsafe-inline'`; `'unsafe-eval'` rămâne necesar pentru funcția „Rulează” a blocurilor de cod JavaScript și `'wasm-unsafe-eval'` pentru ONNX Runtime.
- Verificat paritatea comportamentului: pe toate cele 253 de elemente cu handlere (242 handlere distincte) s-au declanșat evenimentele originale și s-au comparat apelurile, modificările de stil, DOM-ul și `defaultPrevented`, înainte și după: 0 diferențe.
- Reparat: opt funcții folosite de handlere (`_highlightSearch`, `_seekTimelineDebounced`, `_checkPromptLength`, `_updateGhostText`, `_trackWPM`, `_checkExpander`, `_updateTypingTokens`, `_runGlobSearch`) erau definite doar în modul, deci handlerele inline aruncau `ReferenceError` (căutarea cu evidențiere, glisorul de poziție din conversație, căutarea globală și verificările la tastare nu rulau); acum sunt expuse pe `window`.

### v118 — 11 octombrie 2026
- Reparat: pe `file://` interfața nu mai este inertă (ReferenceError doLoad/setTemp/useChip): transformers.js se încarcă la cerere (import dinamic), iar „Încarcă Modelul” afișează un mesaj explicativ.
- Reparat: blocul de CSS și HTML pentru ~24 de panouri (istoric conversații, QR, statistici, analize, flashcarduri, benchmark, căutare globală, hartă etc.), care fusese inserat din greșeală în șablonul `exportAsHTML()`, este acum în `<head>`/`<body>`; funcțiile lor nu mai sunt inerte, iar câmpul de titlu al conversației nu mai apare ca dreptunghi alb.
- Reparat: pe mobil, zona de chat nu mai este acoperită de bara de stare (bară compactă pe 3 rânduri, ecranul de bun venit derulează în loc să împingă câmpul de mesaj); bannerul „Instalează” și bara de redare nu mai sunt afișate permanent.
- Reparat: o regulă CSS coruptă, `<h1>` pentru titlul aplicației, `<header>`/`<footer>` și etichetă pentru câmpul de ID model; 0 violări axe-core la 1280 și 360 px.
- Neschimbat: handlerele `onclick` inline (≈300) și `eval`/`new Function` din rularea blocurilor de cod rămân (CSP permite `'unsafe-inline'`); eliminarea lor cere o refactorizare mai amplă.

## Autor

Alexio — Alexandru-Ionuț Chiuță, contact: alexio@trom.tf

## Rezumat

LocalMind este o interfață de chat în browser pentru modele de limbaj mici (Qwen3, LFM2) rulate prin transformers.js și WebGPU, cu RAG peste documente locale, ramificarea conversațiilor, exporturi și un panou de audit al rețelei. Modelele se descarcă o singură dată de pe huggingface.co; Pyodide și `.wasm`-ul ONNX Runtime se încarcă la cerere de la URL-uri fixate de pe cdn.jsdelivr.net și se verifică SHA-256; transformers.js, pdf.js, KaTeX și Mermaid sunt incluse local. Setările și conversațiile se păstrează în localStorage (chei `lm_`). Interfața este în română.
