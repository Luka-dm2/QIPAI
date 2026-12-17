#!/bin/bash
# renders the object layer (transparent, supersampled) and the composed art for each game: out/art_<g>.png (525x558)
cd /home/claude/work/art
for g in ${GAMES:-ddz mj dle sss}; do
  timeout 240 python3 shot.py "art.html?g=$g&pr=2" out/obj_$g.png 525 558 1 alpha 2>&1 | grep -o "errs.*" | grep -v "GPU stall\|404" | head -2
  timeout 120 python3 shot.py "compose.html?g=$g" out/art2x_$g.png 525 558 2 2>&1 | grep -o "errs.*" | grep -v "404\|\[\]" | head -2
done
python3 - <<'PY'
from PIL import Image
import os
gs=os.environ.get('GAMES','ddz mj dle sss').split()
for g in gs:
    im=Image.open(f'out/art2x_{g}.png').convert('RGB').crop((0,0,1050,1116)); im.resize((525,558),Image.LANCZOS).save(f'out/art_{g}.png')
ims=[Image.open(f'out/art_{g}.png') for g in ('ddz','mj','dle','sss') if os.path.exists(f'out/art_{g}.png')]
W=sum(i.width for i in ims)+10*(len(ims)-1); m=Image.new('RGB',(W,558),'#222'); x=0
for i in ims: m.paste(i,(x,0)); x+=i.width+10
m.resize((int(W*0.72),int(558*0.72)),Image.LANCZOS).save('/tmp/art_all.png')
PY
