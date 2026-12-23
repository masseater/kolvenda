use crate::bvh::{Bb, Bvh};
use crate::util::*;
use glam::{Affine3A, Quat, Vec2, Vec3A, vec2, vec3a};
use std::f32::consts::{PI, TAU};

#[derive(Clone, Copy, PartialEq, Debug)]
#[repr(u8)]
pub enum Mat {
    Gold,
    Silver,
    Cell,
    White,
    Alu,
    Black,
    Kapton,
    Comb,
    Red,
    Glass,
}

#[derive(Clone, Copy)]
pub struct Tri {
    pub v: [Vec3A; 3],
    pub n: [Vec3A; 3],
    pub o: [Vec3A; 3],
    pub uv: [Vec2; 3],
    pub m: [Mat; 2],
    pub comp: u16,
}

pub struct Mesh {
    pub geo: Vec<[Vec3A; 3]>,
    pub tri: Vec<Tri>,
    pub bvh: Bvh,
    pub bb: Bb,
}

impl Mesh {
    pub fn bake(t: &[Tri]) -> Mesh {
        let bbs: Vec<Bb> = t
            .iter()
            .map(|t| {
                let mut b = Bb::none();
                t.v.iter().for_each(|p| b.add(*p));
                b
            })
            .collect();
        let bvh = Bvh::build(&bbs, 3);
        let tri: Vec<Tri> = bvh.order.iter().map(|&i| t[i as usize]).collect();
        let geo = tri.iter().map(|t| [t.v[0], t.v[1] - t.v[0], t.v[2] - t.v[0]]).collect();
        let mut bb = Bb::none();
        bbs.iter().for_each(|b| bb.join(b));
        Mesh { geo, tri, bvh, bb }
    }
}

pub struct Build {
    pub t: Vec<Tri>,
    pub comp: u16,
    pub xf: Affine3A,
    pub rng: Rng,
    pub fine: f32,
}

