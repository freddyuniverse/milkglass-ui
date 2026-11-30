#!/bin/bash
# usage: qa-tools/run.sh <round-prefix>
set -e
cd /workspace/soft-glass-ui/site && npx vite build > /tmp/vb.log 2>&1 || { tail -20 /tmp/vb.log; exit 1; }
cd ../qa-tools
R=${1:-r}
node shot.mjs http://127.0.0.1:4173/ ../qa/${R}_desk_light.png 1440 900 1 1 light &
node shot.mjs http://127.0.0.1:4173/ ../qa/${R}_desk_dark.png 1440 900 1 1 dark &
node shot.mjs http://127.0.0.1:4173/ ../qa/${R}_mob_light.png 390 844 3 1 light &
node shot.mjs http://127.0.0.1:4173/ ../qa/${R}_mob_dark.png 390 844 3 1 dark &
wait
python3 - "$R" <<'PY'
import sys
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
R=sys.argv[1]
for n in ['desk_light','desk_dark','mob_light','mob_dark']:
    im=Image.open(f'../qa/{R}_{n}.png'); w,h=im.size
    seg = 1800 if n.startswith('desk') else 844*3*2
    k=0
    for y in range(0,h,seg):
        c=im.crop((0,y,w,min(h,y+seg)))
        tw = 1200 if n.startswith('desk') else 600
        c=c.resize((tw, int(c.height*tw/w)))
        c.save(f'../qa/{R}_{n}_p{k}.png'); k+=1
    print(n, im.size, k)
PY
