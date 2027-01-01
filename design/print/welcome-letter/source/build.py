"""python3 build.py: puts the fonts and the QR code inside one file, so the letter maker works offline by double-clicking it."""
import base64,pathlib
h=pathlib.Path(__file__).parent;f=h/'../../../../assets/fonts'
b=lambda n:base64.b64encode((f/n).read_bytes()).decode()
css=''.join(f'@font-face{{font-family:{a};font-weight:{w};src:url(data:font/woff2;base64,{b(n)})}}' for a,w,n in (('U',600,'unbounded-latin-600-normal.woff2'),('M',600,'montserrat-latin-600-normal.woff2'),('I',400,'inter-latin-400-normal.woff2'),('I',600,'inter-latin-600-normal.woff2')))
s=(h/'template.html').read_text().replace('/*FONTS*/',css).replace('/*QRSVG*/',(h/'../../menu-rescue/source/qr-sample.svg').read_text())
(h/'../welcome-letter-maker.html').write_text(s)
