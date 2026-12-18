import cv2, numpy as np

def _bil(img, x, y):
    return cv2.remap(img, np.float32(x), np.float32(y), cv2.INTER_LINEAR)

def refine_line(gray, p0, p1, search=7, frac=(0.12, 0.88), n=60, smooth=1.2):
    """Refine the line p0-p1 to the strongest step edge nearby. Returns (point, unit direction)."""
    g = cv2.GaussianBlur(gray.astype(np.float32), (0, 0), smooth)
    p0 = np.float64(p0); p1 = np.float64(p1)
    d = p1 - p0; L = np.hypot(*d); u = d / L; nrm = np.array([-u[1], u[0]])
    ts = np.linspace(frac[0], frac[1], n)
    offs = np.arange(-search, search + 0.01, 0.25)
    pts = []
    for t in ts:
        c = p0 + d * t
        xs = c[0] + offs * nrm[0]; ys = c[1] + offs * nrm[1]
        prof = _bil(g, xs[None, :], ys[None, :])[0]
        gr = np.abs(np.gradient(prof))
        k = int(np.argmax(gr))
        if gr[k] < 0.6: continue
        # sub-sample peak
        pts.append((c + offs[k] * nrm, gr[k]))
    P = np.array([p for p, w in pts]); 
    if len(P) < 8: return p0, u, 0
    # robust line fit (iterated least squares with trimming)
    keep = np.ones(len(P), bool)
    for _ in range(4):
        vx, vy, x0, y0 = cv2.fitLine(np.float32(P[keep]), cv2.DIST_HUBER, 0, 0.01, 0.01).ravel()
        dist = np.abs((P[:, 0] - x0) * (-vy) + (P[:, 1] - y0) * vx)
        thr = max(0.6, 2.0 * np.median(dist[keep]))
        keep = dist < thr
        if keep.sum() < 8: break
    v = np.array([vx, vy], np.float64)
    if v @ u < 0: v = -v
    return np.array([x0, y0], np.float64), v, int(keep.sum())

def inter(l1, l2):
    (p, u), (q, v) = l1, l2
    A = np.array([[u[0], -v[0]], [u[1], -v[1]]]); b = q - p
    t = np.linalg.solve(A, b)
    return p + u * t[0]

def quad_from_edges(gray, top, right, bottom, left, **kw):
    """each edge = (p0, p1[, frac]) ; returns corners TL,TR,BR,BL and the per-edge support"""
    Ls = []; sup = []
    for e in (top, right, bottom, left):
        k = dict(kw)
        if len(e) > 2: k['frac'] = e[2]
        p, v, n = refine_line(gray, e[0], e[1], **k)
        Ls.append((p, v)); sup.append(n)
    T, R, B, Lf = Ls
    return np.array([inter(T, Lf), inter(T, R), inter(B, R), inter(B, Lf)]), sup, Ls

def H_from(src, dst):
    return cv2.getPerspectiveTransform(np.float32(src), np.float32(dst))

def poly_mask(shape, poly, aa=4):
    h, w = shape[:2]
    m = np.zeros((h * aa, w * aa), np.uint8)
    cv2.fillPoly(m, [np.int32(np.round(np.float64(poly) * aa))], 255)
    return cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32) / 255

def rrect_poly(H, W, Hh, r, n=12, inset=0.0):
    """rounded rectangle (card space W x Hh, radius r) mapped through homography H"""
    pts = []
    x0, y0, x1, y1 = inset, inset, W - inset, Hh - inset; r = max(0.0, r - inset)
    for cx, cy, a0 in ((x1 - r, y0 + r, -90), (x1 - r, y1 - r, 0), (x0 + r, y1 - r, 90), (x0 + r, y0 + r, 180)):
        for i in range(n + 1):
            a = np.deg2rad(a0 + 90 * i / n)
            pts.append((cx + r * np.cos(a), cy + r * np.sin(a)))
    p = cv2.perspectiveTransform(np.float32(pts)[None], np.float64(H))[0]
    return p
