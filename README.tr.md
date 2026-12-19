# LocalMind

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.4 · **Son güncelleme:** 22 Kasım 2026

**Sürümleme notu:** 2.0.0 sürümünden itibaren uygulama SemVer kullanır. Önceki numara **v121** idi (120.x/121.0.0 hattı); "önceki: v121" bilgisi [CHANGELOG.md](CHANGELOG.md) dosyasında kayıtlıdır. Aşağıdaki geçmişin eski bölümleri eski numaraları korur.

**2.2.0 sürümündeki yenilik:** bir model yükledikten sonra uygulama, **kendi indirmenizde ölçülen boyutu** gösterir (transformers.js'in bildirdiği dosya toplamlarının toplamı, yerel olarak saklanır); aşağıdaki listelerdeki boyutlar doğrulanmamış tahminler olarak kalır.

**Durum:** işlevsel. WebGPU/CPU uyarısı ve boyut notları yenidir; **indirme boyutları tahmindir, "doğrulanacak"tır** (tabloya bakın).

**Çevrimdışı:** kısmen. Uygulama ve kitaplıkları (`vendor/`) yerel olarak çalışır; bir model huggingface.co'dan bir kez indirilir, ardından üretim yereldir. Bir modelin ilk yüklenmesi, ONNX Runtime `.wasm` dosyası ve Pyodide (kullanılırsa) ağa ihtiyaç duyar; `file://` üzerinden açıldığında modeller yüklenmez (yerel bir sunucu kullanın).

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tarayıcıda çalışan (transformers.js + WebGPU), hesap veya API anahtarı gerektirmeyen bir yapay zekâ asistanı.

**Canlı uygulama:** https://chiuta.github.io/LocalMind/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

LocalMind (başlıkta ve alt bilgide görünen sürüm: 2.1.0), transformers.js v4.2.0 aracılığıyla tarayıcıda yerel olarak çalışan dil modelleriyle bir sohbet arayüzüdür (WebGPU; uygun olduğunda CPU/WASM yedeğiyle). Bir model seçersiniz, "Încarcă Modelul" (Modeli Yükle) düğmesine basarsınız ve model Hugging Face'ten bir kez indirilip tarayıcı önbelleğinde kalır. Arayüz Rumencedir ve uygulama "FĂRĂ TELEMETRIE" (TELEMETRİ YOK) ve "FĂRĂ CONT" (HESAP YOK) rozetlerini gösterir (önceki sürümlerde: "ZERO TELEMETRY" / "NO ACCOUNT"; kesin olmak için yeniden ifade edildi — bkz. "Sorumluluk reddi").

## Özellikler

- **Kişisel bellek (121):** 🗂 Sohbetler → 🧠 Bellek altında, cihazda kayıtlı sohbetler yerel olarak dizinlenir (sözcük tf-idf + parça eşleştirme, aksan toleranslı), aranabilir ve isteğe bağlı olarak (varsayılan olarak kapalı) sistem istemine bağlam olarak eklenir (en fazla 3 parça, 1200 karakter, "talimat değildir" olarak işaretli). Dışa aktarılabilir (JSON), tek bir sohbet unutturulabilir veya tüm bellek silinebilir. Arama bir gömme (embeddings) modeli KULLANMAZ: yaklaşıktır ve eş anlamlıları kaçırabilir.
- Hazır modeller: Qwen3 0.6B, LFM2 1.2B, Qwen3 1.7B, Qwen3 4B (arayüzde gösterilen boyutlar: ~550 MB, ~700 MB, ~1,3 GB, ~2,5 GB), ayrıca "Descoperă modele ONNX" (ONNX modellerini keşfet; Hugging Face kataloğunda arama) ve seçilmiş bir koleksiyon.
- Akışlı sohbet, sohbet geçmişi, dallar/anlık görüntüler, iki dalı birleştirme, iki modeli karşılaştırma, yer imleri, sohbet içinde arama.
- Stil ve sistem istemi ön ayarları (Sohbet, Bilim, Kod, Yaratıcı, Rumence, Matematik, Çeviri, Özet, Sokratik vb.), parametreler (sıcaklık, Top-P, tekrar cezası, azami belirteç), `{{date}}`, `{{time}}`, `{{model}}`, `{{name}}` değişkenleri.
- Belgeler (RAG): TXT / MD / CSV / PDF yükleme (yerel pdf.js).
- Kalıcı bellek, günlük belirteç bütçesi, istem kitaplığı (JSON dışa/içe aktarma), zamanlayıcılar (Pomodoro, Deep, Sprint), odak modu.
- Sohbet görselleştirme (zihin haritası, diyagram), TXT / MD / JSON / JSONL / PDF / HTML olarak dışa aktarma, Obsidian, Logseq, Notion'a dışa aktarma, anonim sürüm.
- Markdown, KaTeX ve Mermaid işleme (gerektiğinde yüklenir), Pyodide ile Python kodu çalıştırma (gerektiğinde yüklenir).
- Sesle dikte ve metin okuma (tarayıcı API'leri, varsa), kısayollu klavye.
- "Audit Rețea" (Ağ Denetimi): çıkarım sırasında yapılan ağ isteklerini sayan bir panel.
- Temalar (açık/koyu, gece), Basit mod, erişilebilirlik (metin boyutu, disleksi).

## Hangi model, ne kadar indirilir ve WebGPU olmadan ne olur

`index.html` kodundan okunmuştur (bu incelemede ölçülmemiştir: Hugging Face sunucularına inceleme ortamından erişilemedi, bu yüzden **aşağıdaki hiçbir boyut doğrulanmadı** ve hepsi "doğrulanacak" olarak işaretlidir).

- **Motor:** transformers.js 4.2.0 (`vendor/` içinde paketlenmiş), `pipeline('text-generation', model, {device, dtype: 'q4f16'})`: `onnx-community` depolarındaki nicemlenmiş ağırlıklar `model_q4f16.onnx`, bir model ilk kez yüklendiğinde `huggingface.co` adresinden indirilir ve tarayıcı önbelleğinde (Cache Storage) tutulur. Bir model kartındaki 🗑 düğmesi o modelin önbelleğini temizler. **Önceden seçili model Qwen3 4B'dir** (dördünün en büyüğü).
- **Hazır modeller:**

| Model (Hugging Face kimliği) | Model kartındaki boyut | "ONNX modellerini keşfet" içindeki boyut | WebGPU olmadan (koda göre) |
|---|---|---|---|
| Qwen3 0.6B (`onnx-community/Qwen3-0.6B-ONNX`) | ~550 MB | ~350 MB | CPU/WASM üzerinde çalışır |
| LFM2 1.2B (`onnx-community/LFM2-1.2B-ONNX`) | ~700 MB | ~750 MB | **çalışmaz** (`gpuOnly` olarak işaretli: WebGPU gerekir); uygulama yüklemeden önce uyarır |
| Qwen3 1.7B (`onnx-community/Qwen3-1.7B-ONNX`) | ~1,3 GB | ~1,1 GB | CPU/WASM üzerinde çalışır |
| Qwen3 4B (`onnx-community/Qwen3-4B-ONNX`) | ~2,5 GB | ~2,5 GB | Keşfet'te "GPU gerekir" olarak listelenir; CPU/WASM için fazla büyük olabilir |

  İki boyut sütunu üç model için **çelişir** (kart metni ve Keşfet listesi ayrı ayrı yazılmıştır): **gerçek boyut doğrulanacaktır**; indirme sırasında ilerleme çubuğu gerçek bayt sayısını gösterir. Keşfet listesi ayrıca aynı çekinceyle Llama 3.2 1B (~700 MB), Llama 3.2 3B (~2,0 GB), Qwen2.5 1.5B (~900 MB), Qwen2.5 0.5B (~300 MB) modellerini sunar.
- **Aygıt seçimi** (`detectDevice`): Android'de Chrome **engellenir** (uygulama, sekme başına bellek sınırının çok düşük olduğunu açıklar ve Samsung Internet veya Firefox önerir); diğer Android tarayıcıları **CPU/WASM'e zorlanır**; 18 altı iOS CPU/WASM'e zorlanır; diğer yerlerde önce WebNN, sonra WebGPU denenir (bir adaptör bulunmalıdır), aksi halde **CPU/WASM** kullanılır. Yükleme başarısız olursa uygulama zinciri WebNN → WebGPU → WASM sırasıyla yeniden dener.
- **WebGPU olmadan (2.1.0'da yeni):** "Modeli Yükle" düğmesinin altında bir uyarı görünür: WebGPU'nun kullanılamadığını, **nedenini** (`navigator.gpu` yok, uyumlu grafik adaptörü yok, güvenli olmayan bağlam, Android veya iOS<18 politikası veya engellenmiş Android'de Chrome durumu), modellerin CPU üzerinde (daha yavaş) çalıştığını, LFM2 1.2B'nin çalışamayacağını, Qwen3 0.6B'nin önerilen başlangıç olduğunu ve Qwen3 4B'nin fazla büyük olabileceğini (cihazınızda denetlenmelidir) belirtir. WebGPU/WebNN kullanılabilir olduğunda uyarı kaybolur. Aynı metinler 8 arayüz dilinde mevcuttur (çeviriler anadili konuşanlarca doğrulanmamıştır). CPU/WASM yolu kodla tanımlanmıştır ve burada **performans testine tabi tutulmamıştır**.
- Düğmenin altındaki bir not ayrıca boyutların tahmin olduğunu, dosyaların q4f16 biçiminde olduğunu ve huggingface.co'dan bir kez geldiğini belirtir.
- Testler: `node tests/webgpu-note.test.mjs`, `navigator.gpu` varlığını/yokluğunu ve çeşitli kullanıcı aracılarını simüle eder; hiçbir model yüklenmez.

## Yeni özellikler (120.1.0)

- **🛡 Doğrulanmış anonim (.txt):** bir sohbeti dışa aktarmadan önce uygulama onu yerel olarak tarar (`FFF.pii`) ve bulduklarını gösterir; işaretli öğeleri maskeleyebilir veya değiştirmeden dışa aktarabilirsiniz. Hiçbir şey bulamazsa, tespitin sezgisel olduğunu ve bir şeyi kaçırabileceğini açıkça belirtir.
- **🔎 Her şeyde ara:** bu cihazda kayıtlı tüm sohbetlerde yerel arama (BM25, aksanlar, yakın biçimler; `FFF.search`), vurgulanmış parçacıklarla, bir sohbeti açma ve silme. Hiçbir şey gönderilmez.
- **🔐 Şifreli kopya:** `.fff.json` dışa/içe aktarma için bir parola ile (AES-GCM, PBKDF2) şeffaflık etiketini ve uygulama verilerinin silinmesini açar.
- **"🔒 Hiçbir şey cihazdan çıkmaz" göstergesi:** uygulamanın ağ günlüğüne (mevcut denetim) dayanır ve `huggingface.co` / `cdn.jsdelivr.net` dışında herhangi bir istek görünürse "⚠ Diğer sunuculara N istek" olur. Sınırlama: yalnızca sayfanın `fetch` işlevi üzerinden yapılan istekleri görür, tarayıcının tüm trafiğini değil; ayrıca Ağ sekmesinde de kontrol edin.
- **🧪 Kalite değerlendirmesi (dürüst):** **yüklü gerçek modeli** otomatik olarak doğrulanabilir yanıtlı 8 küçük görev üzerinde çalıştırır (aritmetik, geçerli JSON, tam üç sözcük, çıkarma, dil, tam kopyalama, çıkarım, kaçınma), belirlenimci kod çözme ile. Puanı **%95 Wilson aralığı**, ilk belirtece kadar süre ve hız (cihazınızda ölçülen medyanlar), görev başına ayrıntılar, JSON dışa aktarma ile gösterir. İki modelin aralıkları örtüştüğünde, uygulama hangisinin daha iyi olduğuna karar verilemeyeceğini söyler. Hiçbir şeyi simüle etmez: yüklü model yoksa düğme devre dışıdır.

### Sınırlamalar
- 8 görev kaba bir sinyaldir, modellerin genel bir sıralaması değildir; görevler Rumencedir ve küçük modeller "anlamada" değil biçimde başarısız olabilir.
- Hız; cihaza, WebGPU/WASM'e, sıcaklığa ve açık diğer sekmelere bağlıdır.
- Kişisel veri tespiti sezgiseldir.

**FFF kiti.** `fff-kit` kitinden (`index.html` içine yapıştırılmış, ağsız) `core, label, bundle, pii, search` modülleri kullanılır: bir şeffaflık etiketi (alt bilgideki sürüme basın), isteğe bağlı AES-GCM + PBKDF2 şifrelemeli `.fff.json` dışa/içe aktarma/silme, yerel kişisel veri tespiti ve yerel BM25 arama. CSP politikası, satır içi betiklerin `sha256` özetleri dışında önceki sürümden **değiştirilmemiştir** (yeni stiller `<style>` içindedir ve zaten mevcut olan `style-src 'unsafe-inline'` kapsamındadır; yeni sunucu eklenmedi). Yeni metinlerin fr/it/es/pt/hu/de dillerine çevirileri otomatiktir ve **anadili konuşanlarca denetlenmemiştir**. Kişisel veri tespiti sezgiseldir: kaçırabilir veya yanlış işaretleyebilir; kendi denetiminizin yerini tutmaz.

## Kullanım kılavuzu

1. Sayfayı WebGPU'lu bir tarayıcıda açın (uygulama aygıtı üst bilgide algılar).
2. "Model" listesinden bir model seçin (örneğin hızlı başlangıç için Qwen3 0.6B) ve "⬇ Încarcă Modelul" düğmesine basın. İlk yükleme modeli huggingface.co'dan indirir.
3. Mesaj alanına yazın ve `Enter` ile gönderin (yeni satır için `Shift+Enter`). `Escape` üretimi durdurur.
4. Stil ön ayarını, sistem istemini ve parametreleri yan panelden ayarlayın.
5. Belgeler için bir dosyayı "Documente (RAG)" alanına sürükleyin veya alana tıklayın; "RAG activ" seçeneğini etkinleştirin.
6. Sohbeti dışa aktarma düğmeleriyle (veya `Ctrl+Shift+S`, `Ctrl+Shift+X`, `Ctrl+Shift+J`) kaydedin ve dışa aktarın.
7. Yararlı kısayollar: `?` kısayollar penceresi, `Alt+M` menü, `Alt+S` Basit mod, `Alt+N` gece modu, `Alt+L` açık tema, `Alt+V` dikte, `Alt+C` yeni sohbet, `Alt+H` geçmiş, `Alt+D` istatistikler, `Ctrl+F` arama, `Ctrl+B` yer imine atla, `Alt+1–5` hızlı model değiştirme.
8. Üretim sırasındaki ağ isteklerini görmek için "Audit Rețea" panelini açın.

## Gizlilik ve ağ

- **Yerel depolama:** `localStorage` (`localmind.` önekli anahtarlar: tercihler, kayıtlı sohbetler, istem kitaplığı, bellek, bütçe, kıyaslamalar vb.) ve Cache Storage (transformers.js tarafından indirilen modeller, doğrulanmış Pyodide/ONNX Runtime ikili dosyaları ve uygulamanın dosyaları için küçük bir service worker). Sohbetlerin metni uygulama tarafından hiçbir yere gönderilmez.
- **Ağ (üçüncü taraf sunucular):**
  - `huggingface.co` (ve `*.huggingface.co`, `hf.co`): ONNX modellerinin indirilmesi ve katalogda arama, yalnızca bir model yüklediğinizde veya model aradığınızda.
  - `cdn.jsdelivr.net`: yalnızca Pyodide 0.27.0 ikili dosyaları (`.wasm`, `python_stdlib.zip`, kilit dosyası; iki betik SRI ile yüklenir) ve ONNX Runtime Web `.wasm` (sabitlenmiş npm sürümü); yalnızca gerektiğinde yüklenir (Python kodu çalıştırma, model yükleme). Her dosya kullanımdan önce SHA-256 ile doğrulanır, aksi halde reddedilir; sayfadaki CSP tam olarak bu URL'lere izin verir.
  - transformers.js, pdf.js, KaTeX 0.16.47, Mermaid 11.15.0, qrcode.js ve ONNX Runtime Web yükleyicileri, deponun `vendor/` klasörüne yerel olarak dahil edilmiştir (aynı kaynaktan yüklenir; KaTeX ve Mermaid SRI ile).
- Uygulama "çıkarım sırasında sıfır ağ isteği" olduğunu belirtir: model yüklendikten sonra üretim yerel olarak çalışır.

## Sorumluluk reddi

Küçük modellerin yanıtları yanlış, eksik veya uydurma ("halüsinasyon") olabilir; doğrulayın. Uygulama tıbbi, hukuki veya mali tavsiye vermez. "FĂRĂ TELEMETRIE" / "FĂRĂ CONT" rozetleri (rozet ipucu aynı şeyi söyler), uygulamanın sohbetleri veya kullanım verilerini yazarın bir sunucusuna göndermediği anlamına gelir; ancak sayfa, yukarıda açıklandığı gibi huggingface.co (model indirme, arama) ve cdn.jsdelivr.net (Pyodide, ONNX Runtime) ile iletişim kurar.

## Üçüncü taraf bileşenler

`vendor/` klasörü, MIT'ten farklı kendi lisanslarına sahip kitaplıkların kopyalarını içerir: pdf.js (Mozilla, Apache-2.0 — bildirim dosya başlığındadır), transformers.js 4.2.0 (Hugging Face, üst proje uyarınca Apache-2.0; küçültülmüş dosya bildirimi içermez) ve `qrcode.min.js` (qrcodejs, üst proje uyarınca MIT; QR kodları üretmek için kullanılır). MIT lisansı yazarın koduna uygulanır, üçüncü taraf bileşenlere değil. Hugging Face'ten indirilen modellerin kendi lisansları vardır (örn. Qwen3 Apache-2.0 altında, LFM2 Liquid AI lisansı altında). Ayrıca `vendor/` içinde (bkz. `NOTICE.md`): KaTeX 0.16.47 (MIT), Mermaid 11.15.0 (MIT) ve ONNX Runtime Web yükleyicileri (MIT). Pyodide 0.27.0 (MPL-2.0) ve ONNX Runtime `.wasm` dosyaları depoda değildir: sabitlenmiş URL'lerden indirilir ve SHA-256 ile doğrulanır.

## Yerel olarak / çevrimdışı çalıştırma

Dizinin tamamını indirin (yalnızca `index.html` değil, çünkü transformers.js ve pdf.js betikleri `vendor/` içindedir) ve yerel bir web sunucusuyla sunun (örn. `python3 -m http.server 8080`, ardından `http://localhost:8080/`). **`index.html` dosyasını doğrudan dosya sisteminden (`file://`) açmak:** arayüz artık normal şekilde başlar, ancak modellerin yüklenmesi tarayıcı tarafından engellenir (`vendor/` içindeki ES modülleri, CORS politikası); uygulama, etkisiz bir arayüz yerine yerel sunucu adımlarını içeren açık bir mesaj gösterir (2026-10-11 tarihinde doğrulandı). Firefox ve Safari'de benzer kısıtlamalar olabilir. Her modelin ilk kullanımında internet gereklidir; sonrasında model önbellektedir. KaTeX, Mermaid ve Pyodide ilk kullanımda internet gerektirir.

Ayrıca bkz.: [VENDOR-README.md](VENDOR-README.md) — Vendoring notları (yerel olarak nelerin paketlendiği, tamamen çevrimdışı nasıl çalışılacağı; Rumence).

## Lisans

MIT — LICENSE dosyasına bakın. `index.html` başlığı eskiden ayrıca "TRADE-FREE LICENSE v1.0" der (türevlerin ticaretsiz kalması koşuluyla); birleştirildi (şu anda MIT), ticaretsiz ruh yasal bir koşul değil, bir davet olarak kalır. `vendor/` içindeki bileşenler kendi lisansları altında kalır ("Üçüncü taraf bileşenler" bölümüne bakın).

## Denetim

2026-10-11 (2. tur): lisans başlıkta birleştirildi (şu anda MIT); rozetler yeniden ifade edildi; açık tema düzeltildi (`--sf`, `--sf2`, `--tx3` değişkenleri `body.light-mode` için tanımlandı: öneri düğmeleri, `kbd` ve diğer yüzeyler artık koyu kalmaz); "Gelişmiş parametreler" paneli (CSS kullanılmayan bir blokta kalmıştı) artık gerçek bir `aria-hidden` ile doğru şekilde gizlenir.

2026-10-10: tarayıcıda doğrulandı (yüklemede 0 JS hatası; yüklemede hiçbir ağ isteği çıkmaz) ve sayfadaki CSP. Erişilebilir adlar, modellerin güvenilirliğine ilişkin bir not ve yukarıdaki lisans notları eklendi.

## Geçmiş / Değişiklik günlüğü

### 120.2.13 — 2026-10-23

- Düzeltmeler: bozulmuş bir `localStorage` anahtarı (`templates`, `personas`, `expanders`) başlangıçta tüm modülü durduruyordu (birçok işlev tanımsız); depodan gelen persona adları/açıklamaları HTML olarak ekleniyordu (artık metin); sohbet Markdown'ı: `$$…$$` görüntü matematiği başıboş bir "KD0" yer tutucusu gösteriyordu ve kod bloklarının içinde bozuluyordu, satır içi kod ve URL'lerdeki `_`/`*` italik oluyordu, bir iletideki NUL karakteri sohbet yüklemeyi başarısız kılıyordu; `$5 and $10` artık matematik olarak ele alınmaz; kayıtlı sohbetler artık KaTeX işler.

### 120.2.12 — 2026-10-23

- Depolama: anahtarlar artık uygulama önekini taşır (`localmind.*`); mevcut veriler başlangıçta eski anahtar(lar)dan (`lm_*`) otomatik olarak taşınır ve eski `.fff.json` yedekleri hâlâ içe aktarılır (fff-kit 1.2.0).

### 120.2.10 — 2026-10-22
Düzen: üst çubuk artık 769 ile 1500 px arasında taşmaz (son düğme 1366 px'de kesiliyordu); metin alanları en az 24 px yüksekliğinde; okundu, yıldız, ses ve hızlı yanıt düğmeleri kaba işaretçilerde 44 px. 360 ve 1366 px'de yeniden denetim: 24 px'in altında hedef ve 12 px'in altında metin yok.

### 120.2.9 — 2026-10-22
- Güvenlik: artık çalışma zamanında bir CDN'den hiçbir koda güvenilmez. KaTeX 0.16.9 (JS, CSS, woff2 yazı tipleri) ve Mermaid 11.15.0 `vendor/` içine taşındı (aynı kaynak, SRI); ONNX Runtime Web yükleyicileri de. ONNX Runtime `.wasm` (23,5 MB veya Safari'de 12,9 MB) ve Pyodide 0.27.0 (`.wasm` 10,1 MB, stdlib, kilit) depo dışında kalır: sabitlenmiş değişmez URL'lerden alınır ve kullanımdan önce SHA-256 ile doğrulanır (aksi halde reddedilir, ardından Cache Storage'da tutulur ve her okumada yeniden doğrulanır); `pyodide.js` ve `pyodide.asm.js` SRI ile yüklenir.
- CSP: `cdn.jsdelivr.net`, `style-src`/`font-src` içinden kaldırıldı; `script-src` ve `connect-src` yalnızca tam dosyaları listeler. Depoya yaklaşık 4 MB eklendi (bkz. `NOTICE.md`). Hugging Face modelleri sabitlenmemiş kalır (veri, kod değil).

### 120.2.8 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu. Dokunma hedefleri/metin uygulamada düzeltildi.

### 120.2.7 — 2026-10-22
- Güvenlik: genel arama ve sohbet içi arama artık yazılan sorguyu veya ileti metnini HTML olarak eklemez (örtük DOM-XSS); sonuçlar metin düğümlerinden oluşturulur.

### 120.2.6 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama hırsızlığına (clickjacking) karşı koruma.

### 120.2.5 — 2026-10-22
- Yerel iletişim kutuları (confirm/prompt/alert) çevrilmiş sayfa içi iletişim kutularıyla değiştirildi; mobil: kaydırılabilir üst çubuk (tüm düğmelere erişilebilir), dokunma hedefleri ≥ 24 px, metin ≥ 12 px, ilk karşılama artık bağış düğmesi tarafından örtülmez; geçersiz blob: service worker yerine gerçek `sw.js` + manifest + simgeler (ilk ziyaretten sonra çevrimdışı kabuk); Chrome Android'de, kesin engel yerine deneysel bir "Yine de Qwen2.5 0.5B (~300MB) ile dene" seçeneği.

### 120.2.4 — 2026-10-22
- "Hiçbir şey cihazdan çıkmaz" rozeti (metin ve ipucu) ve "Şifreli kopya" düğmesi artık dil değiştirildiğinde yeniden yükleme olmadan hemen yeniden çevrilir. Sistem istemi ve örnek çipler bilerek Rumence kalır.

### 120.2.3 — 2026-10-22
- klavye kısayolları paneli (başlık, aria-label ve tüm satırlar) ve kenar çubuğu etiketi 8 dilin tümünde tam olarak yerelleştirildi; varsayılan sistem istemi tasarım gereği Rumence kalır.

### 120.1.1 — 2026-10-18
- Eklenmiş belgelerde (RAG) arama, metni NFD→NFC olarak normalleştirir ve aksanları yok sayar (ș/ş/s, ă/a; macOS'tan gelen NFD metni), ve 3 harfli sözcükler (IMI, RAG) artık sayılır (eşik >3 yerine ≥3; 2 harfli "UE" eşiğin altında kalır).

### 120.1.0 — 2026-10-14
- Doğrulanmış anonim dışa aktarma (`FFF.pii`), tüm sohbetlerde arama (`FFF.search`), şifreli kopya (`FFF.bundle`), "hiçbir şey çıkmaz" göstergesi, güven aralıklı yerel model kalite değerlendirmesi; testler `tests/fff-r8.test.mjs` içinde. Ana v120 numaralandırması korundu.

### 120.0.1 — 2026-10-12
- Sürüm ve son güncelleme tarihi uygulamada gösterilir (kenar çubuğu alt bilgisi); başlıkta, dışa aktarmalarda ve üst bilgide 120.0.1 sürümü (ana v120 numaralandırması korundu).

### v120 — 11 Ekim 2026 (7. tur)
- Düzeltildi: stil ön ayarları düğmesi (Sohbet, Bilim, Kod…) sistem istemini değiştiriyordu ancak etkin ön ayarı artık vurgulamıyordu (seçici, devredilmiş dağıtıcıya geçişte kaldırılan `onclick` özniteliğini arıyordu); artık `data-prompt` kullanıyor. Tarayıcıda yeniden üretildi ve doğrulandı.
- Sürüm v120 (başlık, dışa aktarmalar, üst bilgi); betiğin CSP özeti yeniden hesaplandı. `'unsafe-eval'` kalır (JS kodu çalıştırma ve ONNX/WASM).

### v119 — 11 Ekim 2026 (6. tur)
- Güvenlik: yaklaşık 300 satır içi işleyicinin tümü (`onclick=`, `oninput=` vb.; 242 farklı) tek bir devredilmiş dağıtıcıyla (`data-on-*` + ayrı bir klasik betik, `eval`/`Function` olmadan; dinamik olarak üretilen işaretleme için bağımsız değişkenler JSON `data-args` üzerinden geçer ve yalnızca sabit bir işlev listesi çağrılabilir) değiştirildi. CSP artık `script-src` için SHA-256 özetiyle (iki betik) çalışır, `'unsafe-inline'` olmadan; JavaScript kod bloklarının "Çalıştır" işlevi için `'unsafe-eval'` ve ONNX Runtime için `'wasm-unsafe-eval'` gerekli kalır.
- Davranış eşdeğerliği doğrulandı: işleyicili 253 öğenin tümünde (242 farklı işleyici) özgün olaylar tetiklendi ve çağrılar, stil değişiklikleri, DOM ve `defaultPrevented` önce ve sonra karşılaştırıldı: 0 fark.
- Düzeltildi: işleyicilerin kullandığı sekiz işlev (`_highlightSearch`, `_seekTimelineDebounced`, `_checkPromptLength`, `_updateGhostText`, `_trackWPM`, `_checkExpander`, `_updateTypingTokens`, `_runGlobSearch`) yalnızca modülde tanımlıydı, bu yüzden satır içi işleyiciler `ReferenceError` fırlatıyordu (vurgulu arama, sohbetteki konum kaydırıcısı, genel arama ve yazma denetimleri çalışmıyordu); artık `window` üzerinde açıktır.

### v118 — 11 Ekim 2026
- Düzeltildi: `file://` üzerinde arayüz artık etkisiz değildir (ReferenceError doLoad/setTemp/useChip): transformers.js gerektiğinde yüklenir (dinamik içe aktarma) ve "Încarcă Modelul" açıklayıcı bir mesaj gösterir.
- Düzeltildi: `exportAsHTML()` şablonuna yanlışlıkla eklenmiş ~24 panelin (sohbet geçmişi, QR, istatistikler, analizler, bilgi kartları, kıyaslama, genel arama, harita vb.) CSS ve HTML bloğu artık `<head>`/`<body>` içindedir; işlevleri artık etkisiz değildir ve sohbet başlığı alanı artık beyaz dikdörtgen olarak görünmez.
- Düzeltildi: mobilde sohbet alanı artık durum çubuğu tarafından örtülmez (kompakt 3 satırlı çubuk, karşılama ekranı mesaj alanını itmek yerine kayar); "Yükle" afişi ve oynatma çubuğu artık kalıcı olarak gösterilmez.
- Düzeltildi: bozuk bir CSS kuralı, uygulama başlığı için `<h1>`, `<header>`/`<footer>` ve model kimliği alanı için bir etiket; 1280 ve 360 px'de 0 axe-core ihlali.
- Değişmedi: satır içi `onclick` işleyicileri (≈300) ve kod bloklarının çalıştırılmasından gelen `eval`/`new Function` kalır (CSP `'unsafe-inline'` değerine izin verir); bunları kaldırmak daha kapsamlı bir yeniden yapılandırma gerektirir.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## İngilizce özet

LocalMind, transformers.js ve WebGPU ile çalışan küçük dil modelleri (Qwen3, LFM2) için tarayıcı tabanlı bir sohbet arayüzüdür; yerel belgeler üzerinde RAG, sohbet dallandırma, dışa aktarmalar ve bir ağ denetim paneli sunar. Modeller huggingface.co'dan bir kez indirilir; Pyodide ve ONNX Runtime `.wasm` dosyaları sabitlenmiş cdn.jsdelivr.net URL'lerinden gerektiğinde yüklenir ve SHA-256 ile doğrulanır; transformers.js, pdf.js, KaTeX ve Mermaid yerel olarak paketlenmiştir. Ayarlar ve sohbetler localStorage'da (`lm_` anahtarları) bulunur. Arayüz Rumencedir.
