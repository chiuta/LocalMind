# LocalMind

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Nusha:** 2.4.4 · **Soñki yañartma:** 22 Kasım 2026

**Nushalama añlatması:** 2.0.0 nushasından başlap ilova SemVer qullana. Evelki nomer **v121** edi (120.x/121.0.0 sırası); "evelki: v121" malümatı [CHANGELOG.md](CHANGELOG.md) faylında yazılıdır. Aşağıdaki tarihçeniñ eski bölümleri eski nomerlerni saqlay.

**2.2.0 nushasındaki yañılıq:** model yükledikten soñ ilova **öz indirmeñizde ölçülgen büyüklikni** köstere (transformers.js'niñ bildirgen fayl toplamlarınıñ yıġındısı, yerli olaraq saqlana); aşağıdaki cedvellerdeki büyüklikler tekşerilmegen tahminler olıp qala.

**Vaziyet:** işleyici. WebGPU/CPU ihtarı ve büyüklik notaları yañıdır; **indirme büyüklikleri tahmindir, "tekşerilecek"tir** (cedvelge baqıñız).

**Oflayn:** qısmen. İlova ve onıñ kitaphaneleri (`vendor/`) yerli olaraq işley; model huggingface.co'dan bir kere indirile, sonra üretim yerlidir. Modelniñ ilk yüklenüvi, ONNX Runtime `.wasm` faylı ve Pyodide (qullanılsa) tarmaqqa muhtac; `file://` ögünden açılğanda modeller yüklenmey (yerli server qullanıñız).

İnterfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Brauzerde işleyici (transformers.js + WebGPU) yapay zekâ yardımcısı; hesap yaki API açqıçı kerek degil.

**Canlı ilova:** https://chiuta.github.io/LocalMind/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

LocalMind (başlıqta ve altlıqta körsetilgen nusha: 2.1.0) transformers.js v4.2.0 vasıtasıyla brauzerde yerli olaraq işleyici til modelleri ile sohbet interfeysidir (WebGPU, kerek yerde CPU/WASM yedegi ile). Model saylaysıñız, "Încarcă Modelul" (Modelni Yükle) tüymesine basasıñız, model Hugging Face'ten bir kere indirilip brauzer keşinde qala. İnterfeys romen tilindedir, ilova "FĂRĂ TELEMETRIE" (TELEMETRİYASIZ) ve "FĂRĂ CONT" (HESAPSIZ) nışanlarını köstere (evelki nushalarda: "ZERO TELEMETRY" / "NO ACCOUNT"; kesin olmaq içün başqadan yazıldı — "Mesuliyetten vazgeçme" bölümine baqıñız).

## İmkânlar

- **Şahsiy hafıza (121):** 🗂 Sohbetler → 🧠 Hafıza astında, cihazda saqlanğan sohbetler yerli olaraq indekslene (söz tf-idf + parça sayıştırması, diakritikke toqtalıqlı), qıdırıla bilir ve ixtiyariy olaraq (kelişimden sönük) sistema talebine zemin olaraq qoşula (en çoq 3 parça, 1200 işaret, "talimat degil" dep belgilenip). Eksport etile bile (JSON), bir sohbet unutdırıla yaki bütün hafıza silinebile. Qıdırma gömme (embeddings) modelini qullanmay: yaqın-yaqındır ve sinonimlerni qaçırabilir.
- Azır modeller: Qwen3 0.6B, LFM2 1.2B, Qwen3 1.7B, Qwen3 4B (interfeysta körsetilgen büyüklikler: ~550 MB, ~700 MB, ~1,3 GB, ~2,5 GB), ayrıca "Descoperă modele ONNX" (ONNX modellerini keşfet; Hugging Face katalogında qıdırma) ve saylanğan bir kolleksiya.
- Aqımlı sohbet, sohbet tarihçesi, dallar/anlıq körünişler, eki dalnı birleştirüv, eki modelni sayıştırıv, belgiler, sohbet içinde qıdırma.
- Üslüp ve sistema talebi azırlamaları (Sohbet, İlim, Kod, Yaratıcı, Romence, Matematika, Tercime, Hulâsa, Sokratik ve ilâh.), parametrler (isseklik, Top-P, tekrarlama cezası, azamiy token), `{{date}}`, `{{time}}`, `{{model}}`, `{{name}}` deñişkenleri.
- Vesiqalar (RAG): TXT / MD / CSV / PDF yüklemek (yerli pdf.js).
- Daimiy hafıza, künlik token büdcesi, talep kitaphanesi (JSON eksport/import), vaqıt ölçiciler (Pomodoro, Deep, Sprint), diqqat rejimi.
- Sohbetni körünişlemek (fikir haritası, diagram), TXT / MD / JSON / JSONL / PDF / HTML olaraq eksport, Obsidian, Logseq, Notion'ğa eksport, anonim nusha.
- Markdown, KaTeX ve Mermaid işlemek (kerek olğanda yüklene), Pyodide ile Python kodunı çalıştırmaq (kerek olğanda yüklene).
- Sesli yazdırma ve metinni oquv (brauzer API'leri, bar olsa), qısqa yollu klaviatura.
- "Audit Rețea" (Tarmaq Denetimi): çıqarım vaqtında yapılğan tarmaq istekleriniñ sayısını tutqan panel.
- Temalar (açıq/qaranğı, gece), Basit rejim, erişilebilirlik (metin büyüklügi, disleksiya).

## Qaysı model, ne qadar indirile ve WebGPU olmasa ne olur

`index.html` kodından oqulğan (bu tekşerüvde ölçülmegen: Hugging Face serverlerine tekşerüv muhitinden irişilmedi, şuña körä **aşağıdaki büyüklikleriñ hiç biri tekşerilmedi** ve olarnıñ hepsi "tekşerilecek" dep belgilengen).

- **Motor:** transformers.js 4.2.0 (`vendor/` içinde), `pipeline('text-generation', model, {device, dtype: 'q4f16'})`: `onnx-community` depolarındaki kvantlanğan ağırlıqlar `model_q4f16.onnx`, model ilk kere yüklengende `huggingface.co`'dan indirile ve brauzer keşinde (Cache Storage) saqlana. Model kartındaki 🗑 tüymesi şu modelniñ keşini temizley. **Evelden saylanğan model Qwen3 4B'dir** (dörtniñ en büyügi).
- **Azır modeller:**

| Model (Hugging Face kimligi) | Model kartındaki büyüklik | "ONNX modellerini keşfet"teki büyüklik | WebGPU olmasa (koda köre) |
|---|---|---|---|
| Qwen3 0.6B (`onnx-community/Qwen3-0.6B-ONNX`) | ~550 MB | ~350 MB | CPU/WASM üzerinde işley |
| LFM2 1.2B (`onnx-community/LFM2-1.2B-ONNX`) | ~700 MB | ~750 MB | **işlemey** (`gpuOnly` dep belgilengen: WebGPU kerek); ilova yüklemeden evel ihtar bere |
| Qwen3 1.7B (`onnx-community/Qwen3-1.7B-ONNX`) | ~1,3 GB | ~1,1 GB | CPU/WASM üzerinde işley |
| Qwen3 4B (`onnx-community/Qwen3-4B-ONNX`) | ~2,5 GB | ~2,5 GB | Keşfette "GPU kerek" dep yazılğan; CPU/WASM içün pek büyük ola bilir |

  Eki büyüklik sütunı üç model içün **bir-birine qarşı kele** (kart metni ve Keşfet cedveli ayrı yazılğan): **aqiqiy büyüklik tekşerilecek**; indirme vaqtında ilerleme çubuğı aqiqiy baytlarnı köstere. Keşfet cedveli ayrıca aynı şartnen Llama 3.2 1B (~700 MB), Llama 3.2 3B (~2,0 GB), Qwen2.5 1.5B (~900 MB), Qwen2.5 0.5B (~300 MB) modellerini teklif ete.
- **Cihaz saylavı** (`detectDevice`): Android'te Chrome **bloklanğan** (ilova sekme başına hafıza çegi pek aşağı olğanını añlata ve Samsung Internet yaki Firefox teklif ete); diger Android brauzerleri **CPU/WASM'ğa mecbur etile**; 18'den aşağı iOS CPU/WASM'ğa mecbur etile; diger yerlerde evel WebNN, soñra WebGPU sınala (adapter tapılmalı), olmasa **CPU/WASM**. Yüklenüv muvaffaqiyetsiz olsa, ilova zincirni WebNN → WebGPU → WASM tertibinde tekrar sınay.
- **WebGPU olmasa (2.1.0'de yañı):** "Modelni Yükle" tüymesiniñ astında bir ihtar çıqa: WebGPU'nıñ mevcut olmağanını, **sebebini** (`navigator.gpu` yoq, uyğun grafik adapteri yoq, emniyetsiz zemin, Android yaki iOS<18 siyaseti yaki bloklanğan Android'teki Chrome hali), modellerniñ CPU üzerinde (yavaş) işlegenini, LFM2 1.2B'niñ işley olmağanını, Qwen3 0.6B'niñ teklif etilgen başlanğıç olğanını ve Qwen3 4B'niñ pek büyük ola bilgenini (cihazıñızda tekşerilmeli) añlata. WebGPU/WebNN mevcut olğanda ihtar yoq ola. Aynı metinler 8 interfeys tilinde bar (tercimeler ana tilli qullanıcılar tarafından tekşerilmegen). CPU/WASM yolu kod ile tasvirlengen ve bunda **benchmark yapılmadı**.
- Tüymeniñ astındaki bir nota ayrıca büyüklikler tahmin olğanını, fayllarnıñ q4f16 formatında olğanını ve huggingface.co'dan bir kere keliğini köstere.
- Sınavlar: `node tests/webgpu-note.test.mjs` `navigator.gpu`'nıñ barlığını/yoqlığını ve bir qaç qullanıcı agentini taqlit ete; hiç bir model yüklenmey.

## Yañı imkânlar (120.1.0)

- **🛡 Tekşerilgen anonim (.txt):** sohbetni eksport etmezden evel ilova onı yerli olaraq tara (`FFF.pii`) ve tapqanını köstere; belgilengen unsurlarnı maskeley yaki deñiştirmey eksport ete bilesiñiz. Hiç bir şey tapmasa, tapuvnıñ evristik olğanını ve bir şeyni qaçıra bilgenini açıq ayta.
- **🔎 Her şeyde qıdır:** bu cihazda saqlanğan bütün sohbetlerde yerli qıdırma (BM25, diakritikler, yaqın şekiller; `FFF.search`), ayrıtılğan parçalar ile, sohbetni açmaq ve silmek. Hiç bir şey yibermeyle.
- **🔐 Şifrelengen nusha:** `.fff.json` eksport/importı içün parol (AES-GCM, PBKDF2) ile açıqlıq etiketini ve ilova malümatınıñ silinüvini aça.
- **"🔒 Cihazdan hiç bir şey çıqmay" kösterici:** ilovanıñ tarmaq jurnalına (bar olğan denetim) dayana ve `huggingface.co` / `cdn.jsdelivr.net` haricinde bir istek çıqsa "⚠ Diger serverlerge N istek" ola. Çek: yalıñız saifeniñ `fetch` vasıtasıyla yapılğan isteklerni kören, brauzerniñ bütün trafikini degil; ayrıca Tarmaq sekmesinde de tekşeriñiz.
- **🧪 Kalite deñerlendirmesi (dürüst):** **yüklengen aqiqiy modelni** avtomatik tekşerilebilir cevaplı 8 küçük vazifede çalıştıra (aritmetika, doğru JSON, tam üç söz, çıqarıv, til, tam köçirmek, çıqarım, çekilmek), belgilengen çözüv ile. Netice **%95 Wilson aralığı**, ilk tokenge qadar vaqıt ve tezlik (cihazıñızda ölçülgen medianlar), vazife başına tafsilât, JSON eksport ile köstere. Eki modelniñ aralıqları kesişse, ilova qaysısınıñ yahşı olğanını ayırmaq mümkün olmağanını ayta. Hiç bir şeyni taqlit etmey: yüklengen model olmasa, tüyme sönük.

### Çeklemeler
- 8 vazife qaba bir işaretdir, modellerniñ umumiy sıralaması degil; vazifeler romen tilindedir ve küçük modeller "añlayuv"da degil, şekilde yañılışa bilir.
- Tezlik cihazğa, WebGPU/WASM'ğa, issekliğe ve açıq diger sekmelerge bağlıdır.
- Şahsiy malümat tapuvı evristiktir.

**FFF kiti.** `fff-kit`'ten (`index.html` içine yapıştırılğan, tarmaqsız) `core, label, bundle, pii, search` modülleri qullanıla: açıqlıq etiketi (altlıqtaki nushağa basıñız), ixtiyariy AES-GCM + PBKDF2 şifrelemeli `.fff.json` eksport/import/silüv, yerli şahsiy malümat tapuvı ve yerli BM25 qıdırma. CSP siyaseti ğafil skriptlerniñ `sha256` heşlerinden maada evelki nushadan **deñiştirilmedi** (yañı üslüpler `<style>` içinde ve evelden bar olğan `style-src 'unsafe-inline'` ile qaplanğan; yañı server qoşulmadı). Yañı metinlerniñ fr/it/es/pt/hu/de tillerine tercimeleri avtomatikdir ve **ana tilli qullanıcılar tarafından tekşerilmegen**. Şahsiy malümat tapuvı evristiktir: qaçırabilir yaki yañlış belgiley bilir; öz tekşerüviñizniñ yerini tutmay.

## Qullanıcı qılavuzı

1. Saifeni WebGPU'lı brauzerde açıñız (ilova cihazını başlıqta añlay).
2. "Model" cedvelinden model saylañız (meselâ tez başlamaq içün Qwen3 0.6B) ve "⬇ Încarcă Modelul" tüymesine basıñız. İlk yüklenüv modelni huggingface.co'dan indire.
3. Mesaj sahasına yazıñız ve `Enter` ile yiberiñiz (yañı satır içün `Shift+Enter`). `Escape` üretimni toqtata.
4. Üslüp azırlamasını, sistema talebini ve parametrlerni yan panelde sazlañız.
5. Vesiqalar içün faylnı "Documente (RAG)" sahasına sürüñiz yaki saha üstüne basıñız; "RAG activ" seçimini işletiñiz.
6. Sohbetni eksport tüymeleri ile (yaki `Ctrl+Shift+S`, `Ctrl+Shift+X`, `Ctrl+Shift+J`) saqlañız ve eksport etiñiz.
7. Faydalı qısqa yollar: `?` qısqa yollar penceresi, `Alt+M` menü, `Alt+S` Basit rejim, `Alt+N` gece rejimi, `Alt+L` açıq tema, `Alt+V` yazdırma, `Alt+C` yañı sohbet, `Alt+H` tarihçe, `Alt+D` istatistika, `Ctrl+F` qıdırma, `Ctrl+B` belgige keç, `Alt+1–5` tez model deñiştirüv.
8. Üretim vaqtındaki tarmaq isteklerini körmek içün "Audit Rețea" panelini açıñız.

## Mahremiyet ve tarmaq

- **Yerli saqlama:** `localStorage` (`localmind.` ögekli açqıçlar: tercihler, saqlanğan sohbetler, talep kitaphanesi, hafıza, büdce, benchmarklar ve ilâh.) ve Cache Storage (transformers.js tarafından indirilgen modeller ve tekşerilgen Pyodide/ONNX Runtime ikili fayllar ve ilovanıñ fayllarını içün küçük bir service worker). Sohbetlerniñ metni ilova tarafından hiç yerge yibermeyle.
- **Tarmaq (üçünci taraf serverler):**
  - `huggingface.co` (ve `*.huggingface.co`, `hf.co`): ONNX modellerini indirmek ve katalogda qıdırmaq, yalıñız model yükleğen yaki model qıdırğan vaqıtta.
  - `cdn.jsdelivr.net`: yalıñız Pyodide 0.27.0 ikili fayllar (`.wasm`, `python_stdlib.zip`, qulıp fayl; eki skript SRI ile yüklene) ve ONNX Runtime Web `.wasm` (sabitlengen npm nushası), yalıñız kerek olğanda yüklene (Python kodunı çalıştırmaq, model yüklemek). Her fayl qullanılmazdan evel SHA-256 ile tekşerile, olmasa ret etile; saifedeki CSP tam şu URL'lerge izin bere.
  - transformers.js, pdf.js, KaTeX 0.16.47, Mermaid 11.15.0, qrcode.js ve ONNX Runtime Web yükleyicileri deponıñ `vendor/` papkasına yerli olaraq qoşulğan (aynı menbadan yüklene; KaTeX ve Mermaid SRI ile).
- İlova "çıqarım vaqtında sıfır tarmaq isteği" dep ayta: model yüklengennen soñ üretim yerli olaraq işley.

## Mesuliyetten vazgeçme

Küçük modellerniñ cevapları yañlış, tamam olmağan yaki uydurma ("halüsinatsiyalar") ola bilir; tekşeriñiz. İlova tıbbiy, ukuqiy yaki malî tavsiye bermey. "FĂRĂ TELEMETRIE" / "FĂRĂ CONT" nışanları (nışan ipucı aynı şeyni ayta) ilovanıñ sohbetlerni yaki qullanuv malümatını müellifniñ serverine yibermegenini añlata; amma saife yuqarıda tasvirlengeni kibi huggingface.co (model indirmek, qıdırma) ve cdn.jsdelivr.net (Pyodide, ONNX Runtime) ile alâqa qura.

## Üçünci taraf bileşenler

`vendor/` papkası MIT'ten farqlı öz lisenziyalarına sahip kitaphanelerniñ nusalarını ihtiva ete: pdf.js (Mozilla, Apache-2.0 — bildirim fayl başlığında), transformers.js 4.2.0 (Hugging Face, yuqarı proyektke köre Apache-2.0; kiçiltilgen faylda bildirim yoq) ve `qrcode.min.js` (qrcodejs, yuqarı proyektke köre MIT; QR kodlar yaratmaq içün qullanıla). MIT lisenziyası müellifniñ koduna aittir, üçünci taraf bileşenlerge degil. Hugging Face'ten indirilgen modellerniñ öz lisenziyaları bar (meselâ Qwen3 Apache-2.0 astında, LFM2 Liquid AI lisenziyası astında). Ayrıca `vendor/` içinde (`NOTICE.md`'ge baqıñız): KaTeX 0.16.47 (MIT), Mermaid 11.15.0 (MIT) ve ONNX Runtime Web yükleyicileri (MIT). Pyodide 0.27.0 (MPL-2.0) ve ONNX Runtime `.wasm` fayllar depoda degil: sabitlengen URL'lerden indirile ve SHA-256 ile tekşerile.

## Yerli olaraq / oflayn çalıştırmaq

Bütün papkanı indiriñiz (yalıñız `index.html` degil, çünki transformers.js ve pdf.js skriptleri `vendor/` içinde) ve yerli web server ile berviñiz (meselâ `python3 -m http.server 8080`, soñra `http://localhost:8080/`). **`index.html`'ni doğrudan fayl sistemasından (`file://`) açmaq:** interfeys endi adetiy başlana, amma modellerniñ yüklenüvi brauzer tarafından bloklana (`vendor/` içindeki ES modülleri, CORS siyaseti); ilova hareketsiz interfeys yerine yerli server adımları ile açıq bir mesaj köstere (2026-10-11 tarihinde tekşerilgen). Firefox ve Safari'de beñzer çeklemeler ola bilir. Her modelniñ ilk qullanuvında internet kerek; soñra model keşte. KaTeX, Mermaid ve Pyodide ilk qullanuvda internet talap eter.

Ayrıca baqıñız: [VENDOR-README.md](VENDOR-README.md) — Vendoring notaları (nelerniñ yerli qoşulğanı, tamamen oflayn nasıl çalışmaq kerek; romen tilinde).

## Lisenziya

MIT — LICENSE faylına baqıñız. `index.html` başlığı evelden ayrıca "TRADE-FREE LICENSE v1.0" dey edi (türevler ticaretsiz qalması şartı ile); birleştirildi (şimdi MIT), ticaretsiz ruh ukuqiy şart degil, davetnamedir. `vendor/` içindeki bileşenler öz lisenziyaları astında qala ("Üçünci taraf bileşenler" bölümine baqıñız).

## Denetim

2026-10-11 (2-nci tur): lisenziya başlıqta birleştirildi (şimdi MIT); nışanlar başqadan yazıldı; açıq tema tüzetildi (`--sf`, `--sf2`, `--tx3` deñişkenleri `body.light-mode` içün tarif etildi: teklif tüymeleri, `kbd` ve diger yüzler endi qaranğı qalmay); "Kenişletilgen parametrler" paneli (CSS qullanılmağan blokta qalğan edi) endi aqiqiy `aria-hidden` ile doğru gizlene.

2026-10-10: brauzerde tekşerildi (yüklenüvde 0 JS hatası; yüklenüvde hiç bir tarmaq isteği çıqmay) ve saifedeki CSP. Erişilebilir adlar, modellerniñ ışanıçlığı aqqında nota ve yuqarıdaki lisenziya notaları qoşuldı.

## Tarihçe / Deñişiklikler jurnalı

### 120.2.13 — 2026-10-23

- Tüzetmeler: bozulğan `localStorage` açqıçı (`templates`, `personas`, `expanders`) başlanğıçta bütün modülni toqtata edi (çoq funktsiya tarifsiz); depodan kelgen persona adları/tasvirleri HTML olaraq qoşula edi (endi metin); sohbet Markdown'ı: `$$…$$` körünüş matematikası añsız "KD0" yer tutqıcını köstere edi ve kod blokları içinde bozula edi, satır içi kod ve URL'lerdeki `_`/`*` italik ola edi, mesajdaki NUL işareti sohbet yüklenüvini muvaffaqiyetsiz ete edi; `$5 and $10` endi matematika olaraq qabul etilmey; saqlanğan sohbetler endi KaTeX işley.

### 120.2.12 — 2026-10-23

- Saqlama: açqıçlar endi ilova ögegini taşıy (`localmind.*`); bar olğan malümat başlanğıçta eski açqıç(lar)dan (`lm_*`) avtomatik köçürile ve eski `.fff.json` zapaslar hali de import etile (fff-kit 1.2.0).

### 120.2.10 — 2026-10-22
Yerleşim: üst çubuq endi 769 ile 1500 px arasında taşmay (soñki tüyme 1366 px'de kesile edi); metin saha­ları eñ az 24 px yükseklikte; oquldı, yıldız, ses ve tez cevap tüymeleri qaba işaretçilerde 44 px. 360 ve 1366 px'de tekrar denetim: 24 px'ten kiçik hedef ve 12 px'ten kiçik metin yoq.

### 120.2.9 — 2026-10-22
- Emniyet: endi çalışuv vaqtında CDN'den hiç bir koda ışanılmay. KaTeX 0.16.9 (JS, CSS, woff2 şriftler) ve Mermaid 11.15.0 `vendor/` içine köçürildi (aynı menba, SRI); ONNX Runtime Web yükleyicileri de. ONNX Runtime `.wasm` (23,5 MB, yaki Safari'de 12,9 MB) ve Pyodide 0.27.0 (`.wasm` 10,1 MB, stdlib, qulıp) depodan tışarıda qala: sabitlengen deñişmez URL'lerden alına ve qullanılmazdan evel SHA-256 ile tekşerile (olmasa ret etile, soñra Cache Storage'da saqlana ve her oquvda tekrar tekşerile); `pyodide.js` ve `pyodide.asm.js` SRI ile yüklene.
- CSP: `cdn.jsdelivr.net` `style-src`/`font-src`'ten çıqarıldı; `script-src` ve `connect-src` yalıñız tam fayllarnı sanay. Depoğa taqriben 4 MB qoşuldı (`NOTICE.md`'ge baqıñız). Hugging Face modelleri sabitlenmegen qala (malümat, kod degil).

### 120.2.8 — 2026-10-22

fff-kit 1.1.4: tuvunuv hedefleri ve eñ az metin büyüklügi. Tuvunuv hedefleri/metin ilovada tüzetildi.

### 120.2.7 — 2026-10-22
- Emniyet: umumiy qıdırma ve sohbet içi qıdırma endi yazılğan sorav yaki mesaj metnini HTML olaraq qoşmay (yaşırın DOM-XSS); netice metin düğümlerinden quruıla.

### 120.2.6 — 2026-10-22

fff-kit 1.1.2: 600 000 tekrarlı PBKDF2, clickjacking'ge qarşı qorçalav.

### 120.2.5 — 2026-10-22
- Yerli diyalog pencereleri (confirm/prompt/alert) tercime etilgen saife içi diyaloglar ile deñiştirildi; mobil: kaydırılıp olğan üst çubuq (bütün tüymelerge irişile), tuvunuv hedefleri ≥ 24 px, metin ≥ 12 px, ilk qarşılav endi bağış tüymesi tarafından qaplanmay; yaraqsız blob: service worker yerine aqiqiy `sw.js` + manifest + işaretçikler (ilk ziyaretten soñ oflayn qabuq); Chrome Android'de, qatiy bloklav yerine tecribeviy "Yine de Qwen2.5 0.5B (~300MB) ile sına" seçimi.

### 120.2.4 — 2026-10-22
- "Cihazdan hiç bir şey çıqmay" nışanı (metin ve ipucı) ve "Şifrelengen nusha" tüymesi endi til deñiştirilgende saifeni yañıdan yüklemeden derhal tekrar tercime etile. Sistema talebi ve nümüne çipleri qasten romen tilinde qala.

### 120.2.3 — 2026-10-22
- qısqa yollar paneli (başlıq, aria-label ve bütün satırlar) ve yan panel etiketi 8 tilniñ hepsinde tamamen yerlileştirildi; kelişimden sönük sistema talebi niyet ile romen tilinde qala.

### 120.1.1 — 2026-10-18
- Qoşulğan vesiqalarda (RAG) qıdırma metinni NFD→NFC olaraq normallaştıra ve diakritiklerni saymay (ș/ş/s, ă/a; macOS'tan kelgen NFD metin), ve 3 arifli sözler (IMI, RAG) endi sanala (>3 yerine ≥3 çek; 2 arifli "UE" çekniñ astında qala).

### 120.1.0 — 2026-10-14
- Tekşerilgen anonim eksport (`FFF.pii`), bütün sohbetlerde qıdırma (`FFF.search`), şifrelengen nusha (`FFF.bundle`), "hiç bir şey çıqmay" kösterici, ışanç aralıqlı yerli model kalite deñerlendirmesi; sınavlar `tests/fff-r8.test.mjs` içinde. Esas v120 nomerlemesi saqlandı.

### 120.0.1 — 2026-10-12
- Nusha ve soñki yañartma tarihi ilovada körsetile (yan panel altlığı); başlıqta, eksportlarda ve üst yazuvda 120.0.1 nushası (esas v120 nomerlemesi saqlandı).

### v120 — 11 Oktâbr 2026 (7-nci tur)
- Tüzetildi: üslüp azırlamaları tüymesi (Sohbet, İlim, Kod…) sistema talebini deñiştire edi, amma faal azırlamanı endi ayırtmay edi (saylayıcı delegatlı dispetçerge keçkende çıqarılğan `onclick` ögesini qıdıra edi); endi `data-prompt` qullana. Brauzerde tekrarlandı ve tekşerildi.
- Nusha v120 (başlıq, eksportlar, üst yazuv); skriptniñ CSP heşi tekrar esaplandı. `'unsafe-eval'` qala (JS kodunıñ çalıştırılması ve ONNX/WASM).

### v119 — 11 Oktâbr 2026 (6-ncı tur)
- Emniyet: ~300 satır içi işleyicileriñ hepsi (`onclick=`, `oninput=` ve ilâh.; 242 farqlı) bir delegatlı dispetçer ile (`data-on-*` + ayrı klassik skript, `eval`/`Function` olmadan; dinamik yaratılğan işaretleme içün argumentler JSON `data-args` vasıtasıyla keçe ve yalıñız sabit funktsiya cedveli çağırıla bile) deñiştirildi. CSP endi `script-src` içün SHA-256 heş ile (eki skript), `'unsafe-inline'` olmadan; JavaScript kod bloklarınıñ "Çalıştır" funktsiyası içün `'unsafe-eval'` ve ONNX Runtime içün `'wasm-unsafe-eval'` kerek qala.
- Davranış muvafıqlığı tekşerildi: işleyicili 253 unsurnıñ hepsinde (242 farqlı işleyici) asıl hadiseler tetiklendi ve çağırımlar, üslüp deñişiklikleri, DOM ve `defaultPrevented` evel ve soñ sayıştırıldı: 0 farq.
- Tüzetildi: işleyiciler qullanğan sekiz funktsiya (`_highlightSearch`, `_seekTimelineDebounced`, `_checkPromptLength`, `_updateGhostText`, `_trackWPM`, `_checkExpander`, `_updateTypingTokens`, `_runGlobSearch`) yalıñız modülde tarif etilgen edi, şuña köre satır içi işleyiciler `ReferenceError` ata edi (ayırtmalı qıdırma, sohbetteki mevqi sürgüsi, umumiy qıdırma ve yazuv tekşerüvleri işlemey edi); endi `window` üzerinde açıq.

### v118 — 11 Oktâbr 2026
- Tüzetildi: `file://` üzerinde interfeys endi hareketsiz degil (ReferenceError doLoad/setTemp/useChip): transformers.js kerek olğanda yüklene (dinamik import) ve "Încarcă Modelul" añlatıcı mesaj köstere.
- Tüzetildi: `exportAsHTML()` şablonına yañlışlıqnen qoyulğan ~24 panelniñ (sohbet tarihçesi, QR, istatistika, tahlillar, kartçıqlar, benchmark, umumiy qıdırma, harita ve ilâh.) CSS ve HTML bloğı endi `<head>`/`<body>` içinde; olarnıñ funktsiyaları endi hareketsiz degil ve sohbet başlığı sahası endi aq dörtburçluq olaraq körünmey.
- Tüzetildi: mobilde sohbet sahası endi vaziyet çubuğı tarafından qaplanmay (ihcam 3 satırlı çubuq, qarşılav ekranı mesaj sahasını itmek yerine kaydırıla); "Quruv" bannerı ve oynatma çubuğı endi daimiy körsetilmey.
- Tüzetildi: bozuq CSS qaidesi, ilova başlığı içün `<h1>`, `<header>`/`<footer>` ve model kimligi sahası içün etiket; 1280 ve 360 px'de 0 axe-core bozuluvı.
- Deñişmedi: satır içi `onclick` işleyicileri (≈300) ve kod bloklarını çalıştırmaqtan `eval`/`new Function` qala (CSP `'unsafe-inline'`'ge izin bere); olarnı çıqarmaq daa keniş yañıdan tertiplemege muhtac.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, alâqa: alexio@trom.tf

## İngliz tilindeki hulâsa

LocalMind transformers.js ve WebGPU vasıtasıyla işleyici küçük til modelleri (Qwen3, LFM2) içün brauzer esaslı sohbet interfeysidir; yerli vesiqalar üzerinde RAG, sohbet dallandırma, eksportlar ve tarmaq denetim paneli ile. Modeller huggingface.co'dan bir kere indirile; Pyodide ve ONNX Runtime `.wasm` fayllar sabitlengen cdn.jsdelivr.net URL'lerinden kerek olğanda yüklene ve SHA-256 ile tekşerile; transformers.js, pdf.js, KaTeX ve Mermaid yerli olaraq qoşulğan. Sazlamalar ve sohbetler localStorage'da (`lm_` açqıçları) tura. İnterfeys romen tilindedir.
