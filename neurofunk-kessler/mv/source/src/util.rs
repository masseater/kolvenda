use glam::{Vec3, Vec3A, vec3a};

#[derive(Clone)]
pub struct Rng(pub u64);
impl Rng {
    pub fn new(s: u64) -> Self {
        Rng(mix(s ^ 0x9e37_79b9_7f4a_7c15))
    }
    pub fn u(&mut self) -> f32 {
        self.0 = self.0.wrapping_add(0x9e37_79b9_7f4a_7c15);
        (mix(self.0) >> 40) as f32 / 16_777_216.0
    }
    pub fn r(&mut self, a: f32, b: f32) -> f32 {
        a + (b - a) * self.u()
    }
    pub fn n(&mut self) -> f32 {
        (-2.0 * self.u().max(1e-7).ln()).sqrt() * (std::f32::consts::TAU * self.u()).cos()
    }
    pub fn dir(&mut self) -> Vec3A {
        let z = self.r(-1.0, 1.0);
        let a = self.u() * std::f32::consts::TAU;
        let r = (1.0 - z * z).max(0.0).sqrt();
        vec3a(r * a.cos(), r * a.sin(), z)
    }
}

pub fn mix(mut z: u64) -> u64 {
    z = (z ^ (z >> 30)).wrapping_mul(0xbf58_476d_1ce4_e5b9);
    z = (z ^ (z >> 27)).wrapping_mul(0x94d0_49bb_1331_11eb);
    z ^ (z >> 31)
}

pub fn h3(x: i32, y: i32, z: i32, s: u64) -> f32 {
    let k = (x as u32 as u64) | ((y as u32 as u64) << 21) ^ ((z as u32 as u64) << 42) ^ s.wrapping_mul(0x517c_c1b7_2722_0a95);
    (mix(k) >> 40) as f32 / 16_777_216.0
}

pub fn smooth(a: f32, b: f32, x: f32) -> f32 {
    let t = ((x - a) / (b - a)).clamp(0.0, 1.0);
    t * t * (3.0 - 2.0 * t)
}

pub fn basis(n: Vec3A) -> (Vec3A, Vec3A) {
    let s = if n.z >= 0.0 { 1.0 } else { -1.0 };
    let a = -1.0 / (s + n.z);
    let b = n.x * n.y * a;
    (vec3a(1.0 + s * n.x * n.x * a, s * b, -s * n.x), vec3a(b, s + n.y * n.y * a, -n.y))
}

pub struct Vol<const C: usize> {
    pub n: usize,
    pub d: Vec<[f32; C]>,
}
impl<const C: usize> Vol<C> {
    pub fn make(n: usize, f: impl Fn(usize, usize, usize) -> [f32; C] + Sync) -> Self {
        use rayon::prelude::*;
        let d = (0..n * n * n).into_par_iter().map(|i| f(i % n, i / n % n, i / n / n)).collect();
        Vol { n, d }
    }
    #[inline]
    pub fn at(&self, p: Vec3A) -> [f32; C] {
        let q = p * self.n as f32;
        let f = q.floor();
        let t = q - f;
        let m = self.n as i32 - 1;
        let (x, y, z) = (f.x as i32 & m, f.y as i32 & m, f.z as i32 & m);
        let n = self.n;
        let g = |a: i32, b: i32, c: i32| &self.d[((x + a) & m) as usize + n * (((y + b) & m) as usize + n * ((z + c) & m) as usize)];
        let c = [g(0, 0, 0), g(1, 0, 0), g(0, 1, 0), g(1, 1, 0), g(0, 0, 1), g(1, 0, 1), g(0, 1, 1), g(1, 1, 1)];
        std::array::from_fn(|k| {
            let l = |a: f32, b: f32, t: f32| a + (b - a) * t;
            let y0 = l(l(c[0][k], c[1][k], t.x), l(c[2][k], c[3][k], t.x), t.y);
            let y1 = l(l(c[4][k], c[5][k], t.x), l(c[6][k], c[7][k], t.x), t.y);
            l(y0, y1, t.z)
        })
    }
}

pub struct Noise {
    pub foil: Vol<3>,
    pub soft: Vol<1>,
}
impl Noise {
    pub fn new() -> Self {
        let n = 64usize;
        let cells = 7i32;
        let foil = Vol::make(n, |x, y, z| {
            let p = Vec3::new(x as f32, y as f32, z as f32) / n as f32 * cells as f32;
            let b = p.floor();
            let mut best = (9e9f32, [0.0; 3]);
            let mut sec = 9e9f32;
            for i in 0..27 {
                let o = Vec3::new((i % 3) as f32 - 1.0, (i / 3 % 3) as f32 - 1.0, (i / 9) as f32 - 1.0);
                let c = b + o;
                let w = |v: f32| (v as i32).rem_euclid(cells);
                let (cx, cy, cz) = (w(c.x), w(c.y), w(c.z));
                let j = Vec3::new(h3(cx, cy, cz, 1), h3(cx, cy, cz, 2), h3(cx, cy, cz, 3));
                let d = (c + j - p).length_squared();
                if d < best.0 {
                    sec = best.0;
                    best = (d, [h3(cx, cy, cz, 4) * 2.0 - 1.0, h3(cx, cy, cz, 5) * 2.0 - 1.0, h3(cx, cy, cz, 6) * 2.0 - 1.0]);
                } else if d < sec {
                    sec = d;
                }
            }
            let edge = 0.35 + 0.65 * smooth(0.0, 0.12, sec.sqrt() - best.0.sqrt());
            best.1.map(|v| v * edge)
        });
        let soft = Vol::make(n, |x, y, z| {
            let mut v = 0.0;
            let mut a = 0.5;
            let mut c = 4i32;
            for o in 0..4u64 {
                let p = Vec3::new(x as f32, y as f32, z as f32) / n as f32 * c as f32;
                let b = p.floor();
                let t = p - b;
                let t = t * t * (Vec3::splat(3.0) - 2.0 * t);
                let g = |i: i32, j: i32, k: i32| h3((b.x as i32 + i) % c, (b.y as i32 + j) % c, (b.z as i32 + k) % c, 20 + o);
                let l = |a: f32, b: f32, t: f32| a + (b - a) * t;
                let y0 = l(l(g(0, 0, 0), g(1, 0, 0), t.x), l(g(0, 1, 0), g(1, 1, 0), t.x), t.y);
                let y1 = l(l(g(0, 0, 1), g(1, 0, 1), t.x), l(g(0, 1, 1), g(1, 1, 1), t.x), t.y);
                v += a * l(y0, y1, t.z);
                a *= 0.55;
                c *= 2;
            }
            [v]
        });
        Noise { foil, soft }
    }
}
