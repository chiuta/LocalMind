// LocalMind — blocurile de cod din răspunsuri: ▶ Run (JavaScript, Python) și copierea citesc doar textul codului.
// Defectul reparat: _addCopyButtons pune în <pre> butonul de copiere («⎘ JS», «⎘ Python», «⎘ Copy», apoi «✓ Copiat»), iar ▶ Run și copierea
// citeau pre.textContent cu tot cu etichetă → SyntaxError la Run (JS: «Invalid or unexpected token»; Python: «invalid character '⎘'»), etichetă
// în clipboard. În plus, <pre class="code-wrap"> (position:relative, după buton în DOM) acoperea ▶ Run: invizibil și neclicabil cu mouse-ul.
// Pe codul vechi pică verificările 2–8, 10 și 11; pe cel nou trec toate. Verificarea 9 (rezerva cu selecție) trece și pe codul vechi în Chrome (textul
// unui buton nu intră în selecție): e doar gardă. Verificările 12–13 (clic și taste reale, nu apeluri programatice) trec pe ambele: documentează că
// erorile «reading 'contains'» / «reading 'closest'» apar doar la apeluri programatice (vezi CHANGELOG).
// Rulare: node tests/code-run.test.mjs [index.html]   (PW_ROOT=cale/package.json, CHROMIUM_PATH=cale/chromium)
// Python real (Pyodide 0.27.0 de la cdn.jsdelivr.net, ~10 MB, cu rețea; folosește HTTPS_PROXY dacă există): LM_PYODIDE=1 node tests/code-run.test.mjs
// Altfel rețeaua e blocată, iar rularea Python e sărită (verificarea 11 acoperă și ramura Python, fără rețea). Nu se încarcă niciun model;
// conversația se pune în stocarea locală și se încarcă cu loadConv(0). Pagina se servește prin http://127.0.0.1 (ca pe GitHub Pages).
import {createRequire} from "module"; import path from "path"; import fs from "fs"; import http from "http"; import {fileURLToPath} from "url";
const require = createRequire(process.env.PW_ROOT || process.env.NODE_PW || import.meta.url); const {chromium} = require("playwright");
const HERE = path.dirname(fileURLToPath(import.meta.url));
const INDEX = path.resolve(process.argv[2] || path.join(HERE, "..", "index.html")), ROOT = path.dirname(INDEX);
const REAL_PY = process.env.LM_PYODIDE === "1";
const MIME = {".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".json": "application/json", ".wasm": "application/wasm", ".png": "image/png", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml"};
const srv = http.createServer((q, s) => { const f = path.join(ROOT, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html")); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); s.end(); return; } s.writeHead(200, {"content-type": MIME[path.extname(f)] || "application/octet-stream"}); fs.createReadStream(f).pipe(s); });
await new Promise(r => srv.listen(0, "127.0.0.1", r));
const FILE = "http://127.0.0.1:" + srv.address().port + "/" + path.basename(INDEX);
let fails = 0, passes = 0, skips = 0;
const check = (n, c, x) => { c ? (passes++, console.log("  ok  " + n)) : (fails++, console.log("FAIL  " + n + (x !== undefined ? "  -> " + JSON.stringify(x).slice(0, 500) : ""))); };
const skip = n => { skips++; console.log(" sărit  " + n); };

const JS = "const x = 6 * 7;\nconsole.log('x=' + x);\nx", PY = "import sys\nprint('py:' + str(6*7))", SH = "echo salut";
const MD = "Cod JavaScript:\n\n```js\n" + JS + "\n```\n\nCod Python:\n\n```python\n" + PY + "\n```\n\nShell (fără Run):\n\n```bash\n" + SH + "\n```\n";
const JS_OUT = "x=42\n→ 42";
const trimEnd = s => String(s).replace(/\s+$/, "");

const launchOpt = {executablePath: process.env.CHROMIUM_PATH || process.env.CHROME || undefined, args: ["--no-sandbox"]};
if (REAL_PY && process.env.HTTPS_PROXY) launchOpt.proxy = {server: process.env.HTTPS_PROXY, bypass: "127.0.0.1,localhost"};
const b = await chromium.launch(launchOpt);
let done = false;
try {
  const ctx = await b.newContext({locale: "ro-RO", viewport: {width: 1280, height: 800}, serviceWorkers: "block", permissions: ["clipboard-read", "clipboard-write"]});
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => (REAL_PY && /^https:\/\/cdn\.jsdelivr\.net\/pyodide\/v0\.27\.0\/full\//.test(r.request().url())) ? r.continue() : r.abort());
  await ctx.addInitScript(c => {
    try { localStorage.setItem("localmind.onboarded", "1"); localStorage.setItem("localmind.conv_list", JSON.stringify([{title: "T", ts: Date.now(), msgs: 2, data: [{role: "user", content: "salut"}, {role: "assistant", content: c}]}])); } catch (e) {}
    window.__csp = []; document.addEventListener("securitypolicyviolation", e => window.__csp.push(e.violatedDirective + " " + String(e.blockedURI).slice(0, 80)));
  }, MD);
  const p = await ctx.newPage(); const errs = [], cspMsgs = [];
  p.on("pageerror", e => errs.push(String(e && e.message || e).slice(0, 200)));
  p.on("console", m => { if (/Content Security Policy|Refused to/i.test(m.text())) cspMsgs.push(m.text().slice(0, 200)); });
  await p.goto(FILE);
  await p.waitForFunction(() => typeof window.loadConv === "function" && typeof window.runCode === "function", null, {timeout: 20000}); await p.waitForTimeout(1500);
  await p.evaluate(() => window.loadConv(0));
  await p.waitForFunction(() => document.querySelectorAll("#ca .cb pre .copy-code-btn").length === 3, null, {timeout: 15000}).catch(() => {});
  await p.keyboard.press("Escape"); await p.waitForTimeout(600);   // închide panoul de conversații

  const blk = i => p.locator("#ca .cb").nth(i);
  // ▶ Run: activare cu mouse-ul (clic real) sau cu tastatura (focus + Enter); apoi confirmarea din dialogul aplicației; întoarce rezultatul din .cb-output
  async function run(i, how, {py = false} = {}) {
    await blk(i).locator(".cb-output").evaluateAll(a => a.forEach(e => e.remove()));
    try {
      if (how === "mouse") await blk(i).locator(".cb-run").click({timeout: 4000});
      else { await blk(i).locator(".cb-run").focus({timeout: 4000}); await p.keyboard.press("Enter"); }
      await p.locator("dialog.c5-dlg[open] .c5-pri").click({timeout: 5000});
      await p.waitForFunction(i => { const o = document.querySelectorAll("#ca .cb")[i].querySelector(".cb-output"); return !!o && !o.classList.contains("running") && o.textContent !== ""; }, i, {timeout: py ? 150000 : 15000});
    } catch (e) { return {error: String(e.message || e).split("\n")[0].slice(0, 160)}; }
    return await blk(i).locator(".cb-output").first().evaluate(e => ({text: e.textContent, cls: e.className}));
  }
  const clip = () => p.evaluate(() => navigator.clipboard.readText());
  async function pressPreCopy(i) { await blk(i).locator(".copy-code-btn").click({timeout: 4000}); await p.waitForTimeout(250); }

  // 1. condiții preliminare: blocurile au butonul de copiere în <pre>
  const info = await p.evaluate(() => [...document.querySelectorAll("#ca .cb")].map(cb => { const pre = cb.querySelector("pre"), bt = pre.querySelector(".copy-code-btn"); return {lang: cb.querySelector(".cb-lang").textContent, run: !!cb.querySelector(".cb-run"), label: bt && bt.textContent}; }));
  check("1. trei blocuri de cod (js, python, bash); fiecare are butonul de copiere în <pre>", info.length === 3 && info.every(x => x.label), info);
  check("1. ▶ Run există doar la js și python", info.length === 3 && info[0].run && info[1].run && !info[2].run, info);
  if (info.length !== 3) throw new Error("conversația nu s-a încărcat cu 3 blocuri de cod");

  // 2. ▶ Run e vizibil, clicabil și nu se suprapune cu butonul de copiere din <pre> (la 1280 px și la 375 px)
  const geom = i => p.evaluate(i => { const cb = document.querySelectorAll("#ca .cb")[i], r = cb.querySelector(".cb-run"), c = cb.querySelector(".copy-code-btn"), pr = cb.querySelector("pre").getBoundingClientRect(), br = r.getBoundingClientRect(), bc = c.getBoundingClientRect();
    const t = document.elementFromPoint(br.left + br.width / 2, br.top + br.height / 2); return {top: t && (t.className || t.tagName), runL: Math.round(br.left), runR: Math.round(br.right), copyL: Math.round(bc.left), preL: Math.round(pr.left), w: Math.round(br.width)}; }, i);
  for (const vp of [{width: 1280, height: 800}, {width: 375, height: 800}]) {
    await p.setViewportSize(vp); await p.waitForTimeout(400);
    for (const [i, nm] of [[0, "JavaScript"], [1, "Python"]]) {
      const g = await geom(i);
      check("2. " + vp.width + " px, " + nm + ": ▶ Run nu e acoperit de <pre> (elementul de sub cursor e butonul)", /cb-run/.test(g.top || ""), g);
      check("2. " + vp.width + " px, " + nm + ": ▶ Run nu se suprapune cu butonul ⎘ din <pre> și încape în bloc", g.runR <= g.copyL && g.runL >= g.preL, g);
    }
  }
  await p.setViewportSize({width: 1280, height: 800}); await p.waitForTimeout(300);

  // 3–6. JavaScript, butonul de copiere neapăsat / apăsat
  let r = await run(0, "key");
  check("3. JS, buton de copiere neapăsat, Enter pe ▶ Run: x=42 / → 42, fără SyntaxError", r.text === JS_OUT && /ok/.test(r.cls), r);
  r = await run(0, "mouse");
  check("4. JS, buton de copiere neapăsat, clic real pe ▶ Run: același rezultat", r.text === JS_OUT && /ok/.test(r.cls), r);
  await pressPreCopy(0);
  const lab = await p.evaluate(() => document.querySelector("#ca .cb pre .copy-code-btn").textContent);
  r = await run(0, "mouse");
  check("5. JS, după apăsarea butonului de copiere (eticheta din <pre>: «" + lab + "»), clic real pe ▶ Run: același rezultat", r.text === JS_OUT && /ok/.test(r.cls), r);
  r = await run(0, "key");
  check("6. JS, după apăsarea butonului de copiere, Enter pe ▶ Run: același rezultat", r.text === JS_OUT && /ok/.test(r.cls), r);

  // 7–9. copiere: doar codul, fără etichetă
  await pressPreCopy(0); let c = await clip();
  check("7. butonul ⎘ din <pre> (JS) copiază exact codul, fără etichetă", trimEnd(c) === JS && !/[⎘✓]/.test(c), c);
  await pressPreCopy(1); c = await clip();
  check("7. butonul ⎘ din <pre> (Python) copiază exact codul, fără etichetă", trimEnd(c) === PY && !/[⎘✓]/.test(c), c);
  await pressPreCopy(2); c = await clip();
  check("7. butonul ⎘ din <pre> (bash, fără Run) copiază exact codul, fără etichetă", trimEnd(c) === SH && !/[⎘✓]/.test(c), c);
  await p.evaluate(() => navigator.clipboard.writeText("gol"));
  await blk(0).locator(".cb-copy").focus(); await p.keyboard.press("Enter"); await p.waitForTimeout(300); c = await clip();   // «copy» (cpCode) e sub <pre>: se activează cu tastatura
  check("8. butonul «copy» (cpCode) copiază exact codul, fără etichetă", trimEnd(c) === JS && !/[⎘✓]/.test(c), c);
  await p.evaluate(() => { navigator.clipboard.writeText = () => Promise.reject(new Error("blocat")); });   // clipboard indisponibil → rezerva cu selecție + execCommand
  await pressPreCopy(0);
  const sel = await p.evaluate(() => String(window.getSelection()));
  await p.evaluate(() => { delete navigator.clipboard.writeText; window.getSelection().removeAllRanges(); });
  check("9. rezerva de copiere (selecție) cuprinde doar codul, fără etichetă", trimEnd(sel) === JS && !/[⎘✓]/.test(sel), sel);

  // 10. Python real (Pyodide)
  if (REAL_PY) {
    r = await run(1, "key", {py: true});
    check("10. Python (Pyodide), buton de copiere neapăsat, Enter pe ▶ Run: py:42, fără SyntaxError", r.text && r.text.trim() === "py:42" && !/err/.test(r.cls), r);
    await pressPreCopy(1);
    r = await run(1, "mouse", {py: true});
    check("10. Python (Pyodide), după apăsarea butonului de copiere, clic real pe ▶ Run: py:42", r.text && r.text.trim() === "py:42" && !/err/.test(r.cls), r);
  } else skip("10. Python (Pyodide): fără LM_PYODIDE=1 nu se descarcă Pyodide");

  // 11. fără rețea: ambele ramuri ale lui runCode (JS și Python) și copierea trec prin _codeText, nu prin pre.textContent / pre.innerText
  const src = fs.readFileSync(INDEX, "utf8");
  const pyBranch = (src.match(/window\.runCode = async function\(btn, cid\) \{[\s\S]*?\n\};\n/) || [""])[0], jsBranch = (src.match(/window\.runCode = function\(btn, id\) \{[\s\S]*?\n\};\n/) || [""])[0];
  check("11. runCode (JS) citește codul prin _codeText", /const code = _codeText\(pre\);/.test(jsBranch) && !/pre\.(textContent|innerText)/.test(jsBranch), jsBranch.slice(0, 120));
  check("11. runCode (Python) citește codul prin _codeText", /const code = _codeText\(pre\);/.test(pyBranch) && !/pre\.(textContent|innerText)/.test(pyBranch), pyBranch.slice(0, 120));

  // 12. acțiuni reale (nu apeluri programatice): ↺ / ☆ / 📌 pe mesajul AI — fără erori; starea se schimbă
  const e0 = errs.length, ai = p.locator("#ca .msg[data-ai-msg='1']").last();
  await ai.locator(".msg-acts .act-btn", {hasText: "↺"}).click({timeout: 4000}).catch(e => errs.push("clic ↺: " + String(e.message).split("\n")[0]));
  await ai.locator(".star-btn").click({timeout: 4000}).catch(e => errs.push("clic ☆: " + String(e.message).split("\n")[0]));
  await ai.locator(".pin-btn").click({timeout: 4000}).catch(e => errs.push("clic 📌: " + String(e.message).split("\n")[0]));
  const st = await ai.evaluate(m => ({star: m.classList.contains("starred-msg"), pin: m.classList.contains("pinned-msg")}));
  check("12. clic real pe ↺, ☆ și 📌: 0 erori de pagină, mesajul devine marcat și fixat", errs.length === e0 && st.star && st.pin, {errs: errs.slice(e0), st});
  await ai.locator(".star-btn").click({timeout: 4000}).catch(() => {}); await ai.locator(".pin-btn").click({timeout: 4000}).catch(() => {});   // readuce starea

  // 13. taste reale cu focus pe <body> (ținta evenimentului e un element, nu `document`): 0 erori; săgețile mută focusul între butoanele .prs
  const e1 = errs.length;
  for (const k of "abcdefghijklmnopqrstuvwxyz0123456789".split("").concat(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown", "Enter", "Backspace", "Delete"])) {
    await p.evaluate(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); });
    await p.keyboard.press(k); await p.keyboard.press("Escape");
  }
  await p.waitForTimeout(300);
  check("13. 47 de taste reale cu focus pe <body>: 0 erori de pagină", errs.length === e1, errs.slice(e1));
  const prsOk = await p.evaluate(() => { const l = [...document.querySelectorAll("button.prs")].filter(e => e.getClientRects().length && getComputedStyle(e).visibility !== "hidden"); if (l.length < 2) return false; l[0].focus(); window.__prs0 = l[0]; return document.activeElement === l[0]; });
  if (prsOk) { await p.keyboard.press("ArrowRight"); const moved = await p.evaluate(() => document.activeElement !== window.__prs0 && document.activeElement.classList.contains("prs"));
    check("13. săgeată dreapta pe un buton .prs: focusul trece pe alt buton .prs, fără erori", moved && errs.length === e1, {moved, errs: errs.slice(e1)}); }
  else skip("13. butoanele .prs nu sunt vizibile în pagină");

  // 14. global
  const csp = await p.evaluate(() => window.__csp);
  check("14. 0 încălcări CSP (securitypolicyviolation și mesaje de consolă)", csp.length === 0 && cspMsgs.length === 0, {csp, cspMsgs});
  check("14. 0 erori de pagină", errs.length === 0, errs);
  done = true;
  await ctx.close();
} catch (e) { fails++; console.log("FAIL  excepție în test: " + String(e && e.stack || e).split("\n").slice(0, 3).join(" | ")); }
finally { await b.close(); srv.close(); }
console.log("\n" + passes + " reușite, " + fails + " eșuate" + (skips ? ", " + skips + " sărite" : "")); process.exit(fails || !done ? 1 : 0);
