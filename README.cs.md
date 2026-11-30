# LocalMind

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.4.4 · **Naposledy aktualizováno:** 22. 11. 2026

**Poznámka k verzování:** od verze 2.0.0 aplikace používá SemVer. Předchozí číslo bylo **v121** (řada 120.x/121.0.0); „previous: v121“ je zaznamenáno v souboru [CHANGELOG.md](CHANGELOG.md). Starší oddíly historie níže si ponechávají stará čísla.

**Novinka ve verzi 2.2.0:** po načtení modelu aplikace zobrazí **velikost naměřenou při vašem vlastním stahování** (součet celkových velikostí souborů hlášených knihovnou transformers.js, uložený lokálně); velikosti v seznamech níže zůstávají neověřenými odhady.

**Stav:** funkční. Upozornění na WebGPU/CPU a poznámky o velikostech jsou nové; **velikosti stahování jsou odhady, „k ověření“** (viz tabulku).

**Offline:** částečně. Aplikace a její knihovny (`vendor/`) běží lokálně; model se jednou stáhne z huggingface.co a poté probíhá generování lokálně. První načtení modelu, ONNX Runtime `.wasm` a Pyodide (pokud se používá) vyžadují síť; při otevření z `file://` se modely nenačtou (použijte lokální server).

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

AI asistent, který běží v prohlížeči (transformers.js + WebGPU), bez účtu a bez API klíče.

**Živá aplikace:** https://chiuta.github.io/LocalMind/

![Snímek obrazovky](screenshot.en.png)

## Co to je

LocalMind (verze v titulku a v zápatí: 2.1.0) je chatové rozhraní s jazykovými modely, které běží lokálně v prohlížeči prostřednictvím transformers.js v4.2.0 (WebGPU, s náhradním režimem CPU/WASM, kde je to možné). Vyberete model, stisknete „Încarcă Modelul“ (Načíst model) a model se jednou stáhne z Hugging Face a zůstane v mezipaměti prohlížeče. Rozhraní je v rumunštině a aplikace zobrazuje odznaky „FĂRĂ TELEMETRIE“ (BEZ TELEMETRIE) a „FĂRĂ CONT“ (BEZ ÚČTU) (v dřívějších verzích: „ZERO TELEMETRY“ / „NO ACCOUNT“; přeformulováno pro přesnost — viz „Upozornění“).

## Funkce

- **Osobní paměť (121):** v 🗂 Konverzace → 🧠 Paměť se konverzace uložené v zařízení lokálně indexují (slovní tf-idf + porovnávání fragmentů, tolerantní k diakritice), lze v nich vyhledávat a volitelně (ve výchozím stavu vypnuto) se přidávají jako kontext (max. 3 úryvky, 1200 znaků, označené „not instructions“, tedy „nejsou pokyny“) do systémového promptu. Lze ji exportovat (JSON), jednotlivou konverzaci lze zapomenout nebo smazat celou paměť. Vyhledávání NEPOUŽÍVÁ model embeddingů: je přibližné a může minout synonyma.
- Přednastavené modely: Qwen3 0.6B, LFM2 1.2B, Qwen3 1.7B, Qwen3 4B (velikosti zobrazené v rozhraní: ~550 MB, ~700 MB, ~1,3 GB, ~2,5 GB), dále „Descoperă modele ONNX“ (Objevit modely ONNX; vyhledávání v katalogu Hugging Face) a kurátorská kolekce.
- Chat se streamováním, historie konverzací, větve/snímky, slučování dvou větví, porovnání dvou modelů, záložky, vyhledávání v konverzaci.
- Přednastavení stylu a systémového promptu (Chat, Věda, Kód, Kreativní, Rumunština, Matematika, Překlad, Shrnutí, Sokratovský atd.), parametry (teplota, Top-P, penalizace opakování, max. počet tokenů), proměnné `{{date}}`, `{{time}}`, `{{model}}`, `{{name}}`.
- Dokumenty (RAG): nahrávání TXT / MD / CSV / PDF (lokální pdf.js).
- Trvalá paměť, denní rozpočet tokenů, knihovna promptů (export/import JSON), časovače (Pomodoro, Deep, Sprint), režim soustředění.
- Vizualizace konverzace (myšlenková mapa, diagram), export do TXT / MD / JSON / JSONL / PDF / HTML, export do Obsidianu, Logseq, Notion, anonymní varianta.
- Vykreslování Markdownu, KaTeX a Mermaid (načítá se na vyžádání), spouštění kódu Python prostřednictvím Pyodide (načítá se na vyžádání).
- Hlasové diktování a převod textu na řeč (API prohlížeče, pokud jsou dostupná), klávesnice se zkratkami.
- „Audit Rețea“ (Síťový audit): panel, který počítá síťové požadavky provedené během inference.
- Motivy (světlý/tmavý, noční), Jednoduchý režim, přístupnost (velikost textu, dyslexie).

