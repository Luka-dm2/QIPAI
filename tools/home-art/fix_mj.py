import sys, os; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); os.chdir(HERE); os.makedirs('t', exist_ok=True)
import cv2, numpy as np, json
from geom import *; from surf import *
img = cv2.imread('old_mj.png').astype(np.float32); g8 = cv2.cvtColor(img.astype(np.uint8), cv2.COLOR_BGR2GRAY)
top = refine_line(g8, (690, 228), (850, 260), frac=(0.05, 0.95)); right = refine_line(g8, (866, 282), (830, 455), frac=(0.05, 0.95))
TR = inter(top[:2], right[:2]); u = top[1]; v = right[1]
if v[1] < 0: v = -v
print('top dir', u, 'right dir', v, 'TR', TR, 'sup', top[2], right[2], 'dot', float(u @ v))
W, Hh = 221.0, 283.0
TL = TR - u * W
print('TL', TL)
Y, X = np.mgrid[0:1024, 0:1024].astype(np.float32)
def face(s, t): return TL + u * s + v * t
# visible face window
dice = np.float32([(670, 522), (680, 510), (690, 498), (700, 490), (710, 482.4), (720, 476), (730, 471), (740, 466), (750, 462), (760, 458.6), (770, 456.6), (780, 456.4), (790, 458), (800, 461), (810, 464.4), (820, 468.4), (830, 473), (840, 479), (850, 488), (880, 520)])
dy = np.interp(X, dice[:, 0], dice[:, 1])
sx = (X - TL[0]) * u[0] + (Y - TL[1]) * u[1]; tx = (X - TL[0]) * v[0] + (Y - TL[1]) * v[1]
leftb = 688 - 0.195 * (Y - 300)
win = (X > leftb + 5) & (sx < W - 11) & (tx > 15) & (Y < dy - 1.0)
B, G, R = img[..., 0], img[..., 1], img[..., 2]
green = (G - R > 28) & (G - B > 18) & win
green = cv2.morphologyEx(green.astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
cnts, _ = cv2.findContours(green, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
cnts = [c for c in cnts if cv2.contourArea(c) > 800 and c[:, 0, 1].mean() < 470]
ink = np.zeros_like(green); cv2.drawContours(ink, cnts, -1, 1, -1); ink = ink > 0
n, lab, st, cen = cv2.connectedComponentsWithStats(ink.astype(np.uint8))
for i in range(1, n): print('stick', i, st[i].tolist(), np.round(cen[i], 1).tolist())
white = win & ~ink
out, fill, soft = clean(img, win, ink, deg=3, grow=6, feather=2.0)
keep = np.clip((Y - (dy - 2.0)) / 1.2, 0, 1) [..., None]          # never touch the dice
out = out * (1 - keep) + img * keep
# rebuild the dice edge where the old stick touched it: copy the edge profile of the clean stretches on both sides
Lm = lum(img); gy = np.gradient(cv2.GaussianBlur(Lm, (0, 0), 0.8), axis=0)
gmask = (img[..., 1] - img[..., 2] > 14)
ex, ey = [], []
for x in range(690, 776):
    d0 = float(np.interp(x, dice[:, 0], dice[:, 1])); y0, y1 = int(d0 - 8), int(d0 + 8)
    if gmask[y0 - 4:y1, x - 2:x + 3].any(): continue
    k_ = int(np.argmax(gy[y0:y1, x])); 
    if gy[y0 + k_, x] < 3: continue
    num = gy[y0 + k_ - 1:y0 + k_ + 2, x]; yy = np.arange(y0 + k_ - 1, y0 + k_ + 2)
    ex.append(x); ey.append(float((num * yy).sum() / num.sum()))
ex = np.array(ex); ey = np.array(ey); cf = np.polyfit(ex, ey, 3); efit = lambda x: np.polyval(cf, x)
bad = [x for x in range(690, 776) if x not in set(ex.tolist())]
print('dice edge: clean columns', len(ex), 'rebuilt columns', (min(bad), max(bad)) if bad else None, 'fit rms', float(np.sqrt(np.mean((efit(ex) - ey) ** 2))))
if bad:
    xa0, xa1 = min(bad) - 1, max(bad) + 1
    bs = np.arange(-8, 4.01, 0.5)
    def prof(cols):
        acc = []
        for x in cols:
            yy = (efit(x) + bs).astype(np.float32); xx = np.full_like(yy, x)
            acc.append(cv2.remap(img, xx[None], yy[None], cv2.INTER_LINEAR)[0])
        return np.median(np.array(acc), 0)
    PL = prof([x for x in ex if xa0 - 8 <= x < xa0]); PR = prof([x for x in ex if xa1 < x <= xa1 + 8])
    for x in range(xa0, xa1 + 1):
        t = (x - xa0) / float(xa1 - xa0); e = efit(x)
        for y in range(int(e - 9), int(e + 5)):
            b_ = y - e
            if b_ < -8 or b_ > 4: continue
            i = (b_ + 8) / 0.5; i0 = int(np.floor(i)); f = i - i0; i1 = min(i0 + 1, len(bs) - 1)
            val = ((1 - t) * (PL[i0] * (1 - f) + PL[i1] * f) + t * (PR[i0] * (1 - f) + PR[i1] * f))
            wb = np.clip((b_ + 8) / 2.5, 0, 1) * np.clip((4 - b_) / 1.5, 0, 1) * np.clip(min(x - xa0, xa1 - x) / 2.0 + 0.5, 0, 1)
            out[y, x] = out[y, x] * (1 - wb) + val * wb
cv2.imwrite('t/mj_clean.png', np.clip(out, 0, 255).astype(np.uint8)[200:560, 630:900])
ratio = np.clip(img / np.maximum(fill, 1), 0, 1.2)
# template = the short stick at the upper right (it touches the one below: cut at the neck)
k = min(range(1, n), key=lambda i: (cen[i][0] - 780) ** 2 + (cen[i][1] - 376) ** 2)
comp = lab == k
vp = np.array([-u[1], u[0]]);  vp = vp if vp[1] > 0 else -vp
pa = (X - 780) * vp[0] + (Y - 376) * vp[1]
prof = [(float(a_), int((comp & (np.abs(pa - a_) < 0.75)).sum())) for a_ in np.arange(-25, 25, 0.5)]
neck = min(prof, key=lambda z: z[1])[0]; print('neck at', neck, 'width', min(prof, key=lambda z: z[1])[1])
tm = comp & (pa < neck)
others = ink & ~tm
dt_me = cv2.distanceTransform((~tm).astype(np.uint8), cv2.DIST_L2, 5); dt_ot = cv2.distanceTransform((~others).astype(np.uint8), cv2.DIST_L2, 5)
w = np.clip((7.0 - dt_me) / 3.0, 0, 1) * (dt_me <= dt_ot + 0.5)
w = cv2.GaussianBlur(w.astype(np.float32), (0, 0), 0.8)
reff = 1 + w[..., None] * (ratio - 1)
ys, xs = np.nonzero(tm); pts = np.stack([xs, ys], 1).astype(np.float64); c0 = pts.mean(0)
ax = vp; bx = u
proj = (pts - c0) @ ax; perp = (pts - c0) @ bx
topa = proj.min()
wprof = [(a_, np.ptp(perp[np.abs(proj - a_) < 1.0]) if (np.abs(proj - a_) < 1.0).sum() > 3 else 99) for a_ in np.arange(topa + 14, topa + 40, 0.5)]
waist = min(wprof, key=lambda z: z[1]); print('top', topa, 'waist at', waist, 'half length', waist[0] - topa)
mid = c0 + ax * waist[0] + bx * (perp[np.abs(proj - waist[0]) < 1.5].max() + perp[np.abs(proj - waist[0]) < 1.5].min()) / 2
HALF = waist[0] - topa
# canonical (axis-aligned) copy of the upper half, mirrored to make the lower half
SSC = 4; A_ = np.arange(-44, 44, 1 / SSC); B_ = np.arange(-30, 30, 1 / SSC)
AA, BB = np.meshgrid(A_, B_, indexing='ij')
mx = (mid[0] + (-np.abs(AA)) * ax[0] + BB * bx[0]).astype(np.float32); my = (mid[1] + (-np.abs(AA)) * ax[1] + BB * bx[1]).astype(np.float32)
canon = cv2.remap(reff, mx, my, cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT, borderValue=(1, 1, 1))
edge = np.clip((44 - np.abs(AA)) / 4, 0, 1) * np.clip((30 - np.abs(BB)) / 4, 0, 1)
canon = 1 + edge[..., None] * (canon - 1)
cv2.imwrite('t/mj_canon.png', np.clip(canon * 235, 0, 255).astype(np.uint8))
v = vp
P = dict(c=(748, 368), dx=44, dy=40, sc=1.12)
if len(sys.argv) > 1: P.update(json.loads(sys.argv[1]))
ss = 3
def stamp(dst, Pn, sc):
    # canonical (a,b) -> image: Pn + sc*(a*ax + b*bx); canon pixel (row=a index, col=b index)
    k = sc / SSC
    M = np.float32([[bx[0] * k, ax[0] * k, Pn[0] + sc * (A_[0] * ax[0] + B_[0] * bx[0])],
                    [bx[1] * k, ax[1] * k, Pn[1] + sc * (A_[0] * ax[1] + B_[0] * bx[1])]]) * ss
    big = cv2.warpAffine(canon, M, (1024 * ss, 1024 * ss), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(1, 1, 1))
    r = np.clip(cv2.resize(big, (1024, 1024), interpolation=cv2.INTER_AREA), 0, 1.2)
    return dst * r
CEN = [np.float64(P['c']) + u * (i * P['dx']) + v * (j * P['dy']) for j in (-1, 1) for i in (-1, 0, 1)]
for Pn in CEN:
    out = stamp(out, Pn, P['sc'])
out8 = np.clip(out, 0, 255).astype(np.uint8)
cv2.imwrite('new_mj.png', out8)
a = img.astype(np.uint8)[200:560, 630:900]; b = out8[200:560, 630:900]
cv2.imwrite('t/c_mj.png', cv2.resize(np.hstack([a, b]), None, fx=2.2, fy=2.2, interpolation=cv2.INTER_CUBIC))
print('stick', 2 * HALF * P['sc'], 'long; lowest end y', [round(float((p + v * HALF * P['sc'])[1]), 1) for p in CEN[3:]], 'dice edge there', [round(float(np.interp((p + v * HALF * P['sc'])[0], dice[:, 0], dice[:, 1])), 1) for p in CEN[3:]])
print('centres', [np.round(p, 1).tolist() for p in CEN])
