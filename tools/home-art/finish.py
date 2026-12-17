# art_<g>.png (525x558) -> demo assets: hb_<g>.webp (card background with the title-zone tint baked in, as the Figma card draws it)
# and hm_<g>.webp (336x336 square crop for the invite page)
from PIL import Image
import numpy as np, os, shutil
A='/home/claude/work/rs/assets'
TH={'ddz':((168,61,49),(138,47,38),1.0),'mj':((31,90,74),(25,70,57),.95),'dle':((39,92,149),(31,74,122),.95),'sss':((87,71,160),(70,58,130),.95)}
def lerp_stops(stops, t):
    for i in range(len(stops)-1):
        (p0,c0),(p1,c1)=stops[i],stops[i+1]
        if t<=p1: k=0 if p1==p0 else (t-p0)/(p1-p0); return [c0[j]+(c1[j]-c0[j])*k for j in range(4)]
    return list(stops[-1][1])
def over(img, layer):  # img: float RGB 0..255 (H,W,3); layer: (H,W,4) rgb 0..255 + alpha 0..1
    a=layer[...,3:4]; return img*(1-a)+layer[...,:3]*a
for g,(c,c2,a3) in TH.items():
    im=np.asarray(Image.open(f'out/art_{g}.png').convert('RGB')).astype(np.float64); H,W,_=im.shape; S=W/175
    # 标题区 · 同色柔化: y 99..186
    lay=np.zeros((H,W,4)); y0=int(round(99*S)); st=[(0,(*c,0)),(.17,(*c,.06)),(.46,(*c,.65)),(.715,(*c,a3)),(1,(*c2,1))]
    for y in range(y0,H): lay[y,:,:]=lerp_stops(st,(y-y0)/(H-y0))
    im=over(im,lay)
    # 底缘 · 暗部收光: whole card
    lay=np.zeros((H,W,4)); st=[(0,(9,6,21,0)),(.68,(9,6,21,0)),(1,(19,9,22,.09))]
    for y in range(H): lay[y,:,:]=lerp_stops(st,y/H)
    im=over(im,lay)
    # 底部压暗: y 90..186
    lay=np.zeros((H,W,4)); y0=int(round(90*S)); st=[(0,(0,0,0,0)),(1,(0,0,0,.32))]
    for y in range(y0,H): lay[y,:,:]=lerp_stops(st,(y-y0)/(H-y0))
    im=over(im,lay)
    out=Image.fromarray(np.clip(im+.5,0,255).astype(np.uint8))
    out.save(f'out/hb_{g}.webp',quality=90,method=6)
    art=Image.open(f'out/art_{g}.png').convert('RGB')
    sq=art.crop((4,0,521,517)).resize((336,336),Image.LANCZOS); sq.save(f'out/hm_{g}.webp',quality=88,method=6)
    art.save(f'out/art_{g}.webp',quality=90,method=6)
    print(g, os.path.getsize(f'out/hb_{g}.webp'), os.path.getsize(f'out/hm_{g}.webp'), os.path.getsize(f'out/art_{g}.webp'))
    if os.environ.get('INSTALL'):
        for k in ('hb','hm'): shutil.copy(f'out/{k}_{g}.webp', f'{A}/{k}_{g}.webp')
