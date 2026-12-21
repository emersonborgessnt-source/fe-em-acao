// Screenshots for the ads: 390x844, deviceScaleFactor 2, no toasts on top.
// NOTE: headless Chromium on Linux has no speech voices, so the game hides its 🔊 buttons.
// To show the screens as they look on a phone/computer that has an English voice
// (iPhone, Android, Chrome/Edge on desktop), this script fakes ONE en-US voice in the
// test browser only. Nothing in the game file is changed.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const FILE = path.resolve(__dirname, '..', 'sample-game-3rd-grade-math-en.html');
const OUT = path.resolve(__dirname, '..', 'prints'); fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { try { const v = [{ lang: 'en-US', name: 'English (US)', default: true, localService: true, voiceURI: 'en-US' }]; speechSynthesis.getVoices = () => v; } catch (e) {} });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const reqs = []; page.on('request', r => reqs.push(r.url()));
  await page.goto('file://' + FILE);
  const clean = async () => { await page.evaluate(() => { document.querySelector('#toasts').innerHTML = ''; document.querySelectorAll('.spark,.plus,.streakpop').forEach(e => e.remove()); document.querySelector('#intro').classList.remove('show'); }); };
  const click = async sel => { const l = page.locator(sel).first(); await l.evaluate(e => e.scrollIntoView({ block: 'center' })); await l.click({ force: true }); await page.waitForTimeout(80); };
  const shot = async name => { await clean(); await page.screenshot({ path: path.join(OUT, name) }); console.log('saved', name); };

  // 1. cover
  await page.waitForTimeout(1500); await shot('01-cover.png');

  // play level 1 (one miss = 9/10 = 3 stars) to show a map with progress
  await click('[data-act="start"]');
  await click('#s-map [data-act="play"][data-pi="0"]'); await click('#modal [data-act="gateplay"]');
  const PH = await page.evaluate(() => JSON.parse(JSON.stringify(window.__revisa.PH)));
  async function answerRight(q, right = true) {
    if (q.t === 'mc' || q.t === 'fill' || q.t === 'tf') { const a = q.t === 'tf' ? (q.a ? 0 : 1) : q.a; await click(`#qbody .opt[data-i="${right ? a : (a + 1) % (q.t === 'tf' ? 2 : q.o.length)}"]`); }
    else if (q.t === 'multi') { for (const i of q.a) await click(`#qbody .opt[data-i="${i}"]`); await click('#qbody [data-act="confirm"]'); }
    else if (q.t === 'order') { for (let i = 0; i < q.items.length; i++) await click(`#qbody [data-act="opick"][data-it="${i}"]`); await click('#qbody [data-act="confirm"]'); }
    else if (q.t === 'match') { for (let i = 0; i < q.pairs.length; i++) { await click(`#qbody [data-act="mleft"][data-i="${i}"]`); await click(`#qbody [data-act="mright"][data-r="${i}"]`); } await click('#qbody [data-act="confirm"]'); }
    else if (q.t === 'classify') { for (let i = 0; i < q.items.length; i++) await click(`#qbody [data-act="csel"][data-i="${i}"][data-g="${q.items[i][1]}"]`); await click('#qbody [data-act="confirm"]'); }
  }
  for (const q of PH[0].qs) { await answerRight(q, q.id !== 'm6'); await click('#qbody [data-act="next"]'); }
  // 5. celebration (wait for card + stars, confetti still falling)
  await page.waitForSelector('#celebrate.show'); await page.waitForTimeout(3400); await shot('05-celebration.png');
  await click('[data-act="celdone"]');

  // 2. map
  await page.waitForTimeout(1200); await shot('02-map.png');

  // 3. study card: Level 4, "Value of a digit" (place-value chart)
  await click('#s-map [data-act="study"][data-pi="3"]'); await click('[data-act="studynext"]');
  await page.waitForTimeout(900); await page.evaluate(() => window.scrollTo(0, 0)); await shot('03-study-card.png');

  // 4. answered question with correct feedback: Level 2, question 3 (7 dimes)
  await click('#nb-map'); await click('#s-map [data-act="play"][data-pi="1"]');
  if (await page.locator('#modal.show').count()) await click('#modal [data-act="gateplay"]');
  for (const q of PH[1].qs.slice(0, 2)) { await answerRight(q); await click('#qbody [data-act="next"]'); }
  await page.waitForTimeout(900);
  await answerRight(PH[1].qs[2]);
  await page.waitForTimeout(1300);
  // frame: from the prompt picture to the feedback
  await page.evaluate(() => { const f = document.querySelector('#qbody'); window.scrollTo(0, f.getBoundingClientRect().top + window.scrollY - 84); });
  await page.waitForTimeout(400); await shot('04-question-correct.png');

  // 4b. alternative: compact question (Level 3, 3 x 6) for square formats
  await click('#nb-map'); await click('#s-map [data-act="play"][data-pi="2"]');
  if (await page.locator('#modal.show').count()) await click('#modal [data-act="gateplay"]');
  await page.waitForTimeout(900); await answerRight(PH[2].qs[0]); await page.waitForTimeout(1300);
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(300); await shot('04b-question-correct-compact.png');

  console.log('errors:', errors.length ? errors : 'none', '| extra requests:', reqs.filter(u => !u.startsWith('file://')).length);
  await browser.close();
})();
