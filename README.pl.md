# LocalMind

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.4.4 · **Ostatnia aktualizacja:** 22.11.2026

**Uwaga o wersjonowaniu:** od wersji 2.0.0 aplikacja stosuje SemVer. Poprzedni numer to **v121** (linia 120.x/121.0.0); „previous: v121” jest zapisane w pliku [CHANGELOG.md](CHANGELOG.md). Starsze sekcje historii poniżej zachowują stare numery.

**Nowość w 2.2.0:** po załadowaniu modelu aplikacja pokazuje **rozmiar zmierzony podczas Twojego własnego pobierania** (suma całkowitych rozmiarów plików raportowanych przez transformers.js, przechowywana lokalnie); rozmiary na poniższych listach pozostają niezweryfikowanymi szacunkami.

**Stan:** działa. Komunikat o WebGPU/CPU i uwagi o rozmiarach są nowe; **rozmiary pobierania są szacunkami, „do weryfikacji”** (zob. tabelę).

**Offline:** częściowo. Aplikacja i jej biblioteki (`vendor/`) działają lokalnie; model jest pobierany raz z huggingface.co, a następnie generowanie odbywa się lokalnie. Pierwsze załadowanie modelu, plik `.wasm` ONNX Runtime i Pyodide (jeśli używany) wymagają sieci; po otwarciu z `file://` modele się nie ładują (użyj lokalnego serwera).

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Asystent AI działający w przeglądarce (transformers.js + WebGPU), bez konta i bez klucza API.

**Aplikacja online:** https://chiuta.github.io/LocalMind/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

LocalMind (wersja w tytule i w stopce: 2.1.0) to interfejs czatu z modelami językowymi działającymi lokalnie w przeglądarce za pośrednictwem transformers.js v4.2.0 (WebGPU, z rozwiązaniem zastępczym CPU/WASM tam, gdzie ma to zastosowanie). Wybierasz model, naciskasz „Încarcă Modelul” (Załaduj model), a model jest pobierany raz z Hugging Face i pozostaje w pamięci podręcznej przeglądarki. Interfejs jest po rumuńsku, a aplikacja wyświetla plakietki „FĂRĂ TELEMETRIE” (BEZ TELEMETRII) i „FĂRĂ CONT” (BEZ KONTA) (we wcześniejszych wersjach: „ZERO TELEMETRY” / „NO ACCOUNT”; przeformułowane dla precyzji — zob. „Zastrzeżenie”).

## Funkcje

- **Pamięć osobista (121):** w 🗂 Rozmowy → 🧠 Pamięć rozmowy zapisane na urządzeniu są indeksowane lokalnie (tf-idf słów + dopasowanie fragmentów, odporne na brak znaków diakrytycznych), można je przeszukiwać i opcjonalnie (domyślnie wyłączone) dodawać jako kontekst (maks. 3 fragmenty, 1200 znaków, oznaczone „not instructions”, czyli „nie są instrukcjami”) do promptu systemowego. Można ją wyeksportować (JSON), zapomnieć pojedynczą rozmowę lub usunąć całą pamięć. Wyszukiwanie NIE używa modelu embeddingów: jest przybliżone i może pominąć synonimy.
- Gotowe modele: Qwen3 0.6B, LFM2 1.2B, Qwen3 1.7B, Qwen3 4B (rozmiary pokazywane w interfejsie: ~550 MB, ~700 MB, ~1,3 GB, ~2,5 GB), a także „Descoperă modele ONNX” (Odkryj modele ONNX; wyszukiwanie w katalogu Hugging Face) i wyselekcjonowana kolekcja.
- Czat ze strumieniowaniem, historia rozmów, gałęzie/migawki, łączenie dwóch gałęzi, porównywanie dwóch modeli, zakładki, wyszukiwanie w rozmowie.
- Gotowe style i prompty systemowe (Czat, Nauka, Kod, Kreatywny, Rumuński, Matematyka, Tłumaczenie, Streszczenie, Sokratejski itd.), parametry (temperatura, Top-P, kara za powtórzenia, maks. liczba tokenów), zmienne `{{date}}`, `{{time}}`, `{{model}}`, `{{name}}`.
- Dokumenty (RAG): wczytywanie TXT / MD / CSV / PDF (lokalny pdf.js).
- Pamięć trwała, dzienny budżet tokenów, biblioteka promptów (eksport/import JSON), timery (Pomodoro, Deep, Sprint), tryb skupienia.
- Wizualizacja rozmowy (mapa myśli, diagram), eksport do TXT / MD / JSON / JSONL / PDF / HTML, eksport do Obsidian, Logseq, Notion, wariant anonimowy.
- Renderowanie Markdown, KaTeX i Mermaid (ładowane na żądanie), uruchamianie kodu Python przez Pyodide (ładowane na żądanie).
- Dyktowanie głosowe i zamiana tekstu na mowę (API przeglądarki, jeśli dostępne), klawiatura ze skrótami.
- „Audit Rețea” (Audyt sieci): panel zliczający żądania sieciowe wykonane podczas inferencji.
- Motywy (jasny/ciemny, nocny), tryb Prosty, dostępność (rozmiar tekstu, dysleksja).

