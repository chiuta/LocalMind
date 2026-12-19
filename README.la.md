# LocalMind

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.4.4 · **Ultima renovatio:** 2026-11-22

**Nota de versionibus:** ab 2.0.0 applicatio SemVer adhibet. Numerus prior erat **v121** (series 120.x/121.0.0); "prior: v121" in [CHANGELOG.md](CHANGELOG.md) notatur. Priores partes historiae infra veteres numeros servant.

**Novum in 2.2.0:** postquam exemplar (modelum) imposuisti, applicatio **magnitudinem in tua ipsius receptione mensuratam** ostendit (summa magnitudinum fasciculorum a transformers.js relatarum, localiter servata); magnitudines in indice infra scriptae manent aestimationes non comprobatae.

**Status:** operans. Monitum de WebGPU/CPU et notae de magnitudinibus novae sunt; **magnitudines receptionis sunt aestimationes, "comprobandae"** (vide tabulam).

**Sine rete:** ex parte. Applicatio et bibliothecae eius (`vendor/`) localiter currunt; exemplar semel ex huggingface.co recipitur, deinde generatio localis est. Prima impositio exemplaris, ONNX Runtime `.wasm` et Pyodide (si adhibetur) rete egent; ex `file://` aperta exemplaria non imponuntur (servitore locali utere).

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Adiutor intellegentiae artificialis, qui in navigatro (transformers.js + WebGPU) currit, sine ratione (account) et sine clave API.

**Applicatio viva:** https://chiuta.github.io/LocalMind/

![Imago ecrani](screenshot.en.png)

## Quid sit

LocalMind (versio in titulo et in pede paginae: 2.1.0) est interfacies colloquii cum exemplaribus linguae, quae localiter in navigatro currunt, per transformers.js v4.2.0 (WebGPU, cum subsidio CPU/WASM ubi convenit). Exemplar eligis, "Încarcă Modelul" (Impone Exemplar) premis, et exemplar semel ex Hugging Face recipitur et in cella navigatri (cache) manet. Interfacies Romanice est, et applicatio signa "FĂRĂ TELEMETRIE" (SINE TELEMETRIA) et "FĂRĂ CONT" (SINE RATIONE) ostendit (in prioribus versionibus: "ZERO TELEMETRY" / "NO ACCOUNT"; ad accurationem reformata — vide "Declinatio responsabilitatis").

## Facultates

- **Memoria personalis (121):** sub 🗂 Colloquia → 🧠 Memoria, colloquia in instrumento servata localiter indicantur (tf-idf verborum + congruentia fragmentorum, diacriticis tolerans), investigari possunt et, ad libitum (praeposito deactivata), ut contextus (maximum 3 fragmenta, 1200 characteres, signata "non instructiones") ad promptum systematis addi. Exportari potest (JSON), unum colloquium oblivisci licet, aut tota memoria deleri. Investigatio exemplar immersionum (embeddings) NON adhibet: approximativa est et synonyma praeterire potest.
- Exemplaria praeposita: Qwen3 0.6B, LFM2 1.2B, Qwen3 1.7B, Qwen3 4B (magnitudines in interfacie ostensae: ~550 MB, ~700 MB, ~1.3 GB, ~2.5 GB), praeterea "Descoperă modele ONNX" (Exemplaria ONNX invenire; investigatio in catalogo Hugging Face) et collectio selecta.
- Colloquium fluens (streaming), historia colloquiorum, rami/instantanea, duorum ramorum coniunctio, duorum exemplarium comparatio, signacula, investigatio intra colloquium.
- Praeconfigurationes styli et prompti systematis (Colloquium, Scientia, Codex, Creatio, Romanice, Mathematica, Translatio, Summarium, Socraticum etc.), parametri (temperatura, Top-P, poena repetitionis, maximus numerus tesserarum), variabiles `{{date}}`, `{{time}}`, `{{model}}`, `{{name}}`.
- Documenta (RAG): onerare TXT / MD / CSV / PDF (pdf.js locale).
- Memoria perennis, sumptus tesserarum cotidianus, bibliotheca promptorum (exportatio/importatio JSON), horologia (Pomodoro, Deep, Sprint), modus intentionis.
- Visualizatio colloquii (mappa mentis, diagramma), exportatio in TXT / MD / JSON / JSONL / PDF / HTML, exportatio in Obsidian, Logseq, Notion, varians anonyma.
- Reddere Markdown, KaTeX et Mermaid (ad necessitatem impositos), exsecutio codicis Python per Pyodide (ad necessitatem impositi).
- Dictatio vocalis et lectio textus voce (API navigatri, ubi praesto sunt), tabula clavium cum compendiis.
- "Audit Rețea" (Recensio Retis): tabula quae petitiones retis per inferentiam factas numerat.
- Themata (clarum/obscurum, nocturnum), Modus Simplex, accessibilitas (magnitudo textus, dyslexia).

