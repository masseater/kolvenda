use crate::earth::R;
use crate::render::{Cam, Ctx, Film};
use crate::util::*;
use glam::{DVec3, Quat, Vec3, Vec3A, vec2, vec3, vec3a};
use rayon::prelude::*;

pub struct Splat {
    pub a: DVec3,
    pub b: DVec3,
    pub c: Vec3,
    pub own: bool,
}

pub struct Orbit {
    pub r: f32,
    pub inc: f32,
    pub node: f32,
    pub ph: f32,
    pub d: [f32; 4],
    pub seed: u64,
    pub size: f32,
    pub born: f32,
}

impl Orbit {
    pub fn at(&self, w: f32) -> DVec3 {
        let age = (w - self.born).max(0.0);
        let sp = 1.0 - (-age * 0.55).exp();
        let r = (self.r + self.d[3] * 260.0 * sp) as f64;
        let n = 0.62 * (R + 900.0) / r;
        let u = self.ph as f64 + n * w as f64 + self.d[0] as f64 * (age as f64 * 0.75).min(6.0);
        let nd = self.node + self.d[1] * (age * 0.22).min(3.4);
        let inc = self.inc + self.d[2] * 0.12 * sp;
        let (sn, cn) = (nd as f64).sin_cos();
        let (si, ci) = (inc as f64).sin_cos();
        let a = DVec3::new(cn, 0.0, sn);
        let b = DVec3::new(-sn * ci, si, cn * ci);
        (a * u.cos() + b * u.sin()) * r
    }
}

pub fn family(parent: &Orbit, w: f32, n: usize, seed: u64, spread: f32) -> Vec<Orbit> {
    let mut g = Rng::new(seed);
    (0..n)
        .map(|_| {
            let k = [g.n() * spread, g.n() * spread, g.n() * spread, g.n() * 0.6 + 0.2];
            Orbit { r: parent.r, inc: parent.inc, node: parent.node, ph: parent.ph, d: k, seed: g.0, size: (g.n() * 1.15 - 1.0).exp(), born: w }
        })
        .collect()
}

pub fn splats(o: &[Orbit], w: f32, dw: f32, sun: Vec3A, eye: DVec3, gain: f32) -> Vec<Splat> {
    o.par_iter()
        .filter(|o| o.born <= w)
        .filter_map(|o| {
            let b = o.at(w);
            let s = sun.as_dvec3();
            let along = b.dot(s);
            if along < 0.0 && (b - s * along).length() < R + 15.0 {
                return None;
            }
            let v = (eye - b).normalize();
            let phase = 0.25 + 0.75 * (0.5 + 0.5 * v.dot(s)).powi(2) as f32 + 1.6 * (0.5 - 0.5 * v.dot(s)).powi(10) as f32;
            let h = (mix(o.seed) >> 40) as f32 / 16_777_216.0;
            let tum = (h * 6.28 + w * (3.0 + 22.0 * h)).sin().abs().powi(14) * 5.0 + 0.35;
            let near = (o.born > w - 0.35) as u8 as f32;
            let warm = vec3(1.0, 0.93, 0.84).lerp(vec3(1.0, 0.62, 0.28), near * 0.8);
            Some(Splat { a: o.at((w - dw).max(o.born)), b, c: warm * (gain * o.size * phase * tum * (1.0 + near * 2.0)), own: false })
        })
        .collect()
}

pub fn draw(cx: &Ctx, eye: DVec3, cam: &Cam, sun: Vec3A, rot: Quat, sp: &[Splat], w: usize, h: usize) -> Film {
    let asp = w as f32 / h as f32;
    let k = (cam.fov * 0.5).tan();
    let key = cx.earth.sun_at(eye, sun);
    let mut px: Vec<Vec3> = (0..w * h)
        .into_par_iter()
        .map(|i| {
            let mut a = Vec3::ZERO;
            for s in 0..2 {
                let (x, y) = ((i % w) as f32 + 0.25 + 0.5 * s as f32, (i / w) as f32 + 0.75 - 0.5 * s as f32);
                let q = vec2((x / w as f32 * 2.0 - 1.0) * asp, 1.0 - y / h as f32 * 2.0) * k;
                let d = (cam.rot * vec3a(q.x, q.y, -1.0)).normalize();
                a += cx.earth.view(&cx.nz, eye, d, sun, rot, true) * 0.5;
                a += key * (130.0 * smooth(0.999_975, 0.999_99, d.dot(sun)));
            }
            a
        })
        .collect();
    let inv = cam.rot.inverse().as_dquat();
    let proj = |p: DVec3| -> Option<(f32, f32, f64)> {
        let q = inv * (p - eye);
        if q.z > -1.0 {
            return None;
        }
        let (x, y) = ((q.x / -q.z) as f32 / k / asp, (q.y / -q.z) as f32 / k);
        Some(((x * 0.5 + 0.5) * w as f32, (0.5 - y * 0.5) * h as f32, -q.z))
    };
    let u = h as f32 / 1080.0;
    for s in sp {
        let d = s.b - eye;
        let l = d.length();
        let dn = d / l;
        let b = eye.dot(dn);
        let disc = b * b - eye.length_squared() + R * R;
        if disc > 0.0 && -b - disc.sqrt() > 0.0 && -b - disc.sqrt() < l {
            continue;
        }
        let (Some(p), Some(q)) = (proj(s.a), proj(s.b)) else { continue };
        let len = ((p.0 - q.0).powi(2) + (p.1 - q.1).powi(2)).sqrt() / u.max(0.4);
        if len > 400.0 {
            continue;
        }
        let n = (len.ceil() as usize).clamp(1, 24);
        let r = (0.55 * u).max(0.40) * if s.own { 2.2 } else { (0.8 + 0.35 * s.c.x.max(0.0).powf(0.5)).min(1.8) };
        let e = s.c / (n as f32).powf(0.7) * (u * u).max(0.12) / (r * r) * 0.55;
        for i in 0..n {
            let t = (i as f32 + 0.5) / n as f32;
            let (x, y) = (p.0 + (q.0 - p.0) * t, p.1 + (q.1 - p.1) * t);
            let m = (r * 2.6).ceil() as i32;
            for yy in (y as i32 - m)..=(y as i32 + m) {
                for xx in (x as i32 - m)..=(x as i32 + m) {
                    if xx >= 0 && yy >= 0 && xx < w as i32 && yy < h as i32 {
                        let g = (xx as f32 + 0.5 - x).powi(2) + (yy as f32 + 0.5 - y).powi(2);
                        px[yy as usize * w + xx as usize] += e * (-g / (r * r)).exp();
                    }
                }
            }
        }
    }
    Film { w, h, px }
}
