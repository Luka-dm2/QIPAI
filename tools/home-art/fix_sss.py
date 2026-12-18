import sys, os; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); os.chdir(HERE); os.makedirs('t', exist_ok=True)
import cv2, numpy as np, json
from geom import *; from surf import *
img = cv2.imread('old_sss.png').astype(np.float32); sh = img.shape
K = np.float64([(913.3, 358.6), (1008.55, 434.3), (853.1, 636.8), (755.4, 569.9)])
CW = 240.0; CH = CW * (263.8 + 255.3) / (121.7 + 118.4)
HK = H_from([(0, 0), (CW, 0), (CW, CH), (0, CH)], K)
RAD = 16.0 / 120 * CW
mK = poly_mask(sh, rrect_poly(HK, CW, CH, RAD, inset=2.0))
mKin = poly_mask(sh, rrect_poly(HK, CW, CH, RAD, inset=12)) > 0.99
red = (img[..., 2] - img[..., 1] > 45) & mKin
n, lab, st, cen = cv2.connectedComponentsWithStats(red.astype(np.uint8))
for i in range(1, n):
    if st[i, 4] > 30: print('ink', st[i].tolist(), np.round(cen[i], 1).tolist())
red = np.isin(lab, [i for i in range(1, n) if st[i, 4] > 30])
_, fill, _ = clean(img, mKin, red, deg=3, grow=5)
ratio = np.clip(img / np.maximum(fill, 1), 0, 1.15)
win = cv2.GaussianBlur(cv2.dilate(red.astype(np.uint8), np.ones((11, 11), np.uint8)).astype(np.float32), (0, 0), 2.0)
reff = 1 + win[..., None] * (ratio - 1)
R180 = np.float64([[-1, 0, CW], [0, -1, CH], [0, 0, 1]])
T = np.float64(HK) @ R180 @ np.linalg.inv(np.float64(HK))
r = warp_sup(reff, T, (sh[1], sh[0]))
r = np.clip(r, 0, 1.15)
out = img * (1 + mK[..., None] * (r - 1))
o8 = np.clip(out, 0, 255).astype(np.uint8)
cv2.imwrite('new_sss.png', o8)
cv2.imwrite('t/c_sss.png', cv2.resize(np.hstack([img.astype(np.uint8)[340:650, 740:1024], o8[340:650, 740:1024]]), None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC))
print('changed px', int((np.abs(o8.astype(int) - img.astype(int)).max(-1) > 2).sum()))
