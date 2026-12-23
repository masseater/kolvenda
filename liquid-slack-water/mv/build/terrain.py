import numpy as np, json, base64, gzip, sys
from scipy.interpolate import CubicSpline
from scipy.ndimage import gaussian_filter, zoom, map_coordinates
from scipy.sparse import coo_matrix, csr_matrix
from scipy.sparse.linalg import spsolve
from scipy.sparse.csgraph import dijkstra
from scipy.spatial import cKDTree
W, H, NX, NY = 96.0, 48.0, 2048, 1024
rng = np.random.default_rng(174)
xs = (np.arange(NX) + .5) * W / NX
ys = (np.arange(NY) + .5) * H / NY
X, Y = np.meshgrid(xs, ys)
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

def fbm(cell, oct=4, seed=0, gain=.5):
    r = np.random.default_rng(seed)
    out = np.zeros((NY, NX)); a = 1; s = 0
    for o in range(oct):
        c = cell / 2 ** o
        gx, gy = int(W / c) + 4, int(H / c) + 4
        g = r.standard_normal((gy, gx))
        out += a * map_coordinates(g, [Y / c + 1, X / c + 1], order=3, mode='nearest')
        s += a * a; a *= gain
    return out / np.sqrt(s) / .75

def curve(pts, n):
    p = np.array(pts, float)
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T) ** .7)]
    f = CubicSpline(d, p)
    q = f(np.linspace(0, d[-1], 6000))
    l = np.r_[0, np.cumsum(np.hypot(*np.diff(q, axis=0).T))]
    u = np.linspace(0, l[-1], n)
    return np.c_[np.interp(u, l, q[:, 0]), np.interp(u, l, q[:, 1])], l[-1]

chan, CL = curve([(101, 29), (94, 26.5), (88, 24.2), (81, 21.5), (74, 23), (67, 29), (59, 32), (51, 27.5), (44, 19.5), (36, 18), (29, 23.5), (21, 28), (11, 27), (-3, 25)], 1200)
boat, BL = curve([(89.5, 24.6), (87, 23.8), (81, 21.5), (74, 23), (67, 29), (59, 32), (51, 27.5), (44, 19.5), (36, 18), (29.5, 22), (24, 23.2), (19.4, 20.6), (14.2, 16.4)], 1200)

def proj(curve_, L, wx, wy):
    t = cKDTree(curve_)
    d, i = t.query(np.c_[(X + wx).ravel(), (Y + wy).ravel()])
    i = i.reshape(X.shape); d = d.reshape(X.shape)
    tg = np.gradient(curve_, axis=0); tg /= np.linalg.norm(tg, axis=1)[:, None]
    dx, dy = X + wx - curve_[i, 0], Y + wy - curve_[i, 1]
    sg = np.sign(tg[i, 0] * dy - tg[i, 1] * dx)
    return i / (len(curve_) - 1) * L, d * sg, d

