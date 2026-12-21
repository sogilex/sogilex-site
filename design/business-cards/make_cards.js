// Renders print-ready business cards: 3.5x2in trim + 0.125in bleed on every side (3.75x2.25in pages).
// Run from the repo root: node design/business-cards/make_cards.js
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const fdir = path.resolve(__dirname, '../../assets/fonts');
const font = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(fdir, f)).toString('base64')}`;
// Real contact details live in private/people.json (gitignored: this repo is public). Same shape as below.
const priv = path.join(__dirname, 'private', 'people.json');
const people = fs.existsSync(priv) ? JSON.parse(fs.readFileSync(priv, 'utf8')) : [
  { file: 'keagan', name: 'Keagan', title: 'Founder & CEO', lines: ['hello@sogilex.com'] },
  { file: 'blake', name: 'Blake', title: 'Co-founder & President', lines: ['hello@sogilex.com'] },
];
const out = fs.existsSync(priv) ? path.join(__dirname, 'private') : __dirname;
let mk = 0;
const mark = (w) => { const id = 's' + (mk++); return `<svg width="${w}" height="${w * 102 / 124}" style="display:block;overflow:visible" viewBox="0 0 124 102"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D91E8C"/><stop offset=".55" stop-color="#F2496B"/><stop offset="1" stop-color="#FF9A4D"/></linearGradient></defs><rect x="0" y="50" width="64" height="52" rx="11" fill="url(#${id})"/><rect x="60" y="0" width="64" height="52" rx="11" fill="url(#${id})"/></svg>`; };
const css = `
@font-face{font-family:M;src:url('${font('montserrat-latin-600-normal.woff2')}');font-weight:600}
@font-face{font-family:I;src:url('${font('inter-latin-400-normal.woff2')}');font-weight:400}
@font-face{font-family:I;src:url('${font('inter-latin-500-normal.woff2')}');font-weight:500}
@font-face{font-family:I;src:url('${font('inter-latin-600-normal.woff2')}');font-weight:600}
@page{size:3.75in 2.25in;margin:0}
*{box-sizing:border-box}html,body{margin:0}
.p{width:3.75in;height:2.25in;position:relative;overflow:hidden;page-break-after:always}
.front{background:#120A18;display:flex;align-items:center;justify-content:center;gap:.16in}
.front .w{font:600 25px M;letter-spacing:.16em;color:#F7EFF3;margin-right:-.16em}
.back{background:#FBF7F9;color:#120A18}
.back .bar{position:absolute;left:0;top:0;bottom:0;width:.27in;background:linear-gradient(180deg,#D91E8C,#F2496B 55%,#FF9A4D)}
.back .in{position:absolute;left:.55in;right:.35in;top:.38in;bottom:.36in;display:flex;flex-direction:column}
.back .n{font:600 19px I;letter-spacing:-.01em}
.back .t{font:500 9.5px I;letter-spacing:.14em;text-transform:uppercase;color:#C4196F;margin-top:4px}
.back .c{margin-top:auto;font:400 9.5px I;line-height:1.65;color:#3A2A40}
.back .c b{font-weight:600;color:#120A18}
.back .m{position:absolute;right:.35in;top:.36in}
.guides .p::after{content:'';position:absolute;inset:.125in;outline:.5px dashed #0aa}
.guides .p::before{content:'';position:absolute;inset:.25in;outline:.5px dotted #f0a}
`;
const front = `<div class="p front">${mark(52)}<span class="w">SOGILEX</span></div>`;
const back = (p) => `<div class="p back"><div class="bar"></div><div class="m">${mark(26)}</div><div class="in">
<div class="n">${p.name}</div><div class="t">${p.title}</div>
<div class="c"><b>sogilex.com</b><br>${p.lines.join('<br>')}</div></div></div>`;
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 360, height: 216 }, deviceScaleFactor: 4 });
  const shots = {};
  for (const p of people) {
    for (const guides of [false, true]) {
      await pg.setContent(`<html class="${guides ? 'guides' : ''}"><style>${css}</style><body>${front}${back(p)}</body></html>`);
      await pg.evaluate(() => document.fonts.ready);
      if (!guides) {
        await pg.pdf({ path: path.join(out, `sogilex-card-${p.file}.pdf`), width: '3.75in', height: '2.25in', printBackground: true });
        const els = await pg.$$('.p');
        shots.front = await els[0].screenshot({ type: 'png' });
        shots[p.file] = await els[1].screenshot({ type: 'png' });
      }
      else {
        const els = await pg.$$('.p');
        await els[0].screenshot({ path: path.join(out, `preview-front.png`) });
        await els[1].screenshot({ path: path.join(out, `preview-back-${p.file}.png`) });
      }
    }
  }
  // One image to show people: the front and every back, trimmed (no bleed, no guides), with soft shadows.
  const img = (buf) => `<div class="k"><img src="data:image/png;base64,${buf.toString('base64')}"></div>`;
  const sp = await b.newPage({ viewport: { width: 1200, height: 100 }, deviceScaleFactor: 2 });
  await sp.setContent(`<style>body{margin:0;background:#EDE6EA;padding:56px;display:flex;flex-wrap:wrap;gap:48px;justify-content:center;width:1200px;box-sizing:border-box}
.k{width:504px;height:288px;overflow:hidden;border-radius:10px;box-shadow:0 18px 40px rgba(18,10,24,.22),0 2px 6px rgba(18,10,24,.12)}
.k img{width:540px;margin:-18px}</style>${img(shots.front)}${people.map((p) => img(shots[p.file])).join('')}`);
  await sp.screenshot({ path: path.join(out, 'showcase.png'), fullPage: true });
  await b.close();
})();
