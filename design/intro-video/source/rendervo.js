const {chromium}=require('playwright');const only=process.argv[2]&&process.argv[2].split(',').map(x=>Math.round(x*30));
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const W=4,N=504;
await Promise.all([...Array(W)].map(async(_,w)=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+__dirname+'/short-voice.html');await p.evaluate(()=>load());
const L=only||[...Array(N).keys()];for(let j=w;j<L.length;j+=W){const f=L[j];await p.evaluate(f=>seek(f),f);await p.screenshot({path:`${only?'chkvo':'framesvo'}/${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:95})}}));await b.close()})()