## Který model, kolik se stáhne a co se děje bez WebGPU

Zjištěno z kódu `index.html` (v tomto přezkumu neměřeno: servery Hugging Face nebyly z prostředí přezkumu dostupné, takže **žádná níže uvedená velikost nebyla ověřena** a všechny jsou označeny „k ověření“).

- **Engine:** transformers.js 4.2.0 (přibalený v `vendor/`), `pipeline('text-generation', model, {device, dtype: 'q4f16'})`: kvantizované váhy `model_q4f16.onnx` z repozitářů `onnx-community` se při prvním načtení modelu stahují z `huggingface.co` a uchovávají se v mezipaměti prohlížeče (Cache Storage). Tlačítko 🗑 na kartě modelu vymaže mezipaměť daného modelu. **Předvybraný model je Qwen3 4B** (největší ze čtyř).
- **Přednastavené modely:**

| Model (Hugging Face id) | Velikost na kartě modelu | Velikost v „Discover ONNX models“ | Bez WebGPU (podle kódu) |
|---|---|---|---|
| Qwen3 0.6B (`onnx-community/Qwen3-0.6B-ONNX`) | ~550 MB | ~350 MB | běží na CPU/WASM |
| LFM2 1.2B (`onnx-community/LFM2-1.2B-ONNX`) | ~700 MB | ~750 MB | **neběží** (označeno `gpuOnly`: vyžaduje WebGPU); aplikace před načtením upozorní |
| Qwen3 1.7B (`onnx-community/Qwen3-1.7B-ONNX`) | ~1,3 GB | ~1,1 GB | běží na CPU/WASM |
| Qwen3 4B (`onnx-community/Qwen3-4B-ONNX`) | ~2,5 GB | ~2,5 GB | v Discover uvedeno jako „needs GPU“; pro CPU/WASM může být příliš velký |

  Dva sloupce s velikostmi se u tří modelů **neshodují** (text karty a seznam Discover byly psány odděleně): **skutečná velikost je k ověření**; během stahování ukazuje ukazatel průběhu skutečné bajty. Seznam Discover nabízí také Llama 3.2 1B (~700 MB), Llama 3.2 3B (~2,0 GB), Qwen2.5 1.5B (~900 MB), Qwen2.5 0.5B (~300 MB), se stejnou výhradou.
- **Volba zařízení** (`detectDevice`): Chrome na Androidu je **blokován** (aplikace vysvětlí, že limit paměti na kartu je příliš nízký, a doporučí Samsung Internet nebo Firefox); ostatní prohlížeče na Androidu jsou **vynuceny na CPU/WASM**; iOS starší než 18 je vynuceno na CPU/WASM; jinde se nejprve zkouší WebNN, poté WebGPU (musí být nalezen adaptér), jinak **CPU/WASM**. Pokud načtení selže, aplikace to zkouší znovu řetězcem WebNN → WebGPU → WASM.
- **Bez WebGPU (novinka ve verzi 2.1.0):** pod tlačítkem „Load the Model“ se objeví upozornění: říká, že WebGPU není dostupné, **proč** (chybí `navigator.gpu`, žádný kompatibilní grafický adaptér, nezabezpečený kontext, politika Androidu nebo iOS<18, nebo zablokovaný případ Chrome na Androidu), že modely běží na CPU (pomaleji), že LFM2 1.2B nelze spustit, že doporučený začátek je Qwen3 0.6B a že Qwen3 4B může být příliš velký (ověřte na svém zařízení). Upozornění zmizí, jakmile je WebGPU/WebNN dostupné. Stejné texty existují v 8 jazycích rozhraní (překlady nebyly ověřeny rodilými mluvčími). Cesta CPU/WASM je popsána kódem a zde **nebyla změřena výkonnostním testem**.
- Poznámka pod tlačítkem také uvádí, že velikosti jsou odhady, že soubory jsou ve formátu q4f16 a jednorázově pocházejí z huggingface.co.
- Testy: `node tests/webgpu-note.test.mjs` simuluje přítomnost/nepřítomnost `navigator.gpu` a několik user agentů; žádný model se nenačítá.

