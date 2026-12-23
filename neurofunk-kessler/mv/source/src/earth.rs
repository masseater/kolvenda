use crate::util::*;
use glam::{DVec3, Quat, Vec3, Vec3A, vec3, vec3a};
use rayon::prelude::*;

pub const R: f64 = 6371.0;
const TOP: f64 = 100.0;
const RAY: Vec3 = vec3(5.8e-3, 13.5e-3, 33.1e-3);
const MIE: f32 = 3.2e-3;
const OZO: Vec3 = vec3(0.65e-3, 1.88e-3, 0.085e-3);

struct Tex {
    w: usize,
    h: usize,
    c: usize,
    d: Vec<u8>,
}
impl Tex {
    fn load(p: &str, c: usize) -> Tex {
        let i = image::open(p).unwrap_or_else(|e| panic!("{p}: {e}"));
        let (w, h) = (i.width() as usize, i.height() as usize);
        let d = if c == 3 { i.to_rgb8().into_raw() } else { i.to_luma8().into_raw() };
        Tex { w, h, c, d }
    }
    fn at(&self, u: f32, v: f32) -> [f32; 3] {
        let x = u.rem_euclid(1.0) * self.w as f32 - 0.5;
        let y = (v * self.h as f32 - 0.5).clamp(0.0, self.h as f32 - 1.001);
        let (fx, fy) = (x.floor(), y.floor());
        let (tx, ty) = (x - fx, y - fy);
        let (x0, y0) = ((fx as i64).rem_euclid(self.w as i64) as usize, fy as usize);
        let (x1, y1) = ((x0 + 1) % self.w, (y0 + 1).min(self.h - 1));
        let g = |x: usize, y: usize, k: usize| self.d[(y * self.w + x) * self.c + k % self.c] as f32 / 255.0;
        std::array::from_fn(|k| {
            let a = g(x0, y0, k) * (1.0 - tx) + g(x1, y0, k) * tx;
            let b = g(x0, y1, k) * (1.0 - tx) + g(x1, y1, k) * tx;
            a * (1.0 - ty) + b * ty
        })
    }
}

pub struct Earth {
    land: Tex,
    cloud: Tex,
    night: Tex,
    water: Tex,
    lut: Vec<Vec3>,
}
const LH: usize = 128;
const LM: usize = 512;

fn dens(h: f64) -> Vec3 {
    vec3((-h / 8.0).exp() as f32, (-h / 1.2).exp() as f32, (1.0 - (h - 25.0).abs() / 15.0).max(0.0) as f32)
}
fn ext(d: Vec3) -> Vec3 {
    RAY * d.x + Vec3::splat(MIE * 1.1 * d.y) + OZO * d.z
}
fn hits(o: DVec3, d: DVec3, r: f64) -> Option<(f64, f64)> {
    let b = o.dot(d);
    let q = b * b - o.length_squared() + r * r;
    (q >= 0.0).then(|| (-b - q.sqrt(), -b + q.sqrt()))
}

