// real capture of the live homepage, on a controlled clock
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:680},deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.addInitScript(()=>{let n=0,q=[];performance.now=()=>n;window.requestAnimationFrame=f=>{q.push(f);return q.length};window.__tick=d=>{n+=d;const k=q;q=[];k.forEach(f=>f(n))};});
await p.goto('https://sogilex.com/',{waitUntil:'networkidle'});await p.addStyleTag({content:'html{scroll-behavior:auto!important}*{transition:none!important}'});
const y=await p.evaluate(()=>{const g=i=>document.querySelector(i).getBoundingClientRect().top+scrollY-24;return [g('#done-for-you'),g('#done-for-you')+70,g('#tools')]});console.log(y);
const e=x=>x<0?0:x>1?1:x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
for(let i=0;i<180;i++){const t=i/30;const s=y[0]+(y[1]-y[0])*Math.min(1,t/2.6)+(y[2]-y[1])*e((t-2.7)/1.3);
await p.evaluate(s=>{scrollTo(0,s);__tick(33.33)},s);await p.screenshot({path:`tourv/${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:92})}
await b.close()})()