wx, wy = fbm(7, 3, 1) * .55, fbm(7, 3, 2) * .55
s, n, d = proj(chan, CL, wx, wy)
cx = np.interp(s, np.linspace(0, CL, 1200), chan[:, 0])
K = lambda pts: np.interp(cx, [p[0] for p in pts][::-1], [p[1] for p in pts][::-1])
w = K([(96, 1.1), (90, 2.0), (86, 1.9), (81, 1.15), (74, 1.7), (64, 2.1), (52, 2.6), (42, 2.9), (34, 3.0), (26, 4.5), (10, 9)])
F = K([(96, 1.7), (91, 2.5), (87, 2.4), (82.5, 1.7), (80, 2.6), (74, 7.5), (62, 11.5), (54, 10.5), (46, 8.5), (38, 7), (33, 4.6), (29, 6), (20, 30), (10, 60)])
D = K([(96, -3.6), (89, -4.6), (81, -5.6), (70, -5.2), (56, -6.4), (44, -7.4), (34, -8.6), (22, -8.8), (8, -9.6)])
n1, n2, n3 = fbm(9, 4, 5), fbm(3.2, 4, 6), fbm(16, 3, 7)
F = F * np.clip(1 + .22 * n1, .55, 1.6)
t = d / w
bed = D + (-2.7 - D) * sm(0, 1, t) ** 1.15
flat = -2.7 + 5.0 * np.clip((d - w) / np.maximum(F - w, .4), 0, 1) ** 1.25 + .42 * n2 * sm(0, 1.2, d - w) * sm(0, 1.5, F - d)
land = 2.3 + 1.32 * np.maximum(d - F, 0) ** .74 * (1 + .55 * n3) + (1.7 * n1 + .8 * n2) * sm(0, 5, d - F)
h = np.where(d < w, bed, np.where(d < F, flat, land))
coast = 26 + 2.2 * n3 + 1.5 * np.sin(Y * .33 + .6) + 4.5 * np.exp(-((Y - 12) / 6.0) ** 2) + 3 * np.exp(-((Y - 40) / 6) ** 2)
sea = -3.4 - .20 * (coast - X) + .5 * n1
ang = np.arctan2(-1.0, -5.0)
def ridge(cx_, cy_, L_, W_, a, top):
    u = (X + wx * 1.4 - cx_) * np.cos(a) + (Y + wy * 1.4 - cy_) * np.sin(a)
    v = -(X + wx * 1.4 - cx_) * np.sin(a) + (Y + wy * 1.4 - cy_) * np.cos(a) + .035 * u * u / max(L_, 1) * 2
    return top * np.exp(-(np.abs(u / L_) ** 2.4)) * np.exp(-(np.abs(v / W_) ** 2.0))
sea += ridge(10.8, 14.4, 7.5, 3.7, .22, 6.7) + ridge(7, 33.5, 9, 2.4, -.12, 4.6) + ridge(16, 38, 6, 1.6, .1, 4.4) + ridge(3, 21, 4, 1.4, .05, 3.5) + ridge(20, 7, 5, 1.5, .3, 4.4)
m = sm(-3.5, 1.5, X - coast)
low = np.minimum(h, 40)
seafl = np.where(d < w, np.minimum(sea, bed), sea * sm(0, 3, d - w) + np.minimum(sea, bed + 2) * (1 - sm(0, 3, d - w)))
h = seafl * (1 - m) + low * m
def isl(cx_, cy_, r, top, e=1., a=0.):
    dx, dy = X + wx * .9 - cx_, Y + wy * .9 - cy_
    u, v = dx * np.cos(a) + dy * np.sin(a), (-dx * np.sin(a) + dy * np.cos(a)) * e
    q = np.hypot(u, v) / r
    return (top + 3.2) * np.clip(1 - q ** 1.55, 0, 1) - 3.2, q
for a in [(52.2, 20.4, 2.7, 8.5, 1.25, .8), (44.6, 25.2, 1.9, 4.8, 1.2, .5), (56.6, 24.6, 1.4, 3.6, 1.4, 1.1), (39.6, 24.0, 1.5, 4.2, 1.1, .2), (60.5, 27.0, 1.2, 2.6, 1.7, .6), (18.5, 33.5, 1.3, 3.8, 1.2, .3)]:
    v, q = isl(*a)
    h = np.where(q < 1, np.maximum(h, v), h)
u, q = isl(31.2, 14.6, 4.6, 12.5, 1.3, 1.9)
h = np.where(q < 1, np.maximum(h, u), h)

hub = (90.2, 26.6)
quay = (np.abs((X - 90.0) * np.cos(-.28) + (Y - 27.6) * np.sin(-.28)) < 3.4) & (np.abs(-(X - 90.0) * np.sin(-.28) + (Y - 27.6) * np.cos(-.28)) < 1.25)
qs = gaussian_filter(quay.astype(float), 1.6)
h = h * (1 - qs) + 3.75 * qs

