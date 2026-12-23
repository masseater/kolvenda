use crate::bvh::{Bb, Bvh};
use crate::earth::{Earth, Env, R};
use crate::mesh::{Mat, Mesh};
use crate::util::*;
use glam::{Affine3A, DVec3, Quat, Vec3, Vec3A, vec2, vec3, vec3a};
use rayon::prelude::*;
use std::sync::Arc;

pub struct Inst {
    pub mesh: u32,
    pub xf: Affine3A,
    pub seed: u32,
}

#[derive(Clone, Copy)]
pub struct Cam {
    pub pos: Vec3A,
    pub rot: Quat,
    pub fov: f32,
    pub focus: f32,
    pub lens: f32,
}
impl Cam {
    pub fn look(pos: Vec3A, at: Vec3A, up: Vec3A, fov: f32) -> Cam {
        let f = (at - pos).normalize();
        let r = f.cross(up).normalize();
        let u = r.cross(f);
        let rot = Quat::from_mat3a(&glam::Mat3A::from_cols(r, u, -f));
        Cam { pos, rot, fov, focus: (at - pos).length(), lens: 0.0 }
    }
    pub fn roll(mut self, a: f32) -> Cam {
        self.rot = self.rot * Quat::from_rotation_z(a);
        self
    }
}

#[derive(Clone, Copy)]
pub struct Lamp {
    pub p: Vec3A,
    pub e: Vec3,
}

pub struct World {
    pub alt: f64,
    pub up: Vec3A,
    pub sun: Vec3A,
    pub rot: Quat,
    pub earth: bool,
}

pub struct Film {
    pub w: usize,
    pub h: usize,
    pub px: Vec<Vec3>,
}

struct Hot {
    inv: Affine3A,
    mesh: u32,
    seed: u32,
}

pub struct Tlas<'a> {
    bvh: Bvh,
    hot: Vec<Hot>,
    mesh: &'a [Arc<Mesh>],
}

struct Hit {
    t: f32,
    u: f32,
    v: f32,
    i: u32,
    k: u32,
}

impl<'a> Tlas<'a> {
    pub fn new(mesh: &'a [Arc<Mesh>], inst: &[Inst]) -> Self {
        let bb: Vec<Bb> = inst
            .par_iter()
            .map(|i| {
                let b = &mesh[i.mesh as usize].bb;
                let c = (b.lo + b.hi) * 0.5;
                let h = (b.hi - b.lo) * 0.5;
                let m = i.xf.matrix3;
                let e = m.x_axis.abs() * h.x + m.y_axis.abs() * h.y + m.z_axis.abs() * h.z + Vec3A::splat(1e-5);
                let c = i.xf.transform_point3a(c);
                Bb { lo: c - e, hi: c + e }
            })
            .collect();
        let bvh = Bvh::build(&bb, 1);
        let hot = bvh.order.iter().map(|&i| &inst[i as usize]).map(|i| Hot { inv: i.xf.inverse(), mesh: i.mesh, seed: i.seed }).collect();
        Tlas { bvh, hot, mesh }
    }
    fn cast(&self, o: Vec3A, d: Vec3A, far: f32, any: bool) -> Option<Hit> {
        let mut best = Hit { t: far, u: 0.0, v: 0.0, i: u32::MAX, k: 0 };
        let mut tm = far;
        self.bvh.walk(o, d.recip(), &mut tm, |i, tm| {
            let h = &self.hot[i as usize];
            let m = &self.mesh[h.mesh as usize];
            let lo = h.inv.transform_point3a(o);
            let ld = h.inv.transform_vector3a(d);
            let mut stop = false;
            m.bvh.walk(lo, ld.recip(), tm, |k, tm| {
                let [a, e1, e2] = m.geo[k as usize];
                let p = ld.cross(e2);
                let det = e1.dot(p);
                if det.abs() < 1e-12 {
                    return false;
                }
                let inv = 1.0 / det;
                let s = lo - a;
                let u = s.dot(p) * inv;
                if !(0.0..=1.0).contains(&u) {
                    return false;
                }
                let q = s.cross(e1);
                let v = ld.dot(q) * inv;
                if v < 0.0 || u + v > 1.0 {
                    return false;
                }
                let t = e2.dot(q) * inv;
                if t > 1e-4 && t < *tm {
                    *tm = t;
                    best = Hit { t, u, v, i, k };
                    stop = any;
                    return any;
                }
                false
            });
            stop
        });
        (best.i != u32::MAX).then_some(best)
    }
}