impl Build {
    pub fn new(seed: u64) -> Self {
        Build { t: vec![], comp: 0, xf: Affine3A::IDENTITY, rng: Rng::new(seed), fine: 0.055 }
    }
    pub fn part(&mut self) {
        self.comp += 1;
    }
    fn push(&mut self, v: [Vec3A; 3], n: [Vec3A; 3], uv: [Vec2; 3], m: [Mat; 2]) {
        if (v[1] - v[0]).cross(v[2] - v[0]).length_squared() < 1e-14 {
            return;
        }
        let q = v.map(|p| self.xf.transform_point3a(p));
        let k = n.map(|p| self.xf.transform_vector3a(p).normalize());
        self.t.push(Tri { v: q, n: k, o: q, uv, m, comp: self.comp });
    }
    pub fn grid(&mut self, nu: usize, nv: usize, m: [Mat; 2], jit: f32, f: impl Fn(f32, f32) -> (Vec3A, Vec3A, Vec2)) {
        let mut g = vec![];
        for j in 0..=nv {
            for i in 0..=nu {
                let ju = if i > 0 && i < nu { self.rng.r(-jit, jit) } else { 0.0 };
                let jv = if j > 0 && j < nv { self.rng.r(-jit, jit) } else { 0.0 };
                g.push(f((i as f32 + ju) / nu as f32, (j as f32 + jv) / nv as f32));
            }
        }
        for j in 0..nv {
            for i in 0..nu {
                let a = g[j * (nu + 1) + i];
                let b = g[j * (nu + 1) + i + 1];
                let c = g[(j + 1) * (nu + 1) + i + 1];
                let d = g[(j + 1) * (nu + 1) + i];
                let mut p = |x: (Vec3A, Vec3A, Vec2), y: (Vec3A, Vec3A, Vec2), z: (Vec3A, Vec3A, Vec2)| {
                    self.push([x.0, y.0, z.0], [x.1, y.1, z.1], [x.2, y.2, z.2], m)
                };
                if (i + j) % 2 == 0 {
                    p(a, b, c);
                    p(a, c, d);
                } else {
                    p(a, b, d);
                    p(b, c, d);
                }
            }
        }
    }
    pub fn patch(&mut self, o: Vec3A, du: Vec3A, dv: Vec3A, m: [Mat; 2]) {
        let (lu, lv) = (du.length(), dv.length());
        let n = du.cross(dv).normalize();
        let c = |l: f32| ((l / self.fine).ceil() as usize).clamp(1, 90);
        self.grid(c(lu), c(lv), m, 0.38, |u, v| (o + du * u + dv * v, n, vec2(u * lu, v * lv)));
    }
    pub fn boxy(&mut self, c: Vec3A, h: Vec3A, m: [Mat; 2]) {
        self.part();
        for ax in 0..3 {
            for s in [-1.0f32, 1.0] {
                let (a, b) = ((ax + 1) % 3, (ax + 2) % 3);
                let mut n = Vec3A::ZERO;
                n[ax] = h[ax] * s;
                let mut u = Vec3A::ZERO;
                u[a] = 2.0 * h[a];
                let mut v = Vec3A::ZERO;
                v[b] = 2.0 * h[b] * s;
                self.patch(c + n - u * 0.5 - v * 0.5, u, v, m);
            }
        }
    }
    pub fn slab(&mut self, o: Vec3A, du: Vec3A, dv: Vec3A, th: f32, front: Mat, back: Mat) {
        self.part();
        let n = du.cross(dv).normalize() * th;
        self.patch(o + n, du, dv, [front, Mat::Comb]);
        self.patch(o + dv, du, -dv, [back, Mat::Comb]);
        self.patch(o, du, n, [Mat::Alu, Mat::Comb]);
        self.patch(o + dv + n, du, -n, [Mat::Alu, Mat::Comb]);
        self.patch(o + n, dv, -n, [Mat::Alu, Mat::Comb]);
        self.patch(o + du, dv, n, [Mat::Alu, Mat::Comb]);
    }
    pub fn tube(&mut self, a: Vec3A, b: Vec3A, ra: f32, rb: f32, m: [Mat; 2], caps: bool) {
        let ax = b - a;
        let l = ax.length();
        let z = ax / l;
        let (x, y) = basis(z);
        let r = ra.max(rb);
        let nt = ((TAU * r / self.fine).ceil() as usize).clamp(8, 96);
        let nz = ((l / self.fine).ceil() as usize).clamp(1, 90);
        let slope = (ra - rb) / l;
        self.grid(nt, nz, m, if r < 0.05 { 0.0 } else { 0.3 }, |u, v| {
            let d = x * (u * TAU).cos() + y * (u * TAU).sin();
            (a + ax * v + d * (ra + (rb - ra) * v), (d + z * slope).normalize(), vec2(u * TAU * r, v * l))
        });
        if caps {
            let nr = ((r / self.fine).ceil() as usize).max(1);
            for (c, n, r, s) in [(a, -z, ra, -1.0), (b, z, rb, 1.0)] {
                self.grid(nt, nr, m, 0.2, |u, v| {
                    let d = x * (u * TAU * -s).cos() + y * (u * TAU * -s).sin();
                    (c + d * r * (1.0 - v).max(0.0), n, vec2(d.dot(x) * r * v, d.dot(y) * r * v))
                });
            }
        }
    }
    pub fn strut(&mut self, a: Vec3A, b: Vec3A, r: f32, m: Mat) {
        self.part();
        self.tube(a, b, r, r, [m, m], true);
    }
    pub fn ball(&mut self, c: Vec3A, r: f32, m: Mat) {
        self.part();
        let k = ((PI * r / self.fine).ceil() as usize).clamp(8, 40);
        self.grid(k * 2, k, [m, m], 0.0, |u, v| {
            let (a, b) = (u * TAU, v * PI);
            let d = vec3a(b.sin() * a.cos(), b.sin() * a.sin(), -b.cos());
            (c + d * r, d, vec2(u * TAU * r, v * PI * r))
        });
    }
    pub fn dish(&mut self, c: Vec3A, z: Vec3A, r: f32, h: f32, m: [Mat; 2]) {
        self.part();
        let (x, y) = basis(z);
        let nt = ((TAU * r / self.fine) as usize).clamp(16, 96);
        self.grid(nt, ((r / self.fine) as usize).max(4), m, 0.2, |u, v| {
            let d = x * (u * TAU).cos() + y * (u * TAU).sin();
            (c + d * r * v + z * h * v * v, (z - d * (2.0 * h * v / r)).normalize(), vec2(u, v))
        });
    }
}

