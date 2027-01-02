// node render.js: writes each post as a 1080x1920 PNG next to this folder
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1100,height:1400}});p.on('pageerror',e=>console.log(e.message));
await p.goto('file://'+__dirname+'/stories.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
for(const e of await p.$$('.p'))await e.screenshot({path:`${__dirname}/../${await e.getAttribute('id')}.png`});
console.log(JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.p')].flatMap(x=>{const r=x.getBoundingClientRect();return [...x.querySelectorAll('h1,.t,.pin,.rl,.b')].filter(e=>{const q=e.getBoundingClientRect();return q.right>r.right-30&&!e.classList.contains('c')||q.left<r.left+20&&!e.classList.contains('c')||e.scrollWidth>e.clientWidth+2}).map(e=>x.id+': '+e.textContent.slice(0,40))}))));await b.close()})()
