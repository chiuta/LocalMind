# LocalMind

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.4.4 · **Përditësuar së fundi:** 2026-11-22

**Shënim mbi versionimin:** nga 2.0.0 aplikacioni përdor SemVer. Numri i mëparshëm ishte **v121** (linja 120.x/121.0.0); "previous: v121" është regjistruar në [CHANGELOG.md](CHANGELOG.md). Seksionet më të vjetra të historikut më poshtë ruajnë numrat e vjetër.

**E re në 2.2.0:** pasi ngarkoni një model, aplikacioni shfaq **madhësinë e matur në shkarkimin tuaj** (shuma e totaleve të skedarëve të raportuara nga transformers.js, e ruajtur në nivel lokal); madhësitë në listën më poshtë mbeten vlerësime të paverifikuara.

**Statusi:** funksional. Njoftimi për WebGPU/CPU dhe shënimet për madhësitë janë të reja; **madhësitë e shkarkimit janë vlerësime, "për t'u verifikuar"** (shihni tabelën).

**Offline:** pjesërisht. Aplikacioni dhe bibliotekat e tij (`vendor/`) funksionojnë lokalisht; një model shkarkohet një herë nga huggingface.co dhe më pas gjenerimi është lokal. Ngarkimi i parë i një modeli, `.wasm` i ONNX Runtime dhe Pyodide (nëse përdoret) kërkojnë rrjetin; kur hapet nga `file://` modelet nuk ngarkohen (përdorni një server lokal).

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një asistent IA që funksionon në shfletues (transformers.js + WebGPU), pa llogari dhe pa çelës API.

**Aplikacioni live:** https://chiuta.github.io/LocalMind/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

LocalMind (versioni në titull dhe në fund të faqes: 2.1.0) është një ndërfaqe bisede me modele gjuhësore që funksionojnë lokalisht në shfletues, përmes transformers.js v4.2.0 (WebGPU, me një alternativë CPU/WASM kur është e zbatueshme). Zgjidhni një model, shtypni "Încarcă Modelul" (Ngarko modelin), dhe modeli shkarkohet një herë nga Hugging Face dhe mbetet në memorien e fshehtë të shfletuesit. Ndërfaqja është në rumanisht, dhe aplikacioni shfaq distinktivët "FĂRĂ TELEMETRIE" (PA TELEMETRI) dhe "FĂRĂ CONT" (PA LLOGARI) (në versionet e mëparshme: "ZERO TELEMETRY" / "NO ACCOUNT"; riformuluar për saktësi — shihni "Disclaimer").

## Veçoritë

- **Memoria personale (121):** te 🗂 Bisedat → 🧠 Memoria, bisedat e ruajtura në pajisje indeksohen lokalisht (tf-idf sipas fjalëve + përputhje fragmentesh, tolerante ndaj diakritikëve), mund të kërkohen dhe, opsionalisht (e çaktivizuar si parazgjedhje), shtohen si kontekst (maksimumi 3 copëza, 1200 karaktere, shënuar "jo udhëzime") te prompti i sistemit. Mund të eksportohet (JSON), një bisedë e vetme mund të harrohet, ose e gjithë memoria mund të fshihet. Kërkimi NUK përdor model embeddings: është i përafërt dhe mund të humbasë sinonimet.
- Modele të paracaktuara: Qwen3 0.6B, LFM2 1.2B, Qwen3 1.7B, Qwen3 4B (madhësitë e shfaqura në ndërfaqe: ~550 MB, ~700 MB, ~1.3 GB, ~2.5 GB), plus "Descoperă modele ONNX" (Zbulo modele ONNX; kërkim në katalogun e Hugging Face) dhe një koleksion i përzgjedhur.
- Bisedë me streaming, historik bisedash, degë/pamje të çastit, bashkimi i dy degëve, krahasimi i dy modeleve, faqerojtës, kërkim brenda një bisede.
- Paracaktime stili dhe prompti të sistemit (Bisedë, Shkencë, Kod, Krijues, Rumanisht, Matematikë, Përkthim, Përmbledhje, Sokratik etj.), parametra (temperatura, Top-P, ndëshkimi i përsëritjes, tokenët maksimalë), ndryshore `{{date}}`, `{{time}}`, `{{model}}`, `{{name}}`.
- Dokumente (RAG): ngarkim TXT / MD / CSV / PDF (pdf.js lokal).
- Memorie e qëndrueshme, buxhet ditor tokenësh, bibliotekë promptesh (eksport/import JSON), kohëmatës (Pomodoro, Deep, Sprint), modaliteti i përqendrimit.
- Vizualizim i bisedës (hartë mendore, diagram), eksport në TXT / MD / JSON / JSONL / PDF / HTML, eksport në Obsidian, Logseq, Notion, varianti anonim.
- Paraqitje e Markdown, KaTeX dhe Mermaid (ngarkohen sipas kërkesës), ekzekutim i kodit Python përmes Pyodide (ngarkohet sipas kërkesës).
- Diktim zanor dhe sintezë e të folurit (API të shfletuesit, aty ku ka), tastierë me shkurtore.
- "Audit Rețea" (Auditim i rrjetit): një panel që numëron kërkesat e rrjetit të bëra gjatë inferencës.
- Tema (e çelët/e errët, natën), modaliteti i thjeshtë, aksesueshmëri (madhësia e tekstit, disleksia).

