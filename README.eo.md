# LocalMind

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.4.4 · **Lasta ĝisdatigo:** 2026-11-22

**Noto pri versioj:** ekde 2.0.0 la aplikaĵo uzas SemVer. La antaŭa numero estis **v121** (la linio 120.x/121.0.0); "antaŭe: v121" estas registrita en [CHANGELOG.md](CHANGELOG.md). La pli malnovaj sekcioj de la suba historio konservas la malnovajn numerojn.

**Nova en 2.2.0:** post la ŝargo de modelo la aplikaĵo montras la **grandon mezuritan en via propra elŝuto** (sumo de la dosieraj grandoj raportitaj de transformers.js, konservita loke); la grandoj en la suba listo restas nekonfirmitaj taksoj.

**Stato:** funkcia. La averto pri WebGPU/CPU kaj la notoj pri grandoj estas novaj; la **elŝutaj grandoj estas taksoj, "por konfirmi"** (vidu la tabelon).

**Senrete:** parte. La aplikaĵo kaj ĝiaj bibliotekoj (`vendor/`) funkcias loke; modelo estas elŝutata unufoje de huggingface.co kaj poste la generado estas loka. La unua ŝargo de modelo, la ONNX Runtime `.wasm` kaj Pyodide (se uzata) bezonas la reton; malfermite el `file://` la modeloj ne ŝargiĝas (uzu lokan servilon).

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Artefarita inteligenta asistanto, kiu funkcias en la retumilo (transformers.js + WebGPU), sen konto kaj sen API-ŝlosilo.

**Viva aplikaĵo:** https://chiuta.github.io/LocalMind/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

LocalMind (versio en la titolo kaj en la piedlinio: 2.1.0) estas babila interfaco kun lingvomodeloj, kiuj funkcias loke en la retumilo, per transformers.js v4.2.0 (WebGPU, kun CPU/WASM-rezerva vojo kie eblas). Vi elektas modelon, premas "Încarcă Modelul" (Ŝargi la Modelon), kaj la modelo estas elŝutata unufoje de Hugging Face kaj restas en la kaŝmemoro de la retumilo. La interfaco estas en la rumana, kaj la aplikaĵo montras la insignojn "FĂRĂ TELEMETRIE" (SEN TELEMETRIO) kaj "FĂRĂ CONT" (SEN KONTO) (en pli fruaj versioj: "ZERO TELEMETRY" / "NO ACCOUNT"; reformulitaj por precizeco — vidu "Malgarantio").

## Funkcioj

- **Persona memoro (121):** sub 🗂 Konversacioj → 🧠 Memoro, la konversacioj konservitaj en la aparato estas indeksataj loke (vortaj tf-idf + fragmenta kongruo, tolera pri diakritaĵoj), serĉeblaj kaj, laŭvole (implicite malŝaltita), aldonataj kiel kunteksto (maksimume 3 eltiraĵoj, 1200 signoj, markitaj "ne instrukcioj") al la sistema prompto. Ĝi povas esti eksportata (JSON), unuopa konversacio povas esti forgesata, aŭ la tuta memoro forigata. La serĉo NE uzas enkorpigan (embeddings) modelon: ĝi estas proksimuma kaj povas maltrafi sinonimojn.
- Antaŭdifinitaj modeloj: Qwen3 0.6B, LFM2 1.2B, Qwen3 1.7B, Qwen3 4B (grandoj montrataj en la interfaco: ~550 MB, ~700 MB, ~1.3 GB, ~2.5 GB), plus "Descoperă modele ONNX" (Malkovri ONNX-modelojn; serĉo en la katalogo de Hugging Face) kaj zorge elektita kolekto.
- Babilo kun fluado (streaming), historio de konversacioj, branĉoj/momentfotoj, kunfandado de du branĉoj, komparo de du modeloj, legosignoj, serĉo ene de konversacio.
- Antaŭdifinoj de stilo kaj de sistema prompto (Babilo, Scienco, Kodo, Kreado, Rumana, Matematiko, Traduko, Resumo, Sokrata ktp.), parametroj (temperaturo, Top-P, puno por ripetado, maksimuma nombro de ĵetonoj), variabloj `{{date}}`, `{{time}}`, `{{model}}`, `{{name}}`.
- Dokumentoj (RAG): alŝuto de TXT / MD / CSV / PDF (loka pdf.js).
- Daŭra memoro, ĉiutaga ĵetona buĝeto, biblioteko de promptoj (eksporto/importo de JSON), tempomezuriloj (Pomodoro, Deep, Sprint), fokusa reĝimo.
- Bildigo de konversacio (mensa mapo, diagramo), eksporto al TXT / MD / JSON / JSONL / PDF / HTML, eksporto al Obsidian, Logseq, Notion, la anonima varianto.
- Bildigo de Markdown, KaTeX kaj Mermaid (ŝargataj laŭbezone), ruliĝo de Python-kodo per Pyodide (ŝargata laŭbezone).
- Voĉa diktado kaj tekst-voĉigo (API-oj de la retumilo, kie disponeblaj), klavaro kun ŝparvojoj.
- "Audit Rețea" (Reta Revizio): panelo, kiu kalkulas la retajn petojn faritajn dum la inferenco.
- Temoj (hela/malhela, nokta), Simpla reĝimo, alirebleco (teksta grando, dislekcio).

