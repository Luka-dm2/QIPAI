import cv2, numpy as np

def polyfit2d(img, valid, deg=3):
    """per-channel 2-D polynomial fitted to img[valid]; returns full-size prediction (float32)"""
    h, w = img.shape[:2]
    ys, xs = np.nonzero(valid)
    if len(xs) > 60000:
        idx = np.random.RandomState(1).choice(len(xs), 60000, replace=False); ys = ys[idx]; xs = xs[idx]
    cx, cy, sc = xs.mean(), ys.mean(), max(np.ptp(xs), np.ptp(ys)) / 2 + 1
    def basis(x, y):
        x = (x - cx) / sc; y = (y - cy) / sc
        return np.stack([x ** i * y ** j for i in range(deg + 1) for j in range(deg + 1 - i)], -1)
    A = basis(xs.astype(np.float64), ys.astype(np.float64))
    out = np.zeros(img.shape, np.float32)
    Y, X = np.mgrid[0:h, 0:w]
    B = basis(X.astype(np.float64), Y.astype(np.float64))
    for c in range(img.shape[2]):
        coef, *_ = np.linalg.lstsq(A, img[ys, xs, c].astype(np.float64), rcond=None)
        out[..., c] = (B @ coef).astype(np.float32)
    return out

def fill_residual(res, valid, sigmas=(40, 14, 5)):
    """smoothly extend res (HxWx3 float) from valid pixels into the rest (multi-scale normalised convolution)"""
    v = valid.astype(np.float32)
    acc = None
    for s in sigmas:
        num = cv2.GaussianBlur(res * v[..., None], (0, 0), s)
        den = cv2.GaussianBlur(v, (0, 0), s)
        est = num / np.maximum(den, 1e-6)[..., None]
        if acc is None: acc = est
        else:
            wgt = np.clip(den / 0.25, 0, 1)[..., None]
            acc = wgt * est + (1 - wgt) * acc
    return acc

def clean(img, region, ink, deg=3, grow=4, feather=1.6, model=None, grain=0.0, seed=7):
    """Remove `ink` (bool) from img (float32 0..255) inside `region` (bool: trusted face pixels incl. ink).
    Returns (cleaned image, surface model S, soft ink mask)."""
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * grow + 1, 2 * grow + 1))
    inkd = cv2.dilate(ink.astype(np.uint8), k) > 0
    valid = region & ~inkd
    S = polyfit2d(img, valid, deg) if model is None else model
    res = img - S
    fill = S + fill_residual(res, valid)
    soft = cv2.GaussianBlur(inkd.astype(np.float32), (0, 0), feather)
    soft = np.clip(soft * 1.6, 0, 1) * region.astype(np.float32) if False else np.clip(soft * 1.6, 0, 1)
    if grain > 0:
        hp = img - cv2.GaussianBlur(img, (0, 0), 1.2)
        sd = float(np.std(hp[valid].mean(-1))) if valid.sum() else 0.0
        if sd > 0.25 and grain > 0:
            rs = np.random.RandomState(seed)
            n = rs.normal(0, 1, img.shape[:2]).astype(np.float32)
            n = n - cv2.GaussianBlur(n, (0, 0), 1.2); n *= grain * sd / (n.std() + 1e-6)
            fill = fill + n[..., None]
    out = img * (1 - soft[..., None]) + fill * soft[..., None]
    return out, fill, soft

def warp_sup(src, H, size, ss=3, border=1.0):
    """warp src (float32, any channels) with homography H into (w,h), supersampled"""
    w, h = size
    S = np.diag([ss, ss, 1.0]) @ H
    out = cv2.warpPerspective(src, S, (w * ss, h * ss), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=border)
    return cv2.resize(out, (w, h), interpolation=cv2.INTER_AREA)

def lum(img):
    return img[..., 0] * 0.114 + img[..., 1] * 0.587 + img[..., 2] * 0.299   # BGR
