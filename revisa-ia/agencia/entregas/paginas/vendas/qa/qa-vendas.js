#!/usr/bin/env node
/*
 * QA da página de vendas (Worksheet Arcade).
 * Uso: node revisa-ia/agencia/entregas/paginas/vendas/qa/qa-vendas.js
 * Salva prints nesta pasta (deviceScaleFactor 1) e imprime o resultado de cada checagem.
 * Base: ../../jogo-gratis/qa/qa-jogo-gratis.js (mesmas checagens de layout, contraste e rede).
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
const FAKE_CHECKOUT = 'https://pay.hotmart.com/TEST123?off=abc';

let fails = 0;
const log = (ok, msg) => { if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + msg); };

function watch(page) {
  const w = { consoleErrors: [], external: [], failed: [], fileBytes: 0 };
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') w.consoleErrors.push(m.type() + ': ' + m.text()); });
  page.on('pageerror', e => w.consoleErrors.push('pageerror: ' + e.message));
  page.on('request', r => { const u = r.url(); if (!u.startsWith('file://') && !u.startsWith('data:')) w.external.push(r.method() + ' ' + u); });
  page.on('requestfailed', r => w.failed.push(r.url()));
  page.on('response', async r => { try { if (r.url().startsWith('file://')) w.fileBytes += (await r.body()).length; } catch (_) {} });
  return w;
}

(async () => {
  const browser = await chromium.launch();

  /* ================= Layout, a11y, rede, ordem dos links ================= */
  for (const vp of VIEWPORTS) {
    console.log(`\n== ${vp.width}x${vp.height} ==`);
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const w = watch(page);

    const t0 = Date.now();
    await page.goto(URL, { waitUntil: 'load' });
    const loadMs = Date.now() - t0;
    const nav = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return { dcl: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd) }; });

    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 50)); }
      for (const img of document.images) { img.scrollIntoView({ behavior: 'instant' }); await new Promise(r => setTimeout(r, 30)); }
      await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    await page.waitForTimeout(400);

    const sw = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    log(sw.sw <= sw.cw, `sem rolagem horizontal (scrollWidth ${sw.sw} / clientWidth ${sw.cw})`);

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

    // Âncoras internas (exceto o marcador do checkout) com destino.
    const anchors = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]:not([data-checkout])')].map(a => ({ h: a.getAttribute('href'), ok: !!document.getElementById(a.getAttribute('href').slice(1)) })));
    log(anchors.every(a => a.ok), `âncoras internas com destino (${anchors.length})` + (anchors.some(a => !a.ok) ? ': ' + anchors.filter(a => !a.ok).map(a => a.h).join(',') : ''));

    // Links relativos para arquivos locais (jogo grátis) existem.
    const rel = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => !h.startsWith('#') && !h.startsWith('/') && !/^[a-z]+:/i.test(h)));
    const relMissing = [...new Set(rel)].filter(h => !fs.existsSync(path.resolve(path.dirname(PAGE), h.split('#')[0])));
    log(relMissing.length === 0, `links relativos apontam para arquivos que existem (${[...new Set(rel)].join(', ')})` + (relMissing.length ? ': faltam ' + relMissing.join(', ') : ''));
    const pending = await page.evaluate(() => [...document.querySelectorAll('a[href^="/"]')].map(a => a.getAttribute('href') + ' "' + a.textContent.trim() + '"'));
    console.log('INFO links legais ainda sem página (marcadores): ' + pending.join(' · '));

    // Ordem: nenhum link de checkout antes de #offer; preço, custo da IA e requisito antes do primeiro checkout.
    const order = await page.evaluate(() => {
      const offer = document.getElementById('offer');
      const before = el => !!(el.compareDocumentPosition(offer) & Node.DOCUMENT_POSITION_FOLLOWING);
      const links = [...document.querySelectorAll('a[href]')];
      const checkout = [...document.querySelectorAll('[data-checkout]')];
      const badBefore = links.filter(a => before(a) && (a.hasAttribute('data-checkout') || /hotmart|checkout/i.test(a.getAttribute('href'))));
      const btnsBefore = links.filter(a => before(a) && a.classList.contains('btn')).map(a => a.getAttribute('href') + (a.hasAttribute('data-free-game') ? ' (free game)' : ''));
      const first = checkout[0];
      const range = document.createRange(); range.setStartBefore(document.body.firstChild); range.setEndBefore(first);
      const textBefore = range.toString();
      return {
        n: checkout.length, badBefore: badBefore.map(a => a.outerHTML.slice(0, 80)), btnsBefore,
        firstSection: first.closest('section').getAttribute('aria-labelledby'),
        has: { price: /\$17/.test(textBefore), aiCost: /\$20\/month/.test(textBefore), requirement: /What you need/.test(textBefore) && /ChatGPT, Gemini, or Claude/.test(textBefore), tax: /Sales tax/.test(document.body.innerText) },
      };
    });
    log(order.badBefore.length === 0, `nenhum link de checkout antes de #offer (links de checkout na página: ${order.n}, o primeiro na seção ${order.firstSection})`);
    log(order.btnsBefore.every(h => h === '#offer' || /free game/.test(h)), `botões acima de #offer só rolam até a oferta ou vão ao jogo grátis: ${order.btnsBefore.join(' · ')}`);
    log(order.has.price && order.has.aiCost && order.has.requirement, `antes do 1º checkout aparecem: preço $17 (${order.has.price}), custo da IA ~$20/mês (${order.has.aiCost}), requisito (${order.has.requirement})`);

    // Contraste AA (mesma rotina da página irmã).
    const contrast = await page.evaluate(() => {
      const parse = c => { const m = c.match(/[\d.]+/g).map(Number); return { r: m[0], g: m[1], b: m[2], a: m[3] === undefined ? 1 : m[3] }; };
      const lum = ({ r, g, b }) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
      const bgOf = el => { const stack = []; for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.a > 0) { stack.push(c); if (c.a >= 1) break; } } let base = { r: 8, g: 11, b: 22 }; for (let i = stack.length - 1; i >= 0; i--) { const c = stack[i]; base = { r: c.r * c.a + base.r * (1 - c.a), g: c.g * c.a + base.g * (1 - c.a), b: c.b * c.a + base.b * (1 - c.a) }; } return base; };
      const out = []; const seen = new Set();
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const t = walker.currentNode; if (!t.textContent.trim()) continue;
        const el = t.parentElement; const cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || el.closest('.sr-only,.skip,script,style') || !el.getClientRects().length) continue;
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

    // Proof block stays hidden: no testimonial/rating markup on the page.
    const proof = await page.evaluate(() => ({ stars: /★|⭐{2,}|\d(\.\d)? ?stars? (rating|out of)/i.test(document.body.innerText), quote: document.querySelectorAll('blockquote').length }));
    log(!proof.stars && proof.quote === 0, 'bloco de prova oculto: nenhum depoimento, nota ou estrela na página');

    await page.screenshot({ path: path.join(OUT, `pagina-${vp.name}-topo.png`) });
    await page.screenshot({ path: path.join(OUT, `pagina-${vp.name}-inteira.png`), fullPage: true });

    // Teclado: primeiro Tab no skip link, com foco visível; Enter leva ao <main>.
    await page.keyboard.press('Tab');
    const firstFocus = await page.evaluate(() => ({ cls: document.activeElement.className, outline: getComputedStyle(document.activeElement).outlineStyle, top: document.activeElement.getBoundingClientRect().top }));
    log(firstFocus.cls === 'skip' && firstFocus.outline !== 'none' && firstFocus.top >= 0, 'primeiro Tab vai para "Skip to main content", com foco visível');
    await page.keyboard.press('Enter');
    const afterSkip = await page.evaluate(() => document.activeElement.id);
    log(afterSkip === 'main', `Enter no skip link move o foco para <main> (${afterSkip})`);

    // Âncora: botão do hero rola até "What you need".
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator('.hero a.btn[href="#offer"]').click();
    await page.waitForTimeout(300);
    const jump = await page.evaluate(() => ({ hash: location.hash, top: Math.round(document.getElementById('h-need').getBoundingClientRect().top) }));
    log(jump.hash === '#offer' && jump.top >= 0 && jump.top < 200, `botão do hero rola até "What you need" (#offer, título a ${jump.top}px do topo)`);
    await page.locator('#offer').screenshot({ path: path.join(OUT, `need-${vp.name}.png`) });
    await page.locator('.offer-card').screenshot({ path: path.join(OUT, `oferta-${vp.name}.png`) });

    // Checkout em rascunho: clique não navega e mostra [DEMO].
    const urlBefore = page.url();
    await page.locator('[data-checkout="offer"]').click();
    await page.waitForTimeout(150);
    const demo = await page.evaluate(() => document.querySelector('[data-checkout="offer"]').nextElementSibling.textContent);
    log(page.url() === urlBefore && /\[DEMO\]/.test(demo), 'checkout em rascunho: clique não navega e mostra a nota [DEMO]');

    // FAQ: abre com clique e com teclado (Enter/Espaço no summary).
    const faq = page.locator('.faq summary');
    const nFaq = await faq.count();
    await faq.nth(0).click();
    await faq.nth(1).focus();
    await page.keyboard.press('Enter');
    await faq.nth(2).focus();
    await page.keyboard.press('Space');
    const openState = await page.evaluate(() => [...document.querySelectorAll('.faq details')].slice(0, 3).map(d => d.open));
    const fOutline = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
    log(openState.every(Boolean) && fOutline !== 'none', `FAQ (${nFaq} perguntas) abre com clique, Enter e Espaço, com foco visível`);
    await faq.nth(0).click();
    const closed = await page.evaluate(() => !document.querySelector('.faq details').open);
    log(closed, 'FAQ fecha ao clicar de novo');
    await page.locator('.faq').screenshot({ path: path.join(OUT, `faq-${vp.name}.png`) });
    await page.locator('footer').screenshot({ path: path.join(OUT, `rodape-${vp.name}.png`) });

    const sb = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
    log(sb === 'auto', `prefers-reduced-motion: rolagem suave desligada (${sb})`);

    // Rodapé com tudo o que o compliance pede.
    const foot = await page.evaluate(() => document.querySelector('footer').innerText);
    log(['Terms of Use', 'Privacy Policy', 'Refund Policy', 'SUPPORT EMAIL', 'POSTAL ADDRESS', 'not affiliated with, endorsed by, or sponsored by OpenAI, Google, or Anthropic'].every(s => foot.includes(s)), 'rodapé: Terms, Privacy, Refund, contato, endereço postal e aviso de não afiliação');

    log(w.consoleErrors.length === 0, 'console sem erros nem avisos' + (w.consoleErrors.length ? ': ' + w.consoleErrors.join(' | ') : ''));
    log(w.external.length === 0, 'zero requisições externas' + (w.external.length ? ': ' + w.external.join(' | ') : ''));
    log(w.failed.length === 0, 'nenhum arquivo local falhou' + (w.failed.length ? ': ' + w.failed.join(' | ') : ''));
    console.log(`INFO carregamento local: load ${loadMs} ms (DOMContentLoaded ${nav.dcl} ms, load ${nav.load} ms), ${Math.round(w.fileBytes / 1024)} KB lidos`);
    await ctx.close();
  }

  /* ================= UTMs (guia-hotmart.md item 9) ================= */
  console.log('\n== UTMs ==');
  const hrefs = page => page.evaluate(() => [...document.querySelectorAll('[data-checkout]')].map(a => a.getAttribute('href')));
  const setFake = (page, url) => page.evaluate(u => { CONFIG.checkoutUrl = u; WA.applyCheckoutLinks(); }, url);
  const q = h => Object.fromEntries(new globalThis.URL(h).searchParams);

  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const w = watch(page);

    // 1ª visita com UTMs.
    await page.goto(URL + '?utm_source=fb&utm_content=x&utm_medium=paid', { waitUntil: 'load' });
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('wa_first_utm')));
    log(stored && stored.utm.utm_source === 'fb' && stored.utm.utm_content === 'x' && typeof stored.ts === 'number', `1ª visita (?utm_source=fb&utm_content=x): UTMs guardadas no localStorage ${JSON.stringify(stored && stored.utm)}`);
    let h = await hrefs(page);
    log(h.length === 2 && h.every(x => x === '#checkout-placeholder'), `sem CONFIG.checkoutUrl, os botões ficam em #checkout-placeholder (${h.join(', ')})`);
    await page.locator('[data-checkout="final"]').scrollIntoViewIfNeeded();
    await page.locator('[data-checkout="final"]').click();
    const demo = await page.evaluate(() => document.querySelector('[data-checkout="final"]').nextElementSibling.textContent);
    log(/src=fb&sck=x/.test(demo), `nota [DEMO] mostra os parâmetros que iriam ao checkout: "${demo.replace(/^.*with: /, '')}"`);
    await page.locator('.final').screenshot({ path: path.join(OUT, 'utm-demo-390.png') });
    await setFake(page, FAKE_CHECKOUT);
    h = await hrefs(page);
    let p = q(h[0]);
    log(h.every(x => x === h[0]) && p.off === 'abc' && p.src === 'fb' && p.sck === 'x' && p.utm_source === 'fb' && p.utm_content === 'x' && p.utm_medium === 'paid', `com checkoutUrl de teste, href = ${h[0]}`);

    // 2ª visita sem parâmetros: usa as UTMs guardadas.
    await page.goto(URL, { waitUntil: 'load' });
    await setFake(page, FAKE_CHECKOUT);
    h = await hrefs(page);
    p = q(h[0]);
    log(p.src === 'fb' && p.sck === 'x' && p.off === 'abc', `2ª visita sem parâmetros: href mantém src=fb e sck=x (${h[0]})`);

    // 3ª visita com outra origem: a primeira visita continua valendo.
    await page.goto(URL + '?utm_source=mailerlite&utm_content=email-3', { waitUntil: 'load' });
    await setFake(page, FAKE_CHECKOUT);
    p = q((await hrefs(page))[0]);
    log(p.src === 'fb' && p.sck === 'x', `3ª visita com ?utm_source=mailerlite: continua src=fb, sck=x (primeira visita vale)`);

    // Expirado (> 30 dias): a visita nova substitui.
    await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('wa_first_utm')); d.ts -= 31 * 864e5; localStorage.setItem('wa_first_utm', JSON.stringify(d)); });
    await page.goto(URL + '?utm_source=mailerlite&utm_content=email-3', { waitUntil: 'load' });
    await setFake(page, FAKE_CHECKOUT);
    p = q((await hrefs(page))[0]);
    log(p.src === 'mailerlite' && p.sck === 'email-3', `UTMs guardadas há mais de 30 dias são trocadas pela visita nova (src=${p.src}, sck=${p.sck})`);

    // Link do checkout já com src: não sobrescreve.
    await setFake(page, 'https://pay.hotmart.com/TEST123?off=abc&src=fixed');
    p = q((await hrefs(page))[0]);
    log(p.src === 'fixed', 'parâmetro já presente no checkoutUrl não é sobrescrito');

    log(w.consoleErrors.length === 0 && w.external.length === 0, 'UTMs: console limpo e zero requisições externas' + (w.consoleErrors.concat(w.external).length ? ': ' + w.consoleErrors.concat(w.external).join(' | ') : ''));
    await ctx.close();
  }

  {
    // Dado pessoal na URL de entrada nunca vai ao checkout.
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    await page.goto(URL + '?utm_source=fb&utm_content=jane.doe%40example.com&email=jane%40example.com&name=Jane&utm_campaign=Spring%20Sale%20%3Cb%3E', { waitUntil: 'load' });
    await setFake(page, FAKE_CHECKOUT);
    const h = (await hrefs(page))[0];
    const p = q(h);
    const st = await page.evaluate(() => localStorage.getItem('wa_first_utm'));
    log(!/@|%40|jane|email=|name=/i.test(h) && !/@|jane/i.test(st) && p.src === 'fb' && !p.sck && p.utm_campaign === 'Spring-Sale-b', `e-mail/nome na URL de entrada não vão ao checkout nem ao localStorage; valores limpos (${h})`);
    await ctx.close();
  }

  {
    // localStorage bloqueado: sem erro, usa as UTMs da URL atual.
    const ctx = await browser.newContext();
    await ctx.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('blocked', 'SecurityError'); } });
    });
    const page = await ctx.newPage();
    const w = watch(page);
    await page.goto(URL + '?utm_source=fb&utm_content=x', { waitUntil: 'load' });
    await setFake(page, FAKE_CHECKOUT);
    const p = q((await hrefs(page))[0]);
    log(p.src === 'fb' && p.sck === 'x' && w.consoleErrors.length === 0, 'localStorage bloqueado: sem erro no console, usa as UTMs da URL atual' + (w.consoleErrors.length ? ': ' + w.consoleErrors.join(' | ') : ''));
    await ctx.close();
  }

  {
    // Sem UTMs em nenhuma visita: link limpo.
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    await page.goto(URL, { waitUntil: 'load' });
    await setFake(page, FAKE_CHECKOUT);
    const h = (await hrefs(page))[0];
    log(h === FAKE_CHECKOUT, `visita orgânica sem UTMs: href = checkoutUrl sem acréscimos (${h})`);
    await ctx.close();
  }

  await browser.close();
  console.log(`\n${fails ? fails + ' FALHA(S)' : 'TUDO PASSOU'}`);
  process.exit(fails ? 1 : 0);
})();