## Który model, ile się pobiera i co się dzieje bez WebGPU

Odczytano z kodu `index.html` (nie zmierzono w tym przeglądzie: serwery Hugging Face były nieosiągalne ze środowiska przeglądu, więc **żaden poniższy rozmiar nie został zweryfikowany** i wszystkie są oznaczone „do weryfikacji”).

- **Silnik:** transformers.js 4.2.0 (dołączony w `vendor/`), `pipeline('text-generation', model, {device, dtype: 'q4f16'})`: skwantyzowane wagi `model_q4f16.onnx` z repozytoriów `onnx-community` są pobierane z `huggingface.co` przy pierwszym załadowaniu modelu i przechowywane w pamięci podręcznej przeglądarki (Cache Storage). Przycisk 🗑 na karcie modelu czyści pamięć podręczną tego modelu. **Wstępnie wybrany model to Qwen3 4B** (największy z czterech).
- **Modele gotowe:**

| Model (id w Hugging Face) | Rozmiar na karcie modelu | Rozmiar w „Discover ONNX models” | Bez WebGPU (według kodu) |
|---|---|---|---|
| Qwen3 0.6B (`onnx-community/Qwen3-0.6B-ONNX`) | ~550 MB | ~350 MB | działa na CPU/WASM |
| LFM2 1.2B (`onnx-community/LFM2-1.2B-ONNX`) | ~700 MB | ~750 MB | **nie działa** (oznaczony `gpuOnly`: wymaga WebGPU); aplikacja ostrzega przed załadowaniem |
| Qwen3 1.7B (`onnx-community/Qwen3-1.7B-ONNX`) | ~1,3 GB | ~1,1 GB | działa na CPU/WASM |
| Qwen3 4B (`onnx-community/Qwen3-4B-ONNX`) | ~2,5 GB | ~2,5 GB | w Discover wskazany jako „needs GPU”; może być zbyt duży dla CPU/WASM |

  Dwie kolumny rozmiarów **nie zgadzają się** dla trzech modeli (tekst karty i lista Discover były pisane osobno): **prawdziwy rozmiar jest do weryfikacji**; podczas pobierania pasek postępu pokazuje rzeczywiste bajty. Lista Discover oferuje też Llama 3.2 1B (~700 MB), Llama 3.2 3B (~2,0 GB), Qwen2.5 1.5B (~900 MB), Qwen2.5 0.5B (~300 MB), z tym samym zastrzeżeniem.
- **Wybór urządzenia** (`detectDevice`): Chrome na Androidzie jest **zablokowany** (aplikacja wyjaśnia, że limit pamięci na kartę jest zbyt niski, i sugeruje Samsung Internet lub Firefox); inne przeglądarki na Androidzie są **wymuszone na CPU/WASM**; iOS poniżej 18 jest wymuszony na CPU/WASM; w pozostałych przypadkach najpierw próbowane jest WebNN, potem WebGPU (musi zostać znaleziony adapter), w przeciwnym razie **CPU/WASM**. Jeśli ładowanie się nie powiedzie, aplikacja ponawia próbę w łańcuchu WebNN → WebGPU → WASM.
- **Bez WebGPU (nowość w 2.1.0):** pod przyciskiem „Load the Model” pojawia się komunikat: informuje, że WebGPU jest niedostępne, **dlaczego** (brak `navigator.gpu`, brak zgodnej karty graficznej, niezabezpieczony kontekst, polityka Androida lub iOS<18, albo zablokowany przypadek Chrome na Androidzie), że modele działają na CPU (wolniej), że LFM2 1.2B nie może działać, że sugerowanym początkiem jest Qwen3 0.6B, a Qwen3 4B może być zbyt duży (do sprawdzenia na Twoim urządzeniu). Komunikat znika, gdy WebGPU/WebNN jest dostępne. Te same teksty istnieją w 8 językach interfejsu (tłumaczenia niezweryfikowane przez native speakerów). Ścieżka CPU/WASM jest opisana przez kod i **nie była tu testowana wydajnościowo**.
- Uwaga pod przyciskiem podaje również, że rozmiary są szacunkami, że pliki są w formacie q4f16 i pochodzą z huggingface.co jednorazowo.
- Testy: `node tests/webgpu-note.test.mjs` symuluje obecność/brak `navigator.gpu` i kilka user agentów; żaden model nie jest ładowany.