## Nové funkce (120.1.0)

- **🛡 Ověřené anonymní (.txt):** před exportem konverzace ji aplikace lokálně prohledá (`FFF.pii`) a ukáže, co našla; můžete zamaskovat zaškrtnuté položky, nebo exportovat beze změny. Pokud nic nenajde, výslovně uvede, že detekce je heuristická a může něco minout.
- **🔎 Hledat všude:** lokální vyhledávání (BM25, diakritika, blízké tvary; `FFF.search`) ve všech konverzacích uložených v tomto zařízení, se zvýrazněnými úryvky, otevřením konverzace a jejím smazáním. Nic se neodesílá.
- **🔐 Šifrovaná kopie:** otevře štítek průhlednosti pro export/import `.fff.json` s heslem (AES-GCM, PBKDF2) a smazání dat aplikace.
- **Indikátor „🔒 Nic neopouští zařízení“:** vychází ze síťového logu aplikace (stávající audit) a změní se na „⚠ N požadavků na jiné hostitele“, pokud se objeví jakýkoli požadavek mimo `huggingface.co` / `cdn.jsdelivr.net`. Omezení: vidí jen požadavky provedené přes `fetch` stránky, ne veškerý provoz prohlížeče; zkontrolujte také na kartě Síť.
- **🧪 Hodnocení kvality (poctivé):** spustí **skutečně načtený model** na 8 malých úlohách s automaticky ověřitelnou odpovědí (aritmetika, platný JSON, přesně tři slova, extrakce, jazyk, přesné kopírování, dedukce, zdržení se odpovědi) s deterministickým dekódováním. Ukáže skóre s **95% Wilsonovým intervalem**, čas do prvního tokenu a rychlost (mediány naměřené na vašem zařízení), podrobnosti po úlohách, export JSON. Když se intervaly dvou modelů překrývají, aplikace uvede, že nelze rozhodnout, který je lepší. Nic nesimuluje: bez načteného modelu je tlačítko zakázáno.

### Omezení
- 8 úloh je hrubý signál, nikoli obecné pořadí modelů; úlohy jsou v rumunštině a malé modely mohou selhat na formátu, ne na „porozumění“.
- Rychlost závisí na zařízení, WebGPU/WASM, teplotě a dalších otevřených kartách.
- Detekce osobních údajů je heuristická.

**Sada FFF.** Z `fff-kit` (vložené do `index.html`, bez sítě) se používají moduly `core, label, bundle, pii, search`: štítek průhlednosti (stiskněte verzi v zápatí), export/import/mazání `.fff.json` s volitelným šifrováním AES-GCM + PBKDF2, lokální detekce osobních údajů a lokální vyhledávání BM25. Politika CSP **nebyla oproti předchozí verzi změněna** kromě hashů `sha256` inline skriptů (nové styly jsou v `<style>`, kryté již přítomným `style-src 'unsafe-inline'`; nebyl přidán žádný nový hostitel). Překlady nových textů do fr/it/es/pt/hu/de jsou automatické a **nebyly zkontrolovány rodilými mluvčími**. Detekce osobních údajů je heuristická: může něco minout nebo chybně označit; nenahrazuje vaši vlastní kontrolu.