## Kiu modelo, kiom da elŝuto, kaj kio okazas sen WebGPU

Legite el la kodo de `index.html` (ne mezurite en ĉi tiu kontrolo: la serviloj de Hugging Face ne estis atingeblaj el la kontrola medio, tial **neniu suba grando estis konfirmita** kaj ĉiuj estas markitaj "por konfirmi").

- **Motoro:** transformers.js 4.2.0 (inkluzivita en `vendor/`), `pipeline('text-generation', model, {device, dtype: 'q4f16'})`: la kvantigitaj pezoj `model_q4f16.onnx` el la deponejoj `onnx-community` estas elŝutataj de `huggingface.co` la unuan fojon, kiam modelo estas ŝargata, kaj konservataj en la kaŝmemoro de la retumilo (Cache Storage). La butono 🗑 sur la karto de modelo forigas la kaŝmemoron de tiu modelo. La **antaŭelektita modelo estas Qwen3 4B** (la plej granda el la kvar).
- **Antaŭdifinitaj modeloj:**

| Modelo (Hugging Face id) | Grando sur la karto de la modelo | Grando en "Discover ONNX models" | Sen WebGPU (laŭ la kodo) |
|---|---|---|---|
| Qwen3 0.6B (`onnx-community/Qwen3-0.6B-ONNX`) | ~550 MB | ~350 MB | funkcias per CPU/WASM |
| LFM2 1.2B (`onnx-community/LFM2-1.2B-ONNX`) | ~700 MB | ~750 MB | **ne funkcias** (markita `gpuOnly`: bezonas WebGPU); la aplikaĵo avertas antaŭ la ŝargo |
| Qwen3 1.7B (`onnx-community/Qwen3-1.7B-ONNX`) | ~1.3 GB | ~1.1 GB | funkcias per CPU/WASM |
| Qwen3 4B (`onnx-community/Qwen3-4B-ONNX`) | ~2.5 GB | ~2.5 GB | listigita kiel "bezonas GPU" en Discover; povas esti tro granda por CPU/WASM |

  La du kolumnoj de grandoj **malkonsentas** por tri modeloj (la teksto de la karto kaj la listo de Discover estis skribitaj aparte): **la reala grando estas por konfirmi**; dum la elŝuto, la progresa stango montras la realajn bajtojn. La listo de Discover ankaŭ proponas Llama 3.2 1B (~700 MB), Llama 3.2 3B (~2.0 GB), Qwen2.5 1.5B (~900 MB), Qwen2.5 0.5B (~300 MB), kun la sama rezervo.
