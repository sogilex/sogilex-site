// node render.js: writes both PDFs next to this folder
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage();
for(const [h,o,w] of [['card','website-checkup-card','5.5in'],['card-2up','website-checkup-card-print-at-home','11in']]){await p.goto('file://'+__dirname+`/${h}.html`);await p.evaluate(()=>document.fonts.ready);
console.log(await p.evaluate(()=>[...document.querySelectorAll('.s')].map(e=>e.scrollHeight-e.clientHeight)));
await p.pdf({path:__dirname+`/../${o}.pdf`,width:w,height:'8.5in',printBackground:true,preferCSSPageSize:true})}await b.close()})()
