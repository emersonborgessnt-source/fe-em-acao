/* Pequenos Tecladistas · peças comuns do gerador (cores, notas, Teco, teclado, CSS) */
const { PN, SC, RF } = require('./songs');

const COL = { do:'#F2414B', re:'#FF8A1F', mi:'#FFC81A', fa:'#34C26B', sol:'#27B5F0', la:'#3B5BDB', si:'#9B5DE5' };
const COLNAME = { do:'vermelho', re:'laranja', mi:'amarelo', fa:'verde', sol:'azul-claro', la:'azul', si:'roxo' };
const DARKTXT = { mi:1, sol:1 }; // nome em tinta escura nas cores claras
const NOTES = {
  c:{n:'Dó',k:'do',f:261.63}, d:{n:'Ré',k:'re',f:293.66}, e:{n:'Mi',k:'mi',f:329.63}, f:{n:'Fá',k:'fa',f:349.23},
  g:{n:'Sol',k:'sol',f:392.00}, a:{n:'Lá',k:'la',f:440.00}, b:{n:'Si',k:'si',f:493.88},
  C:{n:'Dó',k:'do',f:523.25,up:1}, D:{n:'Ré',k:'re',f:587.33,up:1}, E:{n:'Mi',k:'mi',f:659.25,up:1},
  F:{n:'Fá',k:'fa',f:698.46,up:1}, G:{n:'Sol',k:'sol',f:783.99,up:1}
};
const ORDER = ['c','d','e','f','g','a','b','C','D','E','F','G'];
const SEVEN = ['c','d','e','f','g','a','b'];

/* ---------- músicas: leitura e validação ---------- */
function parseSong(s, mat, idx) {
  const phrases = s.p.map(line => {
    const [nPart, lPart] = line.split('|').map(x => x && x.trim());
    const notes = nPart.split(/\s+/).map(tok => {
      const m = tok.match(/^([a-gA-G])(-*)$/);
      if (!m || !NOTES[m[1]]) throw new Error(`[${s.t}] nota inválida "${tok}"`);
      return { x: m[1], long: m[2].length > 0 };
    });
    let syl = null;
    if (lPart) {
      syl = [];
      lPart.split(/\s+/).forEach(w => { const parts = w.split('-'); parts.forEach((p, i) => syl.push({ s: p.replace(/_/g, ' '), h: i < parts.length - 1 })); });
      if (syl.length !== notes.length) throw new Error(`[${s.t}] ${notes.length} notas e ${syl.length} sílabas em "${line}"`);
    }
    return { notes, syl };
  });
  const used = [...new Set(phrases.flatMap(p => p.notes.map(n => n.x)))].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
  return { ...s, mat, num: idx + 1, phrases, used, total: phrases.reduce((a, p) => a + p.notes.length, 0) };
}
const SONGS = {
  pn: PN.map((s, i) => parseSong(s, 'pn', i)),
  sc: SC.map((s, i) => parseSong(s, 'sc', i)),
  rf: RF.map((s, i) => parseSong(s, 'rf', i)),
};
// regras de cada material
SONGS.pn.forEach(s => s.used.forEach(x => { if (!'ceg'.includes(x)) throw new Error(`Primeiras Notas só usa Dó, Mi e Sol: ${s.t}`); }));
SONGS.sc.forEach(s => s.used.forEach(x => { if (!'cdefgabC'.includes(x)) throw new Error(`Sete Cores vai até o Dó de cima: ${s.t}`); }));

/* ---------- peças visuais ---------- */
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function dot(x, opt = {}) {
  const N = NOTES[x], k = N.k;
  const cls = ['n', N.up ? 'ring' : '', DARKTXT[k] && !N.up ? 'dark' : '', opt.long ? 'long' : '', opt.blank ? 'blank' : ''].filter(Boolean).join(' ');
  return `<span class="${cls}" style="--c:${COL[k]}"><i>${opt.blank ? (opt.label === false ? '' : N.n) : N.n}</i></span>`;
}
function legend(used) {
  return used.map(x => { const N = NOTES[x]; return `<span class="lg">${dot(x)}<b>${N.n}${N.up ? ' de cima' : ''}</b></span>`; }).join('');
}