- **Elekto de aparato** (`detectDevice`): Chrome en Android estas **blokita** (la aplikaĵo klarigas, ke la memorlimo po langeto estas tro malalta, kaj sugestas Samsung Internet aŭ Firefox); aliaj Android-retumiloj estas **perforte uzigitaj per CPU/WASM**; iOS sub 18 estas perforte uzigita per CPU/WASM; aliloke unue provas WebNN, poste WebGPU (devas troviĝi adaptilo), alie **CPU/WASM**. Se la ŝargo malsukcesas, la aplikaĵo reprovas laŭ la ĉeno WebNN → WebGPU → WASM.
- **Sen WebGPU (nova en 2.1.0):** sub la butono "Load the Model" aperas averto: ĝi diras, ke WebGPU ne disponeblas, **kial** (neniu `navigator.gpu`, neniu kongrua grafika adaptilo, nesekura kunteksto, politiko de Android aŭ iOS<18, aŭ la blokita kazo de Chrome en Android), ke la modeloj funkcias per la CPU (pli malrapide), ke LFM2 1.2B ne povas funkcii, ke Qwen3 0.6B estas la sugestata komenco kaj ke Qwen3 4B povas esti tro granda (kontrolu en via aparato). La averto malaperas kiam WebGPU/WebNN disponeblas. La samaj tekstoj ekzistas en la 8 interfacaj lingvoj (tradukoj ne konfirmitaj de denaskaj parolantoj). La vojo CPU/WASM estas priskribita de la kodo kaj **ne estis testmezurita** ĉi tie.
- Noto sub la butono ankaŭ deklaras, ke la grandoj estas taksoj, ke la dosieroj estas en formato q4f16 kaj venas de huggingface.co unufoje.
- Testoj: `node tests/webgpu-note.test.mjs` simulas la ĉeeston/foreston de `navigator.gpu` kaj plurajn user agent-ojn; neniu modelo estas ŝargata.

## Novaj funkcioj (120.1.0)

- **🛡 Konfirmita anonima (.txt):** antaŭ ol eksporti konversacion, la aplikaĵo skanas ĝin loke (`FFF.pii`) kaj montras al vi, kion ĝi trovis; vi povas maski la markitajn erojn aŭ eksporti senŝanĝe. Se ĝi trovas nenion, ĝi eksplicite diras, ke la detekto estas heŭristika kaj povas maltrafi ion.
- **🔎 Serĉi ĉion:** loka serĉo (BM25, diakritaĵoj, proksimaj formoj; `FFF.search`) tra ĉiuj konversacioj konservitaj en ĉi tiu aparato, kun emfazitaj eltiraĵoj, malfermo de konversacio kaj ĝia forigo. Nenio estas sendata.
- **🔐 Ĉifrita kopio:** malfermas la travidebleco-etikedon por eksporto/importo de `.fff.json` kun pasvorto (AES-GCM, PBKDF2) kaj por forigo de la datumoj de la aplikaĵo.
- **Indikilo "🔒 Nenio forlasas la aparaton":** bazita sur la reta protokolo de la aplikaĵo (la ekzistanta revizio) kaj fariĝas "⚠ N petoj al aliaj gastigantoj" se aperas ia peto ekster `huggingface.co` / `cdn.jsdelivr.net`. Limo: ĝi vidas nur la petojn faritajn per la `fetch` de la paĝo, ne la tutan trafikon de la retumilo; kontrolu ankaŭ en la langeto Network.
- **🧪 Taksado de kvalito (honesta):** rulas la **efektive ŝargitan modelon** sur 8 malgrandaj taskoj kun aŭtomate kontrolebla respondo (aritmetiko, valida JSON, ĝuste tri vortoj, ekstraktado, lingvo, preciza kopiado, dedukto, sindeteno), kun determinisma malkodado. Ĝi montras la poentaron kun **95% Wilson-intervalo**, la tempon ĝis la unua ĵetono kaj la rapidon (medianoj mezuritaj en via aparato), detalojn por ĉiu tasko, eksporton de JSON. Kiam la intervaloj de du modeloj interkovras, la aplikaĵo diras, ke ne eblas decidi, kiu estas pli bona. Ĝi simulas nenion: sen ŝargita modelo, la butono estas malŝaltita.