## Uživatelská příručka

1. Otevřete stránku v prohlížeči s WebGPU (aplikace zjistí zařízení v záhlaví).
2. Vyberte model v seznamu „Model“ (například Qwen3 0.6B pro rychlý start) a stiskněte „⬇ Încarcă Modelul“. První načtení stáhne model z huggingface.co.
3. Pište do pole zprávy a odesílejte klávesou `Enter` (`Shift+Enter` pro nový řádek). `Escape` zastaví generování.
4. Upravte přednastavení stylu, systémový prompt a parametry v postranním panelu.
5. U dokumentů přetáhněte soubor do oblasti „Documente (RAG)“ nebo na ni klikněte; zapněte „RAG activ“.
6. Konverzaci uložte a exportujte tlačítky exportu (nebo `Ctrl+Shift+S`, `Ctrl+Shift+X`, `Ctrl+Shift+J`).
7. Užitečné zkratky: `?` okno zkratek, `Alt+M` nabídka, `Alt+S` Jednoduchý režim, `Alt+N` noční režim, `Alt+L` světlý motiv, `Alt+V` diktování, `Alt+C` nová konverzace, `Alt+H` historie, `Alt+D` statistiky, `Ctrl+F` hledání, `Ctrl+B` přeskok na záložku, `Alt+1–5` rychlé přepnutí modelu.
8. Otevřete „Audit Rețea“, abyste viděli síťové požadavky během generování.

## Soukromí a síť

- **Lokální úložiště:** `localStorage` (klíče s prefixem `localmind.`: předvolby, uložené konverzace, knihovna promptů, paměť, rozpočet, benchmarky atd.) a Cache Storage (modely stažené knihovnou transformers.js, ověřené binárky Pyodide/ONNX Runtime a malý service worker pro soubory aplikace). Text konverzací aplikace nikam neodesílá.
- **Síť (hostitelé třetích stran):**
  - `huggingface.co` (a `*.huggingface.co`, `hf.co`): stahování modelů ONNX a vyhledávání v katalogu, pouze když načítáte model nebo hledáte modely.
  - `cdn.jsdelivr.net`: pouze binárky Pyodide 0.27.0 (`.wasm`, `python_stdlib.zip`, lock soubor; oba skripty se načítají s SRI) a ONNX Runtime Web `.wasm` (připnutá verze npm), načítané jen v případě potřeby (spuštění kódu Python, načtení modelu). Každý soubor je před použitím ověřen pomocí SHA-256 a jinak odmítnut; CSP na stránce povoluje přesně tyto URL.
  - transformers.js, pdf.js, KaTeX 0.16.47, Mermaid 11.15.0, qrcode.js a zavaděče ONNX Runtime Web jsou obsaženy lokálně ve složce `vendor/` repozitáře (načítají se ze stejného původu; KaTeX a Mermaid s SRI).
- Aplikace uvádí „zero network requests during inference“ (žádné síťové požadavky během inference): po načtení modelu probíhá generování lokálně.

## Upozornění

Odpovědi malých modelů mohou být chybné, neúplné nebo vymyšlené („halucinace“); ověřujte je. Aplikace neposkytuje lékařské, právní ani finanční poradenství. Odznaky „FĂRĂ TELEMETRIE“ / „FĂRĂ CONT“ (totéž říká nápověda odznaku) znamenají, že aplikace neodesílá konverzace ani data o používání na server autora; stránka však kontaktuje huggingface.co (stahování modelů, vyhledávání) a cdn.jsdelivr.net (Pyodide, ONNX Runtime), jak je popsáno výše.

## Komponenty třetích stran