const TECO_SYMBOL = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="teco" viewBox="0 0 120 120">
<ellipse cx="60" cy="112" rx="30" ry="5" fill="#1D1A3A" opacity=".12"/>
<path d="M52 22c-2-10 6-16 12-12-1-6 8-9 11-2 4-5 12 0 8 7" fill="none" stroke="#FF8A1F" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="60" cy="66" rx="40" ry="40" fill="#FFC81A"/><ellipse cx="60" cy="78" rx="26" ry="22" fill="#FFF1C2"/>
<path d="M22 66c-10 2-14 16-6 24 6-2 12-8 14-16z" fill="#FF8A1F"/><path d="M98 66c10 2 14 16 6 24-6-2-12-8-14-16z" fill="#FF8A1F"/>
<circle cx="46" cy="56" r="10" fill="#fff"/><circle cx="74" cy="56" r="10" fill="#fff"/>
<circle cx="48" cy="57" r="5.5" fill="#1D1A3A"/><circle cx="72" cy="57" r="5.5" fill="#1D1A3A"/>
<circle cx="50" cy="54.5" r="2" fill="#fff"/><circle cx="74" cy="54.5" r="2" fill="#fff"/>
<path d="M52 68l8 9 8-9z" fill="#F2414B"/>
<circle cx="36" cy="72" r="5" fill="#FF9AA0" opacity=".7"/><circle cx="84" cy="72" r="5" fill="#FF9AA0" opacity=".7"/>
<path d="M46 104l-4 8M52 105l0 8M74 104l4 8M68 105l0 8" stroke="#FF8A1F" stroke-width="4" stroke-linecap="round"/>
<path d="M94 26v18" stroke="#9B5DE5" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="45" rx="6" ry="4.5" fill="#9B5DE5" transform="rotate(-20 90 45)"/><path d="M94 26c4 1 8 3 9 8" stroke="#9B5DE5" stroke-width="4" fill="none" stroke-linecap="round"/>
</symbol></defs></svg>`;
const teco = (w, extra = '') => `<svg class="teco" style="width:${w};height:${w};${extra}" aria-hidden="true"><use href="#teco"/></svg>`;

/* teclado desenhado: whites = lista de notas brancas; st = {nota:'solid'|'ring'|'blank'} */
function kbd(whites, o = {}) {
  const W = 40, H = 170, n = whites.length, top = o.fingers ? 34 : 4;
  let s = `<svg viewBox="0 0 ${n * W + 8} ${H + top + 6}" style="width:${o.width || '100%'};display:block">`;
  s += `<rect x="0" y="${top - 4}" width="${n * W + 8}" height="${H + 10}" rx="10" fill="#1D1A3A"/>`;
  whites.forEach((x, i) => {
    const X = 4 + i * W, hl = o.paint && o.paint[i];
    s += `<rect x="${X + 1}" y="${top}" width="${W - 2}" height="${H}" rx="5" fill="${hl || '#fff'}" stroke="#C9C4D8" stroke-width="1"/>`;
    const mode = o.st && (o.st[i] || o.st[x]);
    const N = NOTES[x];
    if (mode && N) {
      const c = COL[N.k], cx = X + W / 2, cy = top + H - 34;
      if (mode === 'blank') s += `<circle cx="${cx}" cy="${cy}" r="14" fill="#fff" stroke="#55516f" stroke-width="2" stroke-dasharray="4 3"/>`;
      else if (mode === 'ring' || N.up) s += `<circle cx="${cx}" cy="${cy}" r="12" fill="#fff" stroke="${c}" stroke-width="6"/>`;
      else s += `<circle cx="${cx}" cy="${cy}" r="14" fill="${c}"/>`;
    }
    if (o.labels && N) s += `<text x="${X + W / 2}" y="${top + H - 8}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="13" fill="#4A4668">${N.n}</text>`;
    if (o.fingers && o.fingers[i]) s += `<circle cx="${X + W / 2}" cy="15" r="13" fill="#FFF1C2" stroke="#FF8A1F" stroke-width="2"/><text x="${X + W / 2}" y="20" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="16" fill="#1D1A3A">${o.fingers[i]}</text>`;
  });
  whites.forEach((x, i) => {
    if (i === n - 1) return;
    if (!'cdfga'.includes(x.toLowerCase())) return;
    const X = 4 + (i + 1) * W - 12, ring = o.blackRing && o.blackRing.includes(i);
    s += `<rect x="${X}" y="${top}" width="24" height="${H * 0.6}" rx="4" fill="#2B2748" ${ring ? 'stroke="#FF8A1F" stroke-width="4"' : ''}/>`;
  });
  return s + '</svg>';
}

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">`;