impl Earth {
    pub fn new(dir: &str) -> Earth {
        let lut = (0..LH * LM)
            .into_par_iter()
            .map(|i| {
                let h = ((i / LM) as f64 / (LH - 1) as f64).powi(2) * TOP;
                let mu = (i % LM) as f64 / (LM - 1) as f64 * 1.35 - 0.35;
                let o = DVec3::new(0.0, R + h + 0.01, 0.0);
                let d = DVec3::new((1.0 - mu * mu).max(0.0).sqrt(), mu, 0.0);
                let horizon = -(1.0 - (R / (R + h + 0.01)).powi(2)).max(0.0).sqrt();
                let vis = smooth(-0.005, 0.005, (mu - horizon) as f32);
                if vis <= 0.0 {
                    return Vec3::ZERO;
                }
                let l = hits(o, d, R + TOP).map_or(0.0, |t| t.1);
                let n = 48;
                let mut a = Vec3::ZERO;
                for k in 0..n {
                    let p = o + d * (l * (k as f64 + 0.5) / n as f64);
                    a += ext(dens((p.length() - R).max(0.0)));
                }
                (-a * (l / n as f64) as f32).exp() * vis
            })
            .collect();
        Earth {
            land: Tex::load(&format!("{dir}/earth-blue-marble.jpg"), 3),
            cloud: Tex::load(&format!("{dir}/earth_clouds_4096x2048.jpg"), 1),
            night: Tex::load(&format!("{dir}/earth_nightlights_2048x1024.jpg"), 3),
            water: Tex::load(&format!("{dir}/specular_map_2048x1024.jpg"), 1),
            lut,
        }
    }
    fn sunlit(&self, h: f32, mu: f32) -> Vec3 {
        let y = (h.max(0.0) / TOP as f32).sqrt().min(1.0) * (LH - 1) as f32;
        let x = ((mu + 0.35) / 1.35).clamp(0.0, 1.0) * (LM - 1) as f32;
        let (x0, y0) = ((x as usize).min(LM - 2), (y as usize).min(LH - 2));
        let (tx, ty) = (x - x0 as f32, y - y0 as f32);
        let g = |a: usize, b: usize| self.lut[b * LM + a];
        g(x0, y0).lerp(g(x0 + 1, y0), tx).lerp(g(x0, y0 + 1).lerp(g(x0 + 1, y0 + 1), tx), ty)
    }
    fn clouds(&self, nz: &Noise, g: Vec3A, fine: bool) -> f32 {
        let u = 0.5 + g.x.atan2(g.z) / std::f32::consts::TAU;
        let v = g.y.clamp(-1.0, 1.0).acos() / std::f32::consts::PI;
        let c = self.cloud.at(u, v)[0];
        if !fine {
            return smooth(0.12, 0.85, c);
        }
        let a = nz.soft.at(g * 9.0)[0] - 0.5;
        let b = nz.soft.at(g * 41.0 + Vec3A::splat(0.3))[0] - 0.5;
        let e = nz.soft.at(g * 150.0 + Vec3A::splat(0.7))[0] - 0.5;
        let k = c + (a * 0.9 + b * 1.1 + e * 0.95) * (0.10 + 1.9 * c * (1.0 - c));
        smooth(0.2, 0.86, k)
    }
    pub fn sun_at(&self, c: DVec3, sun: Vec3A) -> Vec3 {
        let d = sun.as_dvec3().normalize();
        if hits(c, d, R).is_some_and(|g| g.0 > 0.0) {
            return Vec3::ZERO;
        }
        let Some((a, b)) = hits(c, d, R + TOP) else { return Vec3::ONE };
        if b <= 0.0 {
            return Vec3::ONE;
        }
        let a = a.max(0.0);
        let n = 40;
        let dt = (b - a) / n as f64;
        let e = (0..n).map(|i| ext(dens(((c + d * (a + (i as f64 + 0.5) * dt)).length() - R).max(0.0)))).sum::<Vec3>();
        (-e * dt as f32).exp()
    }
    pub fn view(&self, nz: &Noise, c: DVec3, d: Vec3A, sun: Vec3A, rot: Quat, fine: bool) -> Vec3 {
        let dd = d.as_dvec3().normalize();
        let Some((ta, tb)) = hits(c, dd, R + TOP) else { return Vec3::ZERO };
        if tb <= 0.0 {
            return Vec3::ZERO;
        }
        let t0 = ta.max(0.0);
        let gr = hits(c, dd, R).filter(|g| g.0 > 0.0);
        let t1 = gr.map_or(tb, |g| g.0);
        let n = if fine { 22 } else { 8 };
        let dt = ((t1 - t0) / n as f64) as f32;
        let mu = d.dot(sun);
        let pr = 0.0597 * (1.0 + mu * mu);
        let gg = 0.76f32;
        let pm = 0.1194 * (1.0 - gg * gg) * (1.0 + mu * mu) / ((2.0 + gg * gg) * (1.0 + gg * gg - 2.0 * gg * mu).powf(1.5));
        let mut l = Vec3::ZERO;
        let mut tr = Vec3::ONE;
        for i in 0..n {
            let p = c + dd * (t0 + (i as f64 + 0.5) * dt as f64);
            let r = p.length();
            let h = (r - R).max(0.0);
            let de = dens(h);
            let e = (-ext(de) * dt).exp();
            let ms = (p.as_vec3a().dot(sun)) / r as f32;
            let s = self.sunlit(h as f32, ms);
            let amb = 0.045 * smooth(-0.12, 0.3, ms);
            let scat = RAY * de.x * (s * pr + Vec3::splat(amb * 0.35)) + Vec3::splat(MIE * de.y) * (s * pm + Vec3::splat(amb * 0.35));
            l += tr * scat * dt;
            tr *= e;
        }
        if let Some((tg, _)) = gr {
            let p = (c + dd * tg).normalize().as_vec3a();
            let g = rot * p;
            let u = 0.5 + g.x.atan2(g.z) / std::f32::consts::TAU;
            let v = g.y.clamp(-1.0, 1.0).acos() / std::f32::consts::PI;
            let lin = |x: [f32; 3]| Vec3::from(x.map(|k| k.powf(2.2)));
            let base = lin(self.land.at(u, v)) * 0.95;
            let water = self.water.at(u, v)[0];
            let ms = p.dot(sun);
            let s = self.sunlit(0.1, ms);
            let cl = self.clouds(nz, g, fine);
            let gs = rot * sun;
            let tang = gs - g * gs.dot(g);
            let step = tang * (0.0016 / (ms.abs() + 0.12)).min(0.008);
            let (sh, rel) = if fine {
                let q = self.clouds(nz, (g + step).normalize(), true);
                (1.0 - 0.7 * q, (cl - q) * 1.5)
            } else {
                (1.0 - 0.5 * cl, 0.0)
            };
            let sc = self.sunlit(9.0, ms).lerp(Vec3::splat(self.sunlit(9.0, ms).max_element()), 0.45);
            let sky = vec3(0.35, 0.55, 1.0) * 0.07 * smooth(-0.15, 0.4, ms);
            let day = ms.max(0.0);
            let mut ground = base * (s * day * sh + sky) * 0.3183;
            let h = (sun - d).normalize();
            let nh = p.dot(h).max(0.0);
            let a2 = 0.022f32;
            let sp = a2 / (3.1416 * (nh * nh * (a2 - 1.0) + 1.0).powi(2));
            let fr = 0.02 + 0.98 * (1.0 - h.dot(sun).max(0.0)).powi(5);
            ground += s * (water * sp * fr * 0.25 * sh * smooth(0.0, 0.1, ms));
            let night = lin(self.night.at(u, v)) * 0.017 * smooth(0.05, -0.12, ms);
            let spots = if fine && night.max_element() > 1e-6 {
                let mut a = 0.0;
                for (f, s) in [(520.0f32, 1u64), (1300.0, 2)] {
                    let q = g * f - Vec3A::splat(0.5);
                    let b = q.floor();
                    for i in 0..8 {
                        let c = b + vec3a((i & 1) as f32, (i >> 1 & 1) as f32, (i >> 2) as f32);
                        let k = |n: u64| h3(c.x as i32, c.y as i32, c.z as i32, s * 10 + n);
                        let p = c + vec3a(k(1), k(2), k(3)) - Vec3A::splat(0.5);
                        a += k(4).powi(5) * 13.0 * (-(q - p).length_squared() / 0.05).exp();
                    }
                }
                0.10 + a
            } else {
                1.0
            };
            ground += night * spots * vec3(1.0, 0.72, 0.40);
            let cloud = (sc * (day * (1.0 + rel) + 0.02).max(0.0) * 0.82 + sky) * 0.3183;
            l += tr * ground.lerp(cloud, cl);
        }
        l
    }
}

