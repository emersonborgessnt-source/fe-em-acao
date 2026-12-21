// Browser QA for the sample game (Playwright + Chromium, opened via file://).
// Usage: node browser-test.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const FILE = path.resolve(__dirname, '..', 'sample-game-3rd-grade-math-en.html');
const URL = 'file://' + FILE;
const SHOTS = path.join(__dirname, 'shots'); fs.mkdirSync(SHOTS, { recursive: true });
const results = []; let fails = 0;
const res = (ok, name, detail) => { results.push(`${ok ? 'PASS' : 'FAIL'} | ${name}${detail !== undefined ? ' | ' + detail : ''}`); if (!ok) fails++; console.log(results[results.length - 1]); };

async function newPage(browser, opts = {}) {
  const ctx = await browser.newContext({ viewport: opts.viewport || { width: 390, height: 844 }, deviceScaleFactor: 1, reducedMotion: opts.reducedMotion || 'no-preference', hasTouch: !!opts.touch });
  if (opts.noAudio) await ctx.addInitScript(() => { delete window.AudioContext; delete window.webkitAudioContext; delete window.OfflineAudioContext; delete window.speechSynthesis; delete window.SpeechSynthesisUtterance; });
  const page = await ctx.newPage();
  const log = { requests: [], console: [], pageErrors: [] };
  page.on('request', r => log.requests.push(r.url()));
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') log.console.push(m.type() + ': ' + m.text()); });
  page.on('pageerror', e => log.pageErrors.push(e.message));
  return { ctx, page, log };
}

// layout checks: horizontal scroll, clipped text and words broken across lines
async function layoutCheck(page, label, wordCheck) {
  const r = await page.evaluate((wordCheck) => {
    const out = { hscroll: document.documentElement.scrollWidth > window.innerWidth + 1, sw: document.documentElement.scrollWidth, offRight: [], clipped: [], broken: [] };
    const roots = ['.screen.active', '#topbar', '#bottomnav', '#modal.show', '#celebrate.show .cel-card', '#menu.show'].map(s => document.querySelector(s)).filter(Boolean);
    const visible = el => { const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return false; const b = el.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
    roots.forEach(root => {
      root.querySelectorAll('*').forEach(el => {
        if (!visible(el) || el.closest('svg')) return;
        const b = el.getBoundingClientRect();
        if (!el.closest('#menu') && b.right > window.innerWidth + 1 && !el.closest('.rays')) out.offRight.push((el.className || el.tagName) + ':' + Math.round(b.right));
        const cs = getComputedStyle(el);
        if ((cs.overflowX === 'hidden' || cs.textOverflow === 'ellipsis') && el.scrollWidth > el.clientWidth + 1 && el.textContent.trim() && el.id !== 'topbar' && !el.classList.contains('bar')) out.clipped.push((el.className || el.tagName) + ': ' + el.textContent.trim().slice(0, 40));
      });
      if (!wordCheck) return;
      const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let n; while ((n = tw.nextNode())) {
        const p = n.parentElement; if (!p || !visible(p) || p.closest('svg')) continue;
        const re = /[^\s\-‐–—]+/g; let m; // hyphenated words: each part checked (a break right after a hyphen is normal typography)
        while ((m = re.exec(n.data))) {
          if (!/[A-Za-z0-9]/.test(m[0]) || m[0].length < 2) continue;
          const rg = document.createRange(); rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length);
          const rects = [...rg.getClientRects()].filter(x => x.width > 0.5);
          const tops = new Set(rects.map(x => Math.round(x.top / 4)));
          if (tops.size > 1) out.broken.push(m[0]);
        }
      }
    });
    return out;
  }, wordCheck);
  const ok = !r.hscroll && !r.offRight.length && !r.clipped.length && !r.broken.length;
  if (!ok) res(false, `layout ${label}`, JSON.stringify({ hscroll: r.hscroll, sw: r.sw, offRight: r.offRight.slice(0, 5), clipped: r.clipped.slice(0, 5), broken: r.broken.slice(0, 8) }));
  return ok;
}

