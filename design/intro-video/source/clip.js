// phone-size captures: the made-up "before" page, and three slow scrolls of the live demo
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
const o=await b.newPage({viewport:{width:980,height:1960}});await o.goto('file://'+__dirname+'/before.html');await o.screenshot({path:'before.png'});await o.close();
await Promise.all([[1290,1400],[4900,5030],[6770,6840]].map(async([a,z],c)=>{const x=await b.newContext({viewport:{width:390,height:780},deviceScaleFactor:1.5,isMobile:true,hasTouch:true});const p=await x.newPage();p.setDefaultTimeout(12000);
await p.goto('https://evergreenlawn.sogilex.net/',{waitUntil:'load'});await p.evaluate(y=>{scrollTo({top:y,behavior:'instant'})},a);await p.waitForTimeout(1500);
for(let i=0;i<96;i++){const t=i/95;await p.evaluate(y=>{scrollTo({top:y,behavior:'instant'})},a+(z-a)*t);await p.screenshot({path:`clip/${c}-${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:92})}}));
await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
