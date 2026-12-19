# LocalMind

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · **Deutsch** · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Version:** 2.4.6 · **Zuletzt aktualisiert:** 2026-12-13

Oberflächensprachen: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Ein KI-Assistent, der im Browser läuft (transformers.js + WebGPU), ohne Konto und ohne API-Schlüssel.

**Online-App:** https://chiuta.github.io/LocalMind/

![Screenshot](screenshot.de.png)

## Was es ist

LocalMind (v120 im Seitentitel) ist eine Chat-Oberfläche für Sprachmodelle, die lokal im Browser laufen, über transformers.js v4.2.0 (WebGPU, mit CPU/WASM-Alternative, wo nötig). Du wählst ein Modell, drückst „Încarcă Modelul“ (Modell laden), und das Modell wird einmalig von Hugging Face heruntergeladen und bleibt im Cache des Browsers. Die Oberfläche ist auf Rumänisch, und die App zeigt die Abzeichen „FĂRĂ TELEMETRIE“ (OHNE TELEMETRIE) und „FĂRĂ CONT“ (OHNE KONTO) an (in früheren Versionen: „ZERO TELEMETRY“ / „NO ACCOUNT“; präziser umformuliert — siehe „Haftungsausschluss“).

## Funktionen

- **Personal memory (121):** under 🗂 Conversations → 🧠 Memory, conversations saved on the device are indexed locally (word tf-idf + fragment matching, diacritic-tolerant), searchable and, optionally (off by default), added as context (max 3 snippets, 1200 characters, marked "not instructions") to the system prompt. It can be exported (JSON), a single conversation can be forgotten, or all memory deleted. Search does NOT use an embeddings model: it is approximate and can miss synonyms.
- Voreingestellte Modelle: Qwen3 0.6B, LFM2 1.2B, Qwen3 1.7B, Qwen3 4B (in der Oberfläche angezeigte Größen: ~550 MB, ~700 MB, ~1,3 GB, ~2,5 GB), dazu „Descoperă modele ONNX“ (ONNX-Modelle entdecken; Suche im Hugging-Face-Katalog) und eine kuratierte Sammlung.
- Chat mit Streaming, Konversationsverlauf, Zweige/Snapshots, Zusammenführen zweier Zweige, Vergleich zweier Modelle, Lesezeichen, Suche in der Konversation.
- Voreinstellungen für Stil und System-Prompt (Chat, Wissenschaft, Code, Kreativ, Rumänisch, Mathe, Übersetzung, Zusammenfassung, Sokratisch usw.), Parameter (temperature, Top-P, Wiederholungsstrafe, max tokens), Variablen `{{date}}`, `{{time}}`, `{{model}}`, `{{name}}`.
- Dokumente (RAG): Hochladen von TXT / MD / CSV / PDF (lokales pdf.js).
- Persistenter Speicher, tägliches Token-Budget, Prompt-Bibliothek (JSON-Export/-Import), Timer (Pomodoro, Deep, Sprint), Fokusmodus.
- Visualisierung der Konversation (Mindmap, Diagramm), Export als TXT / MD / JSON / JSONL / PDF / HTML, Export nach Obsidian, Logseq, Notion, anonyme Variante.
- Rendering von Markdown, KaTeX und Mermaid (bei Bedarf geladen), Ausführung von Python-Code über Pyodide (bei Bedarf geladen).
- Spracheingabe und Vorlesen (Browser-APIs, wo vorhanden), Tastatur mit Kürzeln.
- „Audit Rețea“ (Netzwerk-Audit): ein Panel, das die während der Inferenz gestellten Netzwerkanfragen zählt.
- Designs (hell/dunkel, nächtlich), einfacher Modus, Barrierefreiheit (Textgröße, Legasthenie).

## Neue Funktionen (120.1.0)