struct Surf {
    alb: Vec3,
    metal: f32,
    rough: f32,
    n: Vec3A,
}

fn surface(nz: &Noise, m: Mat, p: Vec3A, uv: glam::Vec2, n: Vec3A, seed: u32, fp: f32) -> Surf {
    let s = |alb: Vec3, metal: f32, rough: f32, n: Vec3A| Surf { alb, metal, rough, n: n.normalize() };
    let off = Vec3A::splat(seed as f32 * 0.137);
    let foil = |a: f32, b: f32| {
        let z = p + off;
        let q = nz.foil.at(z * 1.9);
        let r = nz.foil.at(vec3a(z.y * 5.3, z.z * 5.9, z.x * 5.1));
        let e = nz.foil.at(vec3a(z.z * 14.0, z.x * 15.0, z.y * 13.0));
        n + Vec3A::from_array(q) * a * 0.6 + Vec3A::from_array(r) * b * 1.25 + Vec3A::from_array(e) * b * 0.55
    };
    let dirt = |k: f32| nz.soft.at((p + off) * k)[0];
    match m {
        Mat::Gold => s(vec3(0.98, 0.62, 0.22), 1.0, 0.17, foil(0.42, 0.26)),
        Mat::Silver => s(vec3(0.86, 0.87, 0.88), 1.0, 0.16, foil(0.4, 0.26)),
        Mat::Kapton => s(vec3(0.62, 0.32, 0.1), 0.25, 0.3, foil(0.1, 0.06)),
        Mat::Cell => {
            let c = vec2(uv.x / 0.081, uv.y / 0.0405);
            let f = c - c.floor();
            let id = c.floor();
            let gap = f.x < 0.03 || f.y < 0.055;
            let bus = (f.x - 0.35).abs() < 0.012 || (f.x - 0.7).abs() < 0.012;
            let fin = (f.y * 9.0).fract() < 0.1;
            let r = |k: u64| h3(id.x as i32, id.y as i32, seed as i32, k);
            let tilt = vec3a(r(1) - 0.5, r(2) - 0.5, r(3) - 0.5) * 0.022;
            let g = smooth(0.0008, 0.0045, fp);
            let far = smooth(0.012, 0.05, fp);
            let line = (1.0 - g) * (gap || bus) as u8 as f32 + g * 0.085;
            let metal = (1.0 - g) * (bus && !gap) as u8 as f32;
            let k = 0.7 + 0.6 * r(4) * (1.0 - far) + 0.3 * far;
            let f = (1.0 - g) * fin as u8 as f32 + g * 0.1;
            let b = vec3(0.012, 0.017, 0.045) * k * (1.0 + 1.2 * f);
            let l = vec3(0.42, 0.36, 0.28).lerp(Vec3::splat(0.8), metal);
            s(b.lerp(l, line), metal, 0.09 + (0.4 - 0.18 * metal) * line * (1.0 - g) + 0.055 * far, n + tilt * (1.0 - far))
        }
        Mat::White => {
            let d = smooth(0.45, 0.75, dirt(0.9)) * 0.4 + smooth(0.5, 0.8, dirt(5.0)) * 0.22;
            let line = ((uv.y / 0.62).fract() < 0.012 || (uv.x / 0.93).fract() < 0.008) as u8 as f32;
            let riv = {
                let q = vec2((uv.x / 0.062).fract() - 0.5, ((uv.y / 0.62).fract() - 0.03) * 10.0);
                (q.length_squared() < 0.03) as u8 as f32
            };
            s(vec3(0.78, 0.77, 0.73).lerp(vec3(0.3, 0.27, 0.23), d) * (1.0 - 0.6 * line) * (1.0 - 0.3 * riv), 0.0, 0.42, n)
        }
        Mat::Alu => {
            let q = dirt(2.0);
            s(vec3(0.72, 0.73, 0.75) * (0.6 + 0.5 * q), 1.0, 0.28 + 0.25 * q, n + Vec3A::from_array(nz.foil.at((p + off) * 0.8)) * 0.03)
        }
        Mat::Comb => {
            let c = vec2(uv.x / 0.018, uv.y / 0.0156);
            let r = c.floor().y as i32 & 1;
            let f = vec2((c.x + r as f32 * 0.5).fract() - 0.5, c.y.fract() - 0.5);
            let e = smooth(0.32, 0.46, f.length());
            s(vec3(0.6, 0.58, 0.54) * (0.12 + 0.88 * e), 0.7, 0.45, n + vec3a(f.x, f.y, 0.0) * 0.4)
        }
        Mat::Black => s(Vec3::splat(0.018 + 0.03 * dirt(3.0)), 0.0, 0.38, n),
        Mat::Red => s(vec3(0.55, 0.05, 0.03), 0.0, 0.35, n),
        Mat::Glass => s(vec3(0.02, 0.015, 0.04), 0.0, 0.03, n),
    }
}

