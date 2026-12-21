#!/usr/bin/env node
/*
 * Agência Revisa · render de criativos
 * Transforma cada criativo HTML de uma pasta em PNG no tamanho exato do formato.
 *
 * Uso:
 *   node revisa-ia/agencia/ferramentas/render-criativos.js <pasta> [--escala 1]
 *
 * O tamanho vem do nome do arquivo:
 *   anuncio-dor-1080x1350.html  ->  anuncio-dor-1080x1350.png  (1080 x 1350)
 * Arquivos sem tamanho no nome usam 1080x1080.
 * O PNG é salvo ao lado do HTML.
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const args = process.argv.slice(2);
  const dir = args.find(a => !a.startsWith('--'));
  const iEsc = args.indexOf('--escala');
  const escala = iEsc >= 0 ? Number(args[iEsc + 1]) || 1 : 1;
  if (!dir || !fs.existsSync(dir)) {
    console.error('Informe a pasta dos criativos. Ex.: node render-criativos.js revisa-ia/agencia/entregas/criativos');
    process.exit(1);
  }

  const arquivos = fs.readdirSync(dir).filter(f => f.endsWith('.html')).sort();
  if (!arquivos.length) { console.log('Nenhum .html encontrado em', dir); return; }

  const browser = await chromium.launch();
  let falhas = 0;
  for (const f of arquivos) {
    const m = f.match(/(\d{3,4})x(\d{3,4})\.html$/);
    const width = m ? Number(m[1]) : 1080;
    const height = m ? Number(m[2]) : 1080;
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: escala });
    const erros = [];
    page.on('pageerror', e => erros.push(e.message));
    page.on('requestfailed', r => erros.push('falhou ao carregar: ' + r.url()));
    await page.goto('file://' + path.resolve(dir, f), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts && document.fonts.ready);
    await page.waitForTimeout(300);

    // Avisa se algo passou do tamanho do formato (texto cortado ou elemento vazando).
    const vaza = await page.evaluate(([w, h]) => {
      const d = document.documentElement;
      return d.scrollWidth > w || d.scrollHeight > h;
    }, [width, height]);

    const out = path.resolve(dir, f.replace(/\.html$/, '.png'));
    await page.screenshot({ path: out, clip: { x: 0, y: 0, width, height } });
    await page.close();

    const avisos = [];
    if (vaza) avisos.push('conteúdo passa do tamanho do formato');
    if (erros.length) avisos.push(...erros);
    if (avisos.length) falhas++;
    console.log((avisos.length ? '⚠ ' : '✓ ') + path.basename(out) + ` (${width}x${height})` + (avisos.length ? ' · ' + avisos.join(' · ') : ''));
  }
  await browser.close();
  console.log(`\n${arquivos.length} criativo(s) gerado(s), ${falhas} com aviso.`);
})();