- **🛡 Geprüft anonym (.txt):** Vor dem Export einer Konversation scannt die App sie lokal (`FFF.pii`) und zeigt dir, was sie gefunden hat; du kannst die angekreuzten Elemente maskieren oder unverändert exportieren. Findet sie nichts, sagt sie ausdrücklich, dass die Erkennung heuristisch ist und etwas übersehen kann.
- **🔎 Alles durchsuchen:** lokale Suche (BM25, diakritische Zeichen, ähnliche Formen; `FFF.search`) in allen auf diesem Gerät gespeicherten Konversationen, mit hervorgehobenen Ausschnitten, Öffnen einer Konversation und deren Löschen. Es wird nichts gesendet.
- **🔐 Verschlüsselte Kopie:** öffnet das Transparenzlabel für den `.fff.json`-Export/-Import mit Passwort (AES-GCM, PBKDF2) und das Löschen der App-Daten.
- **Anzeige „🔒 Nichts verlässt das Gerät“:** stützt sich auf das Netzwerkprotokoll der App (das vorhandene Audit) und wird zu „⚠ N Anfragen an andere Hosts“, wenn eine Anfrage außerhalb von `huggingface.co` / `cdn.jsdelivr.net` auftaucht. Grenze: Sie sieht nur die über das `fetch` der Seite gestellten Anfragen, nicht den gesamten Verkehr des Browsers; prüfe auch im Netzwerk-Tab.
- **🧪 Qualitätsbewertung (ehrlich):** führt das **tatsächlich geladene Modell** an 8 kleinen Aufgaben mit automatisch überprüfbarer Antwort aus (Arithmetik, gültiges JSON, genau drei Wörter, Extraktion, Sprache, exaktes Kopieren, Deduktion, Enthaltung), mit deterministischer Dekodierung. Sie zeigt den Score mit einem **95-%-Wilson-Intervall**, die Zeit bis zum ersten Token und die Geschwindigkeit (auf deinem Gerät gemessene Mediane), Details pro Aufgabe, JSON-Export. Überlappen sich die Intervalle zweier Modelle, sagt die App, dass sich nicht entscheiden lässt, welches besser ist. Sie simuliert nichts: Ohne geladenes Modell ist die Schaltfläche deaktiviert.

### Grenzen
- 8 Aufgaben sind ein grobes Signal, keine allgemeine Rangliste der Modelle; die Aufgaben sind auf Rumänisch, und kleine Modelle können am Format scheitern, nicht am „Verstehen“.
- Die Geschwindigkeit hängt vom Gerät, von WebGPU/WASM, von der Temperatur und von anderen geöffneten Tabs ab.
- Die Erkennung personenbezogener Daten ist heuristisch.

**FFF-Kit.** Aus dem `fff-kit` (in `index.html` eingefügt, ohne Netzwerk) werden die Module `core, label, bundle, pii, search` verwendet: Transparenzlabel (Version in der Fußzeile drücken), `.fff.json`-Export/-Import/-Löschung mit optionaler AES-GCM- + PBKDF2-Verschlüsselung, lokale Erkennung personenbezogener Daten und lokale BM25-Suche. Die CSP-Richtlinie wurde gegenüber der vorherigen Version **nicht geändert**, abgesehen von den `sha256`-Hashes der Inline-Skripte (die neuen Stile stehen in `<style>`, abgedeckt durch das bereits vorhandene `style-src 'unsafe-inline'`; es wurde kein neuer Host hinzugefügt). Die Übersetzungen der neuen Texte in fr/it/es/pt/hu/de sind automatisch erstellt und **nicht von Muttersprachlern geprüft**. Die Erkennung personenbezogener Daten ist heuristisch: Sie kann etwas übersehen oder fälschlich melden; sie ersetzt nicht deine eigene Prüfung.

## Anleitung

1. Öffne die Seite in einem Browser mit WebGPU (die App erkennt das Gerät in der Kopfzeile).
2. Wähle ein Modell aus der Liste „Model“ (zum Beispiel Qwen3 0.6B für einen schnellen Start) und drücke „⬇ Încarcă Modelul“. Beim ersten Laden wird das Modell von huggingface.co heruntergeladen.
3. Schreibe in das Nachrichtenfeld und sende mit `Enter` (`Shift+Enter` für einen Zeilenumbruch). `Escape` stoppt die Generierung.
4. Passe die Stilvoreinstellung, den System-Prompt und die Parameter im Seitenpanel an.
5. Ziehe für Dokumente eine Datei in den Bereich „Documente (RAG)“ oder klicke darauf; aktiviere „RAG activ“.
6. Speichere und exportiere die Konversation über die Export-Schaltflächen (oder `Strg+Umschalt+S`, `Strg+Umschalt+X`, `Strg+Umschalt+J`).
7. Nützliche Kürzel: `?` Kürzelfenster, `Alt+M` Menü, `Alt+S` einfacher Modus, `Alt+N` Nachtmodus, `Alt+L` helles Design, `Alt+V` Spracheingabe, `Alt+C` neue Konversation, `Alt+H` Verlauf, `Alt+D` Statistiken, `Strg+F` Suche, `Strg+B` Sprung zum Lesezeichen, `Alt+1–5` schneller Modellwechsel.
8. Öffne „Audit Rețea“, um die Netzwerkanfragen während der Generierung zu sehen.