pub struct Ctx {
    pub nz: Noise,
    pub earth: Earth,
}

struct Shade<'a> {
    cx: &'a Ctx,
    tl: &'a Tlas<'a>,
    env: &'a Env,
    sun: Vec3A,
    key: Vec3,
    lamp: Option<Lamp>,
}

fn ggx(n: Vec3A, v: Vec3A, l: Vec3A, a: f32, f0: Vec3) -> (Vec3, Vec3) {
    let h = (v + l).normalize();
    let (nl, nv, nh, vh) = (n.dot(l).max(1e-4), n.dot(v).max(1e-3), n.dot(h).max(0.0), v.dot(h).max(0.0));
    let a2 = a * a;
    let q = nh * nh * (a2 - 1.0) + 1.0;
    let d = a2 / (std::f32::consts::PI * q * q);
    let g = 0.5 / (nl * (nv * nv * (1.0 - a2) + a2).sqrt() + nv * (nl * nl * (1.0 - a2) + a2).sqrt());
    let f = f0 + (Vec3::ONE - f0) * (1.0 - vh).powi(5);
    (f * (d * g), f)
}

impl Shade<'_> {
    fn ray(&self, o: Vec3A, d: Vec3A, ang: f32, depth: u32, lds: [f32; 5], rng: &mut Rng) -> Option<Vec3> {
        let h = self.tl.cast(o, d, 1e6, false)?;
        let hot = &self.tl.hot[h.i as usize];
        let m = &self.tl.mesh[hot.mesh as usize];
        let t = &m.tri[h.k as usize];
        let w = 1.0 - h.u - h.v;
        let p = o + d * h.t;
        let nt = hot.inv.matrix3.transpose();
        let g = (nt * m.geo[h.k as usize][1].cross(m.geo[h.k as usize][2])).normalize();
        let mut n = (t.n[0] * w + t.n[1] * h.u + t.n[2] * h.v).normalize_or(Vec3A::Z);
        let back = g.dot(d) > 0.0;
        let gn = if back { -g } else { g };
        let front_side = (nt * n).dot(d) <= 0.0;
        let mat = if front_side { t.m[0] } else { t.m[1] };
        if !front_side {
            n = -n;
        }
        let op = t.o[0] * w + t.o[1] * h.u + t.o[2] * h.v;
        let uv = t.uv[0] * w + t.uv[1] * h.u + t.uv[2] * h.v;
        let s = surface(&self.cx.nz, mat, op, uv, n, hot.seed, h.t * ang / g.dot(d).abs().max(0.12) * hot.inv.matrix3.x_axis.length());
        let mut n = (nt * s.n).normalize();
        let v = -d;
        if n.dot(v) < 0.03 {
            n = (n + v * (0.03 - n.dot(v)) * 1.05).normalize();
        }
        let f0 = Vec3::splat(0.04).lerp(s.alb, s.metal);
        let dif = s.alb * (1.0 - s.metal) * std::f32::consts::FRAC_1_PI;
        let a = (s.rough * s.rough).max(0.0025);
        let po = p + gn * 1.5e-4 * (1.0 + h.t * 0.02);
        let mut l = Vec3::ZERO;
        let mut light = |ld: Vec3A, e: Vec3, far: f32| {
            let nl = n.dot(ld);
            if nl > 0.0 && gn.dot(ld) > 0.0 && self.tl.cast(po, ld, far, true).is_none() {
                let (sp, f) = ggx(n, v, ld, a.max(0.006), f0);
                l += (dif * (Vec3::ONE - f) + sp) * e * nl;
            }
        };
        let (sx, sy) = basis(self.sun);
        let r = 0.0055 * lds[0].sqrt();
        let q = lds[1] * std::f32::consts::TAU;
        if self.key != Vec3::ZERO {
            light((self.sun + sx * r * q.cos() + sy * r * q.sin()).normalize(), self.key, 1e6);
        }
        if let Some(k) = self.lamp {
            let to = k.p + rng.dir() * 0.12 - p;
            let d2 = to.length_squared().max(0.02);
            light(to / d2.sqrt(), k.e / d2, d2.sqrt());
        }
        let fv = f0 + (Vec3::ONE - f0) * (1.0 - n.dot(v).max(0.0)).powi(5);
        let ps = {
            let (a, b) = (fv.max_element(), dif.max_element() * 3.0);
            (a / (a + b + 1e-6)).clamp(0.1, 1.0)
        };
        let (dir, wt) = if lds[2] < ps {
            let (tx, ty) = basis(n);
            let (u1, u2) = (lds[3], lds[4] * std::f32::consts::TAU);
            let c = ((1.0 - u1) / (1.0 + (a * a - 1.0) * u1)).max(0.0).sqrt();
            let st = (1.0 - c * c).max(0.0).sqrt();
            let hv = tx * (st * u2.cos()) + ty * (st * u2.sin()) + n * c;
            let r = d - hv * (2.0 * d.dot(hv));
            (r.normalize(), fv / ps)
        } else {
            let (tx, ty) = basis(n);
            let (u1, u2) = (lds[3], lds[4] * std::f32::consts::TAU);
            let r = u1.sqrt();
            (tx * (r * u2.cos()) + ty * (r * u2.sin()) + n * (1.0 - u1).sqrt(), dif * std::f32::consts::PI * (Vec3::ONE - fv) / (1.0 - ps))
        };
        if gn.dot(dir) > 0.0 {
            let li = if depth > 0 {
                self.ray(po, dir, 0.03, depth - 1, std::array::from_fn(|_| rng.u()), rng).unwrap_or_else(|| self.env.at(dir))
            } else if self.tl.cast(po, dir, 1e6, true).is_some() {
                self.env.mean * 0.3
            } else {
                self.env.at(dir)
            };
            l += wt * li.min(Vec3::splat(1.5));
        }
        Some(l.min(Vec3::splat(14.0)))
    }
}