## Cili model, sa shkarkohet dhe çfarë ndodh pa WebGPU

Lexuar nga kodi i `index.html` (nuk është matur në këtë rishikim: serverët e Hugging Face nuk ishin të arritshëm nga mjedisi i rishikimit, prandaj **asnjë madhësi më poshtë nuk është verifikuar** dhe të gjitha janë shënuar "për t'u verifikuar").

- **Motori:** transformers.js 4.2.0 (i përfshirë në `vendor/`), `pipeline('text-generation', model, {device, dtype: 'q4f16'})`: peshat e kuantizuara `model_q4f16.onnx` nga depot `onnx-community` shkarkohen nga `huggingface.co` herën e parë që ngarkohet një model, dhe ruhen në memorien e fshehtë të shfletuesit (Cache Storage). Butoni 🗑 në kartën e një modeli pastron memorien e fshehtë të atij modeli. **Modeli i parazgjedhur është Qwen3 4B** (më i madhi nga të katërt).
- **Modelet e paracaktuara:**

| Modeli (id në Hugging Face) | Madhësia në kartën e modelit | Madhësia te "Discover ONNX models" | Pa WebGPU (sipas kodit) |
|---|---|---|---|
| Qwen3 0.6B (`onnx-community/Qwen3-0.6B-ONNX`) | ~550 MB | ~350 MB | funksionon në CPU/WASM |
| LFM2 1.2B (`onnx-community/LFM2-1.2B-ONNX`) | ~700 MB | ~750 MB | **nuk funksionon** (shënuar `gpuOnly`: kërkon WebGPU); aplikacioni paralajmëron para ngarkimit |
| Qwen3 1.7B (`onnx-community/Qwen3-1.7B-ONNX`) | ~1.3 GB | ~1.1 GB | funksionon në CPU/WASM |
| Qwen3 4B (`onnx-community/Qwen3-4B-ONNX`) | ~2.5 GB | ~2.5 GB | renditet si "kërkon GPU" te Discover; mund të jetë shumë i madh për CPU/WASM |

  Dy kolonat e madhësisë **nuk përputhen** për tre modele (teksti i kartës dhe lista Discover janë shkruar veç e veç): **madhësia reale është për t'u verifikuar**; gjatë shkarkimit, shiriti i progresit tregon bajtet aktuale. Lista Discover ofron gjithashtu Llama 3.2 1B (~700 MB), Llama 3.2 3B (~2.0 GB), Qwen2.5 1.5B (~900 MB), Qwen2.5 0.5B (~300 MB), me të njëjtën rezervë.
