use crate::render::Film;
use crate::util::*;
use glam::Vec3;
use rayon::prelude::*;

#[derive(Clone, Copy)]
pub struct Grade {
    pub ev: f32,
    pub sat: f32,
    pub bloom: f32,
    pub grain: f32,
    pub cool: f32,
}
impl Default for Grade {
    fn default() -> Self {
        Grade { ev: 1.9, sat: 0.8, bloom: 0.07, grain: 0.022, cool: 1.0 }
    }
}

fn half(p: &[Vec3], w: usize, h: usize) -> (Vec<Vec3>, usize, usize) {
    let (a, b) = (w.div_ceil(2), h.div_ceil(2));
    let q = (0..a * b)
        .into_par_iter()
        .map(|i| {
            let (x, y) = (i % a * 2, i / a * 2);
            let g = |x: usize, y: usize| p[y.min(h - 1) * w + x.min(w - 1)];
            (g(x, y) + g(x + 1, y) + g(x, y + 1) + g(x + 1, y + 1)) * 0.25
        })
        .collect();
    (q, a, b)
}

fn blur(p: &mut Vec<Vec3>, w: usize, h: usize, s: f32) {
    let r = (s * 2.5).ceil() as i32;
    let k: Vec<f32> = (-r..=r).map(|i| (-(i * i) as f32 / (2.0 * s * s)).exp()).collect();
    let n: f32 = k.iter().sum();
    for ax in 0..2 {
        let src = p.clone();
        p.par_iter_mut().enumerate().for_each(|(i, o)| {
            let (x, y) = ((i % w) as i32, (i / w) as i32);
            let mut a = Vec3::ZERO;
            for (j, q) in k.iter().enumerate() {
                let e = j as i32 - r;
                let (u, v) = if ax == 0 { ((x + e).clamp(0, w as i32 - 1), y) } else { (x, (y + e).clamp(0, h as i32 - 1)) };
                a += src[v as usize * w + u as usize] * *q;
            }
            *o = a / n;
        });
    }
}

fn up(p: &[Vec3], w: usize, h: usize, x: f32, y: f32) -> Vec3 {
    let (x, y) = ((x - 0.5).clamp(0.0, w as f32 - 1.001), (y - 0.5).clamp(0.0, h as f32 - 1.001));
    let (a, b) = (x as usize, y as usize);
    let (u, v) = (x - a as f32, y - b as f32);
    let g = |i: usize, j: usize| p[j.min(h - 1) * w + i.min(w - 1)];
    g(a, b).lerp(g(a + 1, b), u).lerp(g(a, b + 1).lerp(g(a + 1, b + 1), u), v)
}

fn curve(x: f32) -> f32 {
    let x = x.max(0.0);
    let y = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
    y.clamp(0.0, 1.0)
}

pub fn finish(f: &Film, g: &Grade, seed: u64) -> Vec<u8> {
    let (w, h) = (f.w, f.h);
    let gain = 2f32.powf(g.ev);
    let src: Vec<Vec3> = f.px.par_iter().map(|p| *p * gain).collect();
    let mut pyr = vec![];
    let mut cur = (src.iter().map(|p| (*p - Vec3::splat(0.75)).max(Vec3::ZERO).min(Vec3::splat(24.0))).collect::<Vec<_>>(), w, h);
    let lv = if h > 700 { 6 } else { 5 };
    for i in 0..lv {
        cur = half(&cur.0, cur.1, cur.2);
        if i > 0 {
            let mut q = cur.clone();
            blur(&mut q.0, q.1, q.2, 1.6);
            pyr.push(q);
        }
    }
    let wt = [1.0, 0.8, 0.55, 0.5, 0.45];
    let mut out = vec![0u8; w * h * 3];
    out.par_chunks_mut(w * 3).enumerate().for_each(|(y, row)| {
        let mut rng = Rng::new(seed.wrapping_mul(7919) ^ (y as u64) << 20);
        for x in 0..w {
            let mut c = src[y * w + x];
            for (i, p) in pyr.iter().enumerate() {
                c += up(&p.0, p.1, p.2, (x as f32 + 0.5) * p.1 as f32 / w as f32, (y as f32 + 0.5) * p.2 as f32 / h as f32) * wt[i] * g.bloom * vec_tint(i);
            }
            let (u, v) = ((x as f32 / w as f32 - 0.5) * 2.0, (y as f32 / h as f32 - 0.5) * 2.0);
            c *= 1.0 - 0.16 * (u * u * 0.8 + v * v * 0.5);
            let l = c.dot(Vec3::new(0.2126, 0.7152, 0.0722));
            c = Vec3::splat(l).lerp(c, g.sat).max(Vec3::ZERO);
            let k = smooth(0.0, 0.5, l);
            c *= Vec3::new(1.0 - 0.07 * g.cool * (1.0 - k), 1.0, 1.0 + 0.12 * g.cool * (1.0 - k));
            let mut q = [curve(c.x * 0.72), curve(c.y * 0.72), curve(c.z * 0.72)];
            let ll = (q[0] + q[1] + q[2]) / 3.0;
            let gr = rng.n() * g.grain * (0.35 + 1.3 * (ll * (1.0 - ll)).sqrt());
            for (i, v) in q.iter_mut().enumerate() {
                let e = v.powf(1.0 / 2.2) + gr + (rng.u() - 0.5) / 255.0;
                row[x * 3 + i] = (e * 255.0 + 0.5).clamp(0.0, 255.0) as u8;
            }
        }
    });
    out
}

fn vec_tint(i: usize) -> Vec3 {
    [Vec3::ONE, Vec3::new(1.0, 0.97, 0.94), Vec3::new(1.0, 0.92, 0.86), Vec3::new(0.95, 0.95, 1.0), Vec3::new(0.85, 0.93, 1.1)][i.min(4)]
}