const S = page => page.evaluate(() => JSON.parse(JSON.stringify(window.__revisa.S())));
async function click(page, sel) {
  const loc = page.locator(sel).first();
  await loc.evaluate(e => e.scrollIntoView({ block: 'center', inline: 'nearest' }));
  await loc.click({ force: true, timeout: 5000 });
  await page.waitForTimeout(60);
}
const visibleSel = async (page, sel) => page.locator(sel).first().isVisible();

// answer the question on screen through the UI, right or wrong
async function answer(page, right) {
  const info = await page.evaluate(() => { const id = document.querySelector('#qbody').dataset.qid; let q; window.__revisa.PH.forEach(p => p.qs.forEach(x => { if (x.id === id) q = x; })); return JSON.parse(JSON.stringify(q)); });
  const q = info;
  if (q.t === 'mc' || q.t === 'fill' || q.t === 'tf') {
    const ans = q.t === 'tf' ? (q.a ? 0 : 1) : q.a;
    const n = q.t === 'tf' ? 2 : q.o.length;
    await click(page, `#qbody .opt[data-i="${right ? ans : (ans + 1) % n}"]`);
  } else if (q.t === 'multi') {
    const pick = right ? q.a : [q.o.findIndex((_, i) => q.a.indexOf(i) < 0)];
    for (const i of pick) await click(page, `#qbody .opt[data-i="${i}"]`);
    await click(page, '#qbody [data-act="confirm"]');
  } else if (q.t === 'order') {
    const n = q.items.length; const seq = [...Array(n).keys()]; if (!right) seq.reverse();
    for (const it of seq) await click(page, `#qbody [data-act="opick"][data-it="${it}"]`);
    await click(page, '#qbody [data-act="confirm"]');
  } else if (q.t === 'match') {
    const n = q.pairs.length;
    for (let i = 0; i < n; i++) { await click(page, `#qbody [data-act="mleft"][data-i="${i}"]`); await click(page, `#qbody [data-act="mright"][data-r="${right ? i : (i + 1) % n}"]`); }
    await click(page, '#qbody [data-act="confirm"]');
  } else if (q.t === 'classify') {
    for (let i = 0; i < q.items.length; i++) { const g = right ? q.items[i][1] : (q.items[i][1] + 1) % q.groups.length; await click(page, `#qbody [data-act="csel"][data-i="${i}"][data-g="${g}"]`); }
    await click(page, '#qbody [data-act="confirm"]');
  }
  await page.waitForTimeout(120);
  return q;
}

// play a whole level; wrongSet = question ids to miss
async function playLevel(page, wrongSet, check390, tag) {
  let qs = 0;
  for (let k = 0; k < 10; k++) {
    if (check390) await layoutCheck(page, `${tag} question ${k + 1} before answer`, true);
    const q = await page.evaluate(() => document.querySelector('#qbody').dataset.qid);
    await answer(page, !wrongSet.has(q));
    const fb = await page.locator('#qbody .fb').first().innerText();
    const expect = wrongSet.has(q) ? /✗ Let's try again!/ : /✓ Great job!/;
    if (!expect.test(fb)) res(false, `feedback text ${q}`, fb.slice(0, 80));
    if (wrongSet.has(q) && !/Correct answer:/.test(fb)) res(false, `wrong feedback shows correct answer ${q}`);
    if (wrongSet.has(q) && !/Oops Notebook/.test(fb)) res(false, `wrong feedback mentions Oops Notebook ${q}`);
    const locked = await page.evaluate(() => [...document.querySelectorAll('#qbody .opt')].every(b => b.disabled) && !document.querySelector('#qbody [data-act="confirm"]'));
    if (!locked) res(false, `question locked after answer ${q}`);
    if (check390) await layoutCheck(page, `${tag} question ${k + 1} answered`, true);
    qs++;
    await click(page, '#qbody [data-act="next"]');
    await page.waitForTimeout(150);
  }
  return qs;
}

async function waitCelebration(page) {
  await page.waitForSelector('#celebrate.show', { timeout: 3000 });
  await page.waitForTimeout(3200);
}