Složka `vendor/` obsahuje kopie knihoven s vlastními licencemi, odlišnými od MIT: pdf.js (Mozilla, Apache-2.0 — upozornění je v hlavičce souboru), transformers.js 4.2.0 (Hugging Face, Apache-2.0 podle upstreamového projektu; minifikovaný soubor upozornění neobsahuje) a `qrcode.min.js` (qrcodejs, MIT podle upstreamového projektu; používá se ke generování QR kódů). Licence MIT se vztahuje na kód autora, nikoli na komponenty třetích stran. Modely stažené z Hugging Face mají vlastní licence (např. Qwen3 pod Apache-2.0, LFM2 pod licencí Liquid AI). Rovněž ve `vendor/` (viz `NOTICE.md`): KaTeX 0.16.47 (MIT), Mermaid 11.15.0 (MIT) a zavaděče ONNX Runtime Web (MIT). Pyodide 0.27.0 (MPL-2.0) a soubory `.wasm` ONNX Runtime v repozitáři nejsou: stahují se z připnutých URL a ověřují se pomocí SHA-256.

## Spuštění lokálně / offline

Stáhněte celý adresář (nejen `index.html`, protože skripty transformers.js a pdf.js jsou ve `vendor/`) a servírujte jej lokálním webovým serverem (např. `python3 -m http.server 8080`, poté `http://localhost:8080/`). **Otevření `index.html` přímo ze souborového systému (`file://`):** rozhraní se nyní spustí normálně, ale načítání modelů prohlížeč blokuje (moduly ES ze `vendor/`, politika CORS); místo nefunkčního rozhraní aplikace zobrazí jasnou zprávu s kroky pro lokální server (ověřeno 2026-10-11). Firefox a Safari mohou mít podobná omezení. Internet je potřeba při prvním použití každého modelu; poté je model v mezipaměti. KaTeX, Mermaid a Pyodide potřebují internet při prvním použití.

Viz také: [VENDOR-README.md](VENDOR-README.md) — poznámky k vendoringu (co je přibaleno lokálně, jak přejít na plně offline; v rumunštině).

## Licence

MIT — viz soubor LICENSE. Hlavička `index.html` dříve uváděla také „TRADE-FREE LICENSE v1.0“ (s podmínkou, že odvozená díla zůstanou trade-free); byla sjednocena (nyní MIT) a duch trade-free zůstává pozváním, nikoli právní podmínkou. Komponenty ve `vendor/` zůstávají pod svými vlastními licencemi (viz „Komponenty třetích stran“).

## Audit

2026-10-11 (kolo 2): licence sjednocena v hlavičce (nyní MIT); odznaky přeformulovány; opraven světlý motiv (proměnné `--sf`, `--sf2`, `--tx3` definovány pro `body.light-mode`: tlačítka návrhů, `kbd` a další plochy již nezůstávají tmavé); panel „Pokročilé parametry“ (CSS ponechané v nepoužívaném bloku) se nyní správně skrývá se skutečným `aria-hidden`.

2026-10-10: ověřeno v prohlížeči (0 chyb JS při načtení; při načtení neodcházejí žádné síťové požadavky) a CSP na stránce. Přidány přístupné názvy, poznámka o spolehlivosti modelů a výše uvedené poznámky k licenci.

## Historie / Changelog

### 120.2.13 — 2026-10-23

- Opravy: poškozený klíč `localStorage` (`templates`, `personas`, `expanders`) přerušil celý modul při spuštění (mnoho nedefinovaných funkcí); názvy/popisy person z úložiště se vkládaly jako HTML (nyní jako text); chat Markdown: zobrazovaná matematika `$$…$$` ukazovala zbloudilý zástupný znak „KD0“ a v blocích kódu se kazila, `_`/`*` v inline kódu a URL se měnily v kurzívu, znak NUL ve zprávě způsobil selhání načtení konverzace; `$5 and $10` se již nepovažuje za matematiku; uložené konverzace nyní vykreslují KaTeX.

### 120.2.12 — 2026-10-23

- Úložiště: klíče nyní nesou prefix aplikace (`localmind.*`); stávající data se při spuštění automaticky migrují ze starých klíčů (`lm_*`) a starší zálohy `.fff.json` se stále importují (fff-kit 1.2.0).

### 120.2.10 — 2026-10-22
Rozvržení: horní lišta již nepřetéká mezi 769 a 1500 px (poslední tlačítko bylo při 1366 px oříznuto); textová pole alespoň 24 px vysoká; tlačítka čtení, hvězdičky, hlasu a rychlé odpovědi 44 px u hrubých ukazatelů. Opakovaný audit při 360 a 1366 px: žádný cíl pod 24 px a žádný text pod 12 px.