pub struct Shot<'a> {
    pub mesh: &'a [Arc<Mesh>],
    pub world: World,
    pub lamp: Option<Lamp>,
    pub shutter: f32,
    pub at: &'a (dyn Fn(f32) -> (Cam, Vec<Inst>) + Sync),
}

pub fn render(cx: &Ctx, sh: &Shot, t: f32, w: usize, h: usize, spp: usize, seed: u64) -> Film {
    let c = sh.world.up.as_dvec3().normalize() * (R + sh.world.alt);
    let env = if sh.world.earth { Env::make(&cx.earth, &cx.nz, c, sh.world.sun, sh.world.rot) } else { Env::make(&cx.earth, &cx.nz, DVec3::Y * 1e7, sh.world.sun, sh.world.rot) };
    let key = if sh.world.earth { cx.earth.sun_at(c, sh.world.sun) } else { Vec3::ONE };
    let mut px = vec![Vec3::ZERO; w * h];
    let mut miss = vec![0u16; w * h];
    let asp = w as f32 / h as f32;
    let dir = |cam: &Cam, x: f32, y: f32| -> Vec3A {
        let k = (cam.fov * 0.5).tan();
        let q = vec2((x / w as f32 * 2.0 - 1.0) * asp, 1.0 - y / h as f32 * 2.0) * k;
        vec3a(q.x, q.y, -1.0)
    };
    const SUB: usize = 3;
    for k in 0..spp * SUB {
        let (s, sub) = (k / SUB, k % SUB);
        let tt = t + sh.shutter * ((k as f32 + 0.5) / (spp * SUB) as f32 - 0.5);
        let (cam, inst) = (sh.at)(tt);
        let tl = Tlas::new(sh.mesh, &inst);
        let sd = Shade { cx, tl: &tl, env: &env, sun: sh.world.sun, key, lamp: sh.lamp };
        px.par_chunks_mut(w).zip(miss.par_chunks_mut(w)).enumerate().for_each(|(y, (row, ms))| {
            let mut rng = Rng::new(seed ^ ((y as u64) << 24) ^ ((k as u64) << 48));
            for x in 0..w {
                if ((h3(x as i32, y as i32, 0, 77) * SUB as f32) as usize + s) % SUB != sub {
                    continue;
                }
                let jx = (h3(x as i32, y as i32, 0, 3) + s as f32 * 0.754_877_7).fract();
                let jy = (h3(x as i32, y as i32, 0, 4) + s as f32 * 0.569_840_3).fract();
                let mut d = dir(&cam, x as f32 + jx, y as f32 + jy);
                let mut o = Vec3A::ZERO;
                if cam.lens > 0.0 {
                    let (r, a) = (rng.u().sqrt() * cam.lens, rng.u() * std::f32::consts::TAU);
                    o = vec3a(r * a.cos(), r * a.sin(), 0.0);
                    d = d * cam.focus - o;
                }
                let o = cam.pos + cam.rot * o;
                let d = (cam.rot * d).normalize();
                let lds = std::array::from_fn(|k| (h3(x as i32, y as i32, 0, 10 + k as u64) + s as f32 * [0.851_799_6, 0.725_562_5, 0.618_034, 0.526_437_4, 0.448_418_4][k]).fract());
                match sd.ray(o, d, cam.fov / h as f32, 1, lds, &mut rng) {
                    Some(l) => row[x] += l,
                    None => ms[x] += 1,
                }
            }
        });
    }
    let (cam, _) = (sh.at)(t);
    px.par_chunks_mut(w).zip(miss.par_chunks(w)).enumerate().for_each(|(y, (row, ms))| {
        for x in 0..w {
            let mut v = row[x] / spp as f32;
            if ms[x] > 0 {
                let d = (cam.rot * dir(&cam, x as f32 + 0.5, y as f32 + 0.5)).normalize();
                let k = ms[x] as f32 / spp as f32;
                if sh.world.earth {
                    v += cx.earth.view(&cx.nz, c, d, sh.world.sun, sh.world.rot, true) * k;
                }
                v += key * (260.0 * smooth(0.999_982, 0.999_992, d.dot(sh.world.sun)) * k);
            }
            row[x] = v;
        }
    });
    Film { w, h, px }
}
