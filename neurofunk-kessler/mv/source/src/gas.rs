use crate::util::*;
use glam::{Vec2, Vec3, vec2, vec3};
use rayon::prelude::*;

const G: f32 = 1.4;

pub struct Body {
    pub p: Vec2,
    pub v: Vec2,
    pub a: f32,
    pub w: f32,
    pub poly: Vec<Vec2>,
    pub r: f32,
    pub fixed: bool,
}
impl Body {
    pub fn new(p: Vec2, v: Vec2, poly: Vec<Vec2>) -> Body {
        let r = poly.iter().map(|q| q.length()).fold(0.0, f32::max);
        Body { p, v, a: 0.0, w: 0.0, poly, r, fixed: false }
    }
    pub fn disc(p: Vec2, v: Vec2, r: f32) -> Body {
        Body::new(p, v, (0..20).map(|i| Vec2::from_angle(i as f32 / 20.0 * 6.2832) * r).collect())
    }
    pub fn chunk(p: Vec2, v: Vec2, r: f32, rng: &mut Rng) -> Body {
        let k = 5 + (rng.u() * 4.0) as usize;
        let sq = rng.r(0.35, 1.0);
        let mut b = Body::new(p, v, (0..k).map(|i| Vec2::from_angle((i as f32 + rng.r(-0.3, 0.3)) / k as f32 * 6.2832) * r * rng.r(0.6, 1.1) * vec2(1.0, sq)).collect());
        b.a = rng.r(0.0, 6.28);
        b.w = rng.r(-1.0, 1.0) * 0.5 / r;
        b
    }
    pub fn rect(p: Vec2, h: Vec2) -> Body {
        let mut b = Body::new(p, Vec2::ZERO, vec![vec2(-h.x, -h.y), vec2(h.x, -h.y), vec2(h.x, h.y), vec2(-h.x, h.y)]);
        b.fixed = true;
        b
    }
}

pub struct Gas {
    pub w: usize,
    pub h: usize,
    pub q: [Vec<f32>; 4],
    t: [Vec<f32>; 4],
    pub mask: Vec<u16>,
    pub body: Vec<Body>,
    pub time: f32,
}

#[derive(Default)]
struct Row {
    r: Vec<f32>,
    u: Vec<f32>,
    v: Vec<f32>,
    p: Vec<f32>,
    l: [Vec<f32>; 4],
    e: [Vec<f32>; 4],
    f: [Vec<f32>; 4],
}

fn lim(a: f32, b: f32) -> f32 {
    let s = a * b;
    let k = 2.0 * s / (a + b + if a + b >= 0.0 { 1e-12 } else { -1e-12 });
    if s > 0.0 { k } else { 0.0 }
}

