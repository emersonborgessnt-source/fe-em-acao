/* Teclado do Teco · arquivo HTML que acompanha o kit (ouvir e tocar junto) */
const { SONGS, NOTES, COL } = require('./lib');
const MAT = { pn: '1 · Primeiras Notas', sc: '2 · Sete Cores', rf: '3 · Repertório da Família' };

function player(mats) {
  const data = mats.map(m => ({ m, name: MAT[m], songs: SONGS[m].map(s => ({ t: s.t, sub: s.orig || s.sub || '', p: s.phrases.map(ph => ({ n: ph.notes.map(n => n.x + (n.long ? '-' : '')).join(' '), s: ph.syl ? ph.syl.map(y => y.s + (y.h ? '-' : '')) : null })) })) }));
  const notes = Object.fromEntries(Object.entries(NOTES).map(([k, v]) => [k, { n: v.n, c: COL[v.k], f: v.f, up: !!v.up, dark: v.k === 'mi' || v.k === 'sol' }]));
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Teclado do Teco · Pequenos Tecladistas</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0;min-width:0}
body{font-family:"Plus Jakarta Sans",system-ui,sans-serif;background:#FFF8EC;color:#1D1A3A;-webkit-tap-highlight-color:transparent;overflow-x:hidden}
h1,h2,h3{font-family:"Baloo 2",system-ui,sans-serif;line-height:1.05}
button{font:inherit;cursor:pointer;border:0}
.top{display:flex;align-items:center;gap:12px;padding:14px 18px;background:#fff;box-shadow:0 2px 12px rgba(29,26,58,.08);position:sticky;top:0;z-index:5}
.top svg{width:46px;height:46px}.top h1{font-size:24px}.top small{display:block;font-size:12px;font-weight:700;color:#7A7696}
.top .back{margin-left:auto;background:#FDEFD8;border-radius:12px;padding:10px 14px;font-weight:800;display:none}
.wrap{max-width:1000px;margin:0 auto;padding:20px 16px 60px}
.mat h2{font-size:24px;margin:22px 0 10px}
.list{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
.list button{background:#fff;border-radius:16px;padding:14px;text-align:left;box-shadow:0 6px 16px -12px rgba(29,26,58,.4);display:flex;gap:10px;align-items:center;min-height:56px}
.list b{flex:none;width:32px;height:32px;border-radius:50%;background:#1D1A3A;color:#fff;display:grid;place-items:center;font-size:14px}
.list span{font-weight:800;font-size:15px;line-height:1.2}
.hello{display:flex;gap:14px;align-items:center;background:#fff;border-radius:20px;padding:16px;box-shadow:0 8px 20px -14px rgba(29,26,58,.4)}
.hello svg{width:70px;height:70px;flex:none}.hello p{font-weight:700;line-height:1.45}
#song{display:none}
#song h2{font-size:30px}#song .sub{color:#7A7696;font-weight:700;margin:2px 0 12px}
.ctr{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:12px}
.ctr button{min-height:48px;padding:10px 18px;border-radius:14px;font-weight:800;font-size:15px;background:#fff;box-shadow:0 5px 0 -1px #E4DCCB}
.ctr button.on{background:#1D1A3A;color:#fff;box-shadow:0 5px 0 -1px #000}
.ctr .go{background:linear-gradient(135deg,#FFC37E,#FFAD55 45%,#FF9A3D);box-shadow:0 5px 0 -1px #D97A1E}
.ctr label{display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px;color:#4A4668}
.bubble{background:#fff;border-radius:16px;padding:12px 16px;font-weight:800;margin-bottom:12px;min-height:48px;display:flex;align-items:center;gap:10px}
.bubble svg{width:36px;height:36px;flex:none}
.sheet{background:#fff;border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:14px;margin-bottom:16px;box-shadow:0 8px 20px -14px rgba(29,26,58,.4)}
.row{display:flex;flex-wrap:wrap;gap:10px 8px}
.cell{position:relative;z-index:0;display:flex;flex-direction:column;align-items:center;gap:4px}
.cell.long{margin-right:24px}
.n{position:relative;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--c);color:#fff;font-weight:800;font-size:12px;opacity:.42;transition:transform .15s,opacity .15s}
.n.dark{color:#1D1A3A}.n.ring{background:#fff;border:7px solid var(--c);color:#1D1A3A}
.cell.long .n::after{content:"";position:absolute;left:80%;top:50%;width:32px;height:10px;margin-top:-5px;background:var(--c);border-radius:9px;z-index:-1}
.n.done{opacity:1}.n.cur{opacity:1;transform:scale(1.2);box-shadow:0 0 0 3px #fff,0 0 0 6px #1D1A3A}
.cell small{font-weight:800;font-size:12px}
.kb{position:relative;display:flex;gap:4px;height:200px;padding:10px 10px 0;background:#1D1A3A;border-radius:18px;user-select:none;-webkit-user-select:none;touch-action:manipulation;overflow-x:auto}
.key{position:relative;flex:1 0 44px;border-radius:0 0 10px 10px;background:#fff;box-shadow:inset 0 -8px 0 #E2DDD3;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:16px;gap:6px}
.key.down{background:#EDE8DE;box-shadow:inset 0 -3px 0 #E2DDD3}
.key.hint{box-shadow:inset 0 -8px 0 #E2DDD3,0 0 0 4px #FFC81A}
.key i{width:30px;height:30px;border-radius:50%;background:var(--c)}.key i.ring{background:#fff;border:6px solid var(--c)}
.key b{font-size:12px;color:#4A4668}
.blk{position:absolute;top:10px;height:56%;width:26px;background:#2B2748;border-radius:0 0 6px 6px;pointer-events:none}
@media (max-width:560px){.n{width:34px;height:34px;font-size:10.5px}.n.ring{border-width:6px}.kb{height:170px}.key{flex-basis:36px}.key i{width:24px;height:24px}#song h2{font-size:26px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
</style></head><body>
<svg width="0" height="0" style="position:absolute"><defs><symbol id="teco" viewBox="0 0 120 120"><path d="M52 22c-2-10 6-16 12-12-1-6 8-9 11-2 4-5 12 0 8 7" fill="none" stroke="#FF8A1F" stroke-width="6" stroke-linecap="round"/><ellipse cx="60" cy="66" rx="40" ry="40" fill="#FFC81A"/><ellipse cx="60" cy="78" rx="26" ry="22" fill="#FFF1C2"/><path d="M22 66c-10 2-14 16-6 24 6-2 12-8 14-16z" fill="#FF8A1F"/><path d="M98 66c10 2 14 16 6 24-6-2-12-8-14-16z" fill="#FF8A1F"/><circle cx="46" cy="56" r="10" fill="#fff"/><circle cx="74" cy="56" r="10" fill="#fff"/><circle cx="48" cy="57" r="5.5" fill="#1D1A3A"/><circle cx="72" cy="57" r="5.5" fill="#1D1A3A"/><path d="M52 68l8 9 8-9z" fill="#F2414B"/><path d="M46 104l-4 8M52 105l0 8M74 104l4 8M68 105l0 8" stroke="#FF8A1F" stroke-width="4" stroke-linecap="round"/></symbol></defs></svg>
<header class="top"><svg><use href="#teco"/></svg><div><h1>Teclado do Teco</h1><small>Pequenos Tecladistas</small></div><button class="back" id="back">← Músicas</button></header>
<main class="wrap">
<section id="home"><div class="hello"><svg><use href="#teco"/></svg><p>Escolha uma música. Aperte <b>Ouvir</b> para escutar como ela é, ou <b>Tocar junto</b> para tocar aqui na tela, uma bolinha de cada vez.</p></div><div id="mats"></div></section>
<section id="song"><h2 id="st"></h2><p class="sub" id="ss"></p>
<div class="ctr"><button class="go" id="listen">▶ Ouvir</button><button id="along">🎹 Tocar junto</button><button id="again">↺ Recomeçar</button>
<label>Velocidade <input type="range" id="speed" min="0.5" max="1.3" step="0.1" value="0.8" aria-label="Velocidade"></label></div>
<div class="bubble"><svg><use href="#teco"/></svg><span id="say">Aperte Ouvir ou Tocar junto.</span></div>
<div class="sheet" id="sheet"></div>
<div class="kb" id="kb" aria-label="Teclado"></div></section>
</main>
<script>
{
const DATA=${JSON.stringify(data)};
const N=${JSON.stringify(notes)};
const ORDER=['c','d','e','f','g','a','b','C','D','E','F','G'];
const $=id=>document.getElementById(id);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
$('mats').innerHTML=DATA.map((m,mi)=>'<div class="mat"><h2>'+esc(m.name)+'</h2><div class="list">'+m.songs.map((s,si)=>'<button data-m="'+mi+'" data-s="'+si+'"><b>'+(si+1)+'</b><span>'+esc(s.t)+'</span></button>').join('')+'</div></div>').join('');
let ctx=null,seq=[],pos=0,mode='',timer=null,keys=[];
function audio(){if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(A)ctx=new A();}if(ctx&&ctx.state==='suspended')ctx.resume();return ctx;}
function tone(f,dur){const a=audio();if(!a)return;const t=a.currentTime,g=a.createGain(),lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(900,t+.6);
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
[[1,'triangle',1],[2,'sine',.35],[3,'sine',.12]].forEach(h=>{const o=a.createOscillator(),og=a.createGain();o.type=h[1];o.frequency.value=f*h[0];og.gain.value=h[2];o.connect(og);og.connect(lp);o.start(t);o.stop(t+dur+.05);});lp.connect(g);g.connect(a.destination);}
function say(t){$('say').textContent=t;}
function stop(){clearTimeout(timer);timer=null;mode='';$('listen').classList.remove('on');$('along').classList.remove('on');hint();}
function open(mi,si){
  stop();const s=DATA[mi].songs[si];$('st').textContent=s.t;$('ss').textContent=s.sub;
  seq=[];$('sheet').innerHTML=s.p.map(ph=>{const toks=ph.n.split(' ');return '<div class="row">'+toks.map((tk,i)=>{const x=tk[0],L=tk.length>1,k=N[x];seq.push({x,L});
    return '<div class="cell'+(L?' long':'')+'"><span class="n'+(k.up?' ring':'')+(k.dark&&!k.up?' dark':'')+'" style="--c:'+k.c+'">'+k.n+'</span>'+(ph.s?'<small>'+esc(ph.s[i])+'</small>':'')+'</div>';}).join('')+'</div>';}).join('');
  const used=seq.map(q=>ORDER.indexOf(q.x));let lo=Math.min(...used),hi=Math.max(...used);lo=Math.min(lo,0);hi=Math.max(hi,4);
  keys=ORDER.slice(lo,hi+1);const kb=$('kb');
  kb.innerHTML=keys.map((x,i)=>'<button class="key" data-x="'+x+'" aria-label="'+N[x].n+(N[x].up?' de cima':'')+'"><i class="'+(N[x].up?'ring':'')+'" style="--c:'+N[x].c+'"></i><b>'+N[x].n+'</b></button>').join('');
  requestAnimationFrame(()=>{const ks=kb.querySelectorAll('.key');keys.forEach((x,i)=>{if(i<keys.length-1&&'cdfga'.includes(x.toLowerCase())){const a=ks[i],b=ks[i+1],d=document.createElement('i');d.className='blk';d.style.left=(a.offsetLeft+a.offsetWidth+2-13)+'px';kb.appendChild(d);}});});
  pos=0;draw();say('Aperte Ouvir para escutar, ou Tocar junto para tocar.');
  $('home').style.display='none';$('song').style.display='block';$('back').style.display='block';scrollTo(0,0);
}
function cells(){return [...$('sheet').querySelectorAll('.n')];}
function draw(){cells().forEach((c,i)=>{c.classList.toggle('done',i<pos);c.classList.toggle('cur',i===pos&&mode!=='');});}
function hint(){$('kb').querySelectorAll('.key').forEach(k=>{const on=mode==='along'&&seq[pos]&&k.dataset.x===seq[pos].x;k.classList.toggle('hint',on);if(on){const kb=$('kb'),l=k.offsetLeft,r=l+k.offsetWidth;if(l<kb.scrollLeft||r>kb.scrollLeft+kb.clientWidth)kb.scrollTo({left:l-kb.clientWidth/2+k.offsetWidth/2,behavior:'smooth'});}});}
function press(x){const k=[...$('kb').querySelectorAll('.key')].find(b=>b.dataset.x===x);if(k){k.classList.add('down');setTimeout(()=>k.classList.remove('down'),150);}tone(N[x].f,1.1);}
function listen(){stop();mode='listen';$('listen').classList.add('on');pos=0;say('Escute e acompanhe as bolinhas…');
  const beat=()=>.5/ +$('speed').value;
  const step=()=>{if(mode!=='listen')return;if(pos>=seq.length){mode='';$('listen').classList.remove('on');draw();say('Gostou? Agora aperte Tocar junto!');return;}
    const q=seq[pos];press(q.x);draw();const d=beat()*(q.L?2:1);pos++;timer=setTimeout(step,d*1000);};
  step();}
function along(){stop();mode='along';$('along').classList.add('on');pos=0;draw();hint();say('Toque a tecla que está brilhando!');}
$('kb').addEventListener('pointerdown',e=>{const k=e.target.closest('.key');if(!k)return;e.preventDefault();const x=k.dataset.x;press(x);
  if(mode!=='along')return;if(x===seq[pos].x){pos++;if(pos>=seq.length){mode='';$('along').classList.remove('on');draw();hint();say('Você tocou a música inteira! 🎉 Pinte as estrelas na folha.');return;}say(['Isso!','Boa!','Muito bem!','Continua!'][pos%4]);}
  else say('Quase! Procure a cor '+N[seq[pos].x].n+'.');draw();hint();});
$('mats').addEventListener('click',e=>{const b=e.target.closest('button');if(b)open(+b.dataset.m,+b.dataset.s);});
$('back').addEventListener('click',()=>{stop();$('song').style.display='none';$('home').style.display='block';$('back').style.display='none';});
$('listen').addEventListener('click',listen);$('along').addEventListener('click',along);
$('again').addEventListener('click',()=>{const m=mode;stop();pos=0;draw();if(m==='along')along();else say('Pronto, do começo!');});
}
</script></body></html>`;
}
module.exports = { player };