### Limoj
- 8 taskoj estas malglata signalo, ne ĝenerala rangotabelo de modeloj; la taskoj estas en la rumana, kaj la malgrandaj povas malsukcesi pro formato, ne pro "kompreno".
- La rapido dependas de la aparato, WebGPU/WASM, la temperaturo kaj aliaj malfermitaj langetoj.
- La detekto de personaj datumoj estas heŭristika.

**FFF kit.** El `fff-kit` (algluita en `index.html`, sen reto) estas uzataj la moduloj `core, label, bundle, pii, search`: travidebleco-etikedo (premu la version en la piedlinio), eksporto/importo/forigo de `.fff.json` kun laŭvola ĉifrado AES-GCM + PBKDF2, loka detekto de personaj datumoj kaj loka serĉo BM25. La CSP-politiko **ne estis ŝanĝita** rilate al la antaŭa versio krom la `sha256`-haŝoj de la enliniaj skriptoj (la novaj stiloj estas en `<style>`, kovritaj de la jam ekzistanta `style-src 'unsafe-inline'`; neniu nova gastiganto estis aldonita). La tradukoj de la novaj tekstoj al fr/it/es/pt/hu/de estas aŭtomataj kaj **ne kontrolitaj de denaskaj parolantoj**. La detekto de personaj datumoj estas heŭristika: ĝi povas maltrafi aŭ erare marki; ĝi ne anstataŭas vian propran kontrolon.

## Uzogvidilo

1. Malfermu la paĝon en retumilo kun WebGPU (la aplikaĵo detektas la aparaton en la kaplinio).
2. Elektu modelon el la listo "Model" (ekzemple Qwen3 0.6B por rapida komenco) kaj premu "⬇ Încarcă Modelul". La unua ŝargo elŝutas la modelon de huggingface.co.
3. Tajpu en la mesaĝa kampo kaj sendu per `Enter` (`Shift+Enter` por nova linio). `Escape` haltigas la generadon.
4. Ĝustigu la stilan antaŭdifinon, la sistemprompton kaj la parametrojn en la flanka panelo.
5. Por dokumentoj, treŝovu dosieron en la areon "Documente (RAG)" aŭ alklaku ĝin; ŝaltu "RAG activ".
6. Konservu kaj eksportu la konversacion per la eksportaj butonoj (aŭ `Ctrl+Shift+S`, `Ctrl+Shift+X`, `Ctrl+Shift+J`).
7. Utilaj ŝparvojoj: `?` fenestro de ŝparvojoj, `Alt+M` menuo, `Alt+S` Simpla reĝimo, `Alt+N` nokta reĝimo, `Alt+L` hela temo, `Alt+V` diktado, `Alt+C` nova konversacio, `Alt+H` historio, `Alt+D` statistiko, `Ctrl+F` serĉo, `Ctrl+B` salto al legosigno, `Alt+1–5` rapida ŝanĝo de modelo.
8. Malfermu "Audit Rețea" por vidi la retajn petojn dum la generado.

## Privateco kaj reto

