use crate::gas::Body;
use glam::{Vec2, Vec3, vec2, vec3};
use rayon::prelude::*;

pub struct Wave {
    pub w: usize,
    pub h: usize,
    p: Vec<f32>,
    o: Vec<f32>,
    n: Vec<f32>,
    damp: Vec<f32>,
    pub solid: Vec<f32>,
}

pub struct Horn {
    pub p: Vec2,
    pub n: Vec2,
    pub len: f32,
}

impl Wave {
    pub fn new(w: usize, h: usize) -> Wave {
        let m = 60.0;
        let damp = (0..w * h)
            .map(|i| {
                let (x, y) = ((i % w) as f32, (i / w) as f32);
                let d = x.min(y).min(w as f32 - 1.0 - x).min(h as f32 - 1.0 - y);
                let k = (1.0 - d / m).max(0.0);
                1.0 - 0.09 * k * k
            })
            .collect();
        Wave { w, h, p: vec![0.0; w * h], o: vec![0.0; w * h], n: vec![0.0; w * h], damp, solid: vec![0.0; w * h] }
    }
    pub fn step(&mut self, src: &[(Horn, f32)], loss: f32) {
        let (w, h) = (self.w, self.h);
        for (s, a) in src {
            let t = vec2(-s.n.y, s.n.x);
            let k = s.len.ceil() as i32;
            for i in -k..=k {
                let q = s.p + t * (i as f32 * 0.5);
                let (x, y) = (q.x as i32, q.y as i32);
                if x > 1 && y > 1 && x < w as i32 - 2 && y < h as i32 - 2 {
                    let e = 1.0 - (i as f32 / (k as f32 + 1.0)).powi(2);
                    self.p[y as usize * w + x as usize] += a * e;
                }
            }
        }
        let (p, o, d, s) = (&self.p, &self.o, &self.damp, &self.solid);
        self.n.par_chunks_mut(w).enumerate().for_each(|(y, n)| {
            if y == 0 || y == h - 1 {
                return;
            }
            let i = y * w;
            let (c, u, b) = (&p[i..i + w], &p[i - w..i], &p[i + w..i + 2 * w]);
            let (ou, ob) = (&p[i.saturating_sub(w)..], &p[i + w..]);
            let _ = (ou, ob);
            let o = &o[i..i + w];
            let d = &d[i..i + w];
            let s = &s[i..i + w];
            for x in 1..w - 1 {
                let lap = c[x - 1] + c[x + 1] + u[x] + b[x] - 4.0 * c[x];
                let v = (c[x] - o[x]) * loss;
                n[x] = (c[x] + v + 0.42 * lap) * d[x] * (1.0 - s[x]);
            }
        });
        std::mem::swap(&mut self.o, &mut self.p);
        std::mem::swap(&mut self.p, &mut self.n);
    }
    pub fn stamp(&mut self, body: &[Body]) {
        self.solid.fill(0.0);
        for b in body {
            let rot = Vec2::from_angle(b.a);
            let pt: Vec<Vec2> = b.poly.iter().map(|q| rot.rotate(*q) + b.p).collect();
            let y0 = pt.iter().map(|p| p.y).fold(f32::MAX, f32::min).max(0.0) as usize;
            let y1 = pt.iter().map(|p| p.y).fold(f32::MIN, f32::max).clamp(0.0, self.h as f32 - 1.0) as usize;
            for y in y0..=y1 {
                let fy = y as f32 + 0.01;
                let mut xs = vec![];
                for i in 0..pt.len() {
                    let (a, c) = (pt[i], pt[(i + 1) % pt.len()]);
                    if (a.y <= fy) != (c.y <= fy) {
                        xs.push(a.x + (fy - a.y) / (c.y - a.y) * (c.x - a.x));
                    }
                }
                xs.sort_by(f32::total_cmp);
                for s in xs.chunks_exact(2) {
                    for x in (s[0].max(0.0) as usize)..=(s[1].clamp(0.0, self.w as f32 - 1.0) as usize) {
                        self.solid[y * self.w + x] = 1.0;
                    }
                }
            }
        }
    }
    pub fn film(&self, knife: f32, gain: f32) -> Vec<Vec3> {
        let (w, h) = (self.w, self.h);
        let (kc, ks) = (knife.cos(), knife.sin());
        let p = &self.p;
        (0..w * h)
            .into_par_iter()
            .map(|i| {
                let (x, y) = (i % w, i / w);
                if self.solid[i] > 0.0 || x == 0 || y == 0 || x == w - 1 || y == h - 1 {
                    return Vec3::ZERO;
                }
                let (gx, gy) = ((p[i + 1] - p[i - 1]) * 0.5, (p[i + w] - p[i - w]) * 0.5);
                let s = (gx * kc + gy * ks) * gain;
                let m = (gx * gx + gy * gy).sqrt() * gain;
                let l = 0.03 + 0.30 * m / (1.0 + m) + 0.55 * s / (1.0 + s.abs());
                Vec3::splat(l.max(0.0)) * vec3(0.92, 1.0, 1.06)
            })
            .collect()
    }
}