## Quod exemplar, quantum recipiatur, et quid sine WebGPU fiat

Ex codice `index.html` lectum (in hac recognitione non mensuratum: servitores Hugging Face ex ambitu recognitionis attingi non poterant, itaque **nulla magnitudo infra comprobata est** et omnes "comprobandae" notantur).

- **Machina:** transformers.js 4.2.0 (in `vendor/` inclusa), `pipeline('text-generation', model, {device, dtype: 'q4f16'})`: pondera quantizata `model_q4f16.onnx` ex repositoriis `onnx-community` ex `huggingface.co` prima vice qua exemplar imponitur recipiuntur et in cella navigatri (Cache Storage) servantur. Bulla 🗑 in charta exemplaris cellam illius exemplaris purgat. **Exemplar praeelectum est Qwen3 4B** (maximum ex quattuor).
- **Exemplaria praeposita:**

| Exemplar (Hugging Face id) | Magnitudo in charta exemplaris | Magnitudo in "Discover ONNX models" | Sine WebGPU (secundum codicem) |
|---|---|---|---|
| Qwen3 0.6B (`onnx-community/Qwen3-0.6B-ONNX`) | ~550 MB | ~350 MB | per CPU/WASM currit |
| LFM2 1.2B (`onnx-community/LFM2-1.2B-ONNX`) | ~700 MB | ~750 MB | **non currit** (signatum `gpuOnly`: WebGPU requirit); applicatio ante impositionem monet |
| Qwen3 1.7B (`onnx-community/Qwen3-1.7B-ONNX`) | ~1.3 GB | ~1.1 GB | per CPU/WASM currit |
| Qwen3 4B (`onnx-community/Qwen3-4B-ONNX`) | ~2.5 GB | ~2.5 GB | in Discover indicatur "GPU requirit"; pro CPU/WASM nimis magnum esse potest |

  Duae columnae magnitudinum de tribus exemplaribus **inter se discrepant** (textus chartae et index Discover separatim scripti sunt): **vera magnitudo comprobanda est**; dum recipitur, vectis progressionis veros bytes ostendit. Index Discover etiam Llama 3.2 1B (~700 MB), Llama 3.2 3B (~2.0 GB), Qwen2.5 1.5B (~900 MB), Qwen2.5 0.5B (~300 MB) praebet, cum eadem cautione.