- **Zgjedhja e pajisjes** (`detectDevice`): Chrome në Android është **i bllokuar** (aplikacioni shpjegon se kufiri i memories për skedë është shumë i ulët dhe sugjeron Samsung Internet ose Firefox); shfletuesit e tjerë Android **detyrohen në CPU/WASM**; iOS nën 18 detyrohet në CPU/WASM; përndryshe provohet së pari WebNN, pastaj WebGPU (duhet të gjendet një adaptues), përndryshe **CPU/WASM**. Nëse ngarkimi dështon, aplikacioni provon sërish përgjatë zinxhirit WebNN → WebGPU → WASM.
- **Pa WebGPU (e re në 2.1.0):** shfaqet një njoftim nën butonin "Load the Model": thotë se WebGPU nuk është i disponueshëm, **pse** (pa `navigator.gpu`, pa adaptues grafik të përputhshëm, kontekst i pasigurt, politika Android ose iOS<18, ose rasti i bllokuar Chrome-në-Android), se modelet funksionojnë në CPU (më ngadalë), se LFM2 1.2B nuk mund të funksionojë, se Qwen3 0.6B është fillimi i sugjeruar dhe se Qwen3 4B mund të jetë shumë i madh (për t'u kontrolluar në pajisjen tuaj). Njoftimi zhduket kur WebGPU/WebNN është i disponueshëm. Të njëjtat tekste ekzistojnë në 8 gjuhët e ndërfaqes (përkthimet nuk janë verifikuar nga folës amtarë). Rruga CPU/WASM përshkruhet nga kodi dhe **nuk u krahasua me benchmark** këtu.
- Një shënim nën buton thotë gjithashtu se madhësitë janë vlerësime, se skedarët janë në formatin q4f16 dhe vijnë nga huggingface.co një herë.
- Testet: `node tests/webgpu-note.test.mjs` simulon praninë/mungesën e `navigator.gpu` dhe disa user agent; nuk ngarkohet asnjë model.

## Veçori të reja (120.1.0)

- **🛡 Anonim i verifikuar (.txt):** përpara eksportimit të një bisede, aplikacioni e skanon lokalisht (`FFF.pii`) dhe ju tregon çfarë gjeti; mund të maskoni elementët e shënuar ose të eksportoni pa ndryshime. Nëse nuk gjen asgjë, thotë shprehimisht se zbulimi është heuristik dhe mund të humbasë diçka.
- **🔎 Kërko gjithçka:** kërkim lokal (BM25, diakritikë, forma të përafërta; `FFF.search`) në të gjitha bisedat e ruajtura në këtë pajisje, me copëza të theksuara, hapje të bisedës dhe fshirje të saj. Asgjë nuk dërgohet.
- **🔐 Kopje e enkriptuar:** hap etiketën e transparencës për eksportin/importin `.fff.json` me fjalëkalim (AES-GCM, PBKDF2) dhe fshirjen e të dhënave të aplikacionit.
- **Treguesi "🔒 Asgjë nuk del nga pajisja":** bazohet në regjistrin e rrjetit të aplikacionit (auditi ekzistues) dhe bëhet "⚠ N kërkesa drejt hosteve të tjerë" nëse shfaqet ndonjë kërkesë jashtë `huggingface.co` / `cdn.jsdelivr.net`. Kufizim: shikon vetëm kërkesat e bëra përmes `fetch` të faqes, jo gjithë trafikun e shfletuesit; kontrolloni edhe te skeda Network.
- **🧪 Vlerësim i cilësisë (i ndershëm):** ekzekuton **modelin aktual të ngarkuar** në 8 detyra të vogla me përgjigje të verifikueshme automatikisht (aritmetikë, JSON i vlefshëm, saktësisht tri fjalë, nxjerrje, gjuhë, kopjim i saktë, deduksion, abstenim), me dekodim përcaktues. Tregon rezultatin me **interval Wilson 95%**, kohën deri te tokeni i parë dhe shpejtësinë (mediana të matura në pajisjen tuaj), detaje për çdo detyrë, eksport JSON. Kur intervalet e dy modeleve mbivendosen, aplikacioni thotë se nuk mund të vendoset cili është më i mirë. Nuk simulon asgjë: pa model të ngarkuar, butoni është i çaktivizuar.

### Kufizimet
- 8 detyra janë një sinjal i përafërt, jo një renditje e përgjithshme e modeleve; detyrat janë në rumanisht dhe modelet e vogla mund të dështojnë në format, jo në "të kuptuarit".
- Shpejtësia varet nga pajisja, WebGPU/WASM, temperatura dhe skedat e tjera të hapura.
- Zbulimi i të dhënave personale është heuristik.

**FFF kit.** Nga `fff-kit` (ngjitur në `index.html`, pa rrjet) përdoren modulet `core, label, bundle, pii, search`: një etiketë transparence (shtypni versionin në fund të faqes), eksport/import/fshirje `.fff.json` me enkriptim opsional AES-GCM + PBKDF2, zbulim lokal i të dhënave personale dhe kërkim lokal BM25. Politika CSP **nuk u ndryshua** nga versioni i mëparshëm përveç hasheve `sha256` të skripteve inline (stilet e reja janë në `<style>`, të mbuluara nga `style-src 'unsafe-inline'` që ekziston tashmë; nuk u shtua asnjë host i ri). Përkthimet e teksteve të reja në fr/it/es/pt/hu/de janë automatike dhe **nuk janë verifikuar nga folës amtarë**. Zbulimi i të dhënave personale është heuristik: mund të humbasë ose të shënojë gabimisht; nuk zëvendëson kontrollin tuaj.

## Udhëzues përdorimi

1. Hapni faqen në një shfletues me WebGPU (aplikacioni e zbulon pajisjen në kokë).
2. Zgjidhni një model nga lista "Model" (për shembull Qwen3 0.6B për fillim të shpejtë) dhe shtypni "⬇ Încarcă Modelul". Ngarkimi i parë shkarkon modelin nga huggingface.co.
3. Shkruani te fusha e mesazhit dhe dërgoni me `Enter` (`Shift+Enter` për rresht të ri). `Escape` ndalon gjenerimin.
4. Rregulloni paracaktimin e stilit, promptin e sistemit dhe parametrat te paneli anësor.
5. Për dokumente, tërhiqni një skedar te zona "Documente (RAG)" ose klikoni mbi të; aktivizoni "RAG activ".
6. Ruani dhe eksportoni bisedën me butonat e eksportit (ose `Ctrl+Shift+S`, `Ctrl+Shift+X`, `Ctrl+Shift+J`).
7. Shkurtore të dobishme: `?` dritarja e shkurtoreve, `Alt+M` menuja, `Alt+S` modaliteti i thjeshtë, `Alt+N` modaliteti i natës, `Alt+L` tema e çelët, `Alt+V` diktimi, `Alt+C` bisedë e re, `Alt+H` historiku, `Alt+D` statistikat, `Ctrl+F` kërkimi, `Ctrl+B` kalim te faqerojtësi, `Alt+1–5` ndërrim i shpejtë modeli.
8. Hapni "Audit Rețea" për të parë kërkesat e rrjetit gjatë gjenerimit.

## Privatësia dhe rrjeti

- **Ruajtja lokale:** `localStorage` (çelësa me prefiksin `localmind.`: preferenca, biseda të ruajtura, biblioteka e prompteve, memoria, buxheti, benchmark-e etj.) dhe Cache Storage (modelet e shkarkuara nga transformers.js dhe binarët e verifikuar të Pyodide/ONNX Runtime dhe një service worker i vogël për skedarët e aplikacionit). Teksti i bisedave nuk dërgohet askund nga aplikacioni.
- **Rrjeti (hostet e palëve të treta):**
  - `huggingface.co` (dhe `*.huggingface.co`, `hf.co`): shkarkimi i modeleve ONNX dhe kërkimi në katalog, vetëm kur ngarkoni një model ose kërkoni modele.
  - `cdn.jsdelivr.net`: vetëm binarët e Pyodide 0.27.0 (`.wasm`, `python_stdlib.zip`, skedari lock; dy skriptet ngarkohen me SRI) dhe `.wasm` e ONNX Runtime Web (version npm i fiksuar), ngarkuar vetëm kur nevojitet (ekzekutim kodi Python, ngarkim modeli). Çdo skedar verifikohet me SHA-256 para përdorimit dhe refuzohet përndryshe; CSP në faqe lejon saktësisht këto URL.
  - transformers.js, pdf.js, KaTeX 0.16.47, Mermaid 11.15.0, qrcode.js dhe ngarkuesit e ONNX Runtime Web janë përfshirë lokalisht në dosjen `vendor/` të depos (ngarkohen nga e njëjta origjinë; KaTeX dhe Mermaid me SRI).
- Aplikacioni deklaron "zero kërkesa rrjeti gjatë inferencës": pasi modeli është ngarkuar, gjenerimi funksionon lokalisht.

## Shfajësim

Përgjigjet e modeleve të vogla mund të jenë të gabuara, jo të plota ose të shpikura ("halucinacione"); verifikojini. Aplikacioni nuk jep këshilla mjekësore, ligjore ose financiare. Distinktivët "FĂRĂ TELEMETRIE" / "FĂRĂ CONT" (këshilla e distinktivit thotë të njëjtën gjë) nënkuptojnë që aplikacioni nuk dërgon biseda ose të dhëna përdorimi te një server i autorit; megjithatë faqja kontakton huggingface.co (shkarkim modeli, kërkim) dhe cdn.jsdelivr.net (Pyodide, ONNX Runtime), siç përshkruhet më sipër.

## Komponentë të palëve të treta

Dosja `vendor/` përmban kopje bibliotekash me licenca të veta, të ndryshme nga MIT: pdf.js (Mozilla, Apache-2.0 — njoftimi është në kokën e skedarit), transformers.js 4.2.0 (Hugging Face, Apache-2.0 sipas projektit burimor; skedari i minifikuar nuk e përmban njoftimin) dhe `qrcode.min.js` (qrcodejs, MIT sipas projektit burimor; përdoret për gjenerimin e kodeve QR). Licenca MIT vlen për kodin e autorit, jo për komponentët e palëve të treta. Modelet e shkarkuara nga Hugging Face kanë licenca të veta (p.sh. Qwen3 nën Apache-2.0, LFM2 nën licencën Liquid AI). Gjithashtu në `vendor/` (shihni `NOTICE.md`): KaTeX 0.16.47 (MIT), Mermaid 11.15.0 (MIT) dhe ngarkuesit e ONNX Runtime Web (MIT). Pyodide 0.27.0 (MPL-2.0) dhe skedarët `.wasm` të ONNX Runtime nuk janë në depo: shkarkohen nga URL të fiksuara dhe verifikohen me SHA-256.

## Ekzekutimi lokal / offline

Shkarkoni gjithë drejtorinë (jo vetëm `index.html`, sepse skriptet transformers.js dhe pdf.js janë në `vendor/`) dhe shërbejeni me një server web lokal (p.sh. `python3 -m http.server 8080`, pastaj `http://localhost:8080/`). **Hapja e drejtpërdrejtë e `index.html` nga sistemi i skedarëve (`file://`):** ndërfaqja tani niset normalisht, por ngarkimi i modeleve bllokohet nga shfletuesi (module ES nga `vendor/`, politika CORS); aplikacioni shfaq një mesazh të qartë me hapat për serverin lokal, në vend të një ndërfaqeje joaktiv (verifikuar 2026-10-11). Firefox dhe Safari mund të kenë kufizime të ngjashme. Interneti nevojitet herën e parë që përdoret çdo model; pas kësaj modeli është në memorien e fshehtë. KaTeX, Mermaid dhe Pyodide kërkojnë internet në përdorimin e parë.

Shihni edhe: [VENDOR-README.md](VENDOR-README.md) — Shënime mbi vendoring (çfarë është e përfshirë lokalisht, si të punohet plotësisht offline; në rumanisht).

## Licenca

MIT — shihni skedarin LICENSE. Koka e `index.html` thoshte dikur edhe "TRADE-FREE LICENSE v1.0" (me kusht që derivatet të mbeten trade-free); u unifikua (aktualisht MIT), dhe fryma trade-free mbetet një ftesë, jo kusht ligjor. Komponentët në `vendor/` mbeten nën licencat e tyre (shihni "Komponentë të palëve të treta").

## Auditimi

2026-10-11 (raundi 2): licenca u unifikua në kokë (aktualisht MIT); distinktivët u riformuluan; tema e çelët u korrigjua (ndryshoret `--sf`, `--sf2`, `--tx3` u përcaktuan për `body.light-mode`: butonat e sugjerimeve, `kbd` dhe sipërfaqet e tjera nuk mbeten më të errëta); paneli "Advanced parameters" (CSS i lënë në një bllok të papërdorur) tani fshihet saktë, me `aria-hidden` të vërtetë.

2026-10-10: verifikuar në shfletues (0 gabime JS gjatë ngarkimit; asnjë kërkesë rrjeti nuk del gjatë ngarkimit) dhe CSP në faqe. U shtuan emra të aksesueshëm, një shënim mbi besueshmërinë e modeleve dhe shënimet e licencës më sipër.

## Historiku / Changelog

### 120.2.13 — 2026-10-23

- Korrigjime: një çelës `localStorage` i dëmtuar (`templates`, `personas`, `expanders`) ndërpriste gjithë modulin në nisje (shumë funksione të papërcaktuara); emrat/përshkrimet e personave nga ruajtja futeshin si HTML (tani tekst); Markdown në bisedë: matematika display `$$…$$` shfaqte një vendmbajtës të humbur "KD0" dhe dëmtohej brenda blloqeve të kodit, `_`/`*` në kod inline dhe URL bëheshin kursiv, një karakter NUL në një mesazh bënte që ngarkimi i bisedës të dështonte; `$5 and $10` nuk trajtohet më si matematikë; bisedat e ruajtura tani paraqesin KaTeX.

### 120.2.12 — 2026-10-23

- Ruajtja: çelësat tani mbajnë prefiksin e aplikacionit (`localmind.*`); të dhënat ekzistuese migrohen automatikisht në nisje nga çelësi/çelësat e vjetër (`lm_*`), dhe kopjet rezervë më të vjetra `.fff.json` importohen ende (fff-kit 1.2.0).

### 120.2.10 — 2026-10-22
Layout: shiriti i sipërm nuk e tejkalon më gjerësinë midis 769 dhe 1500 px (butoni i fundit pritej në 1366 px); fushat e tekstit të paktën 24 px të larta; butonat e leximit, yllit, zërit dhe përgjigjes së shpejtë 44 px në treguesit me prekje. Riauditim në 360 dhe 1366 px: asnjë objektiv nën 24 px dhe asnjë tekst nën 12 px.

### 120.2.9 — 2026-10-22
- Siguria: asnjë kod nuk besohet më nga një CDN gjatë ekzekutimit. KaTeX 0.16.9 (JS, CSS, fonte woff2) dhe Mermaid 11.15.0 u zhvendosën në `vendor/` (e njëjta origjinë, SRI); po ashtu ngarkuesit e ONNX Runtime Web. `.wasm` i ONNX Runtime (23.5 MB, ose 12.9 MB në Safari) dhe Pyodide 0.27.0 (`.wasm` 10.1 MB, stdlib, lock) qëndrojnë jashtë depos: merren nga URL të fiksuara e të pandryshueshme dhe verifikohen me SHA-256 para përdorimit (refuzohen përndryshe), pastaj ruhen në Cache Storage dhe riverifikohen në çdo lexim; `pyodide.js` dhe `pyodide.asm.js` ngarkohen me SRI.
- CSP: `cdn.jsdelivr.net` u hoq nga `style-src`/`font-src`; `script-src` dhe `connect-src` rendisin vetëm skedarët e saktë. U shtuan rreth 4 MB te depoja (shihni `NOTICE.md`). Modelet nga Hugging Face mbeten të pafiksuara (të dhëna, jo kod).

### 120.2.8 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit. Objektivat e prekjes/teksti u korrigjuan në aplikacion.

### 120.2.7 — 2026-10-22
- Siguria: kërkimi global dhe kërkimi brenda bisedës nuk e fusin më pyetjen e shkruar ose tekstin e mesazhit si HTML (DOM-XSS latent); rezultatet ndërtohen nga nyje teksti.

### 120.2.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600,000 përsëritje, mbrojtje kundër clickjacking.

### 120.2.5 — 2026-10-22
- Dialogët nativë (confirm/prompt/alert) u zëvendësuan me dialogë brenda faqes, të përkthyer; celular: shirit i sipërm me lëvizje (të gjitha butonat të arritshëm), objektiva prekjeje ≥ 24 px, tekst ≥ 12 px, onboarding nuk mbulohet më nga butoni i dhurimit; `sw.js` real + manifest + ikona (guaskë offline pas vizitës së parë) në vend të service worker-it të pavlefshëm blob:; në Chrome Android, një opsion eksperimental "Try anyway with Qwen2.5 0.5B (~300MB)" në vend të një bllokimi të plotë.

### 120.2.4 — 2026-10-22
- Distinktivi "asgjë nuk del nga pajisja" (teksti dhe këshilla) dhe butoni "Encrypted copy" tani përkthehen menjëherë kur ndryshohet gjuha, pa ringarkim. Prompti i sistemit dhe çipet shembull qëndrojnë qëllimisht në rumanisht.

### 120.2.3 — 2026-10-22
- paneli i shkurtoreve të tastierës (titulli, aria-label dhe të gjitha rreshtat) dhe etiketa e shiritit anësor plotësisht të lokalizuara në të 8 gjuhët; prompti i parazgjedhur i sistemit qëndron në rumanisht me qëllim.

### 120.1.1 — 2026-10-18
- Kërkimi në dokumentet e bashkëngjitura (RAG) normalizon tekstin NFD→NFC dhe shpërfill diakritikët (ș/ş/s, ă/a; tekst NFD nga macOS), dhe fjalët me 3 shkronja (IMI, RAG) tani llogariten (pragu ≥3 në vend të >3; "UE", me 2 shkronja, mbetet nën prag).

### 120.1.0 — 2026-10-14
- Eksport anonim i verifikuar (`FFF.pii`), kërkim në të gjitha bisedat (`FFF.search`), kopje e enkriptuar (`FFF.bundle`), treguesi "asgjë nuk del", vlerësim lokal i cilësisë së modelit me intervale besimi; teste në `tests/fff-r8.test.mjs`. Numërimi kryesor v120 u ruajt.

### 120.0.1 — 2026-10-12
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (fundi i shiritit anësor); versioni 120.0.1 në titull, eksporte dhe kokë (numërimi kryesor v120 u ruajt).

### v120 — 11 tetor 2026 (raundi 7)
- Korrigjuar: butoni i paracaktimeve të stilit (Bisedë, Shkencë, Kod…) ndryshonte promptin e sistemit por nuk e theksonte më paracaktimin aktiv (përzgjedhësi kërkonte atributin `onclick`, hequr gjatë kalimit te dispeçeri i deleguar); tani përdor `data-prompt`. Riprodhuar dhe verifikuar në shfletues.
- Versioni v120 (titull, eksporte, kokë); hashi CSP i skriptit u rillogarit. `'unsafe-eval'` mbetet (ekzekutim kodi JavaScript dhe ONNX/WASM).

### v119 — 11 tetor 2026 (raundi 6)
- Siguria: të gjithë ~300 handler-at inline (`onclick=`, `oninput=` etj.; 242 të dallueshëm) u zëvendësuan me një dispeçer të vetëm të deleguar (`data-on-*` + një skript klasik i veçantë, pa `eval`/`Function`; për markup të gjeneruar dinamikisht, argumentet kalojnë përmes JSON `data-args` dhe vetëm një listë e fiksuar funksionesh mund të thirret). CSP tani ka `script-src` sipas hashit SHA-256 (dy skripte), pa `'unsafe-inline'`; `'unsafe-eval'` mbetet i nevojshëm për funksionin "Run" të blloqeve të kodit JavaScript dhe `'wasm-unsafe-eval'` për ONNX Runtime.
- Verifikuar barazia e sjelljes: në të 253 elementët me handler-a (242 handler-a të dallueshëm) u lëshuan ngjarjet origjinale dhe u krahasuan thirrjet, ndryshimet e stilit, DOM dhe `defaultPrevented`, para dhe pas: 0 ndryshime.
- Korrigjuar: tetë funksione të përdorura nga handler-at (`_highlightSearch`, `_seekTimelineDebounced`, `_checkPromptLength`, `_updateGhostText`, `_trackWPM`, `_checkExpander`, `_updateTypingTokens`, `_runGlobSearch`) ishin përcaktuar vetëm në modul, kështu që handler-at inline hidhnin `ReferenceError` (kërkimi me theksim, rrëshqitësi i pozicionit në bisedë, kërkimi global dhe kontrollet e shtypjes nuk funksiononin); tani janë ekspozuar te `window`.

### v118 — 11 tetor 2026
- Korrigjuar: në `file://` ndërfaqja nuk është më joaktiv (ReferenceError doLoad/setTemp/useChip): transformers.js ngarkohet sipas kërkesës (import dinamik), dhe "Încarcă Modelul" shfaq një mesazh shpjegues.
- Korrigjuar: blloku CSS dhe HTML për ~24 panele (historiku i bisedave, QR, statistikat, analizat, flashcards, benchmark, kërkimi global, harta etj.), që ishte futur gabimisht në shabllonin `exportAsHTML()`, tani është në `<head>`/`<body>`; funksionet e tyre nuk janë më joaktiv, dhe fusha e titullit të bisedës nuk shfaqet më si drejtkëndësh i bardhë.
- Korrigjuar: në celular, zona e bisedës nuk mbulohet më nga shiriti i statusit (shirit kompakt me 3 rreshta, ekrani i mirëseardhjes lëviz në vend që të shtyjë fushën e mesazhit); banderola "Install" dhe shiriti i luajtjes nuk shfaqen më përgjithmonë.
- Korrigjuar: një rregull CSS i dëmtuar, `<h1>` për titullin e aplikacionit, `<header>`/`<footer>` dhe një etiketë për fushën e ID-së së modelit; 0 shkelje axe-core në 1280 dhe 360 px.
- Pandryshuar: handler-at inline `onclick` (≈300) dhe `eval`/`new Function` nga ekzekutimi i blloqeve të kodit mbeten (CSP lejon `'unsafe-inline'`); heqja e tyre kërkon një rifaktorim më të gjerë.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje në anglisht

LocalMind është një ndërfaqe bisede në shfletues për modele të vogla gjuhësore (Qwen3, LFM2) që funksionojnë përmes transformers.js dhe WebGPU, me RAG mbi dokumente lokale, degëzim bisedash, eksporte dhe një panel auditimi të rrjetit. Modelet shkarkohen një herë nga huggingface.co; Pyodide dhe `.wasm` i ONNX Runtime ngarkohen sipas kërkesës nga URL të fiksuara të cdn.jsdelivr.net dhe verifikohen me SHA-256; transformers.js, pdf.js, KaTeX dhe Mermaid janë të përfshirë lokalisht. Cilësimet dhe bisedat jetojnë në localStorage (çelësa `lm_`). UI është në rumanisht.