## Datenschutz und Netzwerk

- **Lokaler Speicher:** `localStorage` (Schlüssel mit dem Präfix `localmind.`: Einstellungen, gespeicherte Konversationen, Prompt-Bibliothek, Speicher, Budget, Benchmarks usw.) und Cache Storage (von transformers.js heruntergeladene Modelle und die geprüften Pyodide-/ONNX-Runtime-Binärdateien und ein kleiner Service Worker für die App-Dateien). Der Text der Konversationen wird von der App nirgendwohin gesendet.
- **Netzwerk (Drittanbieter-Hosts):**
  - `huggingface.co` (und `*.huggingface.co`, `hf.co`): Herunterladen der ONNX-Modelle und Suche im Katalog, nur wenn du ein Modell lädst oder nach Modellen suchst.
  - `cdn.jsdelivr.net`: nur die Pyodide-0.27.0-Binärdateien (`.wasm`, `python_stdlib.zip`, Lock-Datei; die beiden Skripte werden mit SRI geladen) und das `.wasm` von ONNX Runtime Web (feste npm-Version), nur bei Bedarf geladen (Ausführung von Python-Code, Laden eines Modells). Jede Datei wird vor der Nutzung per SHA-256 geprüft und sonst abgelehnt; die CSP der Seite erlaubt genau diese URLs.
  - transformers.js, pdf.js, KaTeX 0.16.47, Mermaid 11.15.0, qrcode.js und die Loader von ONNX Runtime Web sind lokal im Ordner `vendor/` des Repositorys enthalten (von derselben Origin geladen; KaTeX und Mermaid mit SRI).
- Die App erklärt „null Netzwerkanfragen bei der Inferenz“: Nach dem Laden des Modells läuft die Generierung lokal.

## Sicherheit: Content-Security-Policy (CSP)

Die Seite deklariert ihre CSP in einem `<meta>`-Tag. `script-src` erlaubt die eigenen Dateien der Seite (`'self'`), die SHA-256-Hashes der Inline-Skripte und die beiden Pyodide-Skripte per exakter URL (mit SRI geladen); es gibt kein `'unsafe-inline'` für Skripte, und `connect-src` listet exakte Dateien und Hosts auf (siehe „Datenschutz und Netzwerk“). Zwei besondere Schlüsselwörter bleiben absichtlich in `script-src`:

- `'wasm-unsafe-eval'`: erlaubt nur das Kompilieren von WebAssembly (ONNX Runtime Web, Pyodide); es erlaubt kein `eval()`.
- `'unsafe-eval'` (als Ausnahme `script-unsafe-eval` in `fff.config.json` deklariert). Es wird an drei Stellen gebraucht, alle im Browser geprüft:
  1. die Schaltfläche **▶ Run** der JavaScript-Codeblöcke: Der Code läuft mit `eval()` in einem `Worker`, der aus einer `blob:`-URL erzeugt wird (Netzwerk- und Speicher-APIs werden vorher aus dem Worker entfernt). Ein `blob:`-Worker erbt die CSP der Seite; ohne das Schlüsselwort bricht die Ausführung mit „Evaluating a string as JavaScript violates the following Content Security Policy directive…“ ab;
  2. **ONNX Runtime Web auf dem WebNN-Pfad**: Die App versucht zuerst WebNN, wenn der Browser es bereitstellt (`navigator.ml`), und der Emscripten-Code (embind) von ONNX Runtime baut seine Methodenaufrufer mit `new Function`. Ohne das Schlüsselwort schlägt das Laden eines Modells auf WebNN mit derselben Meldung fehl, und der Rückfall auf WebGPU/CPU erholt sich im selben Seitenaufruf nicht;
  3. Python-Code, der über das `js`-Modul von Pyodide `js.eval(...)` oder `js.Function(...)` aufruft.