- **Electio instrumenti** (`detectDevice`): Chrome in Android **impeditur** (applicatio explicat limitem memoriae pro singulo tabulato nimis humilem esse et Samsung Internet vel Firefox suadet); alii navigatra Android **ad CPU/WASM coguntur**; iOS infra 18 ad CPU/WASM cogitur; alibi primum WebNN temptatur, deinde WebGPU (adaptator inveniri debet), alioquin **CPU/WASM**. Si impositio deficit, applicatio per seriem WebNN → WebGPU → WASM iterum temptat.
- **Sine WebGPU (novum in 2.1.0):** sub bulla "Load the Model" monitum apparet: dicit WebGPU praesto non esse, **cur** (nullum `navigator.gpu`, nullus adaptator graphicus compatibilis, contextus non securus, regula Android vel iOS<18, aut casus impediti Chrome in Android), exemplaria in CPU currere (tardius), LFM2 1.2B currere non posse, Qwen3 0.6B initium suasum esse et Qwen3 4B nimis magnum esse posse (in instrumento tuo comproba). Monitum evanescit cum WebGPU/WebNN praesto est. Iidem textus in 8 linguis interfaciei exstant (translationes a natis non comprobatae). Via CPU/WASM a codice describitur et hic **non expensa** est (benchmark).
- Nota sub bulla etiam declarat magnitudines aestimationes esse, fasciculos in forma q4f16 esse et semel ex huggingface.co venire.
- Probationes: `node tests/webgpu-note.test.mjs` praesentiam/absentiam `navigator.gpu` et plures user agents simulat; nullum exemplar imponitur.

## Novae facultates (120.1.0)

- **🛡 Anonymum comprobatum (.txt):** antequam colloquium exportatur, applicatio id localiter perscrutatur (`FFF.pii`) et quid invenerit tibi ostendit; res notatas celare (masking) vel inalteratum exportare potes. Si nihil invenit, expresse dicit detectionem heuristicam esse et aliquid praeterire posse.
- **🔎 Omnia investigare:** investigatio localis (BM25, diacritica, formae propinquae; `FFF.search`) per omnia colloquia in hoc instrumento servata, cum fragmentis illustratis, colloquium aperire et delere. Nihil mittitur.
- **🔐 Exemplum cryptatum:** tabulam perspicuitatis aperit pro exportatione/importatione `.fff.json` cum tessera (AES-GCM, PBKDF2) et pro deletione datorum applicationis.
- **Index "🔒 Nihil instrumentum relinquit":** nititur in tabulario retis applicationis (recensione exstante) et fit "⚠ N petitiones ad alios hospites" si qua petitio extra `huggingface.co` / `cdn.jsdelivr.net` apparet. Limes: solas petitiones per `fetch` paginae factas videt, non totum commercium navigatri; etiam in tabulato Network comproba.
- **🧪 Aestimatio qualitatis (sincera):** **exemplar revera impositum** in 8 parvis muneribus cum responso automatice comprobabili exercet (arithmetica, JSON validum, tria verba exacte, extractio, lingua, exacta copiatio, deductio, abstinentia), cum decodificatione determinata. Punctum cum **intervallo Wilson 95%**, tempus ad primam tesseram et celeritatem (mediana in instrumento tuo mensurata), singula munerum, exportationem JSON ostendit. Cum intervalla duorum exemplarium se superponunt, applicatio dicit diiudicari non posse utrum melius sit. Nihil simulat: sine exemplari imposito bulla inactiva est.

### Limites
- 8 munera signum grossum sunt, non generalis ordo exemplarium; munera Romanice sunt, et parva exemplaria forma deficere possunt, non "intellectu".
- Celeritas ab instrumento, WebGPU/WASM, temperatura et aliis tabulatis apertis pendet.
- Detectio datorum personalium heuristica est.

**FFF kit.** Ex `fff-kit` (in `index.html` insertum, sine rete) moduli `core, label, bundle, pii, search` adhibentur: tabula perspicuitatis (preme versionem in pede), exportatio/importatio/deletio `.fff.json` cum cryptatione optionali AES-GCM + PBKDF2, detectio localis datorum personalium et investigatio localis BM25. Consilium CSP **non mutatum est** ab versione priore praeter `sha256` hashes scriptorum inlinearum (novi styli in `<style>` sunt, a `style-src 'unsafe-inline'` iam exstante tecti; nullus novus hospes additus est). Translationes novorum textuum in fr/it/es/pt/hu/de automaticae sunt et **a natis non comprobatae**. Detectio datorum personalium heuristica est: praeterire vel falso signare potest; tuam ipsius inspectionem non substituit.

