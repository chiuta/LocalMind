# LocalMind

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · **Italiano** · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versione:** 2.4.6 · **Ultimo aggiornamento:** 2026-12-13

Lingue dell'interfaccia: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Un assistente IA che funziona nel browser (transformers.js + WebGPU), senza account e senza chiave API.

**App online:** https://chiuta.github.io/LocalMind/

![Schermata](screenshot.it.png)

## Che cos'è

LocalMind (v120 nel titolo della pagina) è un'interfaccia di chat con modelli linguistici che girano in locale nel browser, tramite transformers.js v4.2.0 (WebGPU, con alternativa CPU/WASM dove necessario). Scegli un modello, premi «Încarcă Modelul» (Carica il modello), e il modello viene scaricato una sola volta da Hugging Face e resta nella cache del browser. L'interfaccia è in rumeno e l'app mostra i badge «FĂRĂ TELEMETRIE» (SENZA TELEMETRIA) e «FĂRĂ CONT» (SENZA ACCOUNT) (nelle versioni precedenti: «ZERO TELEMETRY» / «NO ACCOUNT»; riformulati per essere precisi — vedi «Avvertenza»).

## Funzioni

- **Personal memory (121):** under 🗂 Conversations → 🧠 Memory, conversations saved on the device are indexed locally (word tf-idf + fragment matching, diacritic-tolerant), searchable and, optionally (off by default), added as context (max 3 snippets, 1200 characters, marked "not instructions") to the system prompt. It can be exported (JSON), a single conversation can be forgotten, or all memory deleted. Search does NOT use an embeddings model: it is approximate and can miss synonyms.
- Modelli predefiniti: Qwen3 0.6B, LFM2 1.2B, Qwen3 1.7B, Qwen3 4B (dimensioni mostrate nell'interfaccia: ~550 MB, ~700 MB, ~1,3 GB, ~2,5 GB), più «Descoperă modele ONNX» (Scopri modelli ONNX; ricerca nel catalogo Hugging Face) e una raccolta curata.
- Chat in streaming, cronologia delle conversazioni, rami/istantanee, fusione di due rami, confronto di due modelli, segnalibri, ricerca nella conversazione.
- Preimpostazioni di stile e di system prompt (Chat, Scienza, Codice, Creativo, Rumeno, Matematica, Traduzione, Riassunto, Socratico ecc.), parametri (temperature, Top-P, penalità di ripetizione, max tokens), variabili `{{date}}`, `{{time}}`, `{{model}}`, `{{name}}`.
- Documenti (RAG): caricamento di TXT / MD / CSV / PDF (pdf.js locale).
- Memoria persistente, budget giornaliero di token, libreria di prompt (esportazione/importazione JSON), timer (Pomodoro, Deep, Sprint), modalità focus.
- Visualizzazione della conversazione (mappa mentale, diagramma), esportazione in TXT / MD / JSON / JSONL / PDF / HTML, esportazione verso Obsidian, Logseq, Notion, variante anonima.
- Rendering di Markdown, KaTeX e Mermaid (caricati su richiesta), esecuzione di codice Python tramite Pyodide (caricato su richiesta).
- Dettatura vocale e lettura ad alta voce (API del browser, dove disponibili), tastiera con scorciatoie.
- «Audit Rețea» (Audit di rete): un pannello che conta le richieste di rete effettuate durante l'inferenza.
- Temi (chiaro/scuro, notturno), modalità Semplice, accessibilità (dimensione del testo, dislessia).

## Novità (120.1.0)

- **🛡 Anonimo verificato (.txt):** prima di esportare una conversazione, l'app la scansiona in locale (`FFF.pii`) e ti mostra che cosa ha trovato; puoi mascherare gli elementi spuntati o esportare senza modifiche. Se non trova nulla, dichiara esplicitamente che il rilevamento è euristico e può mancare qualcosa.
- **🔎 Cerca ovunque:** ricerca locale (BM25, segni diacritici, forme vicine; `FFF.search`) in tutte le conversazioni salvate su questo dispositivo, con frammenti evidenziati, apertura di una conversazione e sua cancellazione. Non viene inviato nulla.
- **🔐 Copia cifrata:** apre l'etichetta di trasparenza per l'esportazione/importazione `.fff.json` con password (AES-GCM, PBKDF2) e la cancellazione dei dati dell'app.
- **Indicatore «🔒 Nulla lascia il dispositivo»:** si basa sul registro di rete dell'app (l'audit esistente) e diventa «⚠ N richieste verso altri host» se compare una richiesta al di fuori di `huggingface.co` / `cdn.jsdelivr.net`. Limite: vede solo le richieste fatte tramite `fetch` della pagina, non tutto il traffico del browser; verifica anche nella scheda Rete.
- **🧪 Valutazione della qualità (onesta):** esegue il **modello reale caricato** su 8 piccoli compiti con risposta verificabile automaticamente (aritmetica, JSON valido, esattamente tre parole, estrazione, lingua, copia esatta, deduzione, astensione), con decodifica deterministica. Mostra il punteggio con un **intervallo di Wilson al 95%**, il tempo fino al primo token e la velocità (mediane misurate sul tuo dispositivo), i dettagli per compito, l'esportazione JSON. Quando gli intervalli di due modelli si sovrappongono, l'app dice che non si può decidere quale sia migliore. Non simula nulla: senza un modello caricato, il pulsante è disattivato.

