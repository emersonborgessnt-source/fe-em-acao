const {chromium}=require('playwright');
const W=432,H=936;
async function session(name,steps){const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:W,height:H},recordVideo:{dir:'rec2/'+name,size:{width:W,height:H}}});
const p=await ctx.newPage();const t0=Date.now();const log=m=>console.log(name+' '+((Date.now()-t0)/1000).toFixed(2)+' '+m);
await p.goto('file:///home/user/fe-em-acao/revisa-ia/landing/jogos/cozinha-magica-da-manu.html');
await p.addStyleTag({content:'.tapfx{position:fixed;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:rgba(255,255,255,.5);border:3px solid #fff;pointer-events:none;z-index:99999;animation:tapfx .55s ease-out forwards}@keyframes tapfx{from{transform:scale(.4);opacity:1}to{transform:scale(1.6);opacity:0}}'});
await p.evaluate(()=>document.addEventListener('pointerdown',e=>{const d=document.createElement('div');d.className='tapfx';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),700)},true));
const tap=async(sel,wait=1100)=>{const l=p.locator(sel).first();await l.evaluate(e=>{const r=e.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-80)e.scrollIntoView({block:'center',behavior:'smooth'})});await p.waitForTimeout(350);const bb=await l.boundingBox();const x=bb.x+bb.width/2,y=bb.y+bb.height/2;await p.mouse.move(x,y,{steps:8});await p.mouse.down();await p.mouse.up();log('tap '+sel);await p.waitForTimeout(wait)};
log('loaded');await steps(p,tap,log);log('end');await ctx.close();await b.close()}
(async()=>{
await session('p1',async(p,tap,log)=>{await p.waitForTimeout(2000);
 await tap('[data-act=start]',1500);await tap('[data-act=play][data-pi="0"]',900);await tap('[data-act=gateplay]',1600);
 await tap('[data-act=opt][data-i="1"]',2600);await tap('[data-act=next]',1500);
 for(const i of [0,2,4,5]) await tap('[data-act=msel][data-i="'+i+'"]',450);
 await tap('[data-act=confirm]',2600);});
await session('p2',async(p,tap,log)=>{
 await p.evaluate(()=>{const R=window.__revisa,s=R.S();R.PH[0].qs.forEach((q,i)=>{if(i!==8) s.answers[q.id]={raw:q.a,ok:true}});s.score=90;s.streak=9;s.best=9;s.started=true;});
 await p.waitForTimeout(800);
 await tap('[data-act=start]',1300);await tap('[data-act=play][data-pi="0"]',1300);
 const g=await p.$('[data-act=gateplay]');if(g&&await g.isVisible()) await tap('[data-act=gateplay]',1500);
 await tap('[data-act=opt][data-i="1"]',2200);await tap('[data-act=next]',4500);});
})()
