"""Convert baked Rock PNGs (alpha) to WebP q90 with alpha and delete the PNGs. Usage: python3 -I tools/png2webp.py public/bake"""
import sys, os, glob
from PIL import Image
d = sys.argv[1]
for f in glob.glob(os.path.join(d, '*.png')):
    if os.path.basename(f) == 'grain.png':
        continue
    Image.open(f).save(f[:-4] + '.webp', 'WEBP', quality=90, method=4)
    os.remove(f)