**Geprüft am 2026-12-19** in Chrome 158 (Linux, headless, Seite von localhost ausgeliefert): die unveränderte Seite im Vergleich zu einer Kopie, deren CSP kein `'unsafe-eval'` enthält, mit Überwachung von `securitypolicyviolation`, Konsolenfehlern und Seitenfehlern. Folgendes braucht das Schlüsselwort **nicht** (identische Ergebnisse, keine Verletzung): Pyodide 0.27.0 (Start, Ausführung von Python, 47 importierte Module der Standardbibliothek, JS-Interoperabilität), transformers.js + ONNX Runtime Web auf CPU/WASM (SmolLM2-135M-Instruct geladen und im Chat benutzt: identische Ausgabe), das Erzeugen der WebGPU-Sitzung, pdf.js (Textextraktion aus einer PDF), Mermaid, KaTeX, QR, die 16 Exportfunktionen, die Einstellungspanels, die `.fff.json`-Kopie, die Modellsuche und der Service Worker. **Nicht abgedeckt:** WebGPU-Inferenz und WebNN auf echter Hardware (die Test-GPU ist SwiftShader: Die Inferenz scheitert in beiden Varianten mit einem GPU-Fehler), Firefox und Safari, große Modelle, Sprachdiktat.

Um `'unsafe-eval'` später zu entfernen, muss der JavaScript-Ausführer in ein eigenes, abgeschottetes Dokument umziehen (ein `<iframe sandbox="allow-scripts">`, aus einer eigenen Datei mit eigener CSP geladen; ein `blob:`- oder `srcdoc`-Dokument erbt immer die CSP der Seite), und das WebNN-Gerät muss aus der automatischen Auswahl genommen werden.

## Haftungsausschluss

Die Antworten kleiner Modelle können falsch, unvollständig oder erfunden sein („Halluzinationen“); überprüfe sie. Die App bietet keine medizinische, rechtliche oder finanzielle Beratung. Die Abzeichen „FĂRĂ TELEMETRIE“ / „FĂRĂ CONT“ (der Tooltip des Abzeichens sagt dasselbe) beziehen sich darauf, dass die App weder Konversationen noch Nutzungsdaten an einen Server des Autors sendet; die Seite kontaktiert jedoch huggingface.co (Modell-Download, Suche) und cdn.jsdelivr.net (Pyodide, ONNX Runtime), wie oben beschrieben.

## Komponenten von Drittanbietern

Der Ordner `vendor/` enthält Kopien von Bibliotheken mit eigenen Lizenzen: pdf.js (Mozilla, Apache-2.0 — der Hinweis steht im Dateiheader), transformers.js 4.2.0 (Hugging Face, Apache-2.0 laut Upstream-Projekt; die minifizierte Datei enthält den Hinweis nicht) und `qrcode.min.js` (qrcodejs, MIT laut Upstream-Projekt; zur Erzeugung von QR-Codes verwendet). Die Apache-2.0-Lizenz gilt für den Code des Autors, nicht für die Komponenten von Drittanbietern. Die von Hugging Face heruntergeladenen Modelle haben ihre eigenen Lizenzen (z. B. Qwen3 unter Apache-2.0, LFM2 unter der Liquid-AI-Lizenz). Ebenfalls in `vendor/` (siehe `NOTICE.md`): KaTeX 0.16.47 (MIT), Mermaid 11.15.0 (MIT) und die Loader von ONNX Runtime Web (MIT). Pyodide 0.27.0 (MPL-2.0) und die `.wasm`-Dateien von ONNX Runtime liegen nicht im Repository: Sie werden von festen URLs geladen und per SHA-256 geprüft.

## Lokal / offline ausführen