fn wing(b: &mut Build, root: Vec3A, out: Vec3A, across: Vec3A, w: f32, l: f32, seg: usize) {
    let n = out.cross(across).normalize();
    let yoke = 0.55;
    b.strut(root, root + out * yoke * 0.5, 0.03, Mat::Alu);
    for s in [-1.0, 1.0] {
        b.strut(root + out * yoke * 0.5, root + out * yoke + across * w * 0.42 * s, 0.018, Mat::Alu);
    }
    let sl = l / seg as f32;
    for i in 0..seg {
        let o = root + out * (yoke + i as f32 * sl + 0.02) - across * w * 0.5;
        b.slab(o, out * (sl - 0.04), across * w, 0.022, Mat::Cell, Mat::Kapton);
        for s in [0.18, 0.82] {
            b.strut(o + across * w * s - n * 0.01, o + across * w * s + out * (sl - 0.04) - n * 0.01, 0.012, Mat::Alu);
        }
        if i > 0 {
            for s in [0.2, 0.5, 0.8] {
                b.boxy(o + across * w * s - out * 0.02, vec3a(0.03, 0.03, 0.03), [Mat::Alu, Mat::Alu]);
            }
        }
    }
}

pub fn meteor() -> Vec<Tri> {
    let mut b = Build::new(7);
    let (x, y, z) = (Vec3A::X, Vec3A::Y, Vec3A::Z);
    b.part();
    b.tube(z * -0.85, z * 0.35, 0.68, 0.68, [Mat::Gold, Mat::Alu], true);
    b.part();
    b.tube(z * 0.35, z * 0.62, 0.68, 0.5, [Mat::Silver, Mat::Alu], false);
    b.part();
    b.tube(z * 0.62, z * 1.25, 0.5, 0.5, [Mat::White, Mat::Alu], true);
    for h in [-0.86, -0.35, 0.34] {
        b.part();
        b.tube(z * (h - 0.025), z * (h + 0.025), 0.705, 0.705, [Mat::Alu, Mat::Alu], true);
    }
    for i in 0..12 {
        let a = i as f32 / 12.0 * TAU;
        let d = x * a.cos() + y * a.sin();
        b.strut(d * 0.7 - z * 0.84, d * 0.7 + z * 0.33, 0.011, Mat::Alu);
    }
    for i in 0..5 {
        let a = i as f32 / 5.0 * TAU + 0.4;
        let d = x * a.cos() + y * a.sin();
        let h = 0.16 + 0.05 * (i as f32 * 2.3).sin();
        b.boxy(d * (0.72 + 0.09) + z * (-0.6 + 0.13 * (i % 3) as f32), vec3a(0.13, 0.13, h), [if i % 2 == 0 { Mat::Black } else { Mat::White }, Mat::Alu]);
    }
    b.part();
    b.tube(z * -1.02, z * -0.86, 0.56, 0.6, [Mat::Black, Mat::Alu], true);
    for (i, (r, a, l)) in [(0.15, 0.3, 0.34), (0.11, 2.1, 0.26), (0.13, 3.7, 0.3), (0.07, 5.0, 0.42)].into_iter().enumerate() {
        let d = x * f32::cos(a) * 0.32 + y * f32::sin(a) * 0.32;
        b.part();
        b.tube(d - z * 1.02, d - z * (1.02 + l), r * 0.9, r, [if i == 1 { Mat::Gold } else { Mat::Black }, Mat::Black], false);
        b.part();
        b.tube(d - z * (0.98 + l), d - z * (0.97 + l), r * 0.92, r * 0.92, [Mat::Glass, Mat::Glass], true);
    }
    for i in 0..3 {
        let a = i as f32 / 3.0 * TAU + 1.0;
        let d = x * a.cos() + y * a.sin();
        b.ball(d * 0.56 + z * 0.95, 0.15, Mat::Gold);
    }
    let dc = z * 1.62 + x * 0.1;
    b.strut(z * 1.25, dc, 0.035, Mat::Alu);
    b.dish(dc, (z * 0.7 + x * 0.6).normalize(), 0.52, 0.17, [Mat::White, Mat::Alu]);
    let dz = (z * 0.7 + x * 0.6).normalize();
    let (dx, dy) = basis(dz);
    for i in 0..3 {
        let a = i as f32 / 3.0 * TAU;
        b.strut(dc + (dx * a.cos() + dy * a.sin()) * 0.42 + dz * 0.11, dc + dz * 0.46, 0.008, Mat::Alu);
    }
    b.ball(dc + dz * 0.46, 0.045, Mat::Black);
    wing(&mut b, x * 0.68 - z * 0.1, x, y, 1.45, 3.9, 3);
    wing(&mut b, x * -0.68 - z * 0.1, -x, -y, 1.45, 3.9, 3);
    let boom = z * 1.25 + y * 0.3;
    b.strut(boom, boom + z * 1.5 + y * 0.9, 0.014, Mat::Alu);
    b.boxy(boom + z * 1.5 + y * 0.9, vec3a(0.07, 0.07, 0.11), [Mat::Silver, Mat::Alu]);
    for s in [-1.0, 1.0] {
        b.strut(y * 0.68 * s - z * 0.8, y * 1.5 * s - z * 1.7, 0.009, Mat::Alu);
    }
    b.t
}