## Nowe funkcje (120.1.0)

- **🛡 Zweryfikowane anonimowe (.txt):** przed eksportem rozmowy aplikacja przeszukuje ją lokalnie (`FFF.pii`) i pokazuje, co znalazła; możesz zamaskować zaznaczone pozycje albo wyeksportować bez zmian. Jeśli nic nie znajdzie, wyraźnie informuje, że wykrywanie jest heurystyczne i może coś pominąć.
- **🔎 Szukaj wszędzie:** lokalne wyszukiwanie (BM25, znaki diakrytyczne, bliskie formy; `FFF.search`) we wszystkich rozmowach zapisanych na tym urządzeniu, z wyróżnionymi fragmentami, otwieraniem rozmowy i jej usuwaniem. Nic nie jest wysyłane.
- **🔐 Kopia zaszyfrowana:** otwiera etykietę przejrzystości dla eksportu/importu `.fff.json` z hasłem (AES-GCM, PBKDF2) oraz usuwania danych aplikacji.
- **Wskaźnik „🔒 Nic nie opuszcza urządzenia”:** opiera się na dzienniku sieciowym aplikacji (istniejący audyt) i zmienia się na „⚠ N żądań do innych hostów”, jeśli pojawi się jakiekolwiek żądanie poza `huggingface.co` / `cdn.jsdelivr.net`. Ograniczenie: widzi tylko żądania wykonane przez `fetch` strony, a nie cały ruch przeglądarki; sprawdź też w karcie Sieć.
- **🧪 Ocena jakości (uczciwa):** uruchamia **faktycznie załadowany model** na 8 małych zadaniach z automatycznie weryfikowalną odpowiedzią (arytmetyka, poprawny JSON, dokładnie trzy słowa, ekstrakcja, język, dokładne kopiowanie, dedukcja, powstrzymanie się od odpowiedzi) z dekodowaniem deterministycznym. Pokazuje wynik z **95% przedziałem Wilsona**, czas do pierwszego tokenu i szybkość (mediany zmierzone na Twoim urządzeniu), szczegóły dla każdego zadania, eksport JSON. Gdy przedziały dwóch modeli się nakładają, aplikacja informuje, że nie można rozstrzygnąć, który jest lepszy. Niczego nie symuluje: bez załadowanego modelu przycisk jest wyłączony.

### Ograniczenia
- 8 zadań to zgrubny sygnał, a nie ogólny ranking modeli; zadania są po rumuńsku, a małe modele mogą zawieść na formacie, a nie na „rozumieniu”.
- Szybkość zależy od urządzenia, WebGPU/WASM, temperatury i innych otwartych kart.
- Wykrywanie danych osobowych jest heurystyczne.

**Zestaw FFF.** Z `fff-kit` (wklejony do `index.html`, bez sieci) używane są moduły `core, label, bundle, pii, search`: etykieta przejrzystości (naciśnij wersję w stopce), eksport/import/usuwanie `.fff.json` z opcjonalnym szyfrowaniem AES-GCM + PBKDF2, lokalne wykrywanie danych osobowych i lokalne wyszukiwanie BM25. Polityka CSP **nie została zmieniona** względem poprzedniej wersji poza skrótami `sha256` skryptów inline (nowe style są w `<style>`, objętym już obecnym `style-src 'unsafe-inline'`; nie dodano żadnego nowego hosta). Tłumaczenia nowych tekstów na fr/it/es/pt/hu/de są automatyczne i **nie zostały sprawdzone przez native speakerów**. Wykrywanie danych osobowych jest heurystyczne: może coś pominąć lub błędnie oznaczyć; nie zastępuje Twojej własnej kontroli.