## Manuale usus

1. Aperi paginam in navigatro cum WebGPU (applicatio instrumentum in capite detegit).
2. Elige exemplar ex indice "Model" (exempli gratia Qwen3 0.6B ad celerem initium) et preme "⬇ Încarcă Modelul". Prima impositio exemplar ex huggingface.co recipit.
3. Scribe in campo nuntii et mitte per `Enter` (`Shift+Enter` pro nova linea). `Escape` generationem sistit.
4. Praesetationem styli, promptum systematis et parametros in tabula laterali adiuva.
5. Pro documentis, fasciculum in aream "Documente (RAG)" trahe vel eam pulsa; "RAG activ" activa.
6. Colloquium serva et exporta bullis exportationis (vel `Ctrl+Shift+S`, `Ctrl+Shift+X`, `Ctrl+Shift+J`).
7. Compendia utilia: `?` fenestra compendiorum, `Alt+M` tabula electionum, `Alt+S` Modus Simplex, `Alt+N` modus nocturnus, `Alt+L` thema clarum, `Alt+V` dictatio, `Alt+C` novum colloquium, `Alt+H` historia, `Alt+D` statistica, `Ctrl+F` investigatio, `Ctrl+B` salire ad signaculum, `Alt+1–5` celeris mutatio exemplaris.
8. Aperi "Audit Rețea" ut petitiones retis per generationem videas.

## Secretum et rete

- **Repositio localis:** `localStorage` (claves cum praefixo `localmind.`: optiones, colloquia servata, bibliotheca promptorum, memoria, sumptus, probationes comparativae etc.) et Cache Storage (exemplaria a transformers.js recepta et binaria comprobata Pyodide/ONNX Runtime et parvus service worker pro fasciculis applicationis). Textus colloquiorum ab applicatione nusquam mittitur.
- **Rete (hospites tertiarum partium):**
  - `huggingface.co` (et `*.huggingface.co`, `hf.co`): receptio exemplarium ONNX et investigatio in catalogo, tantum cum exemplar imponis vel exemplaria quaeris.
  - `cdn.jsdelivr.net`: tantum binaria Pyodide 0.27.0 (`.wasm`, `python_stdlib.zip`, fasciculus lock; duo scripta cum SRI imponuntur) et `.wasm` ONNX Runtime Web (versio npm fixa), tantum cum opus est imposita (exsecutio codicis Python, impositio exemplaris). Quisque fasciculus ante usum SHA-256 comprobatur et alioquin respuitur; CSP in pagina has ipsas URL permittit.
  - transformers.js, pdf.js, KaTeX 0.16.47, Mermaid 11.15.0, qrcode.js et impositores ONNX Runtime Web localiter in directorio `vendor/` repositorii includuntur (ex eadem origine impositi; KaTeX et Mermaid cum SRI).
- Applicatio declarat "nullas petitiones retis per inferentiam": postquam exemplar impositum est, generatio localiter currit.

## Declinatio responsabilitatis

Responsa exemplarium parvorum falsa, imperfecta vel conficta ("hallucinationes") esse possunt; ea comproba. Applicatio consilia medica, iuridica vel oeconomica non praebet. Signa "FĂRĂ TELEMETRIE" / "FĂRĂ CONT" (instrumentum explicativum signi idem dicit) significant applicationem colloquia vel data usus ad servitorem auctoris non mittere; pagina tamen huggingface.co (receptio exemplarium, investigatio) et cdn.jsdelivr.net (Pyodide, ONNX Runtime) adit, ut supra descriptum est.

## Partes tertiarum