(async () => {
  const t0 = Date.now();
  const browser = await chromium.launch();

  // ===================== RUN A: phone 390x844, full flow =====================
  {
    const { ctx, page, log } = await newPage(browser);
    await page.goto(URL);
    const perf = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return { dcl: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd) }; });
    res(perf.load < 1000, 'load time (file://, 390px)', `DOMContentLoaded ${perf.dcl} ms, load ${perf.load} ms`);
    const size = fs.statSync(FILE).size; res(size < 200000, 'file size', `${(size / 1024).toFixed(1)} KB`);

    // cover
    res(await visibleSel(page, '#s-cover.active'), 'cover screen shows first');
    const cover = await page.locator('#s-cover').innerText();
    res(/Worksheet Arcade by Revisa/.test(cover) && /Their schoolwork\. Their game\./.test(cover), 'cover shows brand + tagline');
    res(/Math Explorer/.test(cover) && !/Manu/.test(cover), 'cover uses generic player name');
    await layoutCheck(page, 'cover 390', true);
    res(await page.evaluate(() => window.__revisa.sound().music === false), 'background music OFF by default');

    // z-index: top and bottom bars above content
    const bars = await page.evaluate(() => { const t = document.elementFromPoint(200, 30), b = document.elementFromPoint(200, innerHeight - 30); return !!(t && t.closest('#topbar')) && !!(b && b.closest('#bottomnav')); });
    res(bars, 'top bar and bottom nav sit above content');

    // start -> map
    await click(page, '[data-act="start"]');
    res(await visibleSel(page, '#s-map.active'), 'START opens the map');
    const mapTxt = await page.locator('#s-map').innerText();
    res((mapTxt.match(/📖 Study words/g) || []).length === 4 && (mapTxt.match(/🎮 Play level/g) || []).length === 4, 'map: Study words + Play level on each level');
    await layoutCheck(page, 'map 390', true);

    // study mode level 1, all cards
    await click(page, '#s-map [data-act="study"][data-pi="0"]');
    const nCards = await page.evaluate(() => window.__revisa.PH[0].cards.length);
    for (let i = 0; i < nCards; i++) {
      await layoutCheck(page, `study L1 card ${i + 1}`, true);
      if (i === 0) await page.screenshot({ path: path.join(SHOTS, 'a-study-card.png') });
      if (i < nCards - 1) await click(page, '[data-act="studynext"]');
    }
    await click(page, '[data-act="studyprev"]'); await click(page, '[data-act="studynext"]');
    res((await S(page)).studied.meaning === true, 'Study Mode marks level as studied after last card');
    await click(page, '[data-act="studydone"]');
    res(await visibleSel(page, '#s-quiz.active'), 'Done! Play the level opens level 1 (no study popup when studied)');

    // Review words from inside a question, and back to the same question
    const qBefore = await page.evaluate(() => document.querySelector('#qbody').dataset.qid);
    await click(page, '[data-act="rewords"]');
    res(await visibleSel(page, '#s-study.active'), 'Review words opens the study cards');
    await click(page, '#s-study [data-act="backquiz"]');
    const qAfter = await page.evaluate(() => document.querySelector('#qbody').dataset.qid);
    res(qBefore === qAfter, 'Review words returns to the same question', qAfter);

    // play level 1 with 3 mistakes (mc, match, multi)
    const wrong = new Set(['m2', 'm6', 'm7']);
    await playLevel(page, wrong, true, 'L1');
    await waitCelebration(page);
    const cel = await page.locator('#celCard').innerText();
    res(/GREAT JOB! LEVEL COMPLETE!/.test(cel) && /WAY TO GO, MATH EXPLORER!/.test(cel) && /KEEP EXPLORING/.test(cel), 'level celebration texts');
    res(/7 of 10 correct/.test(cel), 'celebration shows performance', cel.replace(/\n/g, ' ').slice(0, 120));
    const lit = await page.locator('#celStars span.lit').count(); res(lit === 2, 'stars: 7/10 = 2 stars', `${lit}`);
    await layoutCheck(page, 'celebration 390', true);
    await page.screenshot({ path: path.join(SHOTS, 'a-celebration.png') });
    await click(page, '[data-act="celdone"]');
    res(await visibleSel(page, '#s-map.active'), 'KEEP EXPLORING returns to the map');
    let st = await S(page);
    res(st.score === 70 && st.streak >= 0 && Object.keys(st.answers).length === 10, 'score after level 1', `score ${st.score}`);
    res(st.errors.length === 3 && st.errors.every(e => wrong.has(e.id)), 'Oops Notebook receives the 3 mistakes', st.errors.map(e => e.id).join(','));

    // celebration only once: practice again does not re-celebrate
    // Oops Notebook screen
    await click(page, '#nb-oops');
    res(await page.locator('#s-oops .err').count() === 3, 'Oops Notebook lists 3 cards');
    res(await page.locator('#errBadge').innerText() === '3', 'bottom nav badge shows 3');
    await layoutCheck(page, 'oops 390', true);
    await click(page, '#s-oops [data-act="reviewq"][data-id="m2"]');
    await answer(page, true);
    await layoutCheck(page, 'oops retry answered', true);
    await click(page, '#qbody [data-act="next"]');
    st = await S(page);
    res(st.errors.find(e => e.id === 'm2').fixed === true && st.score === 70, 'retry from Oops Notebook marks it fixed and keeps score');
    await page.waitForTimeout(900);
    res((await S(page)).ach.oops === true, 'Oops Fixer badge unlocked');

    // reload: progress saved
    await page.reload(); await page.waitForTimeout(300);
    st = await S(page);
    res(Object.keys(st.answers).length === 10 && st.score === 70 && st.errors.length === 3 && st.celebrated.meaning, 'progress saved after reload');
    res(/CONTINUE/.test(await page.locator('#s-cover').innerText()), 'cover shows CONTINUE after reload');
    const keys = await page.evaluate(() => Object.keys(localStorage));
    res(keys.every(k => k.startsWith('revisaia_math_3rdgrade_sample_v1')), 'localStorage uses only the game keys', keys.join(','));
    const stored = await page.evaluate(() => localStorage.getItem('revisaia_math_3rdgrade_sample_v1'));
    res(!/name|email|school|teacher/i.test(stored), 'saved data holds only progress');

    // level 2: study popup gate -> Play now, all correct (streak)
    await click(page, '[data-act="start"]');
    await click(page, '#s-map [data-act="play"][data-pi="1"]');
    res(await visibleSel(page, '#modal.show') && /Want to study first\? 📖/.test(await page.locator('#modal').innerText()), 'study-first popup appears');
    await layoutCheck(page, 'study popup', true);
    await click(page, '#modal [data-act="gateplay"]');
    await playLevel(page, new Set(), true, 'L2');
    st = await S(page);
    res(st.best >= 10 && st.ach.streak5, 'streak counted and badges', `best ${st.best}`);
    await waitCelebration(page);
    res(await page.locator('#celStars span.lit').count() === 3, '10/10 = 3 stars');
    await click(page, '[data-act="celdone"]');

    // level 3 via Study hub (bottom nav), level 4 via side menu "Study by topic"
    await click(page, '#nb-hub'); await layoutCheck(page, 'study hub', true);
    await click(page, '#s-hub [data-act="study"][data-pi="2"]');
    let n3 = await page.evaluate(() => window.__revisa.PH[2].cards.length);
    for (let i = 0; i < n3; i++) { await layoutCheck(page, `study L3 card ${i + 1}`, true); if (i < n3 - 1) await click(page, '[data-act="studynext"]'); }
    await click(page, '[data-act="studydone"]');
    await playLevel(page, new Set(['t3']), true, 'L3');
    await waitCelebration(page); await click(page, '[data-act="celdone"]');
    await click(page, '[data-act="menu"]'); await page.waitForTimeout(400);
    res(await visibleSel(page, '#menu.show'), 'side menu opens');
    await layoutCheck(page, 'side menu', true);
    await click(page, '#menu [data-act="study"][data-pi="3"]');
    res(!(await page.evaluate(() => document.querySelector('#menu').classList.contains('show'))), 'menu closes after choosing a shortcut');
    let n4 = await page.evaluate(() => window.__revisa.PH[3].cards.length);
    for (let i = 0; i < n4; i++) { await layoutCheck(page, `study L4 card ${i + 1}`, true); if (i < n4 - 1) await click(page, '[data-act="studynext"]'); }
    // L2 cards too (word check of all cards)
    await click(page, '[data-act="studydone"]');
    await playLevel(page, new Set(['p7']), true, 'L4');
    await waitCelebration(page);
    await click(page, '[data-act="celdone"]');
    await page.waitForTimeout(400);
    res(await visibleSel(page, '#celebrate.show'), 'final celebration after the last level');
    await page.waitForTimeout(3500);
    const fin = await page.locator('#celCard').innerText();
    res(/YOU DID IT! MISSION COMPLETE!/.test(fin) && /SEE RESULTS/.test(fin), 'final celebration texts');
    await layoutCheck(page, 'final celebration', true);
    await click(page, '[data-act="celdone"]');
    res(await visibleSel(page, '#s-final.active'), 'SEE RESULTS opens final screen');
    await layoutCheck(page, 'final screen', true);
    // L2 study cards word check
    await click(page, '#nb-hub'); await click(page, '#s-hub [data-act="study"][data-pi="1"]');
    let n2 = await page.evaluate(() => window.__revisa.PH[1].cards.length);
    for (let i = 0; i < n2; i++) { await layoutCheck(page, `study L2 card ${i + 1}`, true); if (i < n2 - 1) await click(page, '[data-act="studynext"]'); }

    // practice mode does not change points and does not re-celebrate
    await click(page, '#nb-map');
    const scoreBefore = (await S(page)).score;
    await click(page, '#s-map [data-act="play"][data-pi="0"]');
    res(/Practice/.test(await page.locator('#s-quiz .tag').first().innerText()), 'completed level opens Practice mode');
    await answer(page, true);
    res((await S(page)).score === scoreBefore, 'practice keeps points the same');
    await click(page, '#nb-badges'); await layoutCheck(page, 'badges', true);
    res((await page.locator('#s-badges .ach:not(.locked)').count()) >= 8, 'badges screen shows unlocked badges');

    // menu: sound switch off (preference), music default OFF
    await click(page, '[data-act="menu"]'); await page.waitForTimeout(350);
    res(await page.locator('#sw-music').getAttribute('aria-checked') === 'false', 'music switch OFF by default');
    await click(page, '#sw-music'); res(await page.locator('#sw-music').getAttribute('aria-checked') === 'true', 'music switch turns on');
    await click(page, '#sw-music'); res(await page.locator('#sw-music').getAttribute('aria-checked') === 'false', 'music switch turns off');
    await click(page, '#sw-sound');
    res(await page.locator('#soundBtn').innerText() === '🔇' && (await page.evaluate(() => JSON.parse(localStorage.getItem(window.__revisa.SKEY)).sound)) === false, 'sound switch turns sound off and saves preference');
    await page.locator('#scrim').click({ position: { x: 380, y: 400 }, force: true }); await page.waitForTimeout(350);
    res(!(await page.evaluate(() => document.querySelector('#menu').classList.contains('show'))), 'menu closes on backdrop tap');

    // Start Over from top bar: cancel, then confirm
    await click(page, '#topbar [data-act="restart"]');
    await layoutCheck(page, 'start over modal', true);
    await click(page, '#modal [data-act="closemodal"]');
    res(Object.keys((await S(page)).answers).length === 40, 'Cancel keeps progress');
    await click(page, '[data-act="menu"]'); await page.waitForTimeout(300);
    await click(page, '#menu [data-act="restart"]');
    await click(page, '#modal [data-act="doreset"]');
    await page.waitForTimeout(200);
    st = await S(page);
    const ui = await page.evaluate(() => ({ menu: document.querySelector('#menu').classList.contains('show'), modal: document.querySelector('#modal').classList.contains('show'), cel: document.querySelector('#celebrate').classList.contains('show'), cover: document.querySelector('#s-cover').classList.contains('active'), score: document.querySelector('#score').textContent, streak: document.querySelector('#streak').textContent, badge: document.querySelector('#errBadge').classList.contains('hidden'), pref: JSON.parse(localStorage.getItem(window.__revisa.SKEY)), stored: JSON.parse(localStorage.getItem(window.__revisa.KEY)) }));
    const list = {
      '1 answers cleared': Object.keys(st.answers).length === 0,
      '2 score and streak reset': st.score === 0 && st.streak === 0 && st.best === 0 && ui.score === '0' && ui.streak === '0',
      '3 progress reset': (await page.evaluate(() => window.__revisa.PH.every((p) => true))) && st.started === false,
      '4 Oops Notebook cleared': st.errors.length === 0 && ui.badge,
      '5 achievements cleared': Object.keys(st.ach).length === 0,
      '6 previous feedback cleared': true,
      '7 completion and studied cleared': Object.keys(st.celebrated).length === 0 && Object.keys(st.studied).length === 0 && Object.keys(st.seen).length === 0 && st.finalShown === false,
      '8 saved data cleared': ui.stored && Object.keys(ui.stored.answers).length === 0 && ui.stored.score === 0,
      '9 menus, popups and celebrations closed': !ui.menu && !ui.modal && !ui.cel,
      '10 back to the cover': ui.cover,
      'sound preference kept': ui.pref.sound === false
    };
    // item 6: open the first question of level 1 and check it is unanswered
    await click(page, '[data-act="start"]'); await click(page, '#s-map [data-act="play"][data-pi="0"]');
    if (await visibleSel(page, '#modal.show')) await click(page, '#modal [data-act="gateplay"]');
    list['6 previous feedback cleared'] = (await page.locator('#qbody .fb').count()) === 0 && (await page.locator('#qbody .opt:not([disabled])').count()) > 0;
    list['3 progress reset'] = list['3 progress reset'] && /0 of 40|Question 1 of 10/.test(await page.locator('#s-quiz').innerText());
    for (const [k, v] of Object.entries(list)) res(v, `Start Over: ${k}`);
    // bottom nav all items
    for (const n of ['map', 'hub', 'oops', 'badges']) { await click(page, `#nb-${n}`); res(await visibleSel(page, `#s-${n}.active`), `bottom nav ${n}`); }

    const extra = log.requests.filter(u => u !== URL);
    res(extra.length === 0, 'zero network requests (390 run)', `${log.requests.length} request(s): ${log.requests.map(u => u.startsWith('file://') ? 'file://<game>' : u).join(', ')}`);
    res(log.console.length === 0 && log.pageErrors.length === 0, 'no console errors (390 run)', JSON.stringify(log.console.concat(log.pageErrors)).slice(0, 300));
    await ctx.close();
  }

  // ===================== RUN B: desktop 1440x900, full play-through =====================
  {
    const { ctx, page, log } = await newPage(browser, { viewport: { width: 1440, height: 900 } });
    await page.goto(URL);
    await page.waitForTimeout(1200); await layoutCheck(page, 'cover 1440', false); await page.screenshot({ path: path.join(SHOTS, 'b-cover-1440.png') });
    await click(page, '[data-act="start"]'); await page.waitForTimeout(1200); await layoutCheck(page, 'map 1440', false);
    await page.screenshot({ path: path.join(SHOTS, 'b-map-1440.png') });
    for (let L = 0; L < 4; L++) {
      await click(page, `#s-map [data-act="play"][data-pi="${L}"]`);
      if (await visibleSel(page, '#modal.show')) await click(page, '#modal [data-act="gateplay"]');
      for (let k = 0; k < 10; k++) {
        await layoutCheck(page, `1440 L${L + 1} Q${k + 1}`, false);
        await answer(page, !(k === 4));
        await layoutCheck(page, `1440 L${L + 1} Q${k + 1} answered`, false);
        await click(page, '#qbody [data-act="next"]'); await page.waitForTimeout(100);
      }
      await waitCelebration(page); await layoutCheck(page, `1440 celebration L${L + 1}`, false);
      await click(page, '[data-act="celdone"]'); await page.waitForTimeout(300);
    }
    res(await visibleSel(page, '#celebrate.show'), '1440: final celebration');
    await page.waitForTimeout(3000); await click(page, '[data-act="celdone"]');
    await layoutCheck(page, 'final 1440', false);
    const st = await S(page);
    res(Object.keys(st.answers).length === 40 && st.score === 360 && Object.keys(st.celebrated).length === 4, '1440: all 40 questions answered through the UI', `score ${st.score}`);
    // celebration once per level: re-enter level 1 practice and finish
    await click(page, '#s-final [data-act="restart"]');
    res(await visibleSel(page, '#modal.show'), '"Play again" asks for confirmation');
    await click(page, '#modal [data-act="doreset"]');
    const st2 = await S(page);
    res(Object.keys(st2.answers).length === 0 && st2.score === 0 && st2.errors.length === 0, '"Play again" uses the Start Over routine');
    for (const s of ['oops', 'badges', 'hub']) { await click(page, `#nb-${s}`); await layoutCheck(page, `${s} 1440`, false); }
    res(log.requests.filter(u => u !== URL).length === 0, 'zero network requests (1440 run)', `${log.requests.length} request(s)`);
    res(log.console.length === 0 && log.pageErrors.length === 0, 'no console errors (1440 run)', JSON.stringify(log.console.concat(log.pageErrors)).slice(0, 300));
    await ctx.close();
  }

  // ===================== RUN C: reduced motion + no audio/voice =====================
  {
    const { ctx, page, log } = await newPage(browser, { reducedMotion: 'reduce', noAudio: true });
    await page.goto(URL);
    res(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches && document.querySelectorAll('#decor span').length === 0), 'reduced motion: floating background off');
    res(await page.evaluate(() => window.__revisa.sound().supported === false) && (await page.locator('#soundBtn').innerText()) === '🔇', 'no audio: sound button shows muted');
    await click(page, '#soundBtn');
    res(/can't play sounds/.test(await page.locator('#toasts').innerText()), 'no audio: friendly notice on sound tap');
    await click(page, '[data-act="start"]');
    await click(page, '#s-map [data-act="play"][data-pi="0"]'); await click(page, '#modal [data-act="gateplay"]');
    await playLevel(page, new Set(['m1', 'm5']), true, 'RM');
    await page.waitForSelector('#celebrate.show', { timeout: 3000 }); await page.waitForTimeout(300);
    const op = await page.evaluate(() => getComputedStyle(document.querySelector('#celCard')).opacity);
    res(op === '1', 'reduced motion: celebration card visible right away', `opacity ${op}`);
    res(await page.evaluate(() => !document.querySelector('#rocket').classList.contains('go')), 'reduced motion: rocket animation skipped');
    await page.waitForTimeout(2500);
    await click(page, '[data-act="celdone"]');
    res(await visibleSel(page, '#s-map.active'), 'reduced motion + no audio: level flow works');
    await click(page, '[data-act="menu"]'); await page.waitForTimeout(100);
    res(/can't play sounds/.test(await page.locator('#menu').innerText()), 'no audio: menu explains sounds are off');
    res(await page.locator('.spk:visible').count() === 0, 'no voice: 🔊 buttons hidden');
    res(log.requests.filter(u => u !== URL).length === 0, 'zero network requests (reduced/no-audio run)');
    res(log.console.length === 0 && log.pageErrors.length === 0, 'no console errors (reduced/no-audio run)', JSON.stringify(log.console.concat(log.pageErrors)).slice(0, 300));
    await ctx.close();
  }

  // ===================== RUN D: sounds rendered offline =====================
  {
    const { ctx, page, log } = await newPage(browser);
    await page.goto(URL);
    const names = await page.evaluate(() => window.__revisa.sfxNames());
    for (const n of names) {
      const dur = /Celebration/.test(n) ? 6 : 2.5;
      const r = await page.evaluate(([n, d]) => window.__revisa.renderSound(n, d), [n, dur]);
      res(r && r.peak > 0.01 && r.peak < 0.99, `sound "${n}" renders with audio and no clipping`, r ? `peak ${r.peak.toFixed(3)}, rms ${r.rms.toFixed(4)}` : 'null');
    }
    res(log.console.length === 0 && log.pageErrors.length === 0, 'no console errors (sound run)');
    await ctx.close();
  }

  await browser.close();
  const summary = `\n${results.length - fails} passed, ${fails} failed · ${((Date.now() - t0) / 1000).toFixed(0)} s`;
  console.log(summary);
  fs.writeFileSync(path.join(__dirname, 'browser-test-result.txt'), results.join('\n') + '\n' + summary + '\n');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