## Instrukcja użytkownika

1. Otwórz stronę w przeglądarce z WebGPU (aplikacja wykrywa urządzenie w nagłówku).
2. Wybierz model z listy „Model” (na przykład Qwen3 0.6B na szybki start) i naciśnij „⬇ Încarcă Modelul”. Pierwsze załadowanie pobiera model z huggingface.co.
3. Wpisz tekst w polu wiadomości i wyślij klawiszem `Enter` (`Shift+Enter` dla nowego wiersza). `Escape` zatrzymuje generowanie.
4. Dostosuj gotowy styl, prompt systemowy i parametry w panelu bocznym.
5. W przypadku dokumentów przeciągnij plik do obszaru „Documente (RAG)” lub kliknij go; włącz „RAG activ”.
6. Zapisz i wyeksportuj rozmowę przyciskami eksportu (lub `Ctrl+Shift+S`, `Ctrl+Shift+X`, `Ctrl+Shift+J`).
7. Przydatne skróty: `?` okno skrótów, `Alt+M` menu, `Alt+S` tryb Prosty, `Alt+N` tryb nocny, `Alt+L` jasny motyw, `Alt+V` dyktowanie, `Alt+C` nowa rozmowa, `Alt+H` historia, `Alt+D` statystyki, `Ctrl+F` wyszukiwanie, `Ctrl+B` przejście do zakładki, `Alt+1–5` szybka zmiana modelu.
8. Otwórz „Audit Rețea”, aby zobaczyć żądania sieciowe podczas generowania.

## Prywatność i sieć

- **Pamięć lokalna:** `localStorage` (klucze z prefiksem `localmind.`: preferencje, zapisane rozmowy, biblioteka promptów, pamięć, budżet, benchmarki itd.) oraz Cache Storage (modele pobrane przez transformers.js oraz zweryfikowane pliki binarne Pyodide/ONNX Runtime i mały service worker dla plików aplikacji). Tekst rozmów nie jest nigdzie wysyłany przez aplikację.
- **Sieć (hosty zewnętrzne):**
  - `huggingface.co` (oraz `*.huggingface.co`, `hf.co`): pobieranie modeli ONNX i przeszukiwanie katalogu, tylko gdy ładujesz model lub szukasz modeli.
  - `cdn.jsdelivr.net`: wyłącznie pliki binarne Pyodide 0.27.0 (`.wasm`, `python_stdlib.zip`, plik lock; oba skrypty ładowane z SRI) oraz `.wasm` ONNX Runtime Web (przypięta wersja npm), ładowane tylko w razie potrzeby (uruchamianie kodu Python, ładowanie modelu). Każdy plik jest przed użyciem weryfikowany SHA-256, a w przeciwnym razie odrzucany; CSP na stronie dopuszcza dokładnie te adresy URL.
  - transformers.js, pdf.js, KaTeX 0.16.47, Mermaid 11.15.0, qrcode.js i loadery ONNX Runtime Web są dołączone lokalnie w folderze `vendor/` repozytorium (ładowane z tego samego źródła; KaTeX i Mermaid z SRI).
- Aplikacja deklaruje „zero network requests during inference” (zero żądań sieciowych podczas inferencji): po załadowaniu modelu generowanie odbywa się lokalnie.

## Zastrzeżenie

Odpowiedzi małych modeli mogą być błędne, niepełne lub zmyślone („halucynacje”); weryfikuj je. Aplikacja nie udziela porad medycznych, prawnych ani finansowych. Plakietki „FĂRĂ TELEMETRIE” / „FĂRĂ CONT” (podpowiedź plakietki mówi to samo) oznaczają, że aplikacja nie wysyła rozmów ani danych o użytkowaniu na serwer autora; strona kontaktuje się jednak z huggingface.co (pobieranie modeli, wyszukiwanie) i cdn.jsdelivr.net (Pyodide, ONNX Runtime), jak opisano powyżej.

## Komponenty zewnętrzne