### Limiti
- 8 compiti sono un segnale grossolano, non una classifica generale dei modelli; i compiti sono in rumeno, e i modelli piccoli possono fallire sul formato, non sulla «comprensione».
- La velocità dipende dal dispositivo, da WebGPU/WASM, dalla temperatura e dalle altre schede aperte.
- Il rilevamento dei dati personali è euristico.

**Kit FFF.** Da `fff-kit` (incorporato in `index.html`, senza rete) si usano i moduli `core, label, bundle, pii, search`: etichetta di trasparenza (premi la versione nel piè di pagina), esportazione/importazione/cancellazione `.fff.json` con cifratura facoltativa AES-GCM + PBKDF2, rilevamento locale dei dati personali e ricerca locale BM25. La politica CSP **non è stata modificata** rispetto alla versione precedente, a parte gli hash `sha256` degli script inline (i nuovi stili sono in `<style>`, coperto dallo `style-src 'unsafe-inline'` già presente; non è stato aggiunto alcun nuovo host). Le traduzioni dei nuovi testi in fr/it/es/pt/hu/de sono automatiche e **non verificate da madrelingua**. Il rilevamento dei dati personali è euristico: può mancare o segnalare erroneamente; non sostituisce la tua verifica.

## Guida all'uso

1. Apri la pagina in un browser con WebGPU (l'app rileva il dispositivo nell'intestazione).
2. Scegli un modello dall'elenco «Model» (per esempio Qwen3 0.6B per un avvio rapido) e premi «⬇ Încarcă Modelul». Il primo caricamento scarica il modello da huggingface.co.
3. Scrivi nel campo del messaggio e invia con `Invio` (`Maiusc+Invio` per andare a capo). `Esc` interrompe la generazione.
4. Regola la preimpostazione di stile, il system prompt e i parametri nel pannello laterale.
5. Per i documenti, trascina un file nell'area «Documente (RAG)» o fai clic su di essa; attiva «RAG activ».
6. Salva ed esporta la conversazione con i pulsanti di esportazione (o `Ctrl+Maiusc+S`, `Ctrl+Maiusc+X`, `Ctrl+Maiusc+J`).
7. Scorciatoie utili: `?` finestra delle scorciatoie, `Alt+M` menu, `Alt+S` modalità Semplice, `Alt+N` modalità notturna, `Alt+L` tema chiaro, `Alt+V` dettatura, `Alt+C` nuova conversazione, `Alt+H` cronologia, `Alt+D` statistiche, `Ctrl+F` cerca, `Ctrl+B` salto al segnalibro, `Alt+1–5` cambio rapido di modello.
8. Apri «Audit Rețea» per vedere le richieste di rete durante la generazione.

## Privacy e rete

