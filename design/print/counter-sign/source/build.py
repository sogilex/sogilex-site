"""python3 build.py: puts the fonts and the QR library inside one file, so the sign maker works offline by double-clicking it."""
import base64,pathlib
h=pathlib.Path(__file__).parent;f=h/'../../../../assets/fonts'
b=lambda n:base64.b64encode((f/n).read_bytes()).decode()
css=''.join(f'@font-face{{font-family:{a};font-weight:{w};src:url(data:font/woff2;base64,{b(n)})}}' for a,w,n in (('U',600,'unbounded-latin-600-normal.woff2'),('I',400,'inter-latin-400-normal.woff2'),('I',600,'inter-latin-600-normal.woff2')))
s=(h/'template.html').read_text().replace('/*FONTS*/',css).replace('/*QR*/',(h/'qrcode.js').read_text().replace('</script','<\\/script'))
(h/'../counter-sign-maker.html').write_text(s)