Folder `vendor/` zawiera kopie bibliotek z własnymi licencjami, innymi niż MIT: pdf.js (Mozilla, Apache-2.0 — informacja jest w nagłówku pliku), transformers.js 4.2.0 (Hugging Face, Apache-2.0 według projektu źródłowego; zminifikowany plik nie zawiera informacji) oraz `qrcode.min.js` (qrcodejs, MIT według projektu źródłowego; używany do generowania kodów QR). Licencja MIT dotyczy kodu autora, a nie komponentów zewnętrznych. Modele pobierane z Hugging Face mają własne licencje (np. Qwen3 na Apache-2.0, LFM2 na licencji Liquid AI). Również w `vendor/` (zob. `NOTICE.md`): KaTeX 0.16.47 (MIT), Mermaid 11.15.0 (MIT) i loadery ONNX Runtime Web (MIT). Pyodide 0.27.0 (MPL-2.0) i pliki `.wasm` ONNX Runtime nie znajdują się w repozytorium: są pobierane z przypiętych adresów URL i weryfikowane SHA-256.

## Uruchamianie lokalne / offline

Pobierz cały katalog (nie tylko `index.html`, ponieważ skrypty transformers.js i pdf.js są w `vendor/`) i udostępnij go lokalnym serwerem WWW (np. `python3 -m http.server 8080`, a następnie `http://localhost:8080/`). **Otwarcie `index.html` bezpośrednio z systemu plików (`file://`):** interfejs uruchamia się teraz normalnie, ale ładowanie modeli jest blokowane przez przeglądarkę (moduły ES z `vendor/`, polityka CORS); aplikacja wyświetla czytelny komunikat z krokami dla lokalnego serwera zamiast nieaktywnego interfejsu (zweryfikowano 2026-10-11). Firefox i Safari mogą mieć podobne ograniczenia. Internet jest potrzebny przy pierwszym użyciu każdego modelu; potem model jest w pamięci podręcznej. KaTeX, Mermaid i Pyodide wymagają internetu przy pierwszym użyciu.

Zobacz także: [VENDOR-README.md](VENDOR-README.md) — uwagi o vendoringu (co jest dołączone lokalnie, jak przejść na tryb w pełni offline; po rumuńsku).

## Licencja

MIT — zob. plik LICENSE. Nagłówek `index.html` zawierał wcześniej również „TRADE-FREE LICENSE v1.0” (pod warunkiem, że prace pochodne pozostaną trade-free); został ujednolicony (obecnie MIT), a duch trade-free pozostaje zaproszeniem, a nie warunkiem prawnym. Komponenty w `vendor/` pozostają na własnych licencjach (zob. „Komponenty zewnętrzne”).

## Audyt

2026-10-11 (runda 2): licencja ujednolicona w nagłówku (obecnie MIT); plakietki przeformułowane; naprawiony jasny motyw (zmienne `--sf`, `--sf2`, `--tx3` zdefiniowane dla `body.light-mode`: przyciski sugestii, `kbd` i pozostałe powierzchnie nie pozostają już ciemne); panel „Parametry zaawansowane” (CSS pozostawiony w nieużywanym bloku) teraz poprawnie się ukrywa, z prawdziwym `aria-hidden`.

2026-10-10: zweryfikowano w przeglądarce (0 błędów JS przy ładowaniu; przy ładowaniu nie wychodzą żadne żądania sieciowe) oraz CSP na stronie. Dodano nazwy dostępności, uwagę o wiarygodności modeli i powyższe uwagi o licencji.

## Historia / Changelog

### 120.2.13 — 2026-10-23

- Poprawki: uszkodzony klucz `localStorage` (`templates`, `personas`, `expanders`) przerywał cały moduł przy starcie (wiele niezdefiniowanych funkcji); nazwy/opisy person z pamięci były wstawiane jako HTML (teraz jako tekst); Markdown w czacie: matematyka wyświetlana `$$…$$` pokazywała zbłąkany symbol zastępczy „KD0” i była psuta w blokach kodu, `_`/`*` w kodzie inline i adresach URL zamieniały się w kursywę, znak NUL w wiadomości powodował niepowodzenie wczytania rozmowy; `$5 and $10` nie jest już traktowane jako matematyka; zapisane rozmowy renderują teraz KaTeX.

### 120.2.12 — 2026-10-23

- Pamięć: klucze mają teraz prefiks aplikacji (`localmind.*`); istniejące dane są automatycznie migrowane przy starcie ze starych kluczy (`lm_*`), a starsze kopie `.fff.json` nadal się importują (fff-kit 1.2.0).

