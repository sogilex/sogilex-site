"""Builds vector logos (mark + SOGILEX wordmark, text outlined) from the brand font.
Run from the repo root: python3 design/logos/make_logo_svgs.py   (needs: pip install fonttools brotli)"""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

font = TTFont('assets/fonts/montserrat-latin-600-normal.woff2')
gs, cmap, upm = font.getGlyphSet(), font.getBestCmap(), font['head'].unitsPerEm
SIZE, TRACK = 54, 0.16            # same as design/sogilex-logo-badge.html
s = SIZE / upm
cap = font['OS/2'].sCapHeight * s
pen = SVGPathPen(gs)
x = 0.0
for ch in 'SOGILEX':
    g = cmap[ord(ch)]
    gs[g].draw(TransformPen(pen, (s, 0, 0, -s, x, cap)))
    x += gs[g].width * s + SIZE * TRACK
word_w = x - SIZE * TRACK
MW, MH, GAP = 104, 86, 22          # mark size and gap from the badge
H = MH
word_y = (H - cap) / 2
grad = ('<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D91E8C"/>'
        '<stop offset=".55" stop-color="#F2496B"/><stop offset="1" stop-color="#FF9A4D"/></linearGradient>')
mark = ('<g transform="scale(%g)"><rect x="0" y="50" width="64" height="52" rx="11" fill="url(#g)"/>'
        '<rect x="60" y="0" width="64" height="52" rx="11" fill="url(#g)"/></g>') % (MW / 124)

def svg(name, color, bg=None, px=0, py=0):
    W = MW + GAP + word_w
    box = f'<rect x="{-px}" y="{-py}" width="{W + 2*px:.2f}" height="{H + 2*py}" rx="28" fill="{bg}"/>' if bg else ''
    out = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-px} {-py} {W + 2*px:.2f} {H + 2*py}">'
           f'<defs>{grad}</defs>{box}{mark}'
           f'<path transform="translate({MW + GAP},{word_y:.2f})" fill="{color}" d="{pen.getCommands()}"/></svg>\n')
    open(f'design/logos/{name}.svg', 'w').write(out)

svg('sogilex-logo-for-light-backgrounds', '#120A18')
svg('sogilex-logo-for-dark-backgrounds', '#F7EFF3')
svg('sogilex-logo-badge', '#F7EFF3', bg='#120A18', px=44, py=34)