Lade das gesamte Verzeichnis herunter (nicht nur `index.html`, da die Skripte von transformers.js und pdf.js in `vendor/` liegen) und stelle es mit einem lokalen Webserver bereit (z. B. `python3 -m http.server 8080`, dann `http://localhost:8080/`). **Direktes Öffnen von `index.html` aus dem Dateisystem (`file://`):** Die Oberfläche startet jetzt normal, aber das Laden der Modelle wird vom Browser blockiert (ES-Module aus `vendor/`, CORS-Richtlinie); die App zeigt eine klare Meldung mit den Schritten für den lokalen Server, statt einer toten Oberfläche (geprüft am 2026-10-11). Firefox und Safari können ähnliche Einschränkungen haben. Beim ersten Gebrauch jedes Modells ist Internet nötig; danach liegt das Modell im Cache. KaTeX, Mermaid und Pyodide benötigen beim ersten Gebrauch Internet.

Siehe auch: [VENDOR-README.md](VENDOR-README.md) — Hinweise zum Vendoring (was lokal enthalten ist, wie man vollständig offline arbeitet; auf Rumänisch).

## Lizenz

Apache-2.0 — siehe die Datei LICENSE. Der Header von `index.html` nannte früher auch „TRADE-FREE LICENSE v1.0“ (unter der Bedingung, dass Ableitungen trade-free bleiben); das wurde vereinheitlicht (derzeit Apache-2.0), und der Trade-free-Geist bleibt eine Einladung, keine rechtliche Bedingung. Die Komponenten in `vendor/` bleiben unter ihren eigenen Lizenzen (siehe „Komponenten von Drittanbietern“).

## Audit

2026-10-11 (Runde 2): Lizenz im Header vereinheitlicht (derzeit Apache-2.0); Abzeichen umformuliert; helles Design repariert (Variablen `--sf`, `--sf2`, `--tx3` für `body.light-mode` definiert: die Vorschlagsschaltflächen, `kbd` und die übrigen Flächen bleiben nicht mehr dunkel); das Panel „Erweiterte Parameter“ (CSS in einem ungenutzten Block geblieben) wird jetzt korrekt ausgeblendet, mit wahrem `aria-hidden`.

2026-10-10: im Browser geprüft (0 JS-Fehler beim Laden; beim Laden gehen keine Netzwerkanfragen hinaus) sowie die CSP der Seite. Zugängliche Namen, ein Hinweis zur Zuverlässigkeit der Modelle und die obigen Lizenzhinweise hinzugefügt.

## Verlauf / Changelog

### 120.2.13 — 2026-10-23

- Korrekturen: Ein beschädigter `localStorage`-Schlüssel (`templates`, `personas`, `expanders`) brach beim Start das ganze Modul ab; Namen/Beschreibungen von Personas wurden als HTML eingefügt (jetzt Text); Chat-Markdown: `$$…$$`-Formeln zeigten „KD0“ und wurden in Codeblöcken verfälscht, `_`/`*` in Inline-Code und URLs wurden kursiv, ein NUL-Zeichen ließ das Laden einer Unterhaltung scheitern; „$5 und $10“ gilt nicht mehr als Formel; gespeicherte Unterhaltungen rendern KaTeX.

### 120.2.12 — 2026-10-23

- Speicher: Die Schlüssel tragen jetzt das App-Präfix (`localmind.*`); vorhandene Daten werden beim Start automatisch von den alten Schlüsseln (`lm_*`) übernommen, und ältere `.fff.json`-Sicherungen lassen sich weiterhin importieren (fff-kit 1.2.0).

### 120.2.10 — 2026-10-22
Layout: die obere Leiste läuft zwischen 769 und 1500 px nicht mehr über (die letzte Schaltfläche war bei 1366 px abgeschnitten); Textfelder mindestens 24 px hoch; Vorlese-, Stern-, Sprach- und Schnellantwort-Schaltflächen 44 px bei grobem Zeiger. Erneute Prüfung bei 360 und 1366 px: kein Ziel unter 24 px und kein Text unter 12 px.