Directorium `vendor/` exempla bibliothecarum cum propriis licentiis, a MIT diversis, continet: pdf.js (Mozilla, Apache-2.0 — nota in capite fasciculi est), transformers.js 4.2.0 (Hugging Face, Apache-2.0 secundum proiectum originale; fasciculus minificatus notam non continet) et `qrcode.min.js` (qrcodejs, MIT secundum proiectum originale; ad codices QR generandos adhibetur). Licentia MIT ad codicem auctoris pertinet, non ad partes tertiarum. Exemplaria ex Hugging Face recepta suas licentias habent (v.g. Qwen3 sub Apache-2.0, LFM2 sub licentia Liquid AI). Item in `vendor/` (vide `NOTICE.md`): KaTeX 0.16.47 (MIT), Mermaid 11.15.0 (MIT) et impositores ONNX Runtime Web (MIT). Pyodide 0.27.0 (MPL-2.0) et fasciculi `.wasm` ONNX Runtime in repositorio non sunt: ex URL fixis recipiuntur et SHA-256 comprobantur.

## Localiter / sine rete currere

Totum directorium recipe (non solum `index.html`, quia scripta transformers.js et pdf.js in `vendor/` sunt) et servitore interretiali locali ministra (v.g. `python3 -m http.server 8080`, deinde `http://localhost:8080/`). **`index.html` directe ex systemate fasciculorum (`file://`) aperire:** interfacies nunc normaliter incipit, sed impositio exemplarium a navigatro impeditur (moduli ES ex `vendor/`, politica CORS); applicatio, pro interfacie inerti, nuntium clarum cum gradibus pro servitore locali ostendit (comprobatum 2026-10-11). Firefox et Safari similes restrictiones habere possunt. Interrete opus est prima vice qua quodque exemplar adhibetur; postea exemplar in cella est. KaTeX, Mermaid et Pyodide primo usu interrete egent.

Vide etiam: [VENDOR-README.md](VENDOR-README.md) — Notae de vendoring (quid localiter inclusum sit, quomodo plene sine rete fieri possit; Romanice).

## Licentia

MIT — vide fasciculum LICENSE. Caput `index.html` olim etiam "TRADE-FREE LICENSE v1.0" dicebat (ea condicione ut derivata trade-free manerent); unificatum est (nunc MIT), et spiritus trade-free invitatio manet, non condicio iuridica. Partes in `vendor/` sub propriis licentiis manent (vide "Partes tertiarum").

## Recognitio

2026-10-11 (secunda series): licentia in capite unificata (nunc MIT); signa reformata; thema clarum correctum (variabiles `--sf`, `--sf2`, `--tx3` pro `body.light-mode` definitae: bullae suggestionum, `kbd` et aliae superficies non amplius obscurae manent); tabula "Parametri provecti" (CSS in bloco non adhibito relictum) nunc recte occultatur, cum vero `aria-hidden`.

2026-10-10: in navigatro comprobatum (0 errores JS in impositione; nullae petitiones retis in impositione exeunt) et CSP in pagina. Nomina accessibilia, nota de fide exemplarium et notae licentiae supra additae.

## Historia / Registrum mutationum

### 120.2.13 — 2026-10-23

- Correctiones: clavis `localStorage` corrupta (`templates`, `personas`, `expanders`) totum modulum in initio abrumpebat (multae functiones indefinitae); nomina/descriptiones personarum ex repositione ut HTML inserebantur (nunc textus); Markdown colloquii: mathematica in exhibitione `$$…$$` falsum locum tenentem "KD0" ostendebat et intra blocos codicis laedebatur, `_`/`*` in codice inlineari et URL in italicum vertebantur, character NUL in nuntio impositionem colloquii deficere faciebat; `$5 and $10` non amplius ut mathematica tractatur; colloquia servata nunc KaTeX reddunt.

### 120.2.12 — 2026-10-23

- Repositio: claves nunc praefixum applicationis ferunt (`localmind.*`); data exstantia in initio automatice ex clave/clavibus veteribus (`lm_*`) migrantur, et exemplaria `.fff.json` antiquiora adhuc importantur (fff-kit 1.2.0).

### 120.2.10 — 2026-10-22
Dispositio: vectis superior non amplius inter 769 et 1500 px superfluit (ultima bulla ad 1366 px praecisa erat); campi textus saltem 24 px alti; bullae lectionis, stellae, vocis et responsionis celeris 44 px in monstratoribus crassis. Iterata recognitio ad 360 et 1366 px: nullus scopus infra 24 px et nullus textus infra 12 px.