### 120.2.9 — 2026-10-22
- Zabezpečení: za běhu se již nedůvěřuje žádnému kódu z CDN. KaTeX 0.16.9 (JS, CSS, písma woff2) a Mermaid 11.15.0 přesunuty do `vendor/` (stejný původ, SRI); také zavaděče ONNX Runtime Web. ONNX Runtime `.wasm` (23,5 MB, nebo 12,9 MB v Safari) a Pyodide 0.27.0 (`.wasm` 10,1 MB, stdlib, lock) zůstávají mimo repozitář: stahují se z připnutých nemenných URL a před použitím se ověřují pomocí SHA-256 (jinak jsou odmítnuty), poté se uchovávají v Cache Storage a při každém čtení se znovu ověřují; `pyodide.js` a `pyodide.asm.js` se načítají s SRI.
- CSP: `cdn.jsdelivr.net` odstraněn z `style-src`/`font-src`; `script-src` a `connect-src` uvádějí pouze přesné soubory. Do repozitáře přibylo asi 4 MB (viz `NOTICE.md`). Modely z Hugging Face zůstávají nepřipnuté (data, ne kód).

### 120.2.8 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu. Dotykové cíle/text opraveny v aplikaci.

### 120.2.7 — 2026-10-22
- Zabezpečení: globální vyhledávání a vyhledávání v konverzaci již nevkládají zadaný dotaz ani text zprávy jako HTML (latentní DOM-XSS); výsledky se sestavují z textových uzlů.

### 120.2.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 120.2.5 — 2026-10-22
- Nativní dialogy (confirm/prompt/alert) nahrazeny dialogy na stránce, přeloženými; mobil: posuvná horní lišta (všechna tlačítka dosažitelná), dotykové cíle ≥ 24 px, text ≥ 12 px, onboarding již není překrýván tlačítkem pro dar; skutečný `sw.js` + manifest + ikony (offline shell po první návštěvě) místo neplatného service workeru blob:; v Chrome na Androidu experimentální možnost „Try anyway with Qwen2.5 0.5B (~300MB)“ (Přesto zkusit s Qwen2.5 0.5B) místo tvrdého blokování.

### 120.2.4 — 2026-10-22
- Odznak „nothing leaves the device“ (text a nápověda) a tlačítko „Encrypted copy“ se nyní po změně jazyka okamžitě znovu přeloží, bez opětovného načtení. Systémový prompt a ukázkové čipy záměrně zůstávají v rumunštině.

### 120.2.3 — 2026-10-22
- panel klávesových zkratek (titulek, aria-label a všechny řádky) a popisek postranního panelu plně lokalizovány ve všech 8 jazycích; výchozí systémový prompt zůstává záměrně v rumunštině.

### 120.1.1 — 2026-10-18
- Vyhledávání v připojených dokumentech (RAG) normalizuje text NFD→NFC a ignoruje diakritiku (ș/ş/s, ă/a; text NFD z macOS) a 3písmenná slova (IMI, RAG) se nyní počítají (práh ≥3 místo >3; „UE“, o 2 písmenech, zůstává pod prahem).

### 120.1.0 — 2026-10-14
- Ověřený anonymní export (`FFF.pii`), vyhledávání napříč všemi konverzacemi (`FFF.search`), šifrovaná kopie (`FFF.bundle`), indikátor „nothing leaves“, lokální hodnocení kvality modelu s intervaly spolehlivosti; testy v `tests/fff-r8.test.mjs`. Hlavní číslování v120 zachováno.

### 120.0.1 — 2026-10-12
- Verze a datum poslední aktualizace se zobrazují v aplikaci (zápatí postranního panelu); verze 120.0.1 v titulku, exportech a hlavičce (hlavní číslování v120 zachováno).