### 120.2.9 — 2026-10-22
- Sicherheit: Zur Laufzeit wird kein Code mehr von einem CDN geladen. KaTeX 0.16.9 (JS, CSS, woff2-Schriften) und Mermaid 11.15.0 liegen jetzt in `vendor/` (gleiche Origin, SRI), ebenso die Loader von ONNX Runtime Web. Das `.wasm` von ONNX Runtime (23,5 MB, auf Safari 12,9 MB) und Pyodide 0.27.0 (`.wasm` 10,1 MB, Stdlib, Lock) bleiben außerhalb des Repositorys: Sie werden von festen, unveränderlichen URLs geladen und vor der Nutzung per SHA-256 geprüft (sonst abgelehnt; danach in Cache Storage gehalten und bei jedem Lesen erneut geprüft); `pyodide.js` und `pyodide.asm.js` laden mit SRI.
- CSP: `cdn.jsdelivr.net` aus `style-src`/`font-src` entfernt; `script-src` und `connect-src` nennen nur die exakten Dateien. Rund 4 MB zum Repository hinzugefügt (siehe `NOTICE.md`). Modelle von Hugging Face bleiben ungepinnt (Daten, kein Code).

### 120.2.8 — 2026-10-22

fff-kit 1.1.4: Touch-Ziele und Mindestschriftgröße. Touch-Ziele/Text in der App korrigiert.

### 120.2.7 — 2026-10-22
- Sicherheit: Die globale Suche und die Suche in der Unterhaltung fügen die eingegebene Anfrage und den Nachrichtentext nicht mehr als HTML ein (latentes DOM-XSS); die Ergebnisse werden aus Textknoten aufgebaut.

### 120.2.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 mit 600.000 Iterationen, Schutz vor Clickjacking.

### 120.2.5 — 2026-10-22
- Native Dialoge (confirm/prompt/alert) durch übersetzte Dialoge in der Seite ersetzt; mobil: scrollbare obere Leiste (alle Schaltflächen erreichbar), Touch-Ziele ≥ 24 px, Text ≥ 12 px, die Einführung wird nicht mehr vom Spenden-Button verdeckt; echte `sw.js` + Manifest + Icons (Offline-Hülle nach dem ersten Besuch) statt des ungültigen blob:-Service-Workers; unter Chrome Android eine experimentelle Option „Trotzdem mit Qwen2.5 0.5B (~300MB) versuchen“ statt einer vollständigen Sperre.

### 120.2.4 — 2026-10-22
- Das Abzeichen „nichts verlässt das Gerät“ (Text und Tooltip) und die Schaltfläche „Verschlüsselte Kopie“ werden beim Sprachwechsel jetzt sofort neu übersetzt, ohne Neuladen. Der System-Prompt und die Beispiel-Chips bleiben absichtlich rumänisch.

### 120.2.3 — 2026-10-22
- Das Panel der Tastenkürzel (Titel, aria-label und alle Zeilen) sowie die Beschriftung der Seitenleiste sind in allen 8 Sprachen vollständig lokalisiert; der Standard-System-Prompt bleibt absichtlich rumänisch.

### 120.1.1 — 2026-10-18
- Die Suche in den angehängten Dokumenten (RAG) normalisiert den Text NFD→NFC und ignoriert diakritische Zeichen (ș/ş/s, ă/a; NFD-Text von macOS), und Wörter mit 3 Buchstaben (IMI, RAG) zählen jetzt (Schwelle ≥3 statt >3; „UE“ mit 2 Buchstaben bleibt unter der Schwelle).

### 120.1.0 — 2026-10-14
- Geprüfter anonymer Export (`FFF.pii`), Suche in allen Konversationen (`FFF.search`), verschlüsselte Kopie (`FFF.bundle`), Anzeige „nichts verlässt das Gerät“, Qualitätsbewertung des lokalen Modells mit Konfidenzintervallen; Tests in `tests/fff-r8.test.mjs`. Hauptnummerierung v120 beibehalten.

### 120.0.1 — 2026-10-12
- Die Version und das Datum der letzten Aktualisierung werden in der App angezeigt (Fußzeile der Seitenleiste); Version 120.0.1 in Titel, Exporten und Header (Hauptnummerierung v120 beibehalten).

### v120 — 11. Oktober 2026 (Runde 7)
- Behoben: Die Schaltfläche der Stilvoreinstellungen (Chat, Wissenschaft, Code …) änderte den System-Prompt, hob aber die aktive Voreinstellung nicht mehr hervor (der Selektor suchte das Attribut `onclick`, das beim Wechsel zum delegierten Dispatcher entfernt wurde); sie verwendet jetzt `data-prompt`. Im Browser reproduziert und geprüft.
- Version v120 (Titel, Exporte, Header); CSP-Hash des Skripts neu berechnet. `'unsafe-eval'` bleibt (Ausführung von JS-Code und ONNX/WASM).

