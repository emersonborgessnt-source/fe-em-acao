#!/usr/bin/env node
/*
 * QA da página de obrigado da COMPRA (Worksheet Arcade).
 * Uso: node revisa-ia/agencia/entregas/paginas/obrigado-compra/qa/qa-obrigado-compra.js
 * Salva prints nesta pasta (deviceScaleFactor 1) e imprime o resultado de cada checagem.
 * Base: ../../vendas/qa/qa-vendas.js (mesmas checagens de layout, contraste e rede).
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
const ALL_BLOCKS = ['0', 'pending', '1', '2', '3', '4A', '4B', '5', '6'];

// Cada versão: query de entrada, versão esperada, blocos visíveis e a query que deve sobrar na URL.
const VERSIONS = [
  { name: 'basica',            q: '',                               v: 'V1',      show: ['1', '2', '3', '5', '6'],            keep: '' },
  { name: 'bump',              q: '?v=bump',                        v: 'V2',      show: ['1', '2', '3', '4A', '5', '6'],      keep: '?v=bump' },
  { name: 'bump-addon',        q: '?addon=1',                       v: 'V2',      show: ['1', '2', '3', '4A', '5', '6'],      keep: '?addon=1' },
  { name: 'pack',              q: '?pack=yes',                      v: 'V3',      show: ['1', '2', '3', '4B', '5', '6'],      keep: '?pack=yes' },
  { name: 'bump-pack',         q: '?v=bump-pack',                   v: 'V4',      show: ['1', '2', '3', '4A', '4B', '5', '6'], keep: '?v=bump-pack' },
  { name: 'bump-pack-2params', q: '?addon=1&pack=yes',              v: 'V4',      show: ['1', '2', '3', '4A', '4B', '5', '6'], keep: '?addon=1&pack=yes' },
  { name: 'pack-recusado',     q: '?pack=declined',                 v: 'V5',      show: ['0', '1', '2', '3', '5', '6'],       keep: '?pack=declined' },
  { name: 'pack-recusado-bump', q: '?v=bump-pack-declined',         v: 'V5',      show: ['0', '1', '2', '3', '4A', '5', '6'], keep: '?v=bump-pack-declined' },
  { name: 'pendente',          q: '?status=pending',                v: 'pending', show: ['pending', '5'],                      keep: '?status=pending' },
  { name: 'pendente-com-bump', q: '?status=pending&v=bump',         v: 'pending', show: ['pending', '5'],                      keep: '?status=pending&v=bump' },
  { name: 'desconhecido-valor', q: '?v=gold',                       v: 'V1',      show: ['1', '2', '3', '5', '6'],            keep: '' },
  { name: 'desconhecido-param', q: '?foo=bar&utm_source=fb',        v: 'V1',      show: ['1', '2', '3', '5', '6'],            keep: '' },
  { name: 'valor-com-arroba',  q: '?v=bump%40x.com',                v: 'V1',      show: ['1', '2', '3', '5', '6'],            keep: '' },
  { name: 'maiusculas',        q: '?V=BUMP',                        v: 'V2',      show: ['1', '2', '3', '4A', '5', '6'],      keep: '?v=bump' },
  { name: 'chave-repetida',    q: '?v=bump&v=pending',              v: 'V2',      show: ['1', '2', '3', '4A', '5', '6'],      keep: '?v=bump' },
];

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

const state = page => page.evaluate(() => {
  const vis = el => !!el && getComputedStyle(el).display !== 'none' && el.getClientRects().length > 0;
  const blocks = [...document.querySelectorAll('[data-block]')].filter(vis).map(b => b.getAttribute('data-block'));
  const text = document.body.innerText;
  let storage = { ls: -1, ss: -1, ck: '' };
  try { storage = { ls: localStorage.length, ss: sessionStorage.length, ck: document.cookie }; } catch (_) {}
  return {
    version: document.documentElement.getAttribute('data-version'),
    search: location.search, hash: location.hash, href: location.href,
    blocks, h1: [...document.querySelectorAll('h1')].filter(vis).map(h => h.textContent.trim()),
    braces: (text.match(/[{}]/g) || []).length, firstName: /first name\}/i.test(text) || /\{first/i.test(text),
    wentThrough: /went through/i.test(text), storage, waState: window.WA_STATE,
  };
});

(async () => {
  const browser = await chromium.launch();

  /* ================= Layout, a11y, rede (versão básica e V4, as duas larguras) ================= */
  for (const vp of VIEWPORTS) {
    for (const ver of [VERSIONS[0], VERSIONS[4], VERSIONS[8]]) {
      console.log(`\n== ${vp.width}x${vp.height} · ${ver.name} (${ver.q || 'sem parâmetro'}) ==`);
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      const w = watch(page);

      const t0 = Date.now();
      await page.goto(URL + ver.q, { waitUntil: 'load' });
      const loadMs = Date.now() - t0;
      const nav = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return { dcl: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd) }; });
      await page.waitForTimeout(200);

      const sw = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
      log(sw.sw <= sw.cw, `sem rolagem horizontal (scrollWidth ${sw.sw} / clientWidth ${sw.cw})`);

      const overflow = await page.evaluate(() => {
        const W = document.documentElement.clientWidth; const bad = [];
        document.querySelectorAll('body *').forEach(el => {
          const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
          if (r.width && (r.right > W + 1 || r.left < -1) && cs.position !== 'absolute' && !el.closest('.skip')) bad.push(el.tagName + '.' + el.className + ' ' + Math.round(r.left) + '..' + Math.round(r.right));
        });
        return bad.slice(0, 5);
      });
      log(overflow.length === 0, 'nenhum elemento passa da largura da tela' + (overflow.length ? ': ' + overflow.join(' | ') : ''));

      const imgs = await page.evaluate(() => [...document.images].map(i => i.getAttribute('alt')));
      log(imgs.every(a => a && a.length > 10), `imagens com alt (${imgs.length} imagens na página)`);

      const anchors = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]:not([data-access])')].map(a => ({ h: a.getAttribute('href'), ok: !!document.getElementById(a.getAttribute('href').slice(1)) })));
      log(anchors.every(a => a.ok), `âncoras internas com destino (${anchors.length})`);
      const pending = await page.evaluate(() => [...document.querySelectorAll('a[href^="/"]')].map(a => a.getAttribute('href') + ' "' + a.textContent.trim() + '"'));
      console.log('INFO links legais ainda sem página (marcadores): ' + pending.join(' · '));

      // Só um botão laranja de destaque e nenhum link de checkout/oferta nova.
      const btns = await page.evaluate(() => [...document.querySelectorAll('.btn')].filter(b => b.getClientRects().length).map(b => b.textContent.trim()));
      log(ver.v === 'pending' ? btns.length === 0 : (btns.length === 1 && btns[0] === 'OPEN WORKSHEET ARCADE'), `botões de destaque visíveis: ${btns.join(' | ') || 'nenhum'}`);
      const sell = await page.evaluate(() => [...document.querySelectorAll('a[href]')].filter(a => /hotmart|checkout|pay\./i.test(a.getAttribute('href'))).length);
      log(sell === 0, 'nenhum link de checkout ou oferta nova na página');

      // Nada de jogo: sem iframe, embed, object, nem link para .html de jogo.
      const game = await page.evaluate(() => ({ frames: document.querySelectorAll('iframe,embed,object,video,audio').length, htmlLinks: [...document.querySelectorAll('a[href]')].filter(a => /\.html?($|[?#])/i.test(a.getAttribute('href'))).length }));
      log(game.frames === 0 && game.htmlLinks === 0, 'não hospeda nem embute jogo (sem iframe/embed, sem link para arquivo .html)');

      // Contraste AA.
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

      // Listas ordenadas reais nos passos (bloco 2) e no "confira" (bloco 3).
      if (ver.v !== 'pending') {
        const ol = await page.evaluate(() => ({ qs: document.querySelectorAll('ol.qs > li').length, ck: document.querySelectorAll('ol.check-steps > li').length }));
        log(ol.qs === 6 && ol.ck === 3, `passos como <ol> real (6 passos: ${ol.qs}; 3 conferências: ${ol.ck})`);
      }

      await page.screenshot({ path: path.join(OUT, `${ver.name}-${vp.name}-topo.png`) });
      await page.screenshot({ path: path.join(OUT, `${ver.name}-${vp.name}-inteira.png`), fullPage: true });

      // Teclado: primeiro Tab no skip link, com foco visível; Enter leva ao <main>.
      await page.keyboard.press('Tab');
      const firstFocus = await page.evaluate(() => ({ cls: document.activeElement.className, outline: getComputedStyle(document.activeElement).outlineStyle, top: document.activeElement.getBoundingClientRect().top }));
      log(firstFocus.cls === 'skip' && firstFocus.outline !== 'none' && firstFocus.top >= 0, 'primeiro Tab vai para "Skip to main content", com foco visível');
      await page.keyboard.press('Enter');
      const afterSkip = await page.evaluate(() => document.activeElement.id);
      log(afterSkip === 'main', `Enter no skip link move o foco para <main> (${afterSkip})`);

      // Tab percorre todos os elementos focáveis visíveis, todos com foco visível.
      const focusInfo = [];
      for (let i = 0; i < 25; i++) {
        await page.keyboard.press('Tab');
        const f = await page.evaluate(() => { const a = document.activeElement; return { tag: a.tagName, txt: (a.textContent || '').trim().slice(0, 30), outline: getComputedStyle(a).outlineStyle, body: a === document.body }; });
        if (f.body) break;
        focusInfo.push(f);
      }
      log(focusInfo.length > 0 && focusInfo.every(f => f.outline !== 'none'), `foco visível em todos os ${focusInfo.length} elementos alcançados com Tab`);

      // Botão de acesso em rascunho: clique não navega e mostra [DEMO].
      if (ver.v !== 'pending') {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        const urlBefore = page.url();
        await page.locator('[data-access]').click();
        await page.waitForTimeout(150);
        const demo = await page.evaluate(() => document.querySelector('[data-access]').nextElementSibling.textContent);
        log(page.url() === urlBefore && /\[DEMO\]/.test(demo), 'botão OPEN WORKSHEET ARCADE em rascunho: clique não navega e mostra a nota [DEMO]');
        await page.locator('.confirm.not-pending').screenshot({ path: path.join(OUT, `acesso-demo-${vp.name}.png`) });
        const sb = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
        log(sb === 'auto', `prefers-reduced-motion: rolagem suave desligada (${sb})`);
      }

      const foot = await page.evaluate(() => document.querySelector('footer').innerText);
      log(['Terms of Use', 'Privacy Policy', 'Refund Policy', 'SUPPORT EMAIL', 'POSTAL ADDRESS', 'not affiliated with, endorsed by, or sponsored by OpenAI, Google, or Anthropic'].every(s => foot.includes(s)), 'rodapé: Terms, Privacy, Refund, contato, endereço postal e aviso de não afiliação');
      if (ver.name === 'basica') await page.locator('footer').screenshot({ path: path.join(OUT, `rodape-${vp.name}.png`) });

      log(w.consoleErrors.length === 0, 'console sem erros nem avisos' + (w.consoleErrors.length ? ': ' + w.consoleErrors.join(' | ') : ''));
      log(w.external.length === 0, 'zero requisições externas' + (w.external.length ? ': ' + w.external.join(' | ') : ''));
      log(w.failed.length === 0, 'nenhum arquivo local falhou' + (w.failed.length ? ': ' + w.failed.join(' | ') : ''));
      console.log(`INFO carregamento local: load ${loadMs} ms (DOMContentLoaded ${nav.dcl} ms, load ${nav.load} ms), ${Math.round(w.fileBytes / 1024)} KB lidos`);
      await ctx.close();
    }
  }

  /* ================= Versões e blocos (390 e 1280) ================= */
  for (const vp of VIEWPORTS) {
    console.log(`\n== Versões · ${vp.width}x${vp.height} ==`);
    for (const ver of VERSIONS) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      const w = watch(page);
      await page.goto(URL + ver.q, { waitUntil: 'load' });
      const s = await state(page);
      const sw = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
      const okBlocks = JSON.stringify(s.blocks) === JSON.stringify(ALL_BLOCKS.filter(b => ver.show.includes(b)));
      const okPending = ver.v === 'pending' ? !s.wentThrough && s.h1[0] === 'Your payment is processing.' : s.wentThrough && s.h1[0] === "You're in. Thank you.";
      log(s.version === ver.v && okBlocks && s.h1.length === 1 && okPending && s.search === ver.keep && sw && s.braces === 0 && !s.firstName
          && s.storage.ls === 0 && s.storage.ss === 0 && s.storage.ck === '' && w.consoleErrors.length === 0 && w.external.length === 0,
        `${ver.name.padEnd(19)} ${(ver.q || '(sem parâmetro)').padEnd(30)} → ${s.version}, blocos [${s.blocks.join(',')}], h1 "${s.h1.join('|')}", URL final "${s.search}"` +
        (ver.v === 'pending' ? `, "went through" ${s.wentThrough ? 'APARECE' : 'não aparece'}` : '') +
        (s.braces ? `, ${s.braces} chave(s) no texto` : '') + (!sw ? ', ROLAGEM HORIZONTAL' : '') +
        (w.consoleErrors.length ? ', erros: ' + w.consoleErrors.join(' | ') : '') + (w.external.length ? ', externas: ' + w.external.join(' | ') : ''));
      if (vp.name === '390' && ['bump', 'pack', 'pack-recusado', 'pendente'].includes(ver.name)) {
        await page.screenshot({ path: path.join(OUT, `${ver.name}-${vp.name}-inteira.png`), fullPage: true });
      }
      await ctx.close();
    }
  }

  /* ================= Limpeza da URL (dados pessoais) ================= */
  console.log('\n== Limpeza da URL ==');
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const w = watch(page);
    const dirty = '?email=a@b.com&name=Ann&transaction=HP123&v=bump';
    await page.goto(URL + dirty, { waitUntil: 'load' });
    const s = await state(page);
    log(s.search === '?v=bump' && s.version === 'V2' && !/a@b|a%40b|Ann|HP123|email|name=|transaction/i.test(s.href),
      `${dirty} → URL final "${s.search}" (versão ${s.version}); href sem e-mail, nome nem transação`);
    const text = await page.evaluate(() => document.body.innerText);
    log(!/a@b\.com|\bAnn\b|HP123/.test(text), 'nenhum dado da URL aparece no texto da página');
    log(s.storage.ls === 0 && s.storage.ss === 0 && s.storage.ck === '', 'nada gravado em localStorage, sessionStorage ou cookie');
    await page.screenshot({ path: path.join(OUT, 'limpeza-url-390-topo.png') });
    await page.goBack();
    const back = page.url();
    log(back === 'about:blank', `replaceState (não pushState): Voltar sai da página (${back}), não volta para a URL suja`);

    // Hash com dado pessoal também sai (chegada direta e hash acrescentado depois); hash de seção fica.
    const p2 = await ctx.newPage();
    await p2.goto(URL + '?v=bump#email=a@b.com', { waitUntil: 'load' });
    let s2 = await state(p2);
    log(s2.search === '?v=bump' && s2.hash === '', `hash com dado pessoal removido na chegada (?v=bump#email=a@b.com → "${s2.search}${s2.hash}")`);
    await p2.evaluate(() => { location.hash = 'name=Ann'; });
    await p2.waitForTimeout(100);
    s2 = await state(p2);
    log(s2.search === '?v=bump' && s2.hash === '', `hash acrescentado depois do carregamento também sai (#name=Ann → "${s2.search}${s2.hash}")`);
    const p3 = await ctx.newPage();
    await p3.goto(URL + '?pack=yes&email=x%40y.com#help', { waitUntil: 'load' });
    s2 = await state(p3);
    log(s2.search === '?pack=yes' && s2.hash === '#help', `hash de seção mantido (?pack=yes&email=x%40y.com#help → "${s2.search}${s2.hash}")`);
    log(w.consoleErrors.length === 0 && w.external.length === 0, 'limpeza: console limpo e zero requisições externas');
    await ctx.close();
  }

  {
    // Ordem: a URL já está limpa no ponto exato do comentário [PIXEL META].
    // Cópia temporária da página com uma sonda no lugar do comentário (apagada no fim).
    const src = fs.readFileSync(PAGE, 'utf8');
    const marker = '<!-- [PIXEL META] PageView ONLY.';
    const idxPixel = src.indexOf(marker), idxClean = src.indexOf('history.replaceState'), idxConfig = src.indexOf('var CONFIG');
    log(idxPixel > 0 && idxClean > 0 && idxConfig > 0 && idxConfig < idxClean && idxClean < idxPixel && idxPixel < src.indexOf('</head>'),
      'no código-fonte: CONFIG → limpeza (replaceState) → comentário [PIXEL META], tudo no <head>');
    const probe = path.join(path.dirname(PAGE), '_qa-pixel-probe.html');
    fs.writeFileSync(probe, src.replace(marker, '<script>window.__urlAtPixel = location.href; window.__stateAtPixel = window.WA_STATE;</script>' + marker));
    try {
      const ctx = await browser.newContext();
      const page = await ctx.newPage();
      await page.goto('file://' + probe + '?email=a@b.com&name=Ann&transaction=HP123&v=bump', { waitUntil: 'load' });
      const at = await page.evaluate(() => ({ url: window.__urlAtPixel, st: window.__stateAtPixel }));
      log(/\?v=bump$/.test(at.url) && at.st && at.st.urlClean === true, `no ponto do pixel a URL já é "${at.url.replace(/^.*\//, '')}" e WA_STATE.urlClean = ${at.st && at.st.urlClean}`);
      await ctx.close();
    } finally { fs.unlinkSync(probe); }
  }

  {
    // Chaves do CONFIG: upsellEnabled = false ignora o pacote; bumpFallback = true mostra o 4A condicional.
    // Cópias temporárias com o CONFIG alterado (apagadas no fim).
    const src = fs.readFileSync(PAGE, 'utf8');
    const cases = [
      { name: 'upsellEnabled=false', from: 'upsellEnabled: true', to: 'upsellEnabled: false', q: '?v=bump-pack', v: 'V2', show: ['1', '2', '3', '4A', '5', '6'] },
      { name: 'upsellEnabled=false', from: 'upsellEnabled: true', to: 'upsellEnabled: false', q: '?pack=declined', v: 'V1', show: ['1', '2', '3', '5', '6'] },
      { name: 'bumpFallback=true', from: 'bumpFallback: false', to: 'bumpFallback: true', q: '', v: 'V1', show: ['1', '2', '3', '4A', '5', '6'], h2: 'Added the Subject Prompt Pack?' },
      { name: 'bumpFallback=true', from: 'bumpFallback: false', to: 'bumpFallback: true', q: '?v=bump', v: 'V2', show: ['1', '2', '3', '4A', '5', '6'], h2: 'Your Subject Prompt Pack' },
      { name: 'bumpFallback=true', from: 'bumpFallback: false', to: 'bumpFallback: true', q: '?status=pending', v: 'pending', show: ['pending', '5'] },
    ];
    const probe = path.join(path.dirname(PAGE), '_qa-config-probe.html');
    try {
      for (const c of cases) {
        if (!src.includes(c.from)) { log(false, `CONFIG não tem "${c.from}"`); continue; }
        fs.writeFileSync(probe, src.replace(c.from, c.to));
        const ctx = await browser.newContext();
        const page = await ctx.newPage();
        await page.goto('file://' + probe + c.q, { waitUntil: 'load' });
        const s = await state(page);
        const h2 = await page.evaluate(() => { const h = document.getElementById('h-bump'); return h && h.offsetParent ? h.innerText.trim() : ''; });
        log(s.version === c.v && JSON.stringify(s.blocks) === JSON.stringify(ALL_BLOCKS.filter(b => c.show.includes(b))) && (!c.h2 || h2 === c.h2),
          `${c.name} ${c.q || '(sem parâmetro)'} → ${s.version}, blocos [${s.blocks.join(',')}]` + (c.h2 ? `, título 4A "${h2}"` : ''));
        await ctx.close();
      }
    } finally { if (fs.existsSync(probe)) fs.unlinkSync(probe); }
  }

  {
    // Sem JavaScript: só a versão básica (nenhum bloco condicional aparece).
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(URL + '?v=bump-pack', { waitUntil: 'load' });
    const blocks = await page.evaluate(() => [...document.querySelectorAll('[data-block]')].filter(b => getComputedStyle(b).display !== 'none').map(b => b.getAttribute('data-block')));
    log(JSON.stringify(blocks) === JSON.stringify(['1', '2', '3', '5', '6']), `sem JavaScript: versão básica [${blocks.join(',')}]`);
    await ctx.close();
  }

  await browser.close();
  console.log(`\n${fails ? fails + ' FALHA(S)' : 'TUDO PASSOU'}`);
  process.exit(fails ? 1 : 0);
})();