### v120 — 11. října 2026 (kolo 7)
- Opraveno: tlačítko přednastavení stylu (Chat, Science, Code…) měnilo systémový prompt, ale již nezvýrazňovalo aktivní přednastavení (selektor hledal atribut `onclick`, odstraněný při přechodu na delegovaný dispatcher); nyní používá `data-prompt`. Reprodukováno a ověřeno v prohlížeči.
- Verze v120 (titulek, exporty, hlavička); hash CSP skriptu přepočítán. `'unsafe-eval'` zůstává (spouštění kódu JS a ONNX/WASM).

### v119 — 11. října 2026 (kolo 6)
- Zabezpečení: všech ~300 inline handlerů (`onclick=`, `oninput=` atd.; 242 různých) bylo nahrazeno jediným delegovaným dispatcherem (`data-on-*` + samostatný klasický skript, bez `eval`/`Function`; u dynamicky generovaného značení procházejí argumenty přes JSON `data-args` a lze volat jen pevný seznam funkcí). CSP má nyní `script-src` podle hashe SHA-256 (dva skripty), bez `'unsafe-inline'`; `'unsafe-eval'` zůstává nutné pro funkci „Run“ (Spustit) u bloků kódu JavaScript a `'wasm-unsafe-eval'` pro ONNX Runtime.
- Ověřena shoda chování: na všech 253 prvcích s handlery (242 různých handlerů) byly vyvolány původní události a porovnány volání, změny stylů, DOM a `defaultPrevented`, před a po: 0 rozdílů.
- Opraveno: osm funkcí používaných handlery (`_highlightSearch`, `_seekTimelineDebounced`, `_checkPromptLength`, `_updateGhostText`, `_trackWPM`, `_checkExpander`, `_updateTypingTokens`, `_runGlobSearch`) bylo definováno pouze v modulu, takže inline handlery vyvolávaly `ReferenceError` (vyhledávání se zvýrazněním, posuvník pozice v konverzaci, globální vyhledávání a kontroly psaní nefungovaly); nyní jsou zpřístupněny na `window`.

### v118 — 11. října 2026
- Opraveno: na `file://` rozhraní již není nefunkční (ReferenceError doLoad/setTemp/useChip): transformers.js se načítá na vyžádání (dynamický import) a „Încarcă Modelul“ zobrazí vysvětlující zprávu.
- Opraveno: blok CSS a HTML pro ~24 panelů (historie konverzací, QR, statistiky, analýzy, kartičky, benchmark, globální vyhledávání, mapa atd.), který byl omylem vložen do šablony `exportAsHTML()`, je nyní v `<head>`/`<body>`; jejich funkce již nejsou nefunkční a pole názvu konverzace se již nezobrazuje jako bílý obdélník.
- Opraveno: na mobilu již oblast chatu nepřekrývá stavový řádek (kompaktní 3řádkový pruh, uvítací obrazovka se posouvá místo vytlačování pole zprávy); banner „Install“ (Instalovat) a přehrávací lišta se již nezobrazují trvale.
- Opraveno: poškozené pravidlo CSS, `<h1>` pro název aplikace, `<header>`/`<footer>` a popisek pro pole ID modelu; 0 porušení axe-core při 1280 a 360 px.
- Beze změny: inline handlery `onclick` (≈300) a `eval`/`new Function` ze spouštění bloků kódu zůstávají (CSP povoluje `'unsafe-inline'`); jejich odstranění vyžaduje rozsáhlejší refaktoring.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Anglické shrnutí

LocalMind je chatové rozhraní v prohlížeči pro malé jazykové modely (Qwen3, LFM2) běžící přes transformers.js a WebGPU, s RAG nad lokálními dokumenty, větvením konverzací, exporty a panelem síťového auditu. Modely se jednou stáhnou z huggingface.co; Pyodide a ONNX Runtime `.wasm` se načítají na vyžádání z připnutých URL cdn.jsdelivr.net a ověřují se pomocí SHA-256; transformers.js, pdf.js, KaTeX a Mermaid jsou přibaleny lokálně. Nastavení a chaty jsou v localStorage (klíče `lm_`). Rozhraní je v rumunštině.
