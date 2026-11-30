"""Cut out 3D icons from white bg: rembg mask + preserved soft contact shadow, defringed, normalized framing."""
import sys, os, glob, numpy as np
from PIL import Image, ImageFilter
from rembg import remove, new_session
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
raw = os.path.join(root, 'icons/raw'); out = os.path.join(root, 'site/public/icons3d')
for d in ('1024','512'): os.makedirs(os.path.join(out,d), exist_ok=True)
sess = new_session(os.environ.get('MODEL','isnet-general-use'))
files = sorted(glob.glob(os.path.join(raw,'*.jpg')))
only = sys.argv[1:]
for f in files:
    name = os.path.splitext(os.path.basename(f))[0]
    if only and name not in only: continue
    im = Image.open(f).convert('RGB')
    m = remove(im, session=sess, only_mask=True)
    m = np.asarray(m).astype(np.float32)/255.
    # tighten mask slightly to kill halo, then soften 1px
    mi = Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
    m = np.asarray(mi).astype(np.float32)/255.
    rgb = np.asarray(im).astype(np.float32)/255.
    # estimate bg white level from corners
    c = np.concatenate([rgb[:40,:40].reshape(-1,3), rgb[:40,-40:].reshape(-1,3), rgb[-40:,:40].reshape(-1,3), rgb[-40:,-40:].reshape(-1,3)])
    bg = np.clip(np.percentile(c, 70, axis=0), 0.85, 1.0)
    L = (rgb @ np.array([.299,.587,.114]))/ (bg @ np.array([.299,.587,.114]))
    s = np.clip((1 - L) * 1.6, 0, 0.55)
    s[s < 0.025] = 0
    s = np.asarray(Image.fromarray((s*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))).astype(np.float32)/255.
    # decontaminate edge colours from white bg
    mm = np.clip(m, 1e-3, 1)[...,None]
    obj = np.clip((rgb - (1-mm)*bg) / mm, 0, 1)
    obj = np.where(m[...,None] > 0.02, obj, rgb)
    shadow_col = np.array([0.16, 0.15, 0.24])
    a = m + (1-m)*s
    col = (m[...,None]*obj + ((1-m)*s)[...,None]*shadow_col) / np.clip(a,1e-4,1)[...,None]
    rgba = np.dstack([col, a])
    # framing: bbox of object mask, centre in square, object max side = 78% of canvas
    ys, xs = np.where(m > 0.3)
    y0,y1,x0,x1 = ys.min(), ys.max(), xs.min(), xs.max()
    cy, cx = (y0+y1)/2, (x0+x1)/2; side = max(y1-y0, x1-x0)/0.78
    img = Image.fromarray((rgba*255).round().astype(np.uint8), 'RGBA')
    pad = int(side)
    big = Image.new('RGBA', (im.width+2*pad, im.height+2*pad), (0,0,0,0)); big.paste(img, (pad,pad))
    box = (int(cx-side/2)+pad, int(cy-side/2)+pad, int(cx+side/2)+pad, int(cy+side/2)+pad)
    sq = big.crop(box)
    for d in (1024,512):
        r = sq.resize((d,d), Image.LANCZOS)
        r.save(os.path.join(out,str(d),name+'.png'), optimize=True)
        r.save(os.path.join(out,str(d),name+'.webp'), quality=90, method=6)
    print('ok', name, flush=True)