fn sweep(c: [&mut [f32]; 4], k: f32, w: &mut Row) {
    let n = c[0].len();
    let m = n + 4;
    for v in [&mut w.r, &mut w.u, &mut w.v, &mut w.p] {
        v.resize(m, 0.0);
    }
    for a in [&mut w.l, &mut w.e, &mut w.f] {
        for v in a.iter_mut() {
            v.resize(m, 0.0);
        }
    }
    {
        let (r, u, v, p) = (&mut w.r[2..n + 2], &mut w.u[2..n + 2], &mut w.v[2..n + 2], &mut w.p[2..n + 2]);
        for i in 0..n {
            let rr = c[0][i].max(0.02);
            let iu = c[1][i] / rr;
            let iv = c[2][i] / rr;
            r[i] = rr;
            u[i] = iu;
            v[i] = iv;
            p[i] = ((G - 1.0) * (c[3][i] - 0.5 * rr * (iu * iu + iv * iv))).max(0.01);
        }
    }
    for v in [&mut w.r, &mut w.u, &mut w.v, &mut w.p] {
        v[0] = v[2];
        v[1] = v[2];
        v[n + 2] = v[n + 1];
        v[n + 3] = v[n + 1];
    }
    {
        let (r, u, v, p) = (&w.r[..m], &w.u[..m], &w.v[..m], &w.p[..m]);
        let [l0, l1, l2, l3] = &mut w.l;
        let [e0, e1, e2, e3] = &mut w.e;
        let (l0, l1, l2, l3) = (&mut l0[..m], &mut l1[..m], &mut l2[..m], &mut l3[..m]);
        let (e0, e1, e2, e3) = (&mut e0[..m], &mut e1[..m], &mut e2[..m], &mut e3[..m]);
        for i in 1..m - 1 {
            let dr = lim(r[i] - r[i - 1], r[i + 1] - r[i]);
            let du = lim(u[i] - u[i - 1], u[i + 1] - u[i]);
            let dv = lim(v[i] - v[i - 1], v[i + 1] - v[i]);
            let dp = lim(p[i] - p[i - 1], p[i + 1] - p[i]);
            let h = 0.5 * k;
            let a = (r[i] - h * (u[i] * dr + r[i] * du)).max(0.02);
            let b = u[i] - h * (u[i] * du + dp / r[i]);
            let c = v[i] - h * u[i] * dv;
            let d = (p[i] - h * (G * p[i] * du + u[i] * dp)).max(0.01);
            l0[i] = (a + 0.5 * dr).max(0.02);
            l1[i] = b + 0.5 * du;
            l2[i] = c + 0.5 * dv;
            l3[i] = (d + 0.5 * dp).max(0.01);
            e0[i] = (a - 0.5 * dr).max(0.02);
            e1[i] = b - 0.5 * du;
            e2[i] = c - 0.5 * dv;
            e3[i] = (d - 0.5 * dp).max(0.01);
        }
    }
    {
        let n1 = n + 1;
        let s = |v: &Vec<f32>, o: usize| -> *const f32 { v[o..o + n1].as_ptr() };
        let _ = s;
        let (lr, lu, lv, lp) = (&w.l[0][1..1 + n1], &w.l[1][1..1 + n1], &w.l[2][1..1 + n1], &w.l[3][1..1 + n1]);
        let (rr, ru, rv, rp) = (&w.e[0][2..2 + n1], &w.e[1][2..2 + n1], &w.e[2][2..2 + n1], &w.e[3][2..2 + n1]);
        let [f0, f1, f2, f3] = &mut w.f;
        let (f0, f1, f2, f3) = (&mut f0[..n1], &mut f1[..n1], &mut f2[..n1], &mut f3[..n1]);
        for i in 0..n1 {
            let (cl, cr) = ((G * lp[i] / lr[i]).sqrt(), (G * rp[i] / rr[i]).sqrt());
            let el = lp[i] / (G - 1.0) + 0.5 * lr[i] * (lu[i] * lu[i] + lv[i] * lv[i]);
            let er = rp[i] / (G - 1.0) + 0.5 * rr[i] * (ru[i] * ru[i] + rv[i] * rv[i]);
            let sl = (lu[i] - cl).min(ru[i] - cr);
            let sr = (lu[i] + cl).max(ru[i] + cr);
            let (ml, mr) = (lr[i] * (sl - lu[i]), rr[i] * (sr - ru[i]));
            let sm = (rp[i] - lp[i] + lu[i] * ml - ru[i] * mr) / (ml - mr);
            let left = sm >= 0.0;
            let (r, u, v, p, e, s, m) = if left { (lr[i], lu[i], lv[i], lp[i], el, sl, ml) } else { (rr[i], ru[i], rv[i], rp[i], er, sr, mr) };
            let ps = p + m * (sm - u);
            let ds = 1.0 / (s - sm);
            let rs = m * ds;
            let es = ((s - u) * e - p * u + ps * sm) * ds;
            let outer = if left { sl >= 0.0 } else { sr <= 0.0 };
            let k = if outer { 0.0 } else { s };
            f0[i] = r * u + k * (rs - r);
            f1[i] = r * u * u + p + k * (rs * sm - r * u);
            f2[i] = r * u * v + k * (rs * v - r * v);
            f3[i] = u * (e + p) + k * (es - e);
        }
    }
    let [c0, c1, c2, c3] = c;
    for (q, f) in [(c0, &w.f[0]), (c1, &w.f[1]), (c2, &w.f[2]), (c3, &w.f[3])] {
        let f = &f[..n + 1];
        for i in 0..n {
            q[i] += k * (f[i] - f[i + 1]);
        }
    }
}

fn transpose(s: &[f32], d: &mut [f32], w: usize, h: usize) {
    const B: usize = 32;
    d.par_chunks_mut(h * B).enumerate().for_each(|(k, d)| {
        let x0 = k * B;
        let nx = d.len() / h;
        for y0 in (0..h).step_by(B) {
            for y in y0..(y0 + B).min(h) {
                for x in 0..nx {
                    d[x * h + y] = s[y * w + x0 + x];
                }
            }
        }
    });
}

