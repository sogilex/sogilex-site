// Writes the service cards from assets/services.js into the HTML of / and /services/, so they show
// without JavaScript (search engines, slow phones). services.js still rebuilds them in the browser.
// Run after changing the list:  node scripts/render-services.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {}, document: { querySelectorAll: () => [] } };
vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/services.js'), 'utf8'), ctx);
const list = ctx.window.SOGILEX_SERVICES;
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cards = (full, pad) => list.map((s) => [
  `<article class="card panel live"${full ? ` id="${esc(s.id)}"` : ''}>`,
  `  <div class="card-top"><span class="label">${esc(s.label)}</span>${s.tag ? `<span class="tag on">${esc(s.tag)}</span>` : ''}</div>`,
  `  <${full ? 'h2' : 'h3'}>${esc(s.title)}</${full ? 'h2' : 'h3'}>`,
  `  <p>${esc(s.blurb)}</p>`,
  `  <a class="more" href="${esc(s.make.href)}">${esc(s.make.text)} →</a>`,
  s.about ? `  <a class="more more-quiet" href="${esc(s.about.href)}">${esc(s.about.text)}</a>` : null,
  `</article>`].filter(Boolean).map((l) => pad + l).join('\n')).join('\n');
for (const [file, full] of [['index.html', false], ['services/index.html', true]]) {
  const p = path.join(root, file); let s = fs.readFileSync(p, 'utf8');
  const re = /(<div class="cards" data-services(?:="full")?>)[\s\S]*?(\n\s*<\/div>)/;
  if (!re.test(s)) { console.log('no cards block in', file, '(skipped)'); continue; }
  const pad = s.match(re)[2].replace(/\n/, '').replace('</div>', '') + '  ';
  s = s.replace(re, (m, open, close) => `${open}\n${pad}<!-- Written by scripts/render-services.js from assets/services.js. Edit the list there, then run the script. -->\n${cards(full, pad)}${close}`);
  fs.writeFileSync(p, s); console.log('wrote', list.length, 'cards into', file);
}
