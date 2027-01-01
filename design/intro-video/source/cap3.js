// Sweet Annie phone captures: hero, session details, contact (no gallery)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
await Promise.all([[0,150],[10560,10680],[11560,11680],[1075,1150]].map(async([a,z],c)=>{const x=await b.newContext({viewport:{width:390,height:780},deviceScaleFactor:1.6,isMobile:true,hasTouch:true});const p=await x.newPage();p.setDefaultTimeout(15000);
await p.goto('https://sweetanniephotography.sogilex.net/',{waitUntil:'load'});await p.evaluate(y=>{scrollTo({top:y,behavior:'instant'})},a);await p.waitForTimeout(1800);
for(let i=0;i<90;i++){await p.evaluate(y=>{scrollTo({top:y,behavior:'instant'})},a+(z-a)*i/89);await p.screenshot({path:`clip/a${c}-${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:92})}}));await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