- **Archiviazione locale:** `localStorage` (chiavi con prefisso `localmind.`: preferenze, conversazioni salvate, libreria di prompt, memoria, budget, benchmark ecc.) e Cache Storage (modelli scaricati da transformers.js e i binari Pyodide/ONNX Runtime verificati e un piccolo service worker per i file dell'app). Il testo delle conversazioni non viene inviato da nessuna parte dall'app.
- **Rete (host di terzi):**
  - `huggingface.co` (e `*.huggingface.co`, `hf.co`): scaricamento dei modelli ONNX e ricerca nel catalogo, solo quando carichi un modello o cerchi modelli.
  - `cdn.jsdelivr.net`: solo i binari di Pyodide 0.27.0 (`.wasm`, `python_stdlib.zip`, file lock; i due script sono caricati con SRI) e il `.wasm` di ONNX Runtime Web (versione npm fissata), caricati solo quando servono (esecuzione di codice Python, caricamento di un modello). Ogni file è verificato con SHA-256 prima dell'uso e rifiutato altrimenti; la CSP nella pagina consente esattamente questi URL.
  - transformers.js, pdf.js, KaTeX 0.16.47, Mermaid 11.15.0, qrcode.js e i loader di ONNX Runtime Web sono inclusi in locale nella cartella `vendor/` del repository (caricati dalla stessa origine; KaTeX e Mermaid con SRI).
- L'app dichiara «zero richieste di rete durante l'inferenza»: dopo il caricamento del modello, la generazione gira in locale.

## Sicurezza: Content-Security-Policy (CSP)

La pagina dichiara la propria CSP in un tag `<meta>`. `script-src` consente i file della pagina (`'self'`), gli hash SHA-256 degli script inline e i due script di Pyodide con URL esatto (caricati con SRI); non c'è `'unsafe-inline'` per gli script e `connect-src` elenca file e host esatti (vedi «Privacy e rete»). Due parole chiave speciali restano volutamente in `script-src`:

- `'wasm-unsafe-eval'`: consente solo la compilazione di WebAssembly (ONNX Runtime Web, Pyodide); non consente `eval()`.
- `'unsafe-eval'` (dichiarata come eccezione `script-unsafe-eval` in `fff.config.json`). Serve in tre punti, tutti verificati nel browser:
  1. il pulsante **▶ Run** dei blocchi di codice JavaScript: il codice viene eseguito con `eval()` in un `Worker` creato da un URL `blob:` (le API di rete e di archiviazione vengono prima rimosse dal Worker). Un Worker `blob:` eredita la CSP della pagina; senza la parola chiave l'esecuzione si interrompe con «Evaluating a string as JavaScript violates the following Content Security Policy directive…»;
  2. **ONNX Runtime Web sul percorso WebNN**: l'app prova prima WebNN quando il browser lo espone (`navigator.ml`) e il codice Emscripten (embind) di ONNX Runtime costruisce i propri invocatori di metodi con `new Function`. Senza la parola chiave, il caricamento di un modello su WebNN fallisce con lo stesso messaggio e il ripiego su WebGPU/CPU non si riprende nello stesso caricamento della pagina;
  3. il codice Python che chiama `js.eval(...)` o `js.Function(...)` tramite il modulo `js` di Pyodide.

**Verificato il 2026-12-19** in Chrome 158 (Linux, headless, pagina servita da localhost): la pagina invariata confrontata con una copia la cui CSP non ha `'unsafe-eval'`, ascoltando `securitypolicyviolation`, gli errori della console e gli errori di pagina. Questi **non** richiedono la parola chiave (risultati identici, nessuna violazione): Pyodide 0.27.0 (avvio, esecuzione di Python, 47 moduli della libreria standard importati, interoperabilità con JS), transformers.js + ONNX Runtime Web su CPU/WASM (SmolLM2-135M-Instruct caricato e usato in chat: output identico), la creazione della sessione WebGPU, pdf.js (estrazione del testo da un PDF), Mermaid, KaTeX, QR, le 16 funzioni di esportazione, i pannelli delle impostazioni, la copia `.fff.json`, la ricerca di modelli e il service worker. **Non coperto:** inferenza WebGPU e WebNN su hardware reale (la GPU di prova è SwiftShader: l'inferenza fallisce con un errore GPU in entrambe le varianti), Firefox e Safari, modelli grandi, dettatura vocale.

Per eliminare `'unsafe-eval'` in futuro, l'esecutore JavaScript deve passare in un documento isolato separato (un `<iframe sandbox="allow-scripts">` caricato da un file proprio, con una CSP propria; un documento `blob:` o `srcdoc` eredita sempre la CSP della pagina) e il dispositivo WebNN va tolto dalla scelta automatica.

## Avvertenza

Le risposte dei modelli piccoli possono essere sbagliate, incomplete o inventate («allucinazioni»); verificale. L'app non offre consigli medici, legali o finanziari. I badge «FĂRĂ TELEMETRIE» / «FĂRĂ CONT» (il tooltip del badge dice lo stesso) significano che l'app non invia le conversazioni né i dati di utilizzo a un server dell'autore; la pagina contatta tuttavia huggingface.co (scaricamento dei modelli, ricerca) e cdn.jsdelivr.net (Pyodide, ONNX Runtime), come descritto sopra.

## Componenti di terzi

La cartella `vendor/` contiene copie di librerie con licenze proprie: pdf.js (Mozilla, Apache-2.0 — l'avviso è nell'intestazione del file), transformers.js 4.2.0 (Hugging Face, Apache-2.0 secondo il progetto a monte; il file minificato non contiene l'avviso) e `qrcode.min.js` (qrcodejs, MIT secondo il progetto a monte; usato per generare codici QR). La licenza Apache-2.0 si applica al codice dell'autore, non ai componenti di terzi. I modelli scaricati da Hugging Face hanno le proprie licenze (ad es. Qwen3 sotto Apache-2.0, LFM2 sotto la licenza Liquid AI). Sempre in `vendor/` (vedi `NOTICE.md`): KaTeX 0.16.47 (MIT), Mermaid 11.15.0 (MIT) e i loader di ONNX Runtime Web (MIT). Pyodide 0.27.0 (MPL-2.0) e i file `.wasm` di ONNX Runtime non sono nel repository: vengono scaricati da URL fissati e verificati con SHA-256.

## Esecuzione in locale / offline

Scarica l'intera directory (non solo `index.html`, perché gli script transformers.js e pdf.js si trovano in `vendor/`) e servila con un server web locale (ad es. `python3 -m http.server 8080`, poi `http://localhost:8080/`). **Apertura diretta di `index.html` dal file system (`file://`):** l'interfaccia ora si avvia normalmente, ma il caricamento dei modelli è bloccato dal browser (moduli ES da `vendor/`, politica CORS); l'app mostra un messaggio chiaro con i passaggi per il server locale, invece di un'interfaccia inerte (verificato il 2026-10-11). Firefox e Safari possono avere restrizioni simili. Per il primo utilizzo di ogni modello serve internet; dopo, il modello è nella cache. KaTeX, Mermaid e Pyodide richiedono internet al primo utilizzo.

Vedi anche: [VENDOR-README.md](VENDOR-README.md) — Note sul vendoring (cosa è incluso in locale, come arrivare al 100 % offline; in rumeno).

## Licenza

Apache-2.0 — vedi il file LICENSE. L'intestazione di `index.html` diceva in precedenza anche «TRADE-FREE LICENSE v1.0» (a condizione che le opere derivate restino trade-free); è stata unificata (attualmente Apache-2.0), e lo spirito trade-free resta un invito, non una condizione legale. I componenti in `vendor/` restano sotto le proprie licenze (vedi «Componenti di terzi»).

## Audit

2026-10-11 (giro 2): licenza unificata nell'intestazione (attualmente Apache-2.0); badge riformulati; tema chiaro riparato (variabili `--sf`, `--sf2`, `--tx3` definite per `body.light-mode`: i pulsanti-suggerimento, `kbd` e le altre superfici non restano più scuri); il pannello «Parametri avanzati» (CSS rimasto in un blocco inutilizzato) ora si nasconde correttamente, con `aria-hidden` vero.

2026-10-10: verificato nel browser (0 errori JS al caricamento; al caricamento non parte alcuna richiesta di rete) e la CSP nella pagina. Aggiunti nomi accessibili, una nota sull'affidabilità dei modelli e le note sulle licenze sopra riportate.

## Cronologia / Changelog

### 120.2.13 — 2026-10-23

- Correzioni: una chiave `localStorage` corrotta (`templates`, `personas`, `expanders`) interrompeva l’intero modulo all’avvio; nomi/descrizioni delle personalità erano inseriti come HTML (ora testo); Markdown della chat: la matematica `$$…$$` mostrava «KD0» ed era alterata nei blocchi di codice, `_`/`*` nel codice inline e negli URL diventavano corsivo, un carattere NUL faceva fallire il caricamento di una conversazione; «$5 e $10» non è più trattato come matematica; le conversazioni salvate renderizzano KaTeX.

### 120.2.12 — 2026-10-23

- Archiviazione: le chiavi ora hanno il prefisso dell'app (`localmind.*`); i dati esistenti vengono migrati automaticamente all'avvio dalle vecchie chiavi (`lm_*`) e i vecchi backup `.fff.json` si importano ancora (fff-kit 1.2.0).

### 120.2.10 — 2026-10-22
Layout: la barra superiore non esce più dallo schermo tra 769 e 1500 px (l’ultimo pulsante era tagliato a 1366 px); campi di testo alti almeno 24 px; pulsanti lettura, stella, voce e risposte rapide da 44 px su puntatore grossolano. Nuovo audit a 360 e 1366 px: nessun bersaglio sotto 24 px né testo sotto 12 px.

### 120.2.9 — 2026-10-22
- Sicurezza: a runtime non si carica più alcun codice da una CDN. KaTeX 0.16.9 (JS, CSS, font woff2) e Mermaid 11.15.0 passano in `vendor/` (stessa origine, SRI), così come i loader di ONNX Runtime Web. Il `.wasm` di ONNX Runtime (23,5 MB, o 12,9 MB su Safari) e Pyodide 0.27.0 (`.wasm` 10,1 MB, stdlib, lock) restano fuori dal repository: vengono scaricati da URL immutabili fissati e verificati con SHA-256 prima dell'uso (altrimenti rifiutati; poi conservati in Cache Storage e riverificati a ogni lettura); `pyodide.js` e `pyodide.asm.js` si caricano con SRI.
- CSP: `cdn.jsdelivr.net` rimosso da `style-src`/`font-src`; `script-src` e `connect-src` elencano solo i file esatti. Circa 4 MB aggiunti al repository (vedi `NOTICE.md`). I modelli di Hugging Face restano non fissati (dati, non codice).

### 120.2.8 — 2026-10-22

fff-kit 1.1.4: aree tattili e testo minimo. Aree tattili/testo corretti nell’app.

### 120.2.7 — 2026-10-22
- Sicurezza: la ricerca globale e la ricerca nella conversazione non inseriscono più la query digitata né il testo dei messaggi come HTML (DOM-XSS latente); i risultati sono costruiti con nodi di testo.

### 120.2.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 a 600.000 iterazioni, protezione anti-clickjacking.

### 120.2.5 — 2026-10-22
- Le finestre native (confirm/prompt/alert) sono sostituite da finestre integrate e tradotte; mobile: barra superiore scorrevole (tutti i pulsanti raggiungibili), aree tattili ≥ 24 px, testo ≥ 12 px, l’introduzione non è più coperta dal pulsante di donazione; `sw.js` reale + manifest + icone (shell offline dopo la prima visita) al posto del service worker blob: non valido; su Chrome Android, opzione sperimentale «Prova comunque con Qwen2.5 0.5B (~300MB)» invece del blocco totale.

### 120.2.4 — 2026-10-22
- Il badge «nulla lascia il dispositivo» (testo e tooltip) e il pulsante «Copia cifrata» ora si ritraducono subito al cambio di lingua, senza ricaricare. Il prompt di sistema e i chip di esempio restano volutamente in rumeno.

### 120.2.3 — 2026-10-22
- il pannello delle scorciatoie da tastiera (titolo, aria-label e tutte le righe) e l’etichetta della barra laterale sono completamente localizzati nelle 8 lingue; il prompt di sistema predefinito resta in rumeno, volutamente.

### 120.1.1 — 2026-10-18
- La ricerca nei documenti allegati (RAG) normalizza il testo NFD→NFC e ignora i segni diacritici (ș/ş/s, ă/a; testo NFD di macOS), e le parole di 3 lettere (IMI, RAG) ora vengono considerate (soglia ≥3 invece di >3; «UE», di 2 lettere, resta sotto la soglia).

### 120.1.0 — 2026-10-14
- Esportazione anonima verificata (`FFF.pii`), ricerca in tutte le conversazioni (`FFF.search`), copia cifrata (`FFF.bundle`), indicatore «nulla esce», valutazione della qualità del modello locale con intervalli di confidenza; test in `tests/fff-r8.test.mjs`. Numerazione maggiore v120 mantenuta.

### 120.0.1 — 2026-10-12
- La versione e la data dell'ultimo aggiornamento sono mostrate nell'app (piè della barra laterale); versione 120.0.1 nel titolo, nelle esportazioni e nell'intestazione (numerazione maggiore v120 mantenuta).

### v120 — 11 ottobre 2026 (giro 7)
- Corretto: il pulsante delle preimpostazioni di stile (Chat, Scienza, Codice…) cambiava il prompt di sistema, ma non evidenziava più la preimpostazione attiva (il selettore cercava l'attributo `onclick`, rimosso nel passaggio al dispatcher delegato); ora usa `data-prompt`. Riprodotto e verificato nel browser.
- Versione v120 (titolo, esportazioni, intestazione); hash CSP dello script ricalcolato. `'unsafe-eval'` resta (esecuzione di codice JS e ONNX/WASM).

### v119 — 11 ottobre 2026 (giro 6)
- Sicurezza: tutti i ~300 gestori inline (`onclick=`, `oninput=` ecc.; 242 distinti) sono stati sostituiti con un unico dispatcher delegato (`data-on-*` + uno script classico separato, senza `eval`/`Function`; per il markup generato dinamicamente, gli argomenti passano tramite `data-args` JSON e può essere chiamato solo un elenco fisso di funzioni). La CSP ha ora `script-src` tramite hash SHA-256 (due script), senza `'unsafe-inline'`; `'unsafe-eval'` resta necessario per la funzione «Esegui» dei blocchi di codice JavaScript e `'wasm-unsafe-eval'` per ONNX Runtime.
- Verificata la parità di comportamento: su tutti i 253 elementi con gestori (242 gestori distinti) sono stati scatenati gli eventi originali e sono stati confrontati le chiamate, le modifiche di stile, il DOM e `defaultPrevented`, prima e dopo: 0 differenze.
- Corretto: otto funzioni usate dai gestori (`_highlightSearch`, `_seekTimelineDebounced`, `_checkPromptLength`, `_updateGhostText`, `_trackWPM`, `_checkExpander`, `_updateTypingTokens`, `_runGlobSearch`) erano definite solo nel modulo, quindi i gestori inline lanciavano `ReferenceError` (la ricerca con evidenziazione, il cursore di posizione nella conversazione, la ricerca globale e i controlli durante la digitazione non funzionavano); ora sono esposte su `window`.

### v118 — 11 ottobre 2026
- Corretto: su `file://` l'interfaccia non è più inerte (ReferenceError doLoad/setTemp/useChip): transformers.js si carica su richiesta (import dinamico), e «Încarcă Modelul» mostra un messaggio esplicativo.
- Corretto: il blocco di CSS e HTML per ~24 pannelli (cronologia conversazioni, QR, statistiche, analisi, flashcard, benchmark, ricerca globale, mappa ecc.), che era stato inserito per errore nel template `exportAsHTML()`, è ora in `<head>`/`<body>`; le loro funzioni non sono più inerti, e il campo del titolo della conversazione non compare più come un rettangolo bianco.
- Corretto: su mobile, l'area della chat non è più coperta dalla barra di stato (barra compatta su 3 righe, la schermata di benvenuto scorre invece di spingere il campo del messaggio); il banner «Installa» e la barra di riproduzione non sono più mostrati in permanenza.
- Corretto: una regola CSS corrotta, `<h1>` per il titolo dell'app, `<header>`/`<footer>` e un'etichetta per il campo dell'ID del modello; 0 violazioni axe-core a 1280 e 360 px.
- Invariato: i gestori `onclick` inline (≈300) e `eval`/`new Function` dell'esecuzione dei blocchi di codice restano (la CSP consente `'unsafe-inline'`); rimuoverli richiede un refactoring più ampio.

## Autore

Alexio — Alexandru-Ionuț Chiuță, contatto: alexio@trom.tf

## Riepilogo

LocalMind è un'interfaccia di chat nel browser per piccoli modelli linguistici (Qwen3, LFM2) eseguiti tramite transformers.js e WebGPU, con RAG su documenti locali, ramificazione delle conversazioni, esportazioni e un pannello di audit della rete. I modelli vengono scaricati una sola volta da huggingface.co; Pyodide e il `.wasm` di ONNX Runtime si caricano su richiesta da URL fissati di cdn.jsdelivr.net e sono verificati con SHA-256; transformers.js, pdf.js, KaTeX e Mermaid sono inclusi localmente. Impostazioni e chat risiedono in localStorage (chiavi `lm_`). L'interfaccia è in rumeno.