### 120.2.10 — 2026-10-22
Układ: górny pasek nie przepełnia się już między 769 a 1500 px (ostatni przycisk był ucięty przy 1366 px); pola tekstowe o wysokości co najmniej 24 px; przyciski odczytu, gwiazdki, głosu i szybkiej odpowiedzi 44 px dla wskaźników zgrubnych. Ponowny audyt przy 360 i 1366 px: brak celu poniżej 24 px i brak tekstu poniżej 12 px.

### 120.2.9 — 2026-10-22
- Bezpieczeństwo: w czasie działania nie ufa się już żadnemu kodowi z CDN. KaTeX 0.16.9 (JS, CSS, czcionki woff2) i Mermaid 11.15.0 przeniesione do `vendor/` (to samo źródło, SRI); loadery ONNX Runtime Web również. `.wasm` ONNX Runtime (23,5 MB, lub 12,9 MB w Safari) i Pyodide 0.27.0 (`.wasm` 10,1 MB, stdlib, lock) pozostają poza repozytorium: są pobierane z przypiętych niezmiennych adresów URL i weryfikowane SHA-256 przed użyciem (w przeciwnym razie odrzucane), następnie przechowywane w Cache Storage i weryfikowane ponownie przy każdym odczycie; `pyodide.js` i `pyodide.asm.js` ładowane z SRI.
- CSP: `cdn.jsdelivr.net` usunięte z `style-src`/`font-src`; `script-src` i `connect-src` wymieniają tylko dokładne pliki. Dodano około 4 MB do repozytorium (zob. `NOTICE.md`). Modele z Hugging Face pozostają nieprzypięte (dane, nie kod).

### 120.2.8 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu. Cele dotykowe/tekst poprawione w aplikacji.

### 120.2.7 — 2026-10-22
- Bezpieczeństwo: wyszukiwanie globalne i wyszukiwanie w rozmowie nie wstawiają już wpisanego zapytania ani tekstu wiadomości jako HTML (utajony DOM-XSS); wyniki są budowane z węzłów tekstowych.

### 120.2.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 120.2.5 — 2026-10-22
- Natywne okna dialogowe (confirm/prompt/alert) zastąpione oknami na stronie, przetłumaczonymi; mobilnie: przewijany górny pasek (wszystkie przyciski osiągalne), cele dotykowe ≥ 24 px, tekst ≥ 12 px, onboarding nie jest już zasłaniany przez przycisk darowizny; prawdziwy `sw.js` + manifest + ikony (powłoka offline po pierwszej wizycie) zamiast nieprawidłowego service workera blob:; w Chrome na Androidzie eksperymentalna opcja „Try anyway with Qwen2.5 0.5B (~300MB)” (Spróbuj mimo to z Qwen2.5 0.5B) zamiast twardej blokady.

### 120.2.4 — 2026-10-22
- Plakietka „nothing leaves the device” (tekst i podpowiedź) oraz przycisk „Encrypted copy” są teraz natychmiast ponownie tłumaczone po zmianie języka, bez przeładowania. Prompt systemowy i przykładowe chipy celowo pozostają po rumuńsku.

### 120.2.3 — 2026-10-22
- panel skrótów klawiszowych (tytuł, aria-label i wszystkie wiersze) oraz etykieta panelu bocznego w pełni zlokalizowane we wszystkich 8 językach; domyślny prompt systemowy pozostaje celowo po rumuńsku.

### 120.1.1 — 2026-10-18
- Wyszukiwanie w dołączonych dokumentach (RAG) normalizuje tekst NFD→NFC i ignoruje znaki diakrytyczne (ș/ş/s, ă/a; tekst NFD z macOS), a słowa 3-literowe (IMI, RAG) są teraz liczone (próg ≥3 zamiast >3; „UE”, 2-literowe, pozostaje poniżej progu).

### 120.1.0 — 2026-10-14
- Zweryfikowany eksport anonimowy (`FFF.pii`), wyszukiwanie we wszystkich rozmowach (`FFF.search`), kopia zaszyfrowana (`FFF.bundle`), wskaźnik „nothing leaves”, lokalna ocena jakości modelu z przedziałami ufności; testy w `tests/fff-r8.test.mjs`. Zachowano główną numerację v120.

### 120.0.1 — 2026-10-12
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (stopka paska bocznego); wersja 120.0.1 w tytule, eksportach i nagłówku (zachowano główną numerację v120).