fn rows(q: &mut [Vec<f32>; 4], w: usize, k: f32) {
    let [a, b, c, d] = q;
    a.par_chunks_mut(w)
        .zip(b.par_chunks_mut(w))
        .zip(c.par_chunks_mut(w))
        .zip(d.par_chunks_mut(w))
        .for_each_init(Row::default, |r, (((a, b), c), d)| sweep([a, b, c, d], k, r));
}

impl Gas {
    pub fn new(w: usize, h: usize) -> Gas {
        let n = w * h;
        let e = 1.0 / G / (G - 1.0);
        Gas { w, h, q: [vec![1.0; n], vec![0.0; n], vec![0.0; n], vec![e; n]], t: std::array::from_fn(|_| vec![0.0; n]), mask: vec![0; n], body: vec![], time: 0.0 }
    }
    pub fn wind(&mut self, u: f32) {
        let e = 1.0 / G / (G - 1.0) + 0.5 * u * u;
        self.q[1].fill(u);
        self.q[3].fill(e);
    }
    pub fn inflow(&mut self, u: f32) {
        let e = 1.0 / G / (G - 1.0) + 0.5 * u * u;
        for y in 0..self.h {
            for x in 0..3 {
                let i = y * self.w + x;
                self.q[0][i] = 1.0;
                self.q[1][i] = u;
                self.q[2][i] = 0.0;
                self.q[3][i] = e;
            }
        }
    }
    pub fn blast(&mut self, p: Vec2, r: f32, press: f32, rho: f32) {
        let (x0, x1) = ((p.x - r).max(0.0) as usize, ((p.x + r) as usize).min(self.w - 1));
        let (y0, y1) = ((p.y - r).max(0.0) as usize, ((p.y + r).max(0.0) as usize).min(self.h - 1));
        for y in y0..=y1 {
            for x in x0..=x1 {
                let d = (vec2(x as f32, y as f32) - p).length() / r;
                if d < 1.0 {
                    let i = y * self.w + x;
                    let k = 1.0 - d * d;
                    self.q[0][i] += rho * k;
                    self.q[3][i] += press * k / (G - 1.0);
                }
            }
        }
    }
    fn paint(&mut self, dt: f32) {
        let (w, h) = (self.w, self.h);
        let old = std::mem::replace(&mut self.mask, vec![0; w * h]);
        for (bi, b) in self.body.iter_mut().enumerate() {
            b.p += b.v * dt;
            b.a += b.w * dt;
            if b.p.x + b.r < 0.0 || b.p.x - b.r > w as f32 || b.p.y + b.r < 0.0 || b.p.y - b.r > h as f32 {
                continue;
            }
            let rot = Vec2::from_angle(b.a);
            let pt: Vec<Vec2> = b.poly.iter().map(|q| rot.rotate(*q) + b.p).collect();
            let (mut y0, mut y1) = (f32::MAX, f32::MIN);
            pt.iter().for_each(|p| {
                y0 = y0.min(p.y);
                y1 = y1.max(p.y);
            });
            for y in (y0.floor().max(0.0) as usize)..=(y1.ceil().clamp(0.0, h as f32 - 1.0) as usize) {
                let fy = y as f32 + 0.01;
                let mut xs = [0.0f32; 16];
                let mut n = 0;
                for i in 0..pt.len() {
                    let (a, c) = (pt[i], pt[(i + 1) % pt.len()]);
                    if (a.y <= fy) != (c.y <= fy) && n < 16 {
                        xs[n] = a.x + (fy - a.y) / (c.y - a.y) * (c.x - a.x);
                        n += 1;
                    }
                }
                xs[..n].sort_by(f32::total_cmp);
                for s in xs[..n].chunks_exact(2) {
                    let (x0, x1) = (s[0].round().max(0.0) as i64, (s[1].round() as i64).min(w as i64 - 1));
                    for x in x0..=x1 {
                        let i = y * w + x as usize;
                        self.mask[i] = bi as u16 + 1;
                    }
                }
            }
        }
        let body = &self.body;
        let mask = &self.mask;
        let [q0, q1, q2, q3] = &mut self.q;
        q0.par_chunks_mut(w).zip(q1.par_chunks_mut(w)).zip(q2.par_chunks_mut(w)).zip(q3.par_chunks_mut(w)).enumerate().for_each(|(y, (((r, u), v), e))| {
            for x in 0..w {
                let i = y * w + x;
                let m = mask[i];
                if m > 0 {
                    let b = &body[m as usize - 1];
                    let p = ((G - 1.0) * (e[x] - 0.5 * (u[x] * u[x] + v[x] * v[x]) / r[x])).clamp(0.3, 6.0);
                    let sp = vec2(-b.w * (y as f32 - b.p.y), b.w * (x as f32 - b.p.x));
                    let bv = b.v + sp;
                    r[x] = 25.0;
                    u[x] = 25.0 * bv.x;
                    v[x] = 25.0 * bv.y;
                    e[x] = p / (G - 1.0) + 12.5 * bv.length_squared();
                } else if old[i] > 0 {
                    let (uu, vv) = (u[x] / r[x] * 0.7, v[x] / r[x] * 0.7);
                    r[x] = 0.35;
                    u[x] = 0.35 * uu;
                    v[x] = 0.35 * vv;
                    e[x] = 0.35 / (G - 1.0) + 0.175 * (uu * uu + vv * vv);
                }
            }
        });
    }
    fn speed(&self) -> f32 {
        let w = self.w;
        (0..self.h)
            .into_par_iter()
            .map(|y| {
                let mut m = 0.0f32;
                for i in y * w..(y + 1) * w {
                    let r = self.q[0][i].max(0.02);
                    let (u, v) = (self.q[1][i] / r, self.q[2][i] / r);
                    let p = ((G - 1.0) * (self.q[3][i] - 0.5 * r * (u * u + v * v))).max(0.01);
                    m = m.max(u.abs().max(v.abs()) + (G * p / r).sqrt());
                }
                m
            })
            .reduce(|| 0.0, f32::max)
    }
    pub fn advance(&mut self, dt: f32) {
        let mut left = dt;
        while left > 1e-5 {
            let d = (0.42 / self.speed().clamp(1.0, 60.0)).min(left);
            left -= d;
            self.time += d;
            let (w, h) = (self.w, self.h);
            rows(&mut self.q, w, d);
            for (a, b) in [(0, 0), (1, 2), (2, 1), (3, 3)] {
                transpose(&self.q[a], &mut self.t[b], w, h);
            }
            rows(&mut self.t, h, d);
            for (a, b) in [(0, 0), (1, 2), (2, 1), (3, 3)] {
                transpose(&self.t[b], &mut self.q[a], h, w);
            }
            self.paint(d);
        }
    }
    pub fn film(&self, knife: f32, gain: f32, heat: f32) -> Vec<Vec3> {
        let (w, h) = (self.w, self.h);
        let (kc, ks) = (knife.cos(), knife.sin());
        let r = &self.q[0];
        (0..w * h)
            .into_par_iter()
            .map(|i| {
                let (x, y) = (i % w, i / w);
                if self.mask[i] > 0 {
                    let edge = [(1i32, 0i32), (-1, 0), (0, 1), (0, -1)].iter().any(|(a, b)| {
                        let (u, v) = (x as i32 + a, y as i32 + b);
                        u >= 0 && v >= 0 && u < w as i32 && v < h as i32 && self.mask[v as usize * w + u as usize] == 0
                    });
                    return Vec3::splat(if edge { 0.012 } else { 0.0 });
                }
                if x == 0 || y == 0 || x == w - 1 || y == h - 1 {
                    return Vec3::ZERO;
                }
                let g = |j: usize| if self.mask[j] > 0 { r[i] } else { r[j] };
                let (gx, gy) = ((g(i + 1) - g(i - 1)) * 0.5, (g(i + w) - g(i - w)) * 0.5);
                let n = 1.0 / (r[i].max(0.1)).powf(0.75);
                let s = (gx * kc + gy * ks) * n * gain;
                let m = (gx * gx + gy * gy).sqrt() * n * gain;
                let l = 0.009 + 0.42 * m / (1.0 + m) + 0.42 * s / (1.0 + s.abs());
                let p = (G - 1.0) * (self.q[3][i] - 0.5 * (self.q[1][i].powi(2) + self.q[2][i].powi(2)) / r[i]);
                let t = (G * p / r[i]).max(0.0);
                let hot = ((t - 4.0) / 9.0).clamp(0.0, 1.6) * heat;
                Vec3::splat(l.max(0.0)) * vec3(0.92, 1.0, 1.06) + vec3(1.0, 0.62, 0.24) * hot * hot
            })
            .collect()
    }
}