pub struct Env {
    d: Vec<Vec3>,
    pub mean: Vec3,
}
const EW: usize = 160;
const EH: usize = 80;
impl Env {
    pub fn make(e: &Earth, nz: &Noise, c: DVec3, sun: Vec3A, rot: Quat) -> Env {
        let d: Vec<Vec3> = (0..EW * EH)
            .into_par_iter()
            .map(|i| {
                let (u, v) = (((i % EW) as f32 + 0.5) / EW as f32, ((i / EW) as f32 + 0.5) / EH as f32);
                let (a, b) = (u * std::f32::consts::TAU, v * std::f32::consts::PI);
                e.view(nz, c, vec3a(b.sin() * a.cos(), b.cos(), b.sin() * a.sin()), sun, rot, false)
            })
            .collect();
        let mean = d.iter().sum::<Vec3>() / d.len() as f32;
        Env { d, mean }
    }
    #[inline]
    pub fn at(&self, d: Vec3A) -> Vec3 {
        let u = (d.z.atan2(d.x) / std::f32::consts::TAU).rem_euclid(1.0);
        let v = d.y.clamp(-1.0, 1.0).acos() / std::f32::consts::PI;
        let x = ((u * EW as f32) as usize).min(EW - 1);
        let y = ((v * EH as f32) as usize).min(EH - 1);
        self.d[y * EW + x]
    }
}
