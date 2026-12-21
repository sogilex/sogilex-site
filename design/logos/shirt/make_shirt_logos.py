# Vector + large PNG logos for apparel. Wordmark is converted to outlines (no font needed at the printer).
# Run from the repo root: python3 design/logos/shirt/make_shirt_logos.py
import io, os, subprocess
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
here = os.path.dirname(os.path.abspath(__file__))
font = TTFont(os.path.join(here, '../../../assets/fonts/montserrat-latin-600-normal.woff2'))
gs, cmap, upm = font.getGlyphSet(), font.getBestCmap(), font['head'].unitsPerEm
TEXT, SIZE, TRACK = 'SOGILEX', 54.0, 0.16  # same as the badge: 54px, letter-spacing .16em
s = SIZE / upm
paths, x = [], 0.0
for i, ch in enumerate(TEXT):
    g = cmap[ord(ch)]; pen = SVGPathPen(gs); gs[g].draw(pen)
    paths.append(f'<path transform="translate({x:.2f} 0) scale({s:.5f} {-s:.5f})" d="{pen.getCommands()}"/>')
    x += gs[g].width * s + (TRACK * SIZE if i < len(TEXT) - 1 else 0)
bp = BoundsPen(gs); gs[cmap[ord('O')]].draw(bp)
cap_top = -bp.bounds[3] * s; cap_bot = -bp.bounds[1] * s  # O overshoots slightly; use for vertical centering
word_w, word_h = x, cap_bot - cap_top
MW, MH, GAP = 104, 86, 22  # mark size and gap, as in the badge
W, H = MW + GAP + word_w, MH
ty = (H - word_h) / 2 - cap_top
grad = '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D91E8C"/><stop offset=".55" stop-color="#F2496B"/><stop offset="1" stop-color="#FF9A4D"/></linearGradient>'
def mark(fill):
    k = MW / 124
    return f'<g transform="scale({k:.5f})"><rect x="0" y="50" width="64" height="52" rx="11" fill="{fill}"/><rect x="60" y="0" width="64" height="52" rx="11" fill="{fill}"/></g>'
def svg(word_fill, mark_fill, with_word=True):
    w = W if with_word else MW
    word = f'<g fill="{word_fill}" transform="translate({MW + GAP:.2f} {ty:.2f})">{"".join(paths)}</g>' if with_word else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {H}" width="{w*10:.0f}" height="{H*10}"><defs>{grad}</defs>{mark(mark_fill)}{word}</svg>'
variants = {
    'sogilex-logo-for-dark-shirts': svg('#F7EFF3', 'url(#g)'),
    'sogilex-logo-for-light-shirts': svg('#120A18', 'url(#g)'),
    'sogilex-logo-one-color-white': svg('#FFFFFF', '#FFFFFF'),
    'sogilex-logo-one-color-black': svg('#000000', '#000000'),
    'sogilex-mark-gradient': svg(None, 'url(#g)', False),
}
for name, data in variants.items():
    open(os.path.join(here, name + '.svg'), 'w').write(data)
# PNG (4500 px wide, transparent) and PDF via Chromium
js = r'''
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const b = await chromium.launch(); const dir = process.argv[process.argv.length - 1];
 for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.svg'))) {
  const svg = fs.readFileSync(path.join(dir, f), 'utf8'); const [, vw, vh] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).map(Number);
  const px = 4500, ph = Math.round(px * vh / vw); const pg = await b.newPage({ viewport: { width: px, height: ph } });
  await pg.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${px}px;height:${ph}px}</style>${svg}`);
  await pg.screenshot({ path: path.join(dir, f.replace('.svg', '.png')), omitBackground: true });
  const win = 12, hin = (win * vh / vw).toFixed(3);
  await pg.setContent(`<style>@page{size:${win}in ${hin}in;margin:0}html,body{margin:0}svg{display:block;width:${win}in;height:${hin}in}</style>${svg}`);
  await pg.pdf({ path: path.join(dir, f.replace('.svg', '.pdf')), width: win + 'in', height: hin + 'in', printBackground: true });
  await pg.close(); }
 await b.close(); })();'''
subprocess.run(['node', '-e', js, here], check=True)