pub fn stage() -> Vec<Tri> {
    let mut b = Build::new(21);
    let (x, y, z) = (Vec3A::X, Vec3A::Y, Vec3A::Z);
    b.fine = 0.11;
    let r = 1.45;
    b.part();
    b.tube(z * -2.6, z * 1.9, r, r, [Mat::White, Mat::Alu], false);
    b.part();
    b.tube(z * 1.9, z * 2.5, r, r, [Mat::Black, Mat::Alu], false);
    b.part();
    b.grid(72, 8, [Mat::Silver, Mat::Alu], 0.2, |u, v| {
        let (a, e) = (u * TAU, v * PI * 0.5);
        let d = vec3a(a.cos() * e.cos(), a.sin() * e.cos(), e.sin() * 0.45);
        (d * r * 0.98 + z * 2.2, vec3a(d.x, d.y, d.z * 4.0).normalize(), vec2(u, v))
    });
    b.part();
    b.grid(72, 8, [Mat::Gold, Mat::Alu], 0.2, |u, v| {
        let (a, e) = (-u * TAU, v * PI * 0.5);
        let d = vec3a(a.cos() * e.cos(), a.sin() * e.cos(), -e.sin() * 0.4);
        (d * r * 0.98 - z * 2.5, vec3a(d.x, d.y, d.z * 4.0).normalize(), vec2(u, v))
    });
    b.fine = 0.06;
    b.part();
    b.grid(56, 18, [Mat::Alu, Mat::Black], 0.0, |u, v| {
        let a = u * TAU;
        let q = 0.13 + 0.62 * v.powf(0.62);
        let d = vec3a(a.cos(), a.sin(), 0.0);
        (d * q - z * (3.15 + 1.35 * v), (d + z * 0.35).normalize(), vec2(u, v))
    });
    b.part();
    b.tube(z * -3.2, z * -2.9, 0.16, 0.3, [Mat::Black, Mat::Black], true);
    for i in 0..10 {
        let a = i as f32 / 10.0 * TAU;
        let d = x * a.cos() + y * a.sin();
        b.strut(d * 1.3 - z * 2.6, d * 0.3 - z * 3.1, 0.025, Mat::Alu);
        if i % 3 == 0 {
            b.ball(d * 0.95 - z * 3.0, 0.27, if i % 2 == 0 { Mat::Gold } else { Mat::Silver });
        }
    }
    for s in [-1.0, 1.0] {
        b.boxy(x * (r + 0.07) * s, vec3a(0.07, 0.1, 2.2), [Mat::White, Mat::Alu]);
        b.part();
        b.tube(y * (r + 0.12) * s - z * 2.3, y * (r + 0.12) * s - z * 1.5, 0.12, 0.09, [Mat::Red, Mat::Alu], true);
    }
    for h in [-2.6, -0.9, 0.8, 1.9, 2.5] {
        b.part();
        b.tube(z * (h - 0.03), z * (h + 0.03), r + 0.025, r + 0.025, [Mat::Alu, Mat::Alu], true);
    }
    b.t
}

