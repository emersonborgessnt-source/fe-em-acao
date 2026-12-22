const {chromium}=require('playwright');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&family=Patrick+Hand&display=swap" rel="stylesheet">';
const base=`*{box-sizing:border-box;margin:0}html,body{width:1080px;height:1920px;font-family:'Plus Jakarta Sans',sans-serif}`;
const BG=`background:radial-gradient(900px 700px at 20% 15%,rgba(82,110,255,.45),transparent 60%),radial-gradient(800px 800px at 90% 70%,rgba(152,107,255,.42),transparent 60%),#080B16;`;
const cap=(html)=>`<html><head>${FONT}<style>${base}body{background:transparent}.c{position:absolute;left:90px;right:90px;top:285px;height:240px;display:flex;align-items:center;justify-content:center;text-align:center}.c span{font-size:64px;line-height:1.15;font-weight:800;color:#fff;text-shadow:0 4px 18px rgba(0,0,0,.6)}b{color:#FFAD55}</style></head><body><div class="c"><span>${html}</span></div></body></html>`;
const pages={
bg:`<html><head><style>${base}body{${BG}}</style></head><body></body></html>`,
frame:`<html><head><style>${base}body{background:transparent}.f{position:absolute;left:246px;top:536px;width:588px;height:1008px;border-radius:64px;box-shadow:0 0 0 24px #11152a,0 0 0 26px rgba(255,255,255,.18),0 40px 90px rgba(0,0,0,.6);}.f::before{content:"";position:absolute;inset:0;border-radius:40px;box-shadow:0 0 0 30px #11152a}</style></head><body><div class="f" style="left:270px;top:560px;width:540px;height:960px;border-radius:40px"></div></body></html>`,
folha:`<html><head>${FONT}<style>${base}body{${BG}display:flex;align-items:center;justify-content:center}
.p{width:820px;height:1160px;background:#fdfcf7;border-radius:10px;transform:rotate(-4deg) translateY(250px) scale(.94);box-shadow:0 50px 100px rgba(0,0,0,.55);padding:56px 60px;color:#1d2433;font-size:25px;line-height:1.5;position:relative;background-image:repeating-linear-gradient(#fdfcf7 0 43px,#dfe6f3 43px 44px)}
.p h1{font-size:30px;letter-spacing:.04em;text-align:center;margin-bottom:6px}.p h2{font-size:21px;text-align:center;font-weight:500;color:#4a5570;margin-bottom:18px}
.p .n{font-size:22px;margin-bottom:18px}.q{margin:14px 0 4px;font-weight:700}.l{border-bottom:2px solid #9aa6bf;height:38px}
.p ol{padding-left:28px}.m{position:absolute;left:0;top:0;bottom:0;width:4px;background:#f3a6a6;left:44px}</style></head><body><div class="p"><div class="m"></div>
<h1>REVISÃO PARA A PROVA</h1><h2>Língua Portuguesa · 3º ano</h2><div class="n">Nome: ______________________ Data: ___/___</div>
<div class="q">1. Leia a receita e responda: qual é a finalidade de uma receita?</div><div class="l"></div><div class="l"></div>
<div class="q">2. Circule os ingredientes da salada de frutas.</div><div class="l"></div>
<div class="q">3. Complete com X ou CH: __ícara, en__ente, me__er, cai__a.</div><div class="l"></div>
<div class="q">4. Escreva os verbos no passado: misturar, cortar, lavar.</div><div class="l"></div><div class="l"></div>
<div class="q">5. Separe as sílabas e circule as oxítonas: café, panela, maracujá.</div><div class="l"></div><div class="l"></div>
<div class="q">6. Numere os passos do modo de preparo na ordem certa.</div><div class="l"></div>
</div></body></html>`,
hook:cap(`Como eu saí <b>DISSO</b><br>pra <b>ISSO</b> na revisão<br>da prova`),
c1:cap(`...pra <b>ISSO</b>.`),
c2:cap(`A matéria da escola da minha filha virou um <b>jogo de revisão</b>.`),
c3a:cap(`Eu não programo.`),
c3b:cap(`Uso um <b>prompt</b> que guia a IA a montar o jogo`),
c3c:cap(`a partir do conteúdo da prova.`),
c4:cap(`E o melhor: <b>você também pode</b> fazer isso pro seu filho.`),
end:`<html><head>${FONT}<style>${base}body{${BG}color:#fff;text-align:center}
.w{position:absolute;left:90px;right:90px;top:300px;bottom:690px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px}
.logo{font-size:56px;font-weight:800;letter-spacing:-.01em}.logo i{font-style:normal;color:#FFAD55}
h1{font-size:84px;line-height:1.05;font-weight:800}h1 b{color:#FFAD55}
p{font-size:38px;color:#c9cfe6;font-weight:500;line-height:1.3}
.price{font-size:40px;font-weight:700;padding:18px 34px;border-radius:999px;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.18)}
.cta{font-size:46px;font-weight:800;color:#1a1206;background:#FFAD55;padding:26px 54px;border-radius:999px;box-shadow:0 14px 40px rgba(255,173,85,.35)}</style></head><body><div class="w">
<div class="logo">Revisa <i>AI</i></div><h1>Da folha da escola<br><b>pro jogo</b></h1><p>Um prompt que guia a IA a criar jogos de revisão com o conteúdo da escola.</p>
<div class="price">R$ 19,90 · pagamento único</div><div class="cta">Toca em Saiba mais</div></div></body></html>`
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [k,h] of Object.entries(pages)){await p.setContent(h,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'a/'+k+'.png',omitBackground:true});}
await b.close()})()
