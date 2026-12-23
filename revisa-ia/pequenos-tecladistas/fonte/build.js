/* Gera todos os arquivos que o cliente recebe.  Uso: node build.js */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const D = require('./docs');
const { player } = require('./player');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'entrega');
const TMP = path.join(__dirname, '_html');

const FILES = {
  comeceI: ['00-comece-aqui.pdf', () => D.comeceAqui('inicial')],
  comeceC: ['00-comece-aqui.pdf', () => D.comeceAqui('completo')],
  pn: ['01-primeiras-notas.pdf', D.primeirasNotas],
  sc: ['02-sete-cores.pdf', D.seteCores],
  rf: ['03-repertorio-da-familia.pdf', D.repertorio],
  dj: ['04-desafios-e-jogos.pdf', D.desafios],
  gp: ['05-guia-dos-pais.pdf', D.guia],
  ad: ['06-adesivos.pdf', D.adesivos],
  md: ['06-medalhas.pdf', D.medalhas],
  ceI: ['certificados.pdf', () => D.certificados('inicial'), true],
  ceC: ['06-certificados.pdf', () => D.certificados('completo'), true],
};
const KITS = {
  'kit-inicial': ['comeceI', 'pn', 'sc', 'ceI'],
  'kit-completo': ['comeceC', 'pn', 'sc', 'rf', 'dj', 'gp', 'ad', 'md', 'ceC'],
};

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(TMP, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const report = [];
  const rendered = {};
  for (const [key, [name, fn, land]] of Object.entries(FILES)) {
    const html = fn();
    const hp = path.join(TMP, key + '.html');
    fs.writeFileSync(hp, html);
    await page.goto('file://' + hp, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
    const info = await page.evaluate(() => ({
      pages: document.querySelectorAll('.page').length,
      overflow: [...document.querySelectorAll('.song[data-overflow]')].map(p => p.querySelector('h2').textContent),
      small: [...document.querySelectorAll('.song')].filter(p => +p.dataset.d < 13).map(p => p.querySelector('h2').textContent + ' ' + p.dataset.d + 'mm'),
      spill: [...document.querySelectorAll('.page')].map((p, i) => [...p.children].some(c => { const r = c.getBoundingClientRect(), q = p.getBoundingClientRect(); return r.bottom > q.bottom + 1 || r.right > q.right + 1; }) ? i + 1 : 0).filter(Boolean),
    }));
    const pdf = path.join(TMP, key + '.pdf');
    await page.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true, landscape: !!land });
    rendered[key] = pdf;
    report.push(`${name} (${key}): ${info.pages} pág.` + (info.overflow.length ? ` ESTOURO: ${info.overflow}` : '') + (info.small.length ? ` pequenas: ${info.small}` : '') + (info.spill.length ? ` VAZA nas págs ${info.spill}` : ''));
  }
  await browser.close();
  for (const [kit, keys] of Object.entries(KITS)) {
    const dir = path.join(OUT, kit);
    fs.mkdirSync(dir, { recursive: true });
    keys.forEach(k => fs.copyFileSync(rendered[k], path.join(dir, FILES[k][0])));
    fs.writeFileSync(path.join(dir, 'teclado-do-teco.html'), player(kit === 'kit-completo' ? ['pn', 'sc', 'rf'] : ['pn', 'sc']));
  }
  console.log(report.join('\n'));
})().catch(e => { console.error(e); process.exit(1); });