- **Loka konservado:** `localStorage` (ŝlosiloj kun la prefikso `localmind.`: preferoj, konservitaj konversacioj, biblioteko de promptoj, memoro, buĝeto, komparnormoj ktp.) kaj Cache Storage (modeloj elŝutitaj de transformers.js kaj la konfirmitaj binaraĵoj de Pyodide/ONNX Runtime kaj malgranda service worker por la dosieroj de la aplikaĵo). La teksto de la konversacioj ne estas sendata ien de la aplikaĵo.
- **Reto (eksteraj gastigantoj):**
  - `huggingface.co` (kaj `*.huggingface.co`, `hf.co`): elŝuto de ONNX-modeloj kaj serĉo en la katalogo, nur kiam vi ŝargas modelon aŭ serĉas modelojn.
  - `cdn.jsdelivr.net`: nur la binaraĵoj de Pyodide 0.27.0 (`.wasm`, `python_stdlib.zip`, ŝlosildosiero (lock); la du skriptoj estas ŝargataj kun SRI) kaj la `.wasm` de ONNX Runtime Web (fiksita npm-versio), ŝargataj nur laŭbezone (ruligo de Python-kodo, ŝargo de modelo). Ĉiu dosiero estas kontrolata per SHA-256 antaŭ uzo kaj rifuzata alie; la CSP en la paĝo permesas ĝuste ĉi tiujn URL-ojn.
  - transformers.js, pdf.js, KaTeX 0.16.47, Mermaid 11.15.0, qrcode.js kaj la ŝargiloj de ONNX Runtime Web estas inkluzivitaj loke en la dosierujo `vendor/` de la deponejo (ŝargataj de la sama origino; KaTeX kaj Mermaid kun SRI).
- La aplikaĵo deklaras "nul retajn petojn dum la inferenco": post la ŝargo de la modelo, la generado funkcias loke.

## Malgarantio

La respondoj de malgrandaj modeloj povas esti malĝustaj, nekompletaj aŭ elpensitaj ("halucinoj"); kontrolu ilin. La aplikaĵo ne donas medicinajn, jurajn aŭ financajn konsilojn. La insignoj "FĂRĂ TELEMETRIE" / "FĂRĂ CONT" (la ŝpruchelpilo de la insigno diras la samon) signifas, ke la aplikaĵo ne sendas konversaciojn nek uzdatumojn al servilo de la aŭtoro; tamen la paĝo kontaktas huggingface.co (elŝuto de modeloj, serĉo) kaj cdn.jsdelivr.net (Pyodide, ONNX Runtime), kiel priskribite supre.

## Triaj komponantoj

La dosierujo `vendor/` enhavas kopiojn de bibliotekoj kun propraj licencoj, diferencaj de MIT: pdf.js (Mozilla, Apache-2.0 — la noto estas en la dosierkapo), transformers.js 4.2.0 (Hugging Face, Apache-2.0 laŭ la ĉefa projekto; la minimumigita dosiero ne enhavas la noton) kaj `qrcode.min.js` (qrcodejs, MIT laŭ la ĉefa projekto; uzata por generi QR-kodojn). La licenco MIT validas por la kodo de la aŭtoro, ne por la triaj komponantoj. La modeloj elŝutitaj de Hugging Face havas siajn proprajn licencojn (ekz. Qwen3 sub Apache-2.0, LFM2 sub la licenco de Liquid AI). Ankaŭ en `vendor/` (vidu `NOTICE.md`): KaTeX 0.16.47 (MIT), Mermaid 11.15.0 (MIT) kaj la ŝargiloj de ONNX Runtime Web (MIT). Pyodide 0.27.0 (MPL-2.0) kaj la dosieroj `.wasm` de ONNX Runtime ne estas en la deponejo: ili estas elŝutataj de fiksitaj URL-oj kaj kontrolataj per SHA-256.

## Ruligo loke / senrete

Elŝutu la tutan dosierujon (ne nur `index.html`, ĉar la skriptoj de transformers.js kaj pdf.js estas en `vendor/`) kaj servu ĝin per loka retservilo (ekz. `python3 -m http.server 8080`, poste `http://localhost:8080/`). **Malfermo de `index.html` rekte el la dosiersistemo (`file://`):** la interfaco nun ekfunkcias normale, sed la ŝargo de modeloj estas blokita de la retumilo (ES-moduloj el `vendor/`, CORS-politiko); la aplikaĵo montras klaran mesaĝon kun la paŝoj por la loka servilo, anstataŭ senreaga interfaco (konfirmite 2026-10-11). Firefox kaj Safari povas havi similajn limigojn. Interreto necesas la unuan fojon, kiam ĉiu modelo estas uzata; poste la modelo estas en la kaŝmemoro. KaTeX, Mermaid kaj Pyodide bezonas interreton ĉe la unua uzo.

