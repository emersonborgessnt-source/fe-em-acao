#!/usr/bin/env node
/*
 * QA da página do jogo grátis (Worksheet Arcade).
 * Uso: node revisa-ia/agencia/entregas/paginas/jogo-gratis/qa/qa-jogo-gratis.js
 * Salva prints nesta pasta (deviceScaleFactor 1) e imprime o resultado de cada checagem.
 */
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const PAGE = path.resolve(__dirname, '..', 'index.html');
const URL = 'file://' + PAGE;
const OUT = __dirname;
const VIEWPORTS = [
  { name: '390', width: 390, height: 844 },
  { name: '1280', width: 1280, height: 800 },
];

let fails = 0;
const log = (ok, msg) => { if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + msg); };

(async () => {
  const browser = await chromium.launch();
  for (const vp of VIEWPORTS) {
    console.log(`\n== ${vp.width}x${vp.height} ==`);
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const consoleErrors = [];
    const external = [];
    const failed = [];
    let fileBytes = 0;
    page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') consoleErrors.push(m.type() + ': ' + m.text()); });
    page.on('pageerror', e => consoleErrors.push('pageerror: ' + e.message));
    page.on('request', r => { const u = r.url(); if (!u.startsWith('file://') && !u.startsWith('data:')) external.push(r.method() + ' ' + u); });
    page.on('requestfailed', r => failed.push(r.url()));
    page.on('response', async r => { try { if (r.url().startsWith('file://')) fileBytes += (await r.body()).length; } catch (_) {} });

    const t0 = Date.now();
    await page.goto(URL, { waitUntil: 'load' });
    const loadMs = Date.now() - t0;
    const nav = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return { dcl: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd) }; });

    // Scroll through the page so lazy images load.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(400);

    const sw = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    log(sw.sw <= sw.cw, `sem rolagem horizontal (scrollWidth ${sw.sw} / clientWidth ${sw.cw})`);

    // Elements sticking out past the viewport (ignores clipped decorative glows).
    const overflow = await page.evaluate(() => {
      const w = document.documentElement.clientWidth; const bad = [];
      document.querySelectorAll('body *').forEach(el => {
        const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
        if (r.width && (r.right > w + 1 || r.left < -1) && cs.position !== 'absolute' && !el.closest('.skip')) bad.push(el.tagName + '.' + el.className + ' ' + Math.round(r.left) + '..' + Math.round(r.right));
      });
      return bad.slice(0, 5);
    });
    log(overflow.length === 0, 'nenhum elemento passa da largura da tela' + (overflow.length ? ': ' + overflow.join(' | ') : ''));

    const imgs = await page.evaluate(() => [...document.images].map(i => ({ src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0, alt: i.getAttribute('alt') })));
    log(imgs.every(i => i.ok), `imagens carregadas (${imgs.filter(i => i.ok).length}/${imgs.length})`);
    log(imgs.every(i => i.alt && i.alt.length > 10), 'todas as imagens com alt descritivo');

    // Anchors: in-page targets exist.
    const anchors = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map(a => ({ h: a.getAttribute('href'), ok: !!document.getElementById(a.getAttribute('href').slice(1)) })));
    log(anchors.every(a => a.ok), `links internos com destino (${anchors.length}): ` + anchors.filter(a => !a.ok).map(a => a.h).join(','));
    const pending = await page.evaluate(() => [...document.querySelectorAll('a:not([href^="#"])')].map(a => a.getAttribute('href') + ' "' + a.textContent.trim() + '"'));
    console.log('INFO links ainda sem página (marcadores): ' + pending.join(' · '));

    // Labels on every input.
    const unlabeled = await page.evaluate(() => [...document.querySelectorAll('input')].filter(i => !document.querySelector(`label[for="${i.id}"]`)).map(i => i.name));
    log(unlabeled.length === 0, 'todo campo tem <label>');

    // Contrast check on visible text nodes (AA: 4.5, or 3 for large/bold text).
    const contrast = await page.evaluate(() => {
      const parse = c => { const m = c.match(/[\d.]+/g).map(Number); return { r: m[0], g: m[1], b: m[2], a: m[3] === undefined ? 1 : m[3] }; };
      const lum = ({ r, g, b }) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
      const bgOf = el => { const stack = []; for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.a > 0) { stack.push(c); if (c.a >= 1) break; } } let base = { r: 8, g: 11, b: 22 }; for (let i = stack.length - 1; i >= 0; i--) { const c = stack[i]; base = { r: c.r * c.a + base.r * (1 - c.a), g: c.g * c.a + base.g * (1 - c.a), b: c.b * c.a + base.b * (1 - c.a) }; } return base; };
      const out = []; const seen = new Set();
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const t = walker.currentNode; if (!t.textContent.trim()) continue;
        const el = t.parentElement; const cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || el.closest('.sr-only,.skip') || !el.getClientRects().length) continue;
        const fg = parse(cs.color); const bg = bgOf(el);
        const L1 = lum(fg), L2 = lum(bg); const ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
        const size = parseFloat(cs.fontSize); const bold = parseInt(cs.fontWeight) >= 700;
        const need = (size >= 24 || (size >= 18.66 && bold)) ? 3 : 4.5;
        const key = cs.color + '|' + JSON.stringify(bg) + '|' + need;
        if (ratio < need && !seen.has(key)) { seen.add(key); out.push(`${el.tagName}.${el.className} "${t.textContent.trim().slice(0, 30)}" ${ratio.toFixed(2)} < ${need}`); }
      }
      return out;
    });
    log(contrast.length === 0, 'contraste AA no texto' + (contrast.length ? ': ' + contrast.join(' | ') : ''));

    await page.screenshot({ path: path.join(OUT, `pagina-${vp.name}-topo.png`) });
    await page.screenshot({ path: path.join(OUT, `pagina-${vp.name}-inteira.png`), fullPage: true });

    // Keyboard: first Tab lands on the skip link, and focus is visible.
    await page.keyboard.press('Tab');
    const firstFocus = await page.evaluate(() => ({ cls: document.activeElement.className, outline: getComputedStyle(document.activeElement).outlineStyle, top: document.activeElement.getBoundingClientRect().top }));
    log(firstFocus.cls === 'skip' && firstFocus.outline !== 'none' && firstFocus.top >= 0, 'primeiro Tab vai para o link "Skip to the sign-up form", com foco visível');

    // Hero form: empty submit.
    for (const which of ['hero', 'final']) {
      const f = `form[data-form="${which}"]`;
      await page.locator(`${f} button[type=submit]`).click();
      let st = await page.evaluate(sel => { const f = document.querySelector(sel); return { nameErr: f.querySelector('#' + f.querySelector('[name=first_name]').getAttribute('aria-describedby')).textContent, emailErr: f.querySelector('#' + f.querySelector('[name=email]').getAttribute('aria-describedby')).textContent, inv: f.querySelectorAll('[aria-invalid=true]').length, focus: document.activeElement.name, status: f.querySelector('.status').textContent }; }, f);
      log(st.nameErr && st.emailErr && st.inv === 2 && st.focus === 'first_name' && !st.status, `[${which}] envio vazio: 2 erros, foco no nome, sem mensagem de sucesso`);
      if (which === 'hero') await page.locator(`${f}`).locator("xpath=..").screenshot({ path: path.join(OUT, `form-${vp.name}-erro.png`) });

      await page.fill(`${f} [name=first_name]`, 'Sam');
      await page.fill(`${f} [name=email]`, 'sam@example');
      await page.locator(`${f} button[type=submit]`).click();
      st = await page.evaluate(sel => { const f = document.querySelector(sel); return { inv: [...f.querySelectorAll('[aria-invalid=true]')].map(i => i.name), focus: document.activeElement.name, status: f.querySelector('.status').textContent }; }, f);
      log(st.inv.join() === 'email' && st.focus === 'email' && !st.status, `[${which}] e-mail inválido (sam@example): erro só no e-mail, foco no e-mail`);

      const before = external.length;
      const urlBefore = page.url();
      await page.fill(`${f} [name=email]`, 'sam@example.com');
      await page.locator(`${f} button[type=submit]`).click();
      await page.waitForTimeout(200);
      st = await page.evaluate(sel => { const f = document.querySelector(sel); return { inv: f.querySelectorAll('[aria-invalid=true]').length, status: f.querySelector('.status').textContent }; }, f);
      log(st.inv === 0 && /\[DEMO\]/.test(st.status) && external.length === before && page.url() === urlBefore, `[${which}] envio válido: mensagem de demonstração, nenhuma requisição, página não recarrega` + (st.inv || !/DEMO/.test(st.status) || page.url() !== urlBefore ? ` (inv ${st.inv}, status "${st.status.slice(0,30)}", url ${page.url()})` : ""));
      if (which === 'hero') await page.locator(`${f}`).locator("xpath=..").screenshot({ path: path.join(OUT, `form-${vp.name}-demo.png`) });
    }

    // "How it works" button jumps to the form and focuses First name.
    await page.locator('[data-jump]').click();
    await page.waitForTimeout(2000);
    const jump = await page.evaluate(() => ({ id: document.activeElement.id, top: document.getElementById('signup').getBoundingClientRect().top }));
    log(jump.id === 'hero-name' && jump.top >= 0 && jump.top < 400, `botão "Send me the free game" de How it works leva ao formulário e foca o nome (topo ${Math.round(jump.top)}px)`);

    // FAQ opens.
    await page.locator('.faq summary').first().click();
    const open = await page.evaluate(() => document.querySelector('.faq details').open);
    log(open, 'FAQ abre ao clicar');
    await page.locator('.faq').screenshot({ path: path.join(OUT, `faq-${vp.name}.png`) });
    await page.locator('footer').screenshot({ path: path.join(OUT, `rodape-${vp.name}.png`) });

    // Reduced motion: smooth scroll off.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const sb = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
    log(sb === 'auto', `prefers-reduced-motion: rolagem suave desligada (${sb})`);

    log(consoleErrors.length === 0, 'console sem erros nem avisos' + (consoleErrors.length ? ': ' + consoleErrors.join(' | ') : ''));
    log(external.length === 0, 'zero requisições externas' + (external.length ? ': ' + external.join(' | ') : ''));
    log(failed.length === 0, 'nenhum arquivo local falhou' + (failed.length ? ': ' + failed.join(' | ') : ''));
    console.log(`INFO carregamento local: load ${loadMs} ms (DOMContentLoaded ${nav.dcl} ms, load ${nav.load} ms), ${Math.round(fileBytes / 1024)} KB lidos`);
    await ctx.close();
  }
  await browser.close();
  console.log(`\n${fails ? fails + ' FALHA(S)' : 'TUDO PASSOU'}`);
  process.exit(fails ? 1 : 0);
})();
