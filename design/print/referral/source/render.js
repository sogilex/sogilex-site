// node render.js: writes the three PDFs next to this folder
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage();
for(const [h,o] of [['card-10up','1-referral-card-print-at-home'],['card-shop','1-referral-card-print-shop'],['partner-sheet','2-partner-sheet-two-per-page']]){await p.goto('file://'+__dirname+`/${h}.html`);await p.evaluate(()=>document.fonts.ready);
console.log(h,'overflow px:',Math.max(...await p.evaluate(()=>[...document.querySelectorAll('.s,.in')].map(e=>e.scrollHeight-e.clientHeight))));await p.pdf({path:__dirname+`/../${o}.pdf`,printBackground:true,preferCSSPageSize:true})}await b.close()})()