pub fn flat() -> Vec<Tri> {
    let mut b = Build::new(33);
    let (x, y, z) = (Vec3A::X, Vec3A::Y, Vec3A::Z);
    b.boxy(Vec3A::ZERO, vec3a(1.5, 0.75, 0.07), [Mat::Alu, Mat::Alu]);
    b.slab(-x * 1.45 - y * 0.7 + z * 0.075, x * 2.9, y * 1.4, 0.01, Mat::White, Mat::Alu);
    for i in 0..4 {
        b.part();
        let c = x * (-1.05 + 0.7 * i as f32) - z * 0.075;
        b.tube(c, c - z * 0.03, 0.27, 0.27, [Mat::Black, Mat::Alu], true);
    }
    for i in 0..14 {
        let mut r = b.rng.clone();
        let c = x * r.r(-1.3, 1.3) + y * r.r(-0.6, 0.6) + z * 0.11;
        let h = vec3a(r.r(0.04, 0.15), r.r(0.04, 0.12), r.r(0.02, 0.05));
        b.rng = r;
        b.boxy(c, h, [if i % 3 == 0 { Mat::Black } else { Mat::Gold }, Mat::Alu]);
    }
    let root = y * 0.75;
    let n = 9;
    for i in 0..n {
        let o = root + y * (0.35 + i as f32 * 0.82) - x * 1.4;
        b.slab(o, x * 2.8, y * 0.8, 0.014, Mat::Cell, Mat::White);
    }
    for s in [-1.1, 0.0, 1.1] {
        b.strut(root + x * s, root + x * s + y * 0.35, 0.02, Mat::Alu);
    }
    b.t
}

#[derive(Clone, Copy)]
pub struct Motion {
    pub c: Vec3A,
    pub v: Vec3A,
    pub ax: Vec3A,
    pub w: f32,
}