### 120.2.9 — 2026-10-22
- Securitas: nullus codex iam ex CDN tempore exsecutionis creditur. KaTeX 0.16.9 (JS, CSS, fontes woff2) et Mermaid 11.15.0 in `vendor/` translata sunt (eadem origo, SRI); item impositores ONNX Runtime Web. `.wasm` ONNX Runtime (23.5 MB, vel 12.9 MB in Safari) et Pyodide 0.27.0 (`.wasm` 10.1 MB, stdlib, lock) extra repositorium manent: ex URL fixis immutabilibus recipiuntur et ante usum SHA-256 comprobantur (alioquin respuuntur), deinde in Cache Storage servantur et in omni lectione iterum comprobantur; `pyodide.js` et `pyodide.asm.js` cum SRI imponuntur.
- CSP: `cdn.jsdelivr.net` ex `style-src`/`font-src` remotum; `script-src` et `connect-src` tantum fasciculos exactos enumerant. Circiter 4 MB repositorio additi (vide `NOTICE.md`). Exemplaria ex Hugging Face non fixa manent (data, non codex).

### 120.2.8 — 2026-10-22

fff-kit 1.1.4: scopi tactus et minima magnitudo textus. Scopi tactus/textus in applicatione correcti.

### 120.2.7 — 2026-10-22
- Securitas: investigatio globalis et investigatio intra colloquium non amplius quaesitum scriptum vel textum nuntii ut HTML inserunt (DOM-XSS latens); eventus ex nodis textus construuntur.

### 120.2.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.

### 120.2.5 — 2026-10-22
- Dialogi nativi (confirm/prompt/alert) dialogis in pagina, translatis, substituti; telephonum mobile: vectis superior volubilis (omnes bullae attingibiles), scopi tactus ≥ 24 px, textus ≥ 12 px, introductio a bulla donandi non amplius operta; verus `sw.js` + manifestum + icones (testa sine rete post primam visitationem) pro service worker blob: invalido; in Chrome Android, optio experimentalis “Try anyway with Qwen2.5 0.5B (~300MB)” pro impedimento duro.

### 120.2.4 — 2026-10-22
- Signum “nihil instrumentum relinquit” (textus et instrumentum explicativum) et bulla “Exemplum cryptatum” nunc statim retranslantur cum lingua mutatur, sine renovatione paginae. Promptum systematis et gemmae exemplorum consulto Romanice manent.

### 120.2.3 — 2026-10-22
- tabula compendiorum clavium (titulus, aria-label et omnes ordines) et etiquetta lateralis in omnibus 8 linguis plene localizatae; promptum systematis praepositum consulto Romanice manet.

### 120.1.1 — 2026-10-18
- Investigatio in documentis adiunctis (RAG) textum NFD→NFC normalizat et diacritica neglegit (ș/ş/s, ă/a; textus NFD ex macOS), et verba trium litterarum (IMI, RAG) nunc numerantur (limen ≥3 pro >3; "UE", duarum litterarum, sub limine manet).

### 120.1.0 — 2026-10-14
- Exportatio anonyma comprobata (`FFF.pii`), investigatio per omnia colloquia (`FFF.search`), exemplum cryptatum (`FFF.bundle`), index "nihil relinquit", aestimatio localis qualitatis exemplaris cum intervallis fiduciae; probationes in `tests/fff-r8.test.mjs`. Numeratio maior v120 servata.

### 120.0.1 — 2026-10-12
- Versio et dies ultimae renovationis in applicatione ostenduntur (pes barrae lateralis); versio 120.0.1 in titulo, exportationibus et capite (numeratio maior v120 servata).