### v119 — 11. Oktober 2026 (Runde 6)
- Sicherheit: Alle ~300 Inline-Handler (`onclick=`, `oninput=` usw.; 242 verschiedene) wurden durch einen einzigen delegierten Dispatcher ersetzt (`data-on-*` + ein separates klassisches Skript, ohne `eval`/`Function`; bei dynamisch erzeugtem Markup laufen die Argumente über JSON-`data-args`, und nur eine feste Liste von Funktionen kann aufgerufen werden). Die CSP hat jetzt `script-src` per SHA-256-Hash (zwei Skripte), ohne `'unsafe-inline'`; `'unsafe-eval'` bleibt für die Funktion „Ausführen“ der JavaScript-Codeblöcke nötig und `'wasm-unsafe-eval'` für ONNX Runtime.
- Verhaltensparität geprüft: An allen 253 Elementen mit Handlern (242 verschiedene Handler) wurden die ursprünglichen Ereignisse ausgelöst und die Aufrufe, Stiländerungen, das DOM und `defaultPrevented` vorher und nachher verglichen: 0 Unterschiede.
- Behoben: Acht von Handlern verwendete Funktionen (`_highlightSearch`, `_seekTimelineDebounced`, `_checkPromptLength`, `_updateGhostText`, `_trackWPM`, `_checkExpander`, `_updateTypingTokens`, `_runGlobSearch`) waren nur im Modul definiert, sodass die Inline-Handler `ReferenceError` auslösten (die Suche mit Hervorhebung, der Positionsregler in der Konversation, die globale Suche und die Prüfungen beim Tippen liefen nicht); sie sind jetzt auf `window` verfügbar.

### v118 — 11. Oktober 2026
- Behoben: Auf `file://` ist die Oberfläche nicht mehr tot (ReferenceError doLoad/setTemp/useChip): transformers.js wird bei Bedarf geladen (dynamischer Import), und „Încarcă Modelul“ zeigt eine erklärende Meldung an.
- Behoben: Der CSS- und HTML-Block für ~24 Panels (Konversationsverlauf, QR, Statistiken, Analysen, Lernkarten, Benchmark, globale Suche, Karte usw.), der versehentlich in die Vorlage `exportAsHTML()` eingefügt worden war, steht jetzt in `<head>`/`<body>`; ihre Funktionen sind nicht mehr tot, und das Titelfeld der Konversation erscheint nicht mehr als weißes Rechteck.
- Behoben: Auf dem Smartphone wird der Chatbereich nicht mehr von der Statusleiste verdeckt (kompakte Leiste in 3 Zeilen, der Willkommensbildschirm scrollt, statt das Nachrichtenfeld zu verdrängen); das Banner „Installieren“ und die Wiedergabeleiste werden nicht mehr dauerhaft angezeigt.
- Behoben: eine beschädigte CSS-Regel, `<h1>` für den App-Titel, `<header>`/`<footer>` und eine Beschriftung für das Feld der Modell-ID; 0 axe-core-Verstöße bei 1280 und 360 px.
- Unverändert: Die Inline-`onclick`-Handler (≈300) und `eval`/`new Function` aus der Ausführung von Codeblöcken bleiben (die CSP erlaubt `'unsafe-inline'`); ihre Entfernung erfordert eine umfassendere Umstrukturierung.

## Autor

Alexio — Alexandru-Ionuț Chiuță, Kontakt: alexio@trom.tf

## Zusammenfassung

LocalMind ist eine browserbasierte Chat-Oberfläche für kleine Sprachmodelle (Qwen3, LFM2), die über transformers.js und WebGPU laufen, mit RAG über lokale Dokumente, Gesprächsverzweigung, Exporten und einem Netzwerk-Audit-Panel. Die Modelle werden einmalig von huggingface.co heruntergeladen; Pyodide und das `.wasm` von ONNX Runtime werden bei Bedarf von festen cdn.jsdelivr.net-URLs geladen und per SHA-256 geprüft; transformers.js, pdf.js, KaTeX und Mermaid sind lokal eingebunden. Einstellungen und Chats liegen in localStorage (`lm_`-Schlüssel). Die Oberfläche ist auf Rumänisch.