### v120 — 11 października 2026 (runda 7)
- Naprawiono: przycisk gotowych stylów (Chat, Science, Code…) zmieniał prompt systemowy, ale nie wyróżniał już aktywnego stylu (selektor szukał atrybutu `onclick`, usuniętego przy przejściu na delegowany dispatcher); teraz używa `data-prompt`. Odtworzono i zweryfikowano w przeglądarce.
- Wersja v120 (tytuł, eksporty, nagłówek); skrót CSP skryptu przeliczony ponownie. `'unsafe-eval'` pozostaje (uruchamianie kodu JS oraz ONNX/WASM).

### v119 — 11 października 2026 (runda 6)
- Bezpieczeństwo: wszystkie ~300 handlerów inline (`onclick=`, `oninput=` itd.; 242 różne) zastąpiono jednym delegowanym dispatcherem (`data-on-*` + osobny skrypt klasyczny, bez `eval`/`Function`; dla dynamicznie generowanego znacznika argumenty przechodzą przez JSON `data-args` i można wywoływać tylko ustaloną listę funkcji). CSP ma teraz `script-src` według skrótu SHA-256 (dwa skrypty), bez `'unsafe-inline'`; `'unsafe-eval'` pozostaje niezbędne dla funkcji „Run” (Uruchom) bloków kodu JavaScript, a `'wasm-unsafe-eval'` dla ONNX Runtime.
- Zweryfikowano zgodność zachowania: na wszystkich 253 elementach z handlerami (242 różne handlery) wywołano oryginalne zdarzenia i porównano wywołania, zmiany stylów, DOM i `defaultPrevented`, przed i po: 0 różnic.
- Naprawiono: osiem funkcji używanych przez handlery (`_highlightSearch`, `_seekTimelineDebounced`, `_checkPromptLength`, `_updateGhostText`, `_trackWPM`, `_checkExpander`, `_updateTypingTokens`, `_runGlobSearch`) było zdefiniowanych tylko w module, więc handlery inline zgłaszały `ReferenceError` (wyszukiwanie z wyróżnianiem, suwak pozycji w rozmowie, wyszukiwanie globalne i kontrole pisania nie działały); teraz są udostępnione w `window`.

### v118 — 11 października 2026
- Naprawiono: na `file://` interfejs nie jest już nieaktywny (ReferenceError doLoad/setTemp/useChip): transformers.js ładuje się na żądanie (import dynamiczny), a „Încarcă Modelul” wyświetla komunikat wyjaśniający.
- Naprawiono: blok CSS i HTML dla ~24 paneli (historia rozmów, QR, statystyki, analizy, fiszki, benchmark, wyszukiwanie globalne, mapa itd.), omyłkowo wstawiony do szablonu `exportAsHTML()`, jest teraz w `<head>`/`<body>`; ich funkcje nie są już nieaktywne, a pole tytułu rozmowy nie wyświetla się już jako biały prostokąt.
- Naprawiono: na urządzeniach mobilnych obszar czatu nie jest już zasłaniany przez pasek stanu (kompaktowy pasek 3-wierszowy, ekran powitalny przewija się zamiast wypychać pole wiadomości); baner „Install” (Zainstaluj) i pasek odtwarzania nie są już wyświetlane na stałe.
- Naprawiono: uszkodzona reguła CSS, `<h1>` dla tytułu aplikacji, `<header>`/`<footer>` i etykieta pola ID modelu; 0 naruszeń axe-core przy 1280 i 360 px.
- Bez zmian: handlery inline `onclick` (≈300) oraz `eval`/`new Function` z uruchamiania bloków kodu pozostają (CSP dopuszcza `'unsafe-inline'`); ich usunięcie wymaga szerszego refaktoryzowania.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Streszczenie po angielsku

LocalMind to działający w przeglądarce interfejs czatu dla małych modeli językowych (Qwen3, LFM2) uruchamianych przez transformers.js i WebGPU, z RAG na lokalnych dokumentach, rozgałęzianiem rozmów, eksportami i panelem audytu sieci. Modele są pobierane raz z huggingface.co; Pyodide i `.wasm` ONNX Runtime ładują się na żądanie z przypiętych adresów URL cdn.jsdelivr.net i są weryfikowane SHA-256; transformers.js, pdf.js, KaTeX i Mermaid są dołączone lokalnie. Ustawienia i czaty są w localStorage (klucze `lm_`). Interfejs jest po rumuńsku.
