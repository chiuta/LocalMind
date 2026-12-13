// Prompt-library import sanitising. Run: node tests/prompt-import.test.mjs
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let bad = 0; const check = (n, c) => { if (!c) bad++; console.log((c ? '  ok   ' : '  FAIL ') + n); };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({serviceWorkers: 'block'}); await ctx.route(/^https?:/, (r) => r.abort());
await ctx.addInitScript(() => { try { localStorage.setItem('localmind.onboarded', '1'); } catch (e) {} });
const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(e.message));
await page.goto(FILE); await page.waitForTimeout(2000);
const r = await page.evaluate(() => {
  localStorage.setItem('localmind.prompt_lib', JSON.stringify([{id: 5, name: 'old', content: 'x'}]));
  const o = sanitizePrompts([{id: 5, name: ' a ', content: 'b'}, {name: 'c', content: 'd'}, {name: 1, content: 'e'}, null, 'z', {name: '', content: 'q'}, {id: 7, name: 'n'.repeat(500), content: 'k'.repeat(30000)}]);
  return {n: o.length, ids: new Set(o.map((p) => p.id).concat([5])).size, a: o[0].name, nl: o[2].name.length, cl: o[2].content.length, nonarr: sanitizePrompts({x: 1}).length};
});
check('keeps only 3 valid items', r.n === 3);
check('ids unique and not colliding with existing', r.ids === 4);
check('trimmed and length-capped', r.a === 'a' && r.nl === 200 && r.cl === 20000);
check('non-array yields empty', r.nonarr === 0);
check('no page errors', errs.length === 0);
await b.close(); process.exit(bad ? 1 : 0);
