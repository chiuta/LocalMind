// Teste: „Mod avion” (comutator în bara de jos): blochează fetch/XHR/sendBeacon/WebSocket către alte origini, păstrează cererile locale, persistă, e tradus în 8 limbi.
// Nu se încarcă niciun model. Rețeaua este blocată din context; „cerere ajunsă la rețea” = cerere văzută de ruta de test. Rulează: node tests/airplane.test.mjs
import {createRequire} from "module"; import {fileURLToPath} from "url"; import path from "path";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."); const URL_ = "file://" + path.join(ROOT, "index.html");
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok  " : "FAIL  ") + m + (!c && x !== undefined ? "  -> " + JSON.stringify(x) : "")); if (!c) fail++; };
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
async function open(lang, air) {
  const ctx = await browser.newContext({locale: "ro-RO", viewport: {width: 1280, height: 900}});
  const reqs = []; await ctx.route(/^https?:/, r => { reqs.push(r.request().url()); r.abort(); });
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.addInitScript(([l, a]) => { try { localStorage.setItem("localmind.onboarded", "1"); if (l) localStorage.setItem("localmind.ui_lang", l); if (a !== null) localStorage.setItem("localmind.airplane", a); } catch (_) {} }, [lang, air]);
  await p.goto(URL_); await p.waitForSelector("#lm-air"); await p.waitForTimeout(800);
  return {ctx, p, errs, reqs};
}
const probe = p => p.evaluate(async () => {
  const out = {};
  try { await fetch("https://huggingface.co/probe.json"); out.fetch = "passed"; } catch (e) { out.fetch = "blocked:" + e.name + ":" + e.message; }
  try { const x = new XMLHttpRequest(); x.open("GET", "https://cdn.jsdelivr.net/probe"); out.xhr = "passed"; } catch (e) { out.xhr = "blocked:" + e.name; }
  out.beacon = navigator.sendBeacon("https://example.org/b", "x");
  try { const w = new WebSocket("wss://example.org/ws"); out.ws = "passed"; w.close(); } catch (e) { out.ws = "blocked:" + e.name; }
  try { const u = URL.createObjectURL(new Blob(["ok"])); out.blob = await (await fetch(u)).text(); } catch (e) { out.blob = "ERR " + e.message; }
  try { out.same = (await fetch("./manifest.webmanifest")).status || "net"; } catch (e) { out.same = "err:" + e.name; }
  return out;
});
console.log("A) implicit: oprit, cererile ies spre rețea (aici, oprită de test)");
{ const {p, errs, reqs, ctx} = await open("ro", null);
  const b = await p.evaluate(() => { const e = document.getElementById("lm-air"); return {t: e.textContent, pressed: e.getAttribute("aria-pressed"), title: e.title}; });
  ok(b.pressed === "false" && /Mod avion/.test(b.t), "buton prezent, neapăsat", b);
  const r = await probe(p);
  ok(!/^blocked/.test(r.fetch) || /Failed|fetch|NetworkError|Load/i.test(r.fetch), "oprit: fetch nu e blocat de mod (eșuează doar la rețea)", r.fetch);
  ok(reqs.some(u => /huggingface\.co\/probe/.test(u)), "oprit: cererea a ajuns la rețea", reqs.slice(0, 3));
  ok(r.blob === "ok", "oprit: fetch către blob: merge", r.blob);
  ok(errs.length === 0, "fără erori JS", errs);
  await ctx.close(); }
console.log("B) pornit din comutator");
{ const {p, errs, reqs, ctx} = await open("ro", null);
  await p.click("#lm-air"); await p.waitForTimeout(200);
  ok((await p.getAttribute("#lm-air", "aria-pressed")) === "true", "aria-pressed=true");
  ok(await p.evaluate(() => localStorage.getItem("localmind.airplane")) === "1", "starea e salvată");
  const st = await p.evaluate(() => document.getElementById("smsg").textContent);
  ok(/Mod avion activ/.test(st), "mesaj de stare afișat", st.slice(0, 80));
  const before = reqs.length; const r = await probe(p);
  ok(/^blocked:TypeError:Mod avion activ: cererea către huggingface\.co/.test(r.fetch), "fetch blocat cu mesaj clar", r.fetch);
  ok(/^blocked:NetworkError/.test(r.xhr), "XHR blocat", r.xhr); ok(r.beacon === false, "sendBeacon refuzat", r.beacon); ok(/^blocked:NetworkError/.test(r.ws), "WebSocket blocat", r.ws);
  ok(r.blob === "ok", "fetch către blob: permis în mod avion", r.blob);
  ok(!reqs.slice(before).some(u => /huggingface|jsdelivr|example\.org/.test(u)), "nicio cerere către hosturile blocate n-a ajuns la rețea", reqs.slice(before));
  ok(/·\s*\d+/.test(await p.textContent("#lm-air")), "butonul arată numărul cererilor blocate", await p.textContent("#lm-air"));
  await p.reload(); await p.waitForSelector("#lm-air"); await p.waitForTimeout(500);
  ok((await p.getAttribute("#lm-air", "aria-pressed")) === "true", "persistă după reîncărcare");
  const r2 = await probe(p); ok(/^blocked/.test(r2.fetch), "după reîncărcare tot blocat", r2.fetch);
  await p.click("#lm-air"); await p.waitForTimeout(150);
  ok((await p.getAttribute("#lm-air", "aria-pressed")) === "false" && await p.evaluate(() => localStorage.getItem("localmind.airplane")) === "0", "oprire: aria-pressed=false, starea salvată");
  const before2 = reqs.length; await probe(p); ok(reqs.slice(before2).some(u => /huggingface/.test(u)), "după oprire cererile ies din nou");
  ok(errs.length === 0, "fără erori JS", errs);
  await ctx.close(); }
console.log("C) traduceri (8 limbi)");
for (const [l, rx] of [["en", /Airplane mode/], ["fr", /Mode avion/], ["it", /Modalità aereo/], ["es", /Modo avión/], ["pt", /Modo avião/], ["de", /Flugmodus/], ["hu", /Repülő üzemmód/], ["ro", /Mod avion/]]) {
  const {p, ctx} = await open(l, "1"); const t = await p.textContent("#lm-air"); ok(rx.test(t), l + ": etichetă tradusă", t); ok(rx.test(await p.getAttribute("#lm-air", "title")), l + ": titlu tradus"); await ctx.close();
}
console.log("D) fără depășire orizontală la 360 px");
{ const ctx = await browser.newContext({viewport: {width: 360, height: 740}}); await ctx.route(/^https?:/, r => r.abort()); const p = await ctx.newPage();
  await p.addInitScript(() => { try { localStorage.setItem("localmind.onboarded", "1"); } catch (_) {} }); await p.goto(URL_); await p.waitForSelector("#lm-air"); await p.waitForTimeout(500);
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), "fără scroll orizontal"); await ctx.close(); }
await browser.close(); console.log(fail ? `\n${fail} eșuate` : "\ntoate trec"); process.exit(fail ? 1 : 0);
