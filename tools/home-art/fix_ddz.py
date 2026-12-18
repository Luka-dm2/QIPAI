import sys, os; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); os.chdir(HERE); os.makedirs('t', exist_ok=True)
import cv2, numpy as np, json
from geom import *; from surf import *
img = cv2.imread('old_ddz.png').astype(np.float32)
q = json.load(open('quads_ddz.json'))
F = np.float64(q['front'])
P = dict(midw=279.0, grad=1.0)
if len(sys.argv) > 1: P.update(json.loads(sys.argv[1]))
ratioF = (np.linalg.norm(F[3] - F[0]) + np.linalg.norm(F[2] - F[1])) / (np.linalg.norm(F[1] - F[0]) + np.linalg.norm(F[2] - F[3]))
mt_p, mt_d = np.float64(q['mid_top'][0]), np.float64(q['mid_top'][1]); ml_p, ml_d = np.float64(q['mid_left'][0]), np.float64(q['mid_left'][1])
MTL = inter((mt_p, mt_d), (ml_p, ml_d)); MW = P['midw']; MH = MW * ratioF
M = np.array([MTL, MTL + mt_d * MW, MTL + mt_d * MW + ml_d * MH, MTL + ml_d * MH])
print('front', np.round(F, 1).tolist(), 'ratio', ratioF); print('mid', np.round(M, 1).tolist())
CW = 520; CH = int(round(CW * ratioF))
HF = H_from([(0, 0), (CW, 0), (CW, CH), (0, CH)], F); HM = H_from([(0, 0), (CW, 0), (CW, CH), (0, CH)], M)
RAD = 20.0 / 305 * CW
sh = img.shape
mF = poly_mask(sh, rrect_poly(HF, CW, CH, RAD, inset=1.0))
mFin = poly_mask(sh, rrect_poly(HF, CW, CH, RAD, inset=9)) > 0.99
mFout = poly_mask(sh, rrect_poly(HF, CW, CH, RAD, inset=-5))
mM = poly_mask(sh, rrect_poly(HM, CW, CH, RAD, inset=1.0))
mMin = poly_mask(sh, rrect_poly(HM, CW, CH, RAD, inset=9)) > 0.99
hsv = cv2.cvtColor(img.astype(np.uint8), cv2.COLOR_BGR2HSV).astype(np.float32); sat = hsv[..., 1] / 255.0
L = lum(img)
def face_ratio(ink_png, top, bottom):
    ink = cv2.imread(ink_png, cv2.IMREAD_UNCHANGED).astype(np.float32) / 255.0      # BGRA 520x720
    card = np.ones((CH, CW, 3), np.float32)
    t = np.clip((np.arange(CH) / float(CH) - 0.45) / 0.55, 0, 1)[:, None, None]
    bot = np.float32(bottom[::-1]) / 255.0
    card = card * (1 - t * P['grad']) + bot * t * P['grad']
    off = (CH - ink.shape[0]) // 2
    a = ink[..., 3:4]
    card[off:off + ink.shape[0]] = card[off:off + ink.shape[0]] * (1 - a) + ink[..., :3] * a
    return card
def holes(m):
    cnts, _ = cv2.findContours(m.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    o = np.zeros(m.shape, np.uint8); cv2.drawContours(o, cnts, -1, 1, -1); return o > 0
# ---------------- front card: big joker ----------------
S0 = polyfit2d(img, mFin & (L > 205) & (sat < 0.10), 3)
inkF = mFin & ((L < 0.93 * lum(S0)) | (sat > 0.16))
inkF = holes(cv2.morphologyEx(inkF.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)))
out, fillF, softF = clean(img, mFin, inkF, deg=3, grow=6, feather=2.0)
inF = cv2.GaussianBlur((poly_mask(sh, rrect_poly(HF, CW, CH, RAD, inset=4)) > 0.99).astype(np.float32), (0, 0), 1.0)[..., None]
out = img + (out - img) * inF
big = face_ratio('ink_big.png', None, (255, 235, 203))
rF = warp_sup(big, HF, (sh[1], sh[0]))
out = out * (1 - mF[..., None] * (1 - rF))
# ---------------- middle card: small joker ----------------
hue = hsv[..., 0] * 2; val = hsv[..., 2] / 255.0
colour = (sat > 0.28) & (val > 0.33) & ((hue < 70) | (hue > 330))      # gold and the red backdrop
colour = cv2.dilate(cv2.morphologyEx(colour.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)), np.ones((3, 3), np.uint8)) > 0
mF0 = poly_mask(sh, rrect_poly(HF, CW, CH, RAD, inset=-0.8))
cardM = (mM > 0.5) & (mF0 < 0.5) & ~colour
cardM = cv2.morphologyEx(cardM.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)) > 0
n, lab, st, cen = cv2.connectedComponentsWithStats(cardM.astype(np.uint8)); k = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA])); cardM = holes(lab == k)
regM = cardM & mMin & (cv2.erode(cardM.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0)
S1 = polyfit2d(img, regM & (L > 195), 3)
inkM = regM & (L < 0.88 * lum(S1))
inkM = holes(cv2.morphologyEx(inkM.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)))
# shading that the front card throws on this one: a profile over the distance to the front card
dF = cv2.distanceTransform((mF0 < 0.5).astype(np.uint8), cv2.DIST_L2, 5)
kk = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13)); inkd = cv2.dilate(inkM.astype(np.uint8), kk) > 0
valid = regM & ~inkd
Sfar = polyfit2d(img, valid & (dF > 30), 3)
prof = np.ones(41, np.float32)
for d in range(0, 41):
    m = valid & (np.abs(dF - d) < 1.0)
    if m.sum() > 20: prof[d] = np.median(lum(img)[m] / lum(Sfar)[m])