const CSS = `
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{font-family:"Plus Jakarta Sans",sans-serif;color:#1D1A3A;-webkit-print-color-adjust:exact;print-color-adjust:exact;background:#fff}
.page{width:210mm;height:297mm;padding:14mm 15mm 12mm;position:relative;overflow:hidden;page-break-after:always;break-after:page;display:flex;flex-direction:column}
.page:last-child{page-break-after:auto;break-after:auto}
h1,h2,h3,.disp{font-family:"Baloo 2",sans-serif;line-height:1.05}
h1{font-size:44pt;font-weight:800}h2{font-size:30pt;font-weight:800}h3{font-size:17pt;font-weight:800}
p,li{font-size:12.5pt;line-height:1.5}
.k{font-size:16pt;line-height:1.45;font-weight:600}
.rainbow{height:5mm;border-radius:3mm;background:linear-gradient(90deg,${Object.values(COL).join(',')})}
.foot{position:absolute;left:15mm;right:15mm;bottom:7mm;display:flex;justify-content:space-between;font-size:8.5pt;color:#7A7696;font-weight:700}
.n{position:relative;display:inline-grid;place-items:center;flex:none;width:var(--d,14mm);height:var(--d,14mm);border-radius:50%;background:var(--c);color:#fff;box-shadow:inset 0 calc(var(--d,14mm)*-.08) 0 rgba(0,0,0,.14)}
.n i{font-style:normal;font-weight:800;font-size:calc(var(--d,14mm)*.3);letter-spacing:-.02em}
.n.dark{color:#1D1A3A}
.n.ring{background:#fff;border:calc(var(--d,14mm)*.17) solid var(--c);color:#1D1A3A;box-shadow:none}
.n.blank{background:#fff;border:.6mm dashed #55516f;color:#55516f;box-shadow:none}
.n.long::after{content:"";position:absolute;left:80%;top:50%;width:calc(var(--d,14mm)*.8);height:calc(var(--d,14mm)*.24);margin-top:calc(var(--d,14mm)*-.12);background:var(--c);border-radius:99px;z-index:-1}
.cell{position:relative;z-index:0;display:flex;flex-direction:column;align-items:center;gap:calc(var(--d)*.12)}
.cell.long{margin-right:calc(var(--d)*.62)}
.lg{display:inline-flex;align-items:center;gap:2mm;margin:0 4mm 2mm 0;--d:7mm}
.lg b{font-size:11pt}
.box{border-radius:5mm;background:#FFF8EC;padding:5mm 6mm}
.pill{display:inline-block;font-weight:800;font-size:9.5pt;letter-spacing:.06em;text-transform:uppercase;padding:1.2mm 3.5mm;border-radius:99px;background:#FDEFD8;color:#4A4668}
/* capa */
.cover{align-items:center;justify-content:center;text-align:center;gap:6mm}
.cover .rainbow{position:absolute;left:0;right:0;top:0;height:14mm;border-radius:0}
.cover .rainbow.b{top:auto;bottom:0}
.cover h1{font-size:50pt}
.cover .num{font-family:"Baloo 2";font-weight:800;font-size:15pt;color:#7A7696;letter-spacing:.04em}
.cover .brand{position:absolute;bottom:22mm;left:0;right:0;font-weight:800;font-size:11pt;color:#7A7696}
/* página de música */
.song{--d:19mm}
.song header{display:flex;align-items:center;gap:5mm}
.song .no{flex:none;width:17mm;height:17mm;border-radius:50%;background:#1D1A3A;color:#fff;display:grid;place-items:center;font-family:"Baloo 2";font-weight:800;font-size:22pt}
.song h2{font-size:28pt}
.song .sub{font-weight:700;color:#7A7696;font-size:11.5pt;margin-top:1mm}
.song .lvl{margin-left:auto;text-align:right;font-weight:800;font-size:9pt;color:#7A7696;white-space:nowrap}
.song .lvl b{display:block;font-size:17pt;color:#FFC81A;letter-spacing:1mm;-webkit-text-stroke:.3mm #E09A00}
.song .legend{margin:5mm 0 0;padding:3mm 4mm 1mm;border-radius:4mm;background:#FFF8EC}
.rows{flex:1;overflow:hidden;display:flex;flex-direction:column;margin:4mm 0}
.rows .in{margin:auto 0;display:flex;flex-direction:column;gap:calc(var(--d)*.5)}
.row{display:flex;flex-wrap:wrap;gap:calc(var(--d)*.3) calc(var(--d)*.2);align-items:flex-start;padding:calc(var(--d)*.22) calc(var(--d)*.25);border-radius:calc(var(--d)*.35);background:#FAF6EF}
.sy{font-weight:800;font-size:calc(var(--d)*.33);line-height:1;color:#1D1A3A;white-space:nowrap}
.song footer{display:flex;align-items:center;gap:5mm}
.song .tip{flex:1;display:flex;align-items:center;gap:4mm;background:#FFF8EC;border-radius:5mm;padding:3mm 5mm 3mm 3mm;font-weight:700;font-size:11.5pt;line-height:1.35}
.song .stars{flex:none;display:flex;gap:3mm;text-align:center;font-size:7.5pt;font-weight:800;color:#7A7696}
.star{display:block;width:13mm;height:13mm;margin:0 auto 1mm}
`;
const STAR = `<svg class="star" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" fill="#fff" stroke="#1D1A3A" stroke-width="1.3" stroke-linejoin="round"/></svg>`;

function doc(title, body, extraCss = '', landscape = false) {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(title)}</title>${FONTS}<style>${CSS}${landscape ? '@page{size:A4 landscape}.page{width:297mm;height:210mm}' : ''}${extraCss}</style></head><body>${TECO_SYMBOL}${body}
<script>
document.fonts.ready.then(()=>{
  document.querySelectorAll('.song').forEach(p=>{const r=p.querySelector('.rows');let d=27;p.style.setProperty('--d',d+'mm');
    while(r.scrollHeight>r.clientHeight+1&&d>9){d-=.5;p.style.setProperty('--d',d+'mm');}
    p.dataset.d=d; if(r.scrollHeight>r.clientHeight+1) p.dataset.overflow=1;});
  window.__ready=true;
});
</script></body></html>`;
}

module.exports = { COL, COLNAME, NOTES, ORDER, SEVEN, SONGS, esc, dot, legend, teco, kbd, doc, STAR, TECO_SYMBOL, FONTS, CSS };