Vidu ankaŭ: [VENDOR-README.md](VENDOR-README.md) — Notoj pri enlokigo de bibliotekoj (kio estas inkluzivita loke, kiel iĝi tute senreta; en la rumana).

## Licenco

MIT — vidu la dosieron LICENSE. La kapo de `index.html` antaŭe diris ankaŭ "TRADE-FREE LICENSE v1.0" (kondiĉe ke la derivaĵoj restu sen komerco (trade-free)); ĝi estis unuigita (nun MIT), kaj la senkomerca spirito restas invito, ne jura kondiĉo. La komponantoj en `vendor/` restas sub siaj propraj licencoj (vidu "Triaj komponantoj").

## Revizio

2026-10-11 (dua raŭndo): licenco unuigita en la kapo (nun MIT); insignoj reformulitaj; hela temo riparita (la variabloj `--sf`, `--sf2`, `--tx3` difinitaj por `body.light-mode`: la sugestaj butonoj, `kbd` kaj la aliaj surfacoj ne plu restas malhelaj); la panelo "Altnivelaj parametroj" (CSS lasita en neuzata bloko) nun kaŝiĝas ĝuste, kun vera `aria-hidden`.

2026-10-10: kontrolite en la retumilo (0 JS-eraroj ĉe la ŝargo; neniu reta peto foriras ĉe la ŝargo) kaj la CSP en la paĝo. Aldonitaj alireblaj nomoj, noto pri la fidindeco de la modeloj kaj la supraj notoj pri la licenco.

## Historio / Ŝanĝprotokolo

### 120.2.13 — 2026-10-23

- Riparoj: difektita ŝlosilo de `localStorage` (`templates`, `personas`, `expanders`) ĉesigis la tutan modulon ĉe la starto (multaj funkcioj nedifinitaj); nomoj/priskriboj de personoj el la konservejo estis enmetataj kiel HTML (nun teksto); Markdown de la babilo: la ekrana matematiko `$$…$$` montris erarante lokokupilon "KD0" kaj estis difektata ene de kodblokoj, `_`/`*` en enlinia kodo kaj URL-oj fariĝis kursivo, NUL-signo en mesaĝo malsukcesigis la ŝargon de konversacio; `$5 and $10` ne plu estas traktata kiel matematiko; konservitaj konversacioj nun bildigas KaTeX.

### 120.2.12 — 2026-10-23

- Konservado: la ŝlosiloj nun portas la prefikson de la aplikaĵo (`localmind.*`); ekzistantaj datumoj estas migrataj aŭtomate ĉe la starto el la malnova(j) ŝlosilo(j) (`lm_*`), kaj pli malnovaj sekurkopioj `.fff.json` ankoraŭ importiĝas (fff-kit 1.2.0).

### 120.2.10 — 2026-10-22
Aranĝo: la supra stango ne plu superfluas inter 769 kaj 1500 px (la lasta butono estis detranĉita ĉe 1366 px); tekstokampoj almenaŭ 24 px altaj; legaj, steletaj, voĉaj kaj rapidrespondaj butonoj 44 px ĉe krudaj montriloj. Reaŭdito ĉe 360 kaj 1366 px: neniu celo sub 24 px kaj neniu teksto sub 12 px.

### 120.2.9 — 2026-10-22
- Sekureco: neniu kodo estas plu fidata el CDN dum la ruligo. KaTeX 0.16.9 (JS, CSS, fontoj woff2) kaj Mermaid 11.15.0 translokiĝis al `vendor/` (sama origino, SRI); same la ŝargiloj de ONNX Runtime Web. La `.wasm` de ONNX Runtime (23.5 MB, aŭ 12.9 MB en Safari) kaj Pyodide 0.27.0 (`.wasm` 10.1 MB, stdlib, lock) restas ekster la deponejo: ili estas prenataj de fiksitaj neŝanĝeblaj URL-oj kaj kontrolataj per SHA-256 antaŭ uzo (alie rifuzataj), poste konservataj en Cache Storage kaj rekontrolataj ĉe ĉiu legado; `pyodide.js` kaj `pyodide.asm.js` ŝargiĝas kun SRI.
- CSP: `cdn.jsdelivr.net` forigita el `style-src`/`font-src`; `script-src` kaj `connect-src` listigas nur la precizajn dosierojn. Aldonitaj proksimume 4 MB al la deponejo (vidu `NOTICE.md`). La modeloj de Hugging Face restas nefiksitaj (datumoj, ne kodo).