pub fn shatter(t: &[Tri], hit: Vec3A, dir: Vec3A, n: usize, power: f32, crush: f32, seed: u64) -> Vec<(Mesh, Motion)> {
    use rayon::prelude::*;
    let mut rng = Rng::new(seed);
    let mid: Vec<Vec3A> = t.iter().map(|t| (t.v[0] + t.v[1] + t.v[2]) / 3.0).collect();
    let mut seeds = vec![];
    let mut tries = 0;
    while seeds.len() < n && tries < n * 400 {
        tries += 1;
        let p = mid[(rng.u() * mid.len() as f32) as usize % mid.len()];
        let d = (p - hit).length();
        let keep = if seeds.len() * 5 < n * 3 { (-(d / crush).powi(2)).exp() } else { 0.25 + 0.75 * (-d / (crush * 3.0)).exp() };
        if rng.u() < keep {
            seeds.push(p);
        }
    }
    let key: Vec<(u16, u32)> = t
        .par_iter()
        .zip(&mid)
        .map(|(t, m)| {
            let q = *m * 9.0;
            let wob = vec3a((q.y * 1.7 + q.z).sin(), (q.z * 1.3 + q.x * 1.9).sin(), (q.x + q.y * 2.3).sin()) * 0.035;
            let p = *m + wob;
            let mut b = (f32::MAX, 0u32);
            for (i, s) in seeds.iter().enumerate() {
                let d = (p - *s).length_squared();
                if d < b.0 {
                    b = (d, i as u32);
                }
            }
            (t.comp, b.1)
        })
        .collect();
    let mut groups: std::collections::BTreeMap<(u16, u32), Vec<Tri>> = Default::default();
    for (k, t) in key.iter().zip(t) {
        groups.entry(*k).or_default().push(*t);
    }
    let axis = dir.normalize();
    groups
        .into_par_iter()
        .map(|((c, s), mut g)| {
            let mut r = Rng::new(seed ^ ((c as u64) << 32) ^ s as u64 ^ 0xabc);
            let cen = g.iter().map(|t| t.v[0] + t.v[1] + t.v[2]).sum::<Vec3A>() / (3 * g.len()) as f32;
            let size = g.iter().flat_map(|t| t.v).map(|v| (v - cen).length()).fold(0.0, f32::max);
            let d = cen - hit;
            let near = (-(d.length() / crush).powi(2)).exp();
            let k = (0.12 + 1.5 * near) * r.r(0.3, 1.0);
            let (u, w, bend) = (r.dir(), r.dir(), r.dir());
            let warp = |p: Vec3A| -> Vec3A {
                let q = p - cen;
                let a = q.dot(u);
                let b = q.dot(w);
                let f = (a * a * 1.1 + a * b * 0.8) * k / (0.12 + size) + (p.dot(w) * 31.0).sin() * 0.012 * k;
                q + bend * f
            };
            for t in g.iter_mut() {
                let fnn = |v: [Vec3A; 3]| (v[1] - v[0]).cross(v[2] - v[0]).normalize_or_zero();
                let f0 = fnn(t.v);
                t.v = t.v.map(warp);
                let q = Quat::from_rotation_arc(f0.into(), fnn(t.v).into());
                if f0.length_squared() > 0.5 && q.is_finite() {
                    t.n = t.n.map(|n| q * n);
                }
            }
            let radial = (d + axis * crush * 0.5).normalize_or_zero();
            let fall = 1.0 / (1.0 + (d.length() / crush).powi(2) * 1.4);
            let speed = power * (0.05 + fall) * r.r(0.45, 1.3);
            let v = (radial * 0.75 + axis * 0.7 * near + r.dir() * 0.28) * speed;
            let w = r.r(0.4, 1.0) * speed / (0.25 + size) * 0.8;
            (Mesh::bake(&g), Motion { c: cen, v, ax: r.dir(), w })
        })
        .collect()
}

pub fn shard(seed: u64, m: [Mat; 2]) -> Mesh {
    let mut b = Build::new(seed);
    let mut r = Rng::new(seed ^ 77);
    let k = 7;
    let pts: Vec<Vec3A> = (0..k)
        .map(|i| {
            let a = (i as f32 + r.r(-0.35, 0.35)) / k as f32 * TAU;
            let q = r.r(0.35, 1.0);
            vec3a(a.cos() * q, a.sin() * q * 0.7, 0.0)
        })
        .collect();
    let (c1, c2, c3) = (r.r(-0.8, 0.8), r.r(-0.8, 0.8), r.r(-0.9, 0.9));
    let f = |p: Vec3A| vec3a(p.x, p.y, c1 * p.x * p.x + c2 * p.y * p.y + c3 * p.x * p.y);
    for i in 0..k {
        let (a, c) = (pts[i], pts[(i + 1) % k]);
        b.grid(3, 3, m, 0.0, |u, v| {
            let p = (a * (1.0 - u) + c * u) * v;
            let q = f(p);
            let e = 0.01;
            let n = (f(p + Vec3A::X * e) - q).cross(f(p + Vec3A::Y * e) - q).normalize();
            (q, n, vec2(p.x, p.y))
        });
    }
    Mesh::bake(&b.t)
}
