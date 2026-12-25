// Vídeo 1080x1920: gancho de Natal + Atirei o Pau no Gato tocando nas cores + cartão final.
// Gera quadros com Playwright (tempo controlado), sintetiza o áudio no mesmo compasso e junta com ffmpeg.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const L = require('../../fonte/lib');
const TMP = process.argv[2], OUT = path.join(__dirname, '..', 'criativo-12-video-atirei-o-pau-no-gato.mp4');
const FPS = 30, BEAT = 0.45, START = 3.0, END = 14.2;
const s = L.SONGS.sc.find(x => x.t.startsWith('Atirei'));
const DUR = [[.5, .5, .5, .5, .5, .5, 1, 1, 1.5], [.5, .5, 1, 1, 1.5], [.5, .5, 1, 1, 1.5]];
const ev = []; let t = START;
s.phrases.slice(0, 3).forEach((ph, pi) => ph.notes.forEach((n, ni) => { ev.push({ t, d: DUR[pi][ni] * BEAT, x: n.x, pi, ni }); t += DUR[pi][ni] * BEAT; }));
const MEL_END = t;
const KEYS = ['c', 'd', 'e', 'f', 'g', 'a', 'b', 'C'];
const rows = s.phrases.slice(0, 3).map((ph, pi) => `<div class="drow">${ph.notes.map((n, ni) => `<div class="cell${n.long ? ' long' : ''}" id="c${pi}_${ni}">${L.dot(n.x, { long: n.long })}<span class="sy">${L.esc(ph.syl[ni].s)}${ph.syl[ni].h ? '-' : ''}</span></div>`).join('')}</div>`).join('');
const kb = `<div class="kb">${KEYS.map(k => { const N = L.NOTES[k]; return `<div class="wk" id="k${k}"><span class="stk${N.up ? ' up' : ''}" style="--c:${L.COL[N.k]}"></span><b>${N.n}</b></div>`; }).join('')}${[1, 2, 4, 5, 6].map(i => `<i class="bk" style="left:calc(${i} * (100% - 28px) / 8 + 14px - 30px)"></i>`).join('')}</div>`;
const html = `<!doctype html><html><head><meta charset="utf-8">${L.FONTS}<style>
*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;font-family:"Plus Jakarta Sans";background:radial-gradient(circle at 70% 8%,#302B62,#1D1A3A 55%);color:#fff}
.disp{font-family:"Baloo 2";font-weight:800;line-height:1}
.rb{position:absolute;left:0;right:0;top:0;height:16px;background:linear-gradient(90deg,${Object.values(L.COL).join(',')})}
.scene{position:absolute;left:0;right:0;transition:none}
#hook{top:180px;padding:0 70px}#hook h1{font-size:150px}#hook p{font-size:62px;color:#FFC81A;margin-top:26px}
#song{position:absolute;top:330px;left:56px;right:56px;background:#fff;color:#1D1A3A;border-radius:44px;padding:36px 34px;opacity:0}
#song .tt{font-family:"Baloo 2";font-weight:800;font-size:54px;margin-bottom:20px}
.n{position:relative;display:inline-grid;place-items:center;width:var(--d);height:var(--d);border-radius:50%;background:var(--c);color:#fff;box-shadow:inset 0 calc(var(--d)*-.08) 0 rgba(0,0,0,.14);transition:none}
.n i{font-style:normal;font-weight:800;font-size:calc(var(--d)*.3)}.n.dark{color:#1D1A3A}
.n.long::after{content:"";position:absolute;left:80%;top:50%;width:calc(var(--d)*.8);height:calc(var(--d)*.24);margin-top:calc(var(--d)*-.12);background:var(--c);border-radius:99px;z-index:-1}
.drow{display:flex;flex-wrap:wrap;gap:16px 12px;margin-bottom:22px;--d:80px}.cell{position:relative;z-index:0;display:flex;flex-direction:column;align-items:center;gap:6px;opacity:.38}
.cell.long{margin-right:55px}.cell.done{opacity:1}.cell.now{opacity:1}.cell.now .n{transform:scale(1.22);box-shadow:0 0 0 7px #1D1A3A}
.sy{font-weight:800;font-size:34px}
.kb{position:absolute;left:44px;right:44px;bottom:250px;height:420px;display:flex;gap:7px;background:#14122B;border-radius:34px;padding:14px 14px 0;box-shadow:0 30px 60px rgba(0,0,0,.4)}
.wk{flex:1;background:#fff;border-radius:0 0 16px 16px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:10px;padding-bottom:22px;box-shadow:inset 0 -14px 0 #E6E1F0}
.wk.on{background:#FFF4C9;box-shadow:inset 0 -6px 0 #FFC81A,0 0 0 7px #FFC81A;transform:translateY(8px)}
.stk{width:76px;height:76px;border-radius:50%;background:var(--c)}.stk.up{background:#fff;border:14px solid var(--c)}
.wk b{font-weight:800;font-size:30px;color:#4A4668}
.bk{position:absolute;top:14px;width:60px;height:52%;background:#2B2748;border-radius:0 0 12px 12px}
#cap{position:absolute;left:0;right:0;bottom:120px;text-align:center;font-weight:800;font-size:40px;color:#CFCBE6}
#endc{position:absolute;inset:0;background:#FFF6E8;color:#1D1A3A;opacity:0;padding:200px 70px 0;text-align:left}
#endc h2{font-size:136px}#endc p{font-size:46px;font-weight:700;color:#4A4668;margin-top:30px;line-height:1.35}
#endc .bar{position:absolute;left:50px;right:50px;bottom:240px;height:220px;border-radius:50px;background:#1D1A3A;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 44px 0 30px}
#endc .bar b{font-family:"Baloo 2";font-size:44px;display:block;line-height:1}#endc .bar small{font-size:30px;font-weight:700;color:#CFCBE6;display:block}
#endc .pr b{font-size:78px;color:#FFC81A;white-space:nowrap}#endc .bar b{white-space:nowrap}
#endc .cta{position:absolute;left:0;right:0;bottom:120px;text-align:center;font-family:"Baloo 2";font-weight:800;font-size:52px;color:#5B4FD6}
#teco1{position:absolute;right:60px;top:1010px;width:190px;height:190px}
</style></head><body>${L.TECO_SYMBOL}<div class="rb"></div>
<div class="scene" id="hook"><h1 class="disp">Ganhou teclado de Natal?</h1><p class="disp">Olha como ele toca a primeira música hoje 👇</p></div>
<div id="song"><div class="tt">♪ Atirei o Pau no Gato</div>${rows}</div>
${kb}<div id="cap">Sem partitura. Só seguir as cores.</div>
<div id="endc"><h2 class="disp">Sem partitura.<br>Só cores.</h2><p>Cantigas que a família conhece, em bolinhas coloridas. PDFs para imprimir + o Teclado do Teco para ouvir cada música.</p>
<div style="position:absolute;right:70px;top:930px">${L.teco('260px')}</div>
<div class="bar"><div style="display:flex;align-items:center;gap:20px">${L.teco('120px')}<div><b>Pequenos Tecladistas</b><small>Material digital</small></div></div><div class="pr" style="text-align:right"><small>a partir de</small><b>R$ 14,90</b></div></div>
<div class="cta">Toque em “Saiba mais” ↓</div></div>
<script>
const EV=${JSON.stringify(ev)}, START=${START}, MEL_END=${MEL_END};
const cl=(a,b,x)=>Math.max(0,Math.min(1,(x-a)/(b-a)));
window.R=function(t){
  const hk=document.getElementById('hook'), sg=document.getElementById('song'), en=document.getElementById('endc');
  const hookOut=cl(2.3,2.8,t); hk.style.opacity=1-hookOut; hk.style.transform='translateY('+(-40*hookOut)+'px)';
  const songIn=cl(2.4,2.9,t); sg.style.opacity=songIn; sg.style.transform='translateY('+(40*(1-songIn))+'px)';
  document.querySelectorAll('.cell').forEach(c=>c.className=c.className.replace(/ (now|done)/g,''));
  document.querySelectorAll('.wk').forEach(k=>k.classList.remove('on'));
  EV.forEach(e=>{const c=document.getElementById('c'+e.pi+'_'+e.ni); if(t>=e.t+e.d) c.classList.add('done'); else if(t>=e.t){c.classList.add('now'); if(t<e.t+Math.min(e.d,.35)) document.getElementById('k'+e.x).classList.add('on');}});
  en.style.opacity=cl(MEL_END+.5,MEL_END+1.0,t);
};
</script></body></html>`;
(async () => {
  fs.mkdirSync(path.join(TMP, 'fr'), { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const N = Math.round(END * FPS);
  for (let i = 0; i < N; i++) { await p.evaluate(tt => R(tt), i / FPS); await p.screenshot({ path: path.join(TMP, 'fr', String(i).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 90 }); }
  await b.close();
  fs.writeFileSync(path.join(TMP, 'ev.json'), JSON.stringify({ ev, end: END, notes: Object.fromEntries(Object.entries(L.NOTES).map(([k, v]) => [k, v.f])) }));
  console.log('quadros', N, 'fim da melodia', MEL_END.toFixed(2));
})();