### 120.2.8 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grando. Tuŝceloj/teksto korektitaj en la aplikaĵo.

### 120.2.7 — 2026-10-22
- Sekureco: la tutmonda serĉo kaj la serĉo ene de konversacio ne plu enmetas la tajpitan peton aŭ la mesaĝan tekston kiel HTML (latenta DOM-XSS); rezultoj estas konstruataj el tekstaj nodoj.

### 120.2.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

### 120.2.5 — 2026-10-22
- Denaskaj dialogoj (confirm/prompt/alert) anstataŭitaj de enpaĝaj dialogoj, tradukitaj; poŝtelefono: ruluma supra stango (ĉiuj butonoj atingeblaj), tuŝceloj ≥ 24 px, teksto ≥ 12 px, enkonduko ne plu kovrata de la donaca butono; vera `sw.js` + manifesto + piktogramoj (senreta ŝelo post la unua vizito) anstataŭ la nevalida service worker blob:; en Chrome Android, eksperimenta opcio “Try anyway with Qwen2.5 0.5B (~300MB)” anstataŭ malmola bloko.

### 120.2.4 — 2026-10-22
- La insigno “nenio forlasas la aparaton” (teksto kaj ŝpruchelpilo) kaj la butono “Ĉifrita kopio” nun retradukiĝas tuj kiam la lingvo ŝanĝiĝas, sen reŝargo. La sistema prompto kaj la ekzemplaj ĉipoj intence restas en la rumana.

### 120.2.3 — 2026-10-22
- panelo de klavaraj ŝparvojoj (titolo, aria-label kaj ĉiuj vicoj) kaj la flanka etikedo plene lokalizitaj en ĉiuj 8 lingvoj; la implicita sistema prompto restas en la rumana laŭ dezajno.

### 120.1.1 — 2026-10-18
- La serĉo en la aldonitaj dokumentoj (RAG) normaligas la tekston NFD→NFC kaj ignoras diakritaĵojn (ș/ş/s, ă/a; NFD-teksto de macOS), kaj 3-literaj vortoj (IMI, RAG) nun kalkuliĝas (sojlo ≥3 anstataŭ >3; "UE", kun 2 literoj, restas sub la sojlo).

### 120.1.0 — 2026-10-14
- Konfirmita anonima eksporto (`FFF.pii`), serĉo tra ĉiuj konversacioj (`FFF.search`), ĉifrita kopio (`FFF.bundle`), indikilo "nenio forlasas", loka taksado de la kvalito de la modelo kun fidindaj intervaloj; testoj en `tests/fff-r8.test.mjs`. La ĉefa numerado v120 konservita.

### 120.0.1 — 2026-10-12
- La versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (piedo de la flanka strio); versio 120.0.1 en la titolo, la eksportoj kaj la kaplinio (ĉefa numerado v120 konservita).

### v120 — 11 oktobro 2026 (raŭndo 7)
- Riparite: la butono de stilaj antaŭdifinoj (Babilo, Scienco, Kodo…) ŝanĝis la sistemprompton sed ne plu emfazis la aktivan antaŭdifinon (la elektilo serĉis la atributon `onclick`, forigitan dum la transiro al la delegita disponigilo); ĝi nun uzas `data-prompt`. Reprodukite kaj konfirmite en la retumilo.
- Versio v120 (titolo, eksportoj, kaplinio); la CSP-haŝo de la skripto rekalkulita. `'unsafe-eval'` restas (ruligo de JS-kodo kaj ONNX/WASM).

