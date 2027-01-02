// node render.js: writes every image next to this folder, at the size each site asks for (LinkedIn's at double size)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
for(const two of [false,true]){const p=await b.newPage({viewport:{width:2600,height:1500},deviceScaleFactor:two?2:1});p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+__dirname+'/profile.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
for(const e of await p.$$('.p')){const i=await e.getAttribute('id');if(i.startsWith('linkedin')===two)await e.screenshot({path:`${__dirname}/../${i}.png`})}await p.close()}await b.close()})()
