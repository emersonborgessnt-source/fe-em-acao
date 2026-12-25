// Gera os criativos estáticos 1080x1350 a partir do material real (cores, Teco, páginas do PDF).
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const L = require('../../fonte/lib');
const OUT = path.join(__dirname, '..');
const IMG = process.argv[2]; // pasta com atirei-15.png, ciranda-03.png, marcha-13.png, phone.png
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(path.join(IMG, f)).toString('base64');
const atirei = L.SONGS.sc.find(s => s.t.startsWith('Atirei'));
const row = (ph, d) => `<div class="drow" style="--d:${d}px">${ph.notes.map((n, i) => `<div class="cell${n.long ? ' long' : ''}">${L.dot(n.x, { long: n.long })}<span class="sy">${ph.syl ? L.esc(ph.syl[i].s) + (ph.syl[i].h ? '-' : '') : ''}</span></div>`).join('')}</div>`;
const KEYS = ['c', 'd', 'e', 'f', 'g', 'a', 'b', 'C'];
const KB = (h = 250, labels = true, hi = null) => `<div class="kb" style="height:${h}px">${KEYS.map(k => { const N = L.NOTES[k], c = L.COL[N.k]; return `<div class="wk${hi === k ? ' hi' : ''}"><span class="stk${N.up ? ' up' : ''}" style="--c:${c}"></span>${labels ? `<b>${N.n}</b>` : ''}</div>`; }).join('')}${[1, 2, 4, 5, 6].map(i => `<i class="bk" style="left:calc(${i} * (100% - 24px) / 8 + 12px - 27px)"></i>`).join('')}</div>`;
const BAR = (price = '14,90', pre = 'a partir de') => `<div class="bar"><div class="bl">${L.teco('86px')}<div><b>Pequenos Tecladistas</b><small>Material digital · PDF + Teclado do Teco</small></div></div><div class="br"><small>${pre}</small><b>R$ ${price}</b></div></div>`;
const BASE = `
*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;height:1350px;overflow:hidden;font-family:"Plus Jakarta Sans",sans-serif;color:#1D1A3A}
.c{width:1080px;height:1350px;position:relative;overflow:hidden;padding:64px 64px 0}
h1,.disp{font-family:"Baloo 2",sans-serif;font-weight:800;line-height:.98;letter-spacing:-.01em}
.n{position:relative;display:inline-grid;place-items:center;flex:none;width:var(--d);height:var(--d);border-radius:50%;background:var(--c);color:#fff;box-shadow:inset 0 calc(var(--d)*-.08) 0 rgba(0,0,0,.14)}
.n i{font-style:normal;font-weight:800;font-size:calc(var(--d)*.3)}
.n.dark{color:#1D1A3A}.n.ring{background:#fff;border:calc(var(--d)*.17) solid var(--c);color:#1D1A3A;box-shadow:none}
.n.long::after{content:"";position:absolute;left:80%;top:50%;width:calc(var(--d)*.8);height:calc(var(--d)*.24);margin-top:calc(var(--d)*-.12);background:var(--c);border-radius:99px;z-index:-1}
.cell{position:relative;z-index:0;display:flex;flex-direction:column;align-items:center;gap:6px}
.cell.long{margin-right:calc(var(--d)*.62)}
.drow{display:flex;flex-wrap:wrap;gap:14px 12px}
.sy{font-weight:800;font-size:calc(var(--d)*.36)}
.bar{position:absolute;left:40px;right:40px;bottom:36px;height:150px;border-radius:40px;background:#1D1A3A;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 44px 0 28px}
.bar .bl{display:flex;align-items:center;gap:16px}.bar .bl b{font-family:"Baloo 2";font-size:44px;display:block;line-height:1}.bar .bl small{font-size:22px;font-weight:700;color:#CFCBE6}
.bar .br{text-align:right}.bar .br small{font-size:24px;font-weight:700;color:#CFCBE6;display:block}.bar .br b{font-family:"Baloo 2";font-size:72px;line-height:.9;color:#FFC81A}
.kb{position:relative;display:flex;gap:6px;background:#1D1A3A;border-radius:26px;padding:12px 12px 0;box-shadow:0 18px 40px rgba(29,26,58,.25)}
.wk{flex:1;background:#fff;border-radius:0 0 12px 12px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:8px;padding-bottom:16px;box-shadow:inset 0 -10px 0 #E6E1F0}
.wk.hi{background:#FFF4C9;box-shadow:inset 0 -10px 0 #FFC81A,0 0 0 5px #FFC81A}
.stk{width:58px;height:58px;border-radius:50%;background:var(--c)}.stk.up{background:#fff;border:11px solid var(--c)}
.wk b{font-weight:800;font-size:24px;color:#4A4668;margin-bottom:6px}
.bk{position:absolute;top:12px;width:54px;height:52%;background:#2B2748;border-radius:0 0 10px 10px}
.rb{height:14px;background:linear-gradient(90deg,${Object.values(L.COL).join(',')});position:absolute;left:0;right:0;top:0}
.pill{display:inline-flex;align-items:center;gap:10px;font-weight:800;font-size:25px;padding:12px 22px;border-radius:99px}
.bubble{position:absolute;background:#fff;border-radius:26px;padding:14px 22px;font-family:"Baloo 2";font-weight:800;font-size:34px;box-shadow:0 8px 0 rgba(29,26,58,.12)}
`;
const pages = {
  // 1) Gancho de Natal
  'criativo-09-ganhou-teclado-de-natal': `<div class="c" style="background:radial-gradient(circle at 80% 10%,#2E2A5C,#1D1A3A 60%);color:#fff">
    <div class="rb"></div>
    ${Array.from({ length: 26 }, (_, i) => `<i style="position:absolute;left:${(i * 137) % 1060}px;top:${(i * 89) % 560 + 20}px;width:${6 + i % 4 * 3}px;height:${6 + i % 4 * 3}px;border-radius:50%;background:#fff;opacity:${.18 + (i % 3) * .1}"></i>`).join('')}
    <span class="pill" style="background:#F2414B;color:#fff;margin-top:10px">🎄 Depois do Natal</span>
    <h1 style="font-size:116px;margin-top:22px">Ganhou teclado<br>de Natal?</h1>
    <p class="disp" style="font-size:52px;color:#FFC81A;margin-top:18px;line-height:1.08">A primeira música sai hoje.<br>Sem partitura: é só seguir as cores.</p>
    <div style="position:absolute;left:64px;right:64px;top:640px;background:#fff;color:#1D1A3A;border-radius:34px;padding:26px 30px 24px">
      <p style="font-weight:800;font-size:24px;color:#7A7696;margin-bottom:14px">♪ Atirei o Pau no Gato · página real do kit</p>
      ${row(atirei.phrases[0], 74)}
    </div>
    <div style="position:absolute;left:64px;right:64px;top:900px">${KB(250, true, 'e')}</div>
    <div style="position:absolute;right:40px;top:520px">${L.teco('150px')}</div>
    <div class="bubble" style="right:180px;top:540px;color:#1D1A3A">Agora o Mi!</div>
    ${BAR()}</div>`,
  // 2) Material real + músicas conhecidas
  'criativo-10-musicas-que-a-familia-conhece': `<div class="c" style="background:#FFF6E8">
    <div class="rb"></div>
    <h1 style="font-size:78px;margin-top:14px">Atirei o Pau no Gato,<br>Ciranda, Marcha Soldado…</h1>
    <p class="disp" style="font-size:46px;color:#5B4FD6;margin-top:12px">tocadas por cores. Sem saber ler partitura.</p>
    <img src="${b64('ciranda-03.png')}" style="position:absolute;left:52px;top:430px;width:430px;transform:rotate(-6deg);border-radius:14px;box-shadow:0 24px 50px rgba(29,26,58,.25)">
    <img src="${b64('atirei-15.png')}" style="position:absolute;left:300px;top:400px;width:450px;transform:rotate(3deg);border-radius:14px;box-shadow:0 24px 50px rgba(29,26,58,.28)">
    <div style="position:absolute;right:48px;top:390px;width:330px;height:640px;background:#1D1A3A;border-radius:52px;padding:14px;box-shadow:0 28px 60px rgba(29,26,58,.35)"><div style="width:100%;height:100%;border-radius:40px;background:url(${b64('phone.png')}) top/100% no-repeat"></div></div>
    <div class="bubble" style="right:300px;top:1010px">Ouça antes de tocar</div>
    <div style="position:absolute;left:64px;top:1072px;display:flex;gap:12px;flex-wrap:wrap;width:760px">
      <span class="pill" style="background:#fff">📄 PDFs para imprimir</span><span class="pill" style="background:#fff">🎵 Até 50 músicas</span>
    </div>
    ${BAR()}</div>`,
  // 3) O vencedor (02) refeito com o material verdadeiro
  'criativo-11-sem-partitura-real': `<div class="c" style="background:#FFF6E8">
    <div class="rb"></div>
    <h1 style="font-size:104px;margin-top:20px">Sem partitura.<br>Só seguir <span style="color:#F2414B">a</span><span style="color:#FF8A1F">s</span> <span style="color:#E0A800">c</span><span style="color:#34C26B">o</span><span style="color:#27B5F0">r</span><span style="color:#3B5BDB">e</span><span style="color:#9B5DE5">s</span>.</h1>
    <p style="font-size:34px;font-weight:700;color:#4A4668;margin-top:20px;line-height:1.35">Cada tecla ganha uma cor. A música vem em bolinhas.<br>A criança aperta uma cor de cada vez.</p>
    <div style="position:absolute;left:64px;right:64px;top:500px;background:#fff;border-radius:34px;padding:26px 30px;box-shadow:0 18px 40px rgba(29,26,58,.12)">
      <p style="font-weight:800;font-size:24px;color:#7A7696;margin-bottom:14px">♪ Música 1 · Piu, Piu (Primeiras Notas)</p>
      ${row(L.SONGS.pn[0].phrases[0], 92)}
      <div style="height:14px"></div>${row(L.SONGS.pn[0].phrases[1], 92)}
    </div>
    <div style="position:absolute;left:64px;right:64px;top:900px">${KB(250, true, 'c')}</div>
    <div style="position:absolute;right:70px;top:560px">${L.teco('190px', 'transform:scaleX(-1)')}</div><div class="bubble" style="right:90px;top:760px">Comece pelo Dó!</div>
    ${BAR()}</div>`,
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const [name, body] of Object.entries(pages)) {
    await p.setContent(`<!doctype html><html><head><meta charset="utf-8">${L.FONTS}<style>${BASE}</style></head><body>${L.TECO_SYMBOL}${body}</body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const over = await p.evaluate(() => [...document.querySelectorAll('.c > *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > 1081 || r.bottom > 1351; }).map(e => e.className || e.tagName));
    await p.screenshot({ path: path.join(OUT, name + '.png') });
    console.log(name, over.length ? 'VAZA ' + over : 'ok');
  }
  await b.close();
})();