### v119 — 11 oktobro 2026 (raŭndo 6)
- Sekureco: ĉiuj el la ~300 enliniaj traktiloj (`onclick=`, `oninput=` ktp.; 242 apartaj) estis anstataŭitaj per unu delegita disponigilo (`data-on-*` + aparta klasika skripto, sen `eval`/`Function`; por dinamike generita markado, la argumentoj pasas tra JSON `data-args` kaj nur fiksita listo de funkcioj povas esti alvokata). La CSP nun havas `script-src` per SHA-256-haŝo (du skriptoj), sen `'unsafe-inline'`; `'unsafe-eval'` restas necesa por la funkcio "Run" de la JavaScript-kodblokoj kaj `'wasm-unsafe-eval'` por ONNX Runtime.
- Konfirmita ekvivalenteco de konduto: sur ĉiuj 253 elementoj kun traktiloj (242 apartaj traktiloj) la originalaj eventoj estis ekfunkciigitaj kaj la alvokoj, stilaj ŝanĝoj, DOM kaj `defaultPrevented` komparitaj, antaŭe kaj poste: 0 diferencoj.
- Riparite: ok funkcioj uzataj de traktiloj (`_highlightSearch`, `_seekTimelineDebounced`, `_checkPromptLength`, `_updateGhostText`, `_trackWPM`, `_checkExpander`, `_updateTypingTokens`, `_runGlobSearch`) estis difinitaj nur en la modulo, tial la enliniaj traktiloj ĵetis `ReferenceError` (serĉo kun emfazo, la pozicia glitilo en la konversacio, la tutmonda serĉo kaj la tajpadaj kontroloj ne funkciis); ili nun estas eksponitaj sur `window`.

### v118 — 11 oktobro 2026
- Riparite: en `file://` la interfaco ne plu estas senreaga (ReferenceError doLoad/setTemp/useChip): transformers.js ŝargiĝas laŭpete (dinamika import), kaj "Încarcă Modelul" montras klarigan mesaĝon.
- Riparite: la bloko de CSS kaj HTML por ~24 paneloj (historio de konversacioj, QR, statistiko, analizoj, flashkartoj, komparnormo, tutmonda serĉo, mapo ktp.), kiu estis erare enmetita en la ŝablonon de `exportAsHTML()`, nun estas en `<head>`/`<body>`; iliaj funkcioj ne plu estas senreagaj, kaj la titola kampo de la konversacio ne plu aperas kiel blanka rektangulo.
- Riparite: en poŝtelefono, la babila areo ne plu estas kovrata de la statusa stango (kompakta 3-vica stango, la bonvena ekrano ruliĝas anstataŭ puŝi la mesaĝan kampon); la anonco "Instali" kaj la ludstango ne plu estas montrataj konstante.
- Riparite: difektita CSS-regulo, `<h1>` por la titolo de la aplikaĵo, `<header>`/`<footer>` kaj etikedo por la kampo de modela ID; 0 malobservoj de axe-core ĉe 1280 kaj 360 px.
- Senŝanĝe: la enliniaj traktiloj `onclick` (≈300) kaj `eval`/`new Function` el la ruligo de kodblokoj restas (CSP permesas `'unsafe-inline'`); ilia forigo postulas pli ampleksan refaktorigon.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Angla resumo

LocalMind estas retumila babila interfaco por malgrandaj lingvomodeloj (Qwen3, LFM2), funkciantaj per transformers.js kaj WebGPU, kun RAG super lokaj dokumentoj, branĉado de konversacioj, eksportoj kaj panelo de reta revizio. La modeloj estas elŝutataj unufoje de huggingface.co; Pyodide kaj la `.wasm` de ONNX Runtime ŝargiĝas laŭbezone de fiksitaj URL-oj de cdn.jsdelivr.net kaj estas kontrolataj per SHA-256; transformers.js, pdf.js, KaTeX kaj Mermaid estas inkluzivitaj loke. Agordoj kaj konversacioj loĝas en localStorage (ŝlosiloj `lm_`). La interfaco estas en la rumana.
