// node render.js: writes the three PDFs next to this folder
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage();
for(const [h,o] of [['plan','1-your-plan'],['cover-card','2-cover-card-two-per-sheet'],['table-sign','3-sample-table-sign']]){await p.goto('file://'+__dirname+`/${h}.html`);await p.evaluate(()=>document.fonts.ready);
console.log(h,'overflow px:',await p.evaluate(()=>[...document.querySelectorAll('.s,.pg,.pn')].map(e=>e.scrollHeight-e.clientHeight)));await p.pdf({path:__dirname+`/../${o}.pdf`,printBackground:true,preferCSSPageSize:true})}await b.close()})()