prof = np.minimum.accumulate(prof[::-1])[::-1]; prof = np.clip(prof, 0, 1); prof[36:] = 1
print('shade profile near the front card', np.round(prof[:36:4], 3).tolist())
shade = np.interp(dF, np.arange(41), prof).astype(np.float32)
model = Sfar * shade[..., None]
prev = out.copy()
out, fillM, _ = clean(out, regM, inkM, deg=3, grow=6, feather=2.0, model=model)
inM = cv2.GaussianBlur((cardM & (poly_mask(sh, rrect_poly(HM, CW, CH, RAD, inset=3)) > 0.99) & (mF0 < 0.5)).astype(np.float32), (0, 0), 0.7)[..., None] * (1 - poly_mask(sh, rrect_poly(HF, CW, CH, RAD, inset=0.3)))[..., None]
out = prev + (out - prev) * inM
# old ink caught in the anti-aliased rim of the front card
dIn = cv2.distanceTransform((mF0 >= 0.5).astype(np.uint8), cv2.DIST_L2, 5)
rim = (mF0 >= 0.5) & (dIn < 4.0) & (mM > 0.5) & (lum(out) < 0.80 * lum(model)) & ~colour
rim = cv2.dilate(rim.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32)
rim = cv2.GaussianBlur(rim, (0, 0), 0.7)[..., None] * (dIn < 5.0)[..., None]
print('rim pixels repaired', int((rim > 0.5).sum()))
out = out * (1 - rim) + model * rim
small = face_ratio('ink_small.png', None, (227, 234, 243))
rM = warp_sup(small, HM, (sh[1], sh[0]))
soft_card = cv2.GaussianBlur(cv2.dilate(cardM.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), 0.8)
visM = mM * (1 - np.clip(mFout * 1.0, 0, 1)) * soft_card
visM = np.minimum(visM, mM * (1 - poly_mask(sh, rrect_poly(HF, CW, CH, RAD, inset=-0.5))) )
out = out * (1 - visM[..., None] * (1 - rM))
# the floor still mirrors the old corner lettering: smooth that ghost away
Yg, Xg = np.mgrid[0:sh[0], 0:sh[1]]
edge_y = 549.7 + (Xg - 501.1) * 0.2309
wnd = (Xg > 725) & (Xg < 845) & (Yg > edge_y + 9) & (Yg < 725)
gh = (Xg > 764) & (Xg < 804) & (Yg > edge_y + 11) & (Yg < 706)
out, _, _ = clean(out, wnd, gh, deg=3, grow=3, feather=3.0)
o8 = np.clip(out, 0, 255).astype(np.uint8)
cv2.imwrite('new_ddz.png', o8)
rf = np.hstack([img[600:760, 480:860], out[600:760, 480:860]]); rf = np.clip((rf - rf.mean((0, 1))) * 3 + 128, 0, 255).astype(np.uint8); cv2.imwrite('t/c_ddz_refl.png', cv2.resize(rf, None, fx=1.6, fy=1.6))
a = img.astype(np.uint8)[60:640, 250:930]; b = o8[60:640, 250:930]
cv2.imwrite('t/c_ddz.png', np.hstack([a, b]))
cv2.imwrite('t/c_ddz_b.png', cv2.resize(b, None, fx=1.5, fy=1.5, interpolation=cv2.INTER_CUBIC))
cv2.imwrite('t/c_ddz_c.png', cv2.resize(np.hstack([img.astype(np.uint8)[480:640, 700:860], o8[480:640, 700:860]]), None, fx=3, fy=3, interpolation=cv2.INTER_CUBIC))
cv2.imwrite('t/c_ddz_d.png', cv2.resize(o8[90:560, 390:660], None, fx=2.2, fy=2.2, interpolation=cv2.INTER_CUBIC))
