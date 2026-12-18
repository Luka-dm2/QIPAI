import sys, os; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); os.chdir(HERE); os.makedirs('t', exist_ok=True)
import cv2, numpy as np, json
from geom import *; from surf import *
img = cv2.imread('old_dle.png').astype(np.float32)
q = json.load(open('quads_dle.json'))
F = np.float64(q['front'])
btl = np.float64(q['btl']); bbl = np.float64(q['bbl']); WB = 333.0
B = np.array([btl, btl + np.float64(q['b_top']) * WB, bbl + np.float64(q['b_bot']) * WB, bbl])
def card_H(Q, W=300.0):
    hh = W * (np.linalg.norm(Q[3] - Q[0]) + np.linalg.norm(Q[2] - Q[1])) / (np.linalg.norm(Q[1] - Q[0]) + np.linalg.norm(Q[2] - Q[3]))
    return H_from([(0, 0), (W, 0), (W, hh), (0, hh)], Q), W, hh
HF, WF, HHF = card_H(F); HB, WBc, HHB = card_H(B)
RAD = 20.0
mF = poly_mask(img.shape, rrect_poly(HF, WF, HHF, RAD, inset=0.5))
mFin = poly_mask(img.shape, rrect_poly(HF, WF, HHF, RAD, inset=5)) > 0.99
mFout = poly_mask(img.shape, rrect_poly(HF, WF, HHF, RAD, inset=-2.5))
mB = poly_mask(img.shape, rrect_poly(HB, WBc, HHB, RAD, inset=0.5))
mBin = (poly_mask(img.shape, rrect_poly(HB, WBc, HHB, RAD, inset=5)) > 0.99) & (mFout < 0.01)
L = lum(img)
def box(x0, y0, x1, y1):
    m = np.zeros(img.shape[:2], bool); m[y0:y1, x0:x1] = True; return m
# ---------- spade 2 ----------
S0 = polyfit2d(img, mFin & (L > 200), 3)
dark = (L < 0.86 * lum(S0)) & mFin
big = dark & box(540, 285, 745, 480)
n, lab, st, cen = cv2.connectedComponentsWithStats(big.astype(np.uint8))
k = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA])); big = lab == k
x, y, w, h = st[k, :4]; C0 = np.array([x + w / 2.0, y + h / 2.0]); print('big spade bbox', x, y, w, h, 'centre', C0)
out, fill, soft = clean(img, mFin, big, deg=3, grow=5)
ratio = np.clip(img / np.maximum(fill, 1), 0, 1.15)
win = cv2.GaussianBlur(cv2.dilate(big.astype(np.uint8), np.ones((15, 15), np.uint8)).astype(np.float32), (0, 0), 2.5)
reff = 1 + win[..., None] * (ratio - 1)
cc = cv2.perspectiveTransform(np.float32([[[WF / 2, HHF * 0.25]], [[WF / 2, HHF * 0.75]], [[WF / 2, HHF / 2]]]), HF)[:, 0]
Pt, Pb, Pc = cc[0], cc[1], cc[2]; print('card centre', Pc, 'pips', Pt, Pb)
s = float(sys.argv[1]) if len(sys.argv) > 1 else 0.56
def stamp(dst, R, C, P, sc, rot180=False, vis=None):
    k_ = -sc if rot180 else sc
    M = np.float32([[k_, 0, P[0] - k_ * C[0]], [0, k_, P[1] - k_ * C[1]]])
    ss = 3; M3 = M.copy(); M3 *= ss
    big_ = cv2.warpAffine(R, M3, (dst.shape[1] * ss, dst.shape[0] * ss), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT, borderValue=(1, 1, 1))
    r = cv2.resize(big_, (dst.shape[1], dst.shape[0]), interpolation=cv2.INTER_AREA)
    r = np.clip(r, 0, 1.15)
    if vis is not None: r = 1 + vis[..., None] * (r - 1)
    return dst * r
out = stamp(out, reff, C0, Pt, s)
out = stamp(out, reff, C0, Pb, s, rot180=True)
# ---------- diamond 3 ----------
red = (img[..., 2] - img[..., 1] > 60) & mBin
d2 = red & box(365, 305, 460, 425); d1 = red & box(395, 185, 505, 300)
c1 = np.array([np.nonzero(d1)[1].mean(), np.nonzero(d1)[0].mean()]); print('diamond1 centroid', c1, 'diamond2', np.nonzero(d2)[1].mean(), np.nonzero(d2)[0].mean())
_, fill12, _ = clean(img, mBin, d1 | d2, deg=3, grow=5)
ratio1 = np.clip(img / np.maximum(fill12, 1), 0, 1.15)
win1 = cv2.GaussianBlur(cv2.dilate(d1.astype(np.uint8), np.ones((13, 13), np.uint8)).astype(np.float32), (0, 0), 2.2)
reff1 = 1 + win1[..., None] * (ratio1 - 1)
out, _, _ = clean(out, mBin, d2, deg=3, grow=5, model=None)
col = cv2.perspectiveTransform(np.float32([[[WBc / 2, HHB * t]] for t in (0.25, 0.5, 0.75)]), HB)[:, 0]
print('back column', col)
t1 = ((c1 - col[0]) @ (col[2] - col[0])) / np.linalg.norm(col[2] - col[0]) ** 2
print('existing first diamond sits at', 0.25 + 0.5 * t1, 'of the height; off-axis', float((col[2]-col[0])[0]*(c1-col[0])[1]-(col[2]-col[0])[1]*(c1-col[0])[0]) / np.linalg.norm(col[2] - col[0]))
visB = mB * (1 - mFout)
step = col[1] - col[0]
out = stamp(out, reff1, c1, c1 + step, 1.0, vis=visB)
out = stamp(out, reff1, c1, c1 + 2 * step, 1.0, vis=visB)
out = np.clip(out, 0, 255).astype(np.uint8)
cv2.imwrite('new_dle.png', out)
cv2.imwrite('t/c_dle.png', np.hstack([img[70:660, 240:860].astype(np.uint8), out[70:660, 240:860]]))
print('changed px', int((np.abs(out.astype(int) - img.astype(int)).max(-1) > 2).sum()))
