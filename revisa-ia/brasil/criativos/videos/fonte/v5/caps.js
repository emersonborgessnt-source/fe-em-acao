const {chromium}=require('playwright');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@700;800;900&display=swap" rel="stylesheet">';
const base=`*{margin:0;box-sizing:border-box}html,body{width:720px;height:1280px;background:transparent;font-family:Poppins,sans-serif}`;
const st=`.big{position:absolute;left:30px;right:30px;text-align:center;font-weight:900;font-size:64px;line-height:1.02;color:#fff;-webkit-text-stroke:9px #111;paint-order:stroke fill;text-shadow:0 6px 14px rgba(0,0,0,.55);letter-spacing:-.01em}
.y{background:linear-gradient(#FFE36A,#FFB400);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:0;filter:drop-shadow(0 0 0 #111) drop-shadow(3px 0 0 #111) drop-shadow(-3px 0 0 #111) drop-shadow(0 3px 0 #111) drop-shadow(0 -3px 0 #111) drop-shadow(0 6px 10px rgba(0,0,0,.5))}
.g{background:linear-gradient(#C8FF6A,#38D430);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:0;filter:drop-shadow(3px 0 0 #111) drop-shadow(-3px 0 0 #111) drop-shadow(0 3px 0 #111) drop-shadow(0 -3px 0 #111) drop-shadow(0 6px 10px rgba(0,0,0,.5))}
.sub{position:absolute;left:40px;right:40px;top:1110px;text-align:center;font-weight:800;font-size:31px;line-height:1.15;color:#fff;-webkit-text-stroke:6px #000;paint-order:stroke fill;text-shadow:0 3px 8px rgba(0,0,0,.6)}
.badge{position:absolute;left:48px;top:208px;width:624px;height:184px;display:flex;align-items:center;gap:22px;padding:0 20px;border-radius:24px;background:linear-gradient(rgba(246,240,255,.93),rgba(224,210,255,.9));box-shadow:0 10px 28px rgba(0,0,0,.3),inset 0 0 0 2px rgba(255,255,255,.8)}
.badge .ic{width:118px;height:118px;flex:none;border-radius:20px;background:linear-gradient(#fff,#efe6ff);box-shadow:0 4px 12px rgba(80,50,150,.25);position:relative;display:flex;align-items:flex-end;justify-content:center;font-size:62px;padding-bottom:8px}.badge .ic i{position:absolute;top:4px;left:30px;font-style:normal;font-size:46px}
.badge b,.badge span{display:block;font-size:39px;font-weight:900;color:#fff;line-height:1.18;-webkit-text-stroke:7px #111;paint-order:stroke fill;letter-spacing:-.01em}`;
const pg=b=>`<html><head>${FONT}<style>${base}${st}</style></head><body>${b}</body></html>`;
const P={
 bigA:pg(`<div class="big" style="top:820px">Como eu saí<br><span class="y">DISSO...</span></div>`),
 bigB:pg(`<div class="big" style="top:860px">...pra <span class="g">ISSO</span></div>`),
 badge:pg(`<div class="badge"><div class="ic"><i>🎓</i>📖</div><div><b>REVISÃO ESCOLAR —</b><span>prova chegando 📚</span></div></div>`),
 s1:pg(`<div class="sub">Como eu saí disso...</div>`),
 s2:pg(`<div class="sub">A matéria da escola</div>`),
 s3:pg(`<div class="sub">da minha filha</div>`),
 s4:pg(`<div class="sub">virou um jogo.</div>`),
 s5:pg(`<div class="sub">Eu não programo.</div>`),
 s6:pg(`<div class="sub">Uso um prompt que guia<br>IA a montar o jogo.</div>`),
 real:pg(`<div style="position:absolute;right:18px;top:1236px;font:700 17px Poppins;color:rgba(255,255,255,.85);text-shadow:0 1px 4px #000">Jogo real criado com o Revisa</div>`)
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280}});
for(const [k,h] of Object.entries(P)){await p.setContent(h,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'v2/'+k+'.png',omitBackground:true});}await b.close()})()
