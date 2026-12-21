// Static audit of the sample game: network keywords (master prompt section 14),
// script syntax, question data, answer keys and 3-color contrast pairs.
// Usage: node static-audit.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const FILE = path.join(__dirname, '..', 'sample-game-3rd-grade-math-en.html');
const html = fs.readFileSync(FILE, 'utf8');
const out = []; let fail = 0;
const res = (ok, name, detail) => { out.push(`${ok ? 'PASS' : 'FAIL'} | ${name}${detail ? ' | ' + detail : ''}`); if (!ok) fail++; };

// 1. Network keywords
// literal search required by section 14, plus extra patterns
for (const kw of ['http', 'fetch', 'XMLHttpRequest', '@import', '<link', 'WebSocket', 'sendBeacon', '<iframe', 'url(']) {
  const n = html.split(kw).length - 1;
  res(n === 0, `search "${kw}"`, `${n} occurrence(s)`);
}
for (const [name, re] of [['HTML src attribute', /\bsrc\s*=\s*["']/g], ['document.cookie', /document\.cookie/g], ['<img', /<img/gi], ['<audio/<video', /<(audio|video)/gi], ['@font-face', /@font-face/g]]) {
  const n = (html.match(re) || []).length;
  res(n === 0, `search ${name}`, `${n} occurrence(s)`);
}

// 2. Script syntax
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
res(scripts.length === 1, 'one inline script', `${scripts.length}`);
try { new vm.Script(scripts[0]); res(true, 'script syntax'); } catch (e) { res(false, 'script syntax', e.message); }

// 3. Question data (evaluate the game in a tiny fake DOM to read PH)
const fakeEl = () => new Proxy(function () {}, { get: (t, k) => k === 'classList' ? { add() {}, remove() {}, toggle() {}, contains() { return false; } } : (k === 'style' ? {} : fakeEl()), set: () => true, apply: () => fakeEl() });
const sandbox = { window: {}, document: { querySelector: () => fakeEl(), querySelectorAll: () => [], addEventListener() {}, createElement: () => fakeEl(), documentElement: fakeEl(), head: fakeEl(), body: fakeEl(), hidden: false },
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, navigator: {}, setTimeout, clearTimeout, Math, JSON, String, Object, Array, performance: { now: () => 0 } };
sandbox.window = sandbox; sandbox.window.matchMedia = () => ({ matches: false }); sandbox.window.scrollTo = () => {}; sandbox.window.addEventListener = () => {};
vm.createContext(sandbox);
try { vm.runInContext(scripts[0], sandbox); } catch (e) { res(false, 'script runs in fake DOM', e.message); }
const R = sandbox.__revisa; const PH = R.PH;
res(PH.length === 4, 'levels', `${PH.length}`);
const ids = new Set(); const shapes = new Set(); const icons = new Set();
PH.forEach(ph => {
  shapes.add(ph.shape); icons.add(ph.icon);
  res(ph.qs.length === 10, `level ${ph.n} has 10 questions`, `${ph.qs.length}`);
  const types = {}; ph.qs.forEach(q => types[q.t] = (types[q.t] || 0) + 1);
  res(Object.keys(types).length >= 5, `level ${ph.n} question variety`, JSON.stringify(types));
  res(ph.cards.length >= 4, `level ${ph.n} study cards`, `${ph.cards.length}`);
  ph.qs.forEach(q => {
    if (ids.has(q.id)) res(false, 'unique id', q.id); ids.add(q.id);
    let ok = true, why = '';
    if (q.t === 'mc' || q.t === 'fill') { ok = Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length && new Set(q.o).size === q.o.length; why = 'answer index / unique options'; }
    if (q.t === 'fill') { ok = ok && (q.s.match(/___/g) || []).length === 1; why += ' / one blank'; }
    if (q.t === 'tf') { ok = typeof q.a === 'boolean'; }
    if (q.t === 'multi') { ok = q.a.length >= 2 && q.a.every(i => i < q.o.length) && q.a.length < q.o.length && new Set(q.o).size === q.o.length; }
    if (q.t === 'order') { ok = new Set(q.items).size === q.items.length; }
    if (q.t === 'match') { ok = new Set(q.pairs.map(p => p[0])).size === q.pairs.length && new Set(q.pairs.map(p => p[1])).size === q.pairs.length; }
    if (q.t === 'classify') { ok = q.items.every(it => it[1] < q.groups.length) && new Set(q.items.map(i => i[1])).size === q.groups.length; }
    ok = ok && R.check(q, R.idealRaw(q)) && typeof q.exp === 'string' && q.exp.length > 10;
    res(ok, `question ${q.id} (${q.t}) structure + key self-check`, why);
  });
});
res(shapes.size === 4 && icons.size === 4, 'each level has its own badge shape and icon');

// 3b. Arithmetic re-check of every "a × b = c" and "a × b" -> product pairs written in the data
const prod = s => { const m = String(s).match(/^(\d+) × (\d+)$/); return m ? +m[1] * +m[2] : null; };
let arith = 0, arithBad = [];
PH.forEach(ph => ph.qs.forEach(q => {
  const texts = [].concat(q.o || [], q.items ? q.items.map(i => Array.isArray(i) ? i[0] : i) : []);
  texts.forEach(t => { const m = String(t).match(/^(\d+) × (\d+) = (\d+)$/); if (m) { arith++; const right = +m[1] * +m[2] === +m[3];
    // statements that are deliberately wrong must be the marked answer of a "find the mistake" item, or in the "Wrong" group
    let marked = false;
    if (q.t === 'mc' && !/WRONG/.test(q.p)) { if (q.o[q.a] === t && !right) arithBad.push(`${q.id}: ${t}`); return; }
    if (q.t === 'mc') marked = q.o[q.a] === t; if (q.t === 'classify') marked = q.items.find(i => i[0] === t)[1] === 1;
    if (right === marked) arithBad.push(`${q.id}: ${t}`); } });
  if (q.t === 'match') q.pairs.forEach(p => { const v = prod(p[0]); if (v !== null) { arith++; if (String(v) !== p[1]) arithBad.push(`${q.id}: ${p[0]} -> ${p[1]}`); } });
  if (q.t === 'order' && q.items.every(i => prod(i) !== null)) { arith++; const v = q.items.map(prod); if (v.some((x, i) => i && x <= v[i - 1])) arithBad.push(`${q.id}: order`); }
  if (q.t === 'order' && q.items.every(i => /^[\d,]+$/.test(i))) { arith++; const v = q.items.map(i => +i.replace(/,/g, '')); if (v.some((x, i) => i && x <= v[i - 1])) arithBad.push(`${q.id}: order`); }
}));
res(arithBad.length === 0, 'arithmetic in facts/orders/matches', `${arith} checked${arithBad.length ? '; bad: ' + arithBad.join(', ') : ''}`);

// 4. Contrast (WCAG) for the palette pairs used for text
const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(c => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
const L = h => { const [r, g, b] = hex(h); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const CR = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const pairs = [
  ['question prompt: white on main-dark card', '#FFFFFF', '#1A1145', 7], ['answer choice: white on main', '#FFFFFF', '#24185A', 7],
  ['correct choice: ink on secondary', '#0E0A24', '#6CF5D0', 7], ['wrong choice: ink on alert', '#0E0A24', '#FF9E3D', 7],
  ['feedback ok: ink on secondary', '#0E0A24', '#6CF5D0', 7], ['feedback bad: ink on alert-light', '#0E0A24', '#FFBE7A', 7],
  ['titles: secondary on main-dark', '#6CF5D0', '#1A1145', 4.5], ['ghost button: secondary on main', '#6CF5D0', '#24185A', 4.5],
  ['primary button: ink on secondary', '#0E0A24', '#6CF5D0', 4.5], ['figures/study boxes: ink on white', '#0E0A24', '#FFFFFF', 7],
  ['hint: secondary-light on main-dark', '#B8FBEA', '#1A1145', 4.5], ['highlight row: ink on secondary-light', '#0E0A24', '#B8FBEA', 7],
  ['badge count: ink on alert', '#0E0A24', '#FF9E3D', 4.5], ['star icon: alert on main-dark (icon)', '#FF9E3D', '#1A1145', 3],
  ['disabled button: white on main-light', '#FFFFFF', '#3A2C80', 4.5]
];
pairs.forEach(([n, a, b, min]) => { const c = CR(a, b); res(c >= min, `contrast ${n}`, `${c.toFixed(2)}:1 (min ${min})`); });

// 5. Brand constant
res(/var BRAND = \{name: "Worksheet Arcade", by: "by Revisa", tagline: "Their schoolwork\. Their game\."\}/.test(html), 'BRAND constant');
res(!/Manu|Biscoito|Cozinha/.test(html), 'no content copied from the Portuguese sample');

console.log(out.join('\n'));
console.log(`\n${out.length - fail} passed, ${fail} failed`);
fs.writeFileSync(path.join(__dirname, 'static-audit-result.txt'), out.join('\n') + `\n\n${out.length - fail} passed, ${fail} failed\n`);
process.exit(fail ? 1 : 0);