C = 4
hc = h[::C, ::C]; ny, nx = hc.shape
idx = np.arange(ny * nx).reshape(ny, nx)
cost = np.exp(.9 * gaussian_filter(rng.standard_normal((ny, nx)), 1.6) / .18 * .55)
cost *= np.where(hc < -2.4, .25, np.where(hc < 2.6, 1, 12))
E = []
for dy, dx, l in [(0, 1, 1), (1, 0, 1), (1, 1, 1.41), (1, -1, 1.41)]:
    a = idx[:ny - dy, max(0, -dx):nx - max(0, dx)]; b = idx[dy:, max(0, dx):nx - max(0, -dx)]
    a, b = a.ravel(), b.ravel(); c = (cost.ravel()[a] + cost.ravel()[b]) * .5 * l
    E.append((a, b, c))
a, b, c = (np.concatenate(v) for v in zip(*E))
G = csr_matrix((c, (a, b)), (nx * ny, nx * ny))
src = np.flatnonzero(hc.ravel() < -3.0)
dist, pred, _ = dijkstra(G, directed=False, indices=src, min_only=True, return_predecessors=True)
acc = (hc.ravel() < 3.2).astype(float)
for k in np.argsort(-dist):
    if pred[k] >= 0: acc[pred[k]] += acc[k]
acc = acc.reshape(ny, nx)
xc = xs[::C]; XC, YC = np.meshgrid(xc, ys[::C])
marsh = sm(27, 34, XC) * (1 - sm(80, 84, XC)) + .35 * (1 - sm(20, 28, XC))
depth = np.where((hc > -3) & (hc < 2.9), np.clip((acc - 14) / 14, 0, 1) * .95 * (acc / 14) ** .24, 0) * marsh
dd = gaussian_filter(depth, .55) * 1.25 + .7 * gaussian_filter(depth, 1.6)
dd = zoom(dd, C, order=3)[:NY, :NX]
h = np.where(h < 3.1, np.maximum(h - np.clip(dd, 0, None), np.minimum(h, -3.35)), h)
h += .10 * fbm(1.3, 3, 9) * sm(-4, -2, h)
h = gaussian_filter(h, .8)
h = np.clip(h, -11.5, 15.5)

FX, FY = 512, 256
hf = gaussian_filter(h, 2)[2::4, 2::4]
dep = np.clip(hf * -1 + .6, 0, None) + .012
def solve(k, bc, val):
    n_ = FX * FY; id_ = np.arange(n_).reshape(FY, FX)
    I, J, V = [], [], []
    for a_, b_, ka, kb in [(id_[:, :-1], id_[:, 1:], k[:, :-1], k[:, 1:]), (id_[:-1], id_[1:], k[:-1], k[1:])]:
        c_ = 2 * ka * kb / (ka + kb)
        for p, q_ in [(a_, b_), (b_, a_)]:
            I += [p.ravel(), p.ravel()]; J += [p.ravel(), q_.ravel()]; V += [c_.ravel(), -c_.ravel()]
    A = coo_matrix((np.concatenate(V), (np.concatenate(I), np.concatenate(J))), (n_, n_)).tocsr()
    fix = np.flatnonzero(bc.ravel()); free = np.flatnonzero(~bc.ravel()); x = np.zeros(n_); x[fix] = val.ravel()[fix]
    x[free] = spsolve(A[free][:, free], -A[free][:, fix] @ x[fix])
    return x.reshape(FY, FX)