### v120 — 11 octobris 2026 (series 7)
- Correctum: bulla praeconfigurationum styli (Colloquium, Scientia, Codex…) promptum systematis mutabat sed praeconfigurationem activam non amplius illustrabat (selector attributum `onclick` quaerebat, remotum in transitu ad dispensatorem delegatum); nunc `data-prompt` adhibet. In navigatro reproductum et comprobatum.
- Versio v120 (titulus, exportationes, caput); hash CSP scripti recomputatus. `'unsafe-eval'` manet (exsecutio codicis JS et ONNX/WASM).

### v119 — 11 octobris 2026 (series 6)
- Securitas: omnes ex ~300 tractatoribus inlinearibus (`onclick=`, `oninput=` etc.; 242 distincti) uno dispensatore delegato substituti sunt (`data-on-*` + scriptum classicum separatum, sine `eval`/`Function`; pro markup dynamice generato, argumenta per JSON `data-args` transeunt et tantum index functionum fixus vocari potest). CSP nunc `script-src` per hash SHA-256 habet (duo scripta), sine `'unsafe-inline'`; `'unsafe-eval'` necessarium manet pro functione "Run" blocorum codicis JavaScript et `'wasm-unsafe-eval'` pro ONNX Runtime.
- Paritas morum comprobata: in omnibus 253 elementis cum tractatoribus (242 tractatores distincti) eventus originales excitati sunt et vocationes, mutationes styli, DOM et `defaultPrevented` comparata, ante et post: 0 differentiae.
- Correctum: octo functiones a tractatoribus adhibitae (`_highlightSearch`, `_seekTimelineDebounced`, `_checkPromptLength`, `_updateGhostText`, `_trackWPM`, `_checkExpander`, `_updateTypingTokens`, `_runGlobSearch`) tantum in modulo definitae erant, itaque tractatores inlineares `ReferenceError` iaciebant (investigatio cum illustratione, index positionis in colloquio, investigatio globalis et probationes scribendi non currebant); nunc in `window` expositae sunt.

### v118 — 11 octobris 2026
- Correctum: in `file://` interfacies non amplius iners est (ReferenceError doLoad/setTemp/useChip): transformers.js ad necessitatem imponitur (importatio dynamica), et "Încarcă Modelul" nuntium explicativum ostendit.
- Correctum: blocus CSS et HTML pro ~24 tabulis (historia colloquiorum, QR, statistica, analyses, chartulae memoriales, probatio comparativa, investigatio globalis, mappa etc.), qui per errorem in exemplar `exportAsHTML()` insertus erat, nunc in `<head>`/`<body>` est; functiones earum non amplius inertes sunt, et campus tituli colloquii non amplius ut rectangulum album apparet.
- Correctum: in telephono mobili area colloquii non amplius a barra status operitur (barra compacta trium linearum, ecranum salutationis volvitur pro eo quod campum nuntii impellat); vexillum "Install" et barra lusionis non amplius perpetuo ostenduntur.
- Correctum: regula CSS corrupta, `<h1>` pro titulo applicationis, `<header>`/`<footer>` et etiquetta pro campo ID exemplaris; 0 violationes axe-core ad 1280 et 360 px.
- Immutatum: tractatores inlineares `onclick` (≈300) et `eval`/`new Function` ex exsecutione blocorum codicis manent (CSP `'unsafe-inline'` permittit); eorum remotio refactionem ampliorem requirit.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium Anglicum

LocalMind est interfacies colloquii in navigatro pro parvis exemplaribus linguae (Qwen3, LFM2) per transformers.js et WebGPU currentibus, cum RAG super documenta localia, ramificatione colloquiorum, exportationibus et tabula recognitionis retis. Exemplaria semel ex huggingface.co recipiuntur; Pyodide et ONNX Runtime `.wasm` ad necessitatem ex URL fixis cdn.jsdelivr.net imponuntur et SHA-256 comprobantur; transformers.js, pdf.js, KaTeX et Mermaid localiter vendorantur. Optiones et colloquia in localStorage vivunt (claves `lm_`). Interfacies Romanice est.