bc = np.zeros((FY, FX), bool); val = np.zeros((FY, FX))
bc[:, 0] = True; val[:, 0] = 1
rv = np.abs(np.arange(FY) - (np.interp(95.9, chan[::-1, 0], chan[::-1, 1]) / 48 * FY)) < 7
bc[rv, -1] = True; val[rv, -1] = 0
phi = solve(dep, bc, val)
bc[:] = False; val[:] = 0
yl = np.linspace(0, 1, FY); bc[:, 0] = True; val[:, 0] = np.cumsum(dep[:, 0]) / dep[:, 0].sum()
mid = np.interp(95.9, chan[::-1, 0], chan[::-1, 1]) / 48 * FY
bc[:, -1] = True; val[:, -1] = np.clip((np.arange(FY) - mid + 7) / 14, 0, 1)
bc[0] = True; val[0] = 0; bc[-1] = True; val[-1] = 1
psi = solve(1 / dep, bc, val)
g = np.hypot(*np.gradient(phi, W / FX))
wet = dep > .8
bins = np.linspace(0, 1, 400); wh = np.digitize(phi[wet], bins)
md = np.array([np.median(g[wet][wh == i]) if (wh == i).sum() > 3 else np.nan for i in range(401)])
ok = ~np.isnan(md); md = np.interp(np.arange(401), np.flatnonzero(ok), md[ok])
sig = np.interp(phi, bins, np.r_[0, np.cumsum(1 / np.maximum(gaussian_filter(md, 3)[1:400], 1e-4)) * (bins[1] - bins[0])])
X0, Y0 = X, Y
X, Y = np.meshgrid((np.arange(FX) + .5) * W / FX, (np.arange(FY) + .5) * H / FY)
bs, bn, _ = proj(boat, BL, 0, 0)
X, Y = X0, Y0

def pack(a, lo, hi, bits=16):
    q_ = np.round((np.clip(a, lo, hi) - lo) / (hi - lo) * (2 ** bits - 1)).astype(np.int64)
    dl = np.diff(q_, axis=1, prepend=0); dl = np.diff(dl, axis=0, prepend=0)
    z = ((dl + 32768) % 65536).astype(np.uint16)
    b_ = z.tobytes(); b_ = b_[1::2] + b_[::2]
    return dict(lo=lo, hi=hi, bits=bits, z=base64.b64encode(gzip.compress(b_, 9)).decode())
smax = float(sig.max())
out = dict(W=W, H=H, nx=NX, ny=NY, fx=FX, fy=FY, boatLen=float(BL), sig=smax,
           h=pack(h, -12, 16, 12), psi=pack(psi, 0, 1), sigma=pack(sig, 0, smax), bs=pack(bs, 0, float(BL), 12), bn=pack(np.clip(bn, -4, 4), -4, 4, 12),
           boat=[[round(float(v), 3) for v in p] for p in boat[::6]] + [[14.2, 16.4]], chan=[[round(float(v), 3) for v in p] for p in chan[::6]])
json.dump(out, open('/home/claude/smv/site/terrain.json', 'w'), separators=(',', ':'))
print({k: round(len(v['z']) / 1e6, 2) for k, v in out.items() if isinstance(v, dict)}, 'boatLen', BL, 'sig', smax)
print('bed at bank', h[int(16.4 / 48 * NY), int(14.2 / 96 * NX)])
from PIL import Image
cols = {}
def ink(k):
    ramp = [(-11.5, '1d5c80'), (-8, '2f7ea3'), (-5.5, '58a5c4'), (-4, '8cc6d8'), (-3, 'a9b98a'), (0, 'b9bf83'), (3, 'f0d385'), (6, 'f6dd9b'), (9, 'fae7b6'), (15, 'fff6de')]
    a_ = np.array([r[0] for r in ramp]); c_ = np.array([[int(r[1][i:i + 2], 16) for i in (0, 2, 4)] for r in ramp])
    return np.stack([np.interp(k, a_, c_[:, i]) for i in range(3)], -1)
q_ = np.floor(h); im = ink(q_)
sh = np.zeros_like(h)
for j in range(1, 9): sh = np.maximum(sh, np.clip((np.roll(np.roll(q_, j, 1), -j, 0) - q_) - j * .35, 0, 1))
im *= (1 - .35 * gaussian_filter(sh, .7))[..., None]
rows = (np.arange(40) / 40)
pm = np.kron(((np.floor(np.kron(psi, np.ones((4, 4))) * 60) % 2) * (h < 0)), np.ones((1, 1)))
im = im * (1 - .06 * pm[..., None])
for px, py in boat[::4]: im[int(py / H * NY) % NY, int(px / W * NX) % NX] = (168, 15, 116)
Image.fromarray(im[::-1].astype(np.uint8)).save('/home/claude/smv/terrain.png')
