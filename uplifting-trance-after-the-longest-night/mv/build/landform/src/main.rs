use std::{cmp::Ordering, collections::BinaryHeap};

const TILE: f64 = 16384.0;

fn hash(x: i64, y: i64, s: u64) -> f64 {
    let mut h = (x as u64).wrapping_mul(0x9E3779B97F4A7C15) ^ (y as u64).wrapping_mul(0xC2B2AE3D27D4EB4F) ^ s.wrapping_mul(0x165667B19E3779F9);
    h ^= h >> 32;
    h = h.wrapping_mul(0xD6E8FEB86659FD93);
    h ^= h >> 32;
    h = h.wrapping_mul(0xD6E8FEB86659FD93);
    h ^= h >> 32;
    (h >> 11) as f64 / (1u64 << 53) as f64
}

fn perlin(x: f64, y: f64, per: i64, s: u64) -> f64 {
    let (i, j) = (x.floor(), y.floor());
    let (a, b) = (x - i, y - j);
    let g = |p: i64, q: i64, dx: f64, dy: f64| {
        let t = hash((i as i64 + p).rem_euclid(per), (j as i64 + q).rem_euclid(per), s) * std::f64::consts::TAU;
        t.cos() * dx + t.sin() * dy
    };
    let f = |t: f64| t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
    let (u, v) = (f(a), f(b));
    let top = g(0, 0, a, b) * (1.0 - u) + g(1, 0, a - 1.0, b) * u;
    let bot = g(0, 1, a, b - 1.0) * (1.0 - u) + g(1, 1, a - 1.0, b - 1.0) * u;
    (top * (1.0 - v) + bot * v) * 1.5
}

fn fbm(x: f64, y: f64, per: i64, oct: usize, s: u64) -> f64 {
    let (mut a, mut p, mut o) = (1.0, per, 0.0);
    for k in 0..oct {
        o += perlin(x * p as f64, y * p as f64, p, s + k as u64) * a;
        a *= 0.5;
        p *= 2;
    }
    o
}

fn smooth(a: f64, b: f64, x: f64) -> f64 {
    let t = ((x - a) / (b - a)).clamp(0.0, 1.0);
    t * t * (3.0 - 2.0 * t)
}

fn bump(x: f64, y: f64, cx: f64, cy: f64, rx: f64, ry: f64, turn: f64) -> f64 {
    let wrap = |d: f64| d - d.round();
    let (dx, dy) = (wrap(x - cx), wrap(y - cy));
    let (c, s) = (turn.cos(), turn.sin());
    let (u, v) = ((dx * c + dy * s) / rx, (dy * c - dx * s) / ry);
    (u * u + v * v).sqrt()
}

fn lake(x: f64, y: f64) -> f64 {
    let w = 0.028 * fbm(x, y, 7, 4, 11);
    let main = bump(x, y, 0.5, 0.5, 0.185, 0.085, -0.35);
    let arm = bump(x, y, 0.385, 0.6, 0.05, 0.115, 0.55);
    let bay = bump(x, y, 0.655, 0.41, 0.075, 0.05, 0.5);
    let tarn = bump(x, y, 0.14, 0.13, 0.05, 0.035, 0.8);
    let far = bump(x, y, 0.93, 0.78, 0.08, 0.05, 1.2);
    (main.min(arm).min(bay).min(tarn).min(far) - 1.0) * 0.09 + w
}

fn uplift(x: f64, y: f64) -> f64 {
    let l = lake(x, y);
    let shore = smooth(0.0, 0.07, l);
    let north = 1.0 - smooth(0.2, 1.25, bump(x, y, 0.48, 0.255, 0.27, 0.115, 0.12));
    let peak = (1.0 - smooth(0.0, 1.0, bump(x, y, 0.462, 0.262, 0.05, 0.045, 0.4))) * 2.0 + (1.0 - smooth(0.0, 1.0, bump(x, y, 0.56, 0.262, 0.035, 0.04, 0.0)));
    let east = 1.0 - smooth(0.1, 1.2, bump(x, y, 0.83, 0.5, 0.1, 0.2, 0.2));
    let west = 1.0 - smooth(0.1, 1.2, bump(x, y, 0.2, 0.45, 0.1, 0.17, -0.3));
    let south = 1.0 - smooth(0.1, 1.2, bump(x, y, 0.62, 0.77, 0.2, 0.1, 0.35));
    let r = (0.62 + 0.55 * fbm(x, y, 5, 4, 3)).max(0.12);
    shore * r * (0.3 + 1.15 * north + 0.6 * peak + 0.8 * east + 0.8 * west + 0.6 * south)
}

#[derive(PartialEq)]
struct Cell(f32, u32);
impl Eq for Cell {}
impl PartialOrd for Cell {
    fn partial_cmp(&self, o: &Self) -> Option<Ordering> {
        Some(self.cmp(o))
    }
}
impl Ord for Cell {
    fn cmp(&self, o: &Self) -> Ordering {
        o.0.total_cmp(&self.0).then(o.1.cmp(&self.1))
    }
}

struct Land {
    n: usize,
    h: Vec<f64>,
    base: Vec<bool>,
    up: Vec<f64>,
    hard: Vec<f64>,
    area: Vec<f64>,
}

impl Land {
    fn new(n: usize, h: Vec<f64>) -> Self {
        let at = |i: usize| ((i % n) as f64 / n as f64, (i / n) as f64 / n as f64);
        let base = (0..n * n).map(|i| lake(at(i).0, at(i).1) < 0.0).collect();
        let up = (0..n * n).map(|i| uplift(at(i).0, at(i).1)).collect();
        let hard = (0..n * n).map(|i| (1.0 + 0.75 * fbm(at(i).0, at(i).1, 19, 4, 23)).max(0.25)).collect();
        Land { n, h, base, up, hard, area: vec![1.0; n * n] }
    }

    fn near(&self, i: usize) -> [(usize, f64); 8] {
        let n = self.n;
        let (x, y) = (i % n, i / n);
        let (l, r, u, d) = ((x + n - 1) % n, (x + 1) % n, (y + n - 1) % n * n, (y + 1) % n * n);
        let c = y * n;
        let s = std::f64::consts::SQRT_2;
        [(c + l, 1.0), (c + r, 1.0), (u + x, 1.0), (d + x, 1.0), (u + l, s), (u + r, s), (d + l, s), (d + r, s)]
    }

    fn step(&mut self, dt: f64, k: f64, m: f64, talus: f64) {
        let n2 = self.n * self.n;
        let dx = TILE / self.n as f64;
        for i in 0..n2 {
            self.h[i] = if self.base[i] { 0.0 } else { self.h[i] + self.up[i] * dt };
        }
        let mut order: Vec<u32> = Vec::with_capacity(n2);
        let mut to = vec![u32::MAX; n2];
        let mut dist = vec![1.0f64; n2];
        let mut seen = vec![false; n2];
        let mut fill = self.h.clone();
        let mut q = BinaryHeap::with_capacity(n2 / 4);
        for i in 0..n2 {
            if self.base[i] {
                seen[i] = true;
                q.push(Cell(0.0, i as u32));
            }
        }
        while let Some(Cell(_, i)) = q.pop() {
            let i = i as usize;
            order.push(i as u32);
            for (j, d) in self.near(i) {
                if !seen[j] {
                    seen[j] = true;
                    fill[j] = self.h[j].max(fill[i] + 1e-3);
                    to[j] = i as u32;
                    dist[j] = d * dx;
                    q.push(Cell(fill[j] as f32, j as u32));
                }
            }
        }
        for i in 0..n2 {
            if self.base[i] {
                continue;
            }
            let (mut best, mut b) = (0.0, to[i]);
            let pick = |j: usize| 0.75 + 0.5 * hash(i as i64, j as i64, self.n as u64);
            for (j, d) in self.near(i) {
                let s = (fill[i] - fill[j]) / d * pick(j);
                if s > best {
                    best = s;
                    b = j as u32;
                    dist[i] = d * dx;
                }
            }
            to[i] = b;
        }
        self.area = vec![dx * dx; n2];
        for &i in order.iter().rev() {
            let i = i as usize;
            if to[i] != u32::MAX && !self.base[i] {
                let a = self.area[i];
                self.area[to[i] as usize] += a;
            }
        }
        for &i in &order {
            let i = i as usize;
            if self.base[i] || to[i] == u32::MAX {
                continue;
            }
            let hr = self.h[to[i] as usize];
            let f = k * self.hard[i] * dt * self.area[i].powf(m) / dist[i];
            let mut h = (self.h[i].max(hr) + f * hr) / (1.0 + f);
            let lim = hr + talus * dist[i] * (0.8 + 0.4 * self.hard[i].min(1.6));
            if h > lim {
                h = lim + (h - lim) * 0.35;
            }
            self.h[i] = h;
        }
    }

    fn soften(&mut self, k: f64) {
        let o = self.h.clone();
        for i in 0..o.len() {
            if self.base[i] {
                continue;
            }
            let s: f64 = self.near(i)[..4].iter().map(|(j, _)| o[*j]).sum();
            self.h[i] = o[i] + k * (s / 4.0 - o[i]);
        }
    }

    fn finer(&self, rough: f64, seed: u64) -> Land {
        let (n, m) = (self.n, self.n * 2);
        let get = |x: i64, y: i64| self.h[y.rem_euclid(n as i64) as usize * n + x.rem_euclid(n as i64) as usize];
        let w = |t: f64| [((-0.5 * t + 1.0) * t - 0.5) * t, (1.5 * t - 2.5) * t * t + 1.0, ((-1.5 * t + 2.0) * t + 0.5) * t, (0.5 * t - 0.5) * t * t];
        let mut h = vec![0.0; m * m];
        for y in 0..m {
            for x in 0..m {
                let (fx, fy) = (x as f64 / 2.0, y as f64 / 2.0);
                let (i, j) = (fx.floor(), fy.floor());
                let (wx, wy) = (w(fx - i), w(fy - j));
                let mut v = 0.0;
                for (b, wy) in wy.iter().enumerate() {
                    for (a, wx) in wx.iter().enumerate() {
                        v += wx * wy * get(i as i64 + a as i64 - 1, j as i64 + b as i64 - 1);
                    }
                }
                let r = perlin(x as f64 / 3.0, y as f64 / 3.0, m as i64 / 3, seed) + (hash(x as i64, y as i64, seed) - 0.5) * 0.7;
                h[y * m + x] = v + r * rough * smooth(5.0, 160.0, v);
            }
        }
        Land::new(m, h)
    }
}

fn main() {
    let t0 = std::time::Instant::now();
    let n = 256;
    let h = (0..n * n).map(|i| 20.0 * (1.0 + fbm((i % n) as f64 / n as f64, (i / n) as f64 / n as f64, 9, 5, 71))).collect();
    let mut l = Land::new(n, h);
    let (k, m) = (0.0021, 0.46);
    for _ in 0..260 {
        l.step(9.0, k, m, 0.95);
    }
    l = l.finer(9.0, 5);
    for _ in 0..70 {
        l.step(4.0, k, m, 1.0);
    }
    l = l.finer(5.0, 6);
    for _ in 0..16 {
        l.step(2.5, k, m, 1.1);
    }
    l = l.finer(2.6, 7);
    for _ in 0..5 {
        l.step(1.5, k, m, 1.25);
    }
    l.soften(0.6);
    l.soften(0.45);
    let calm: Vec<f64> = {
        let mut c = Land { n: l.n, h: l.h.clone(), base: l.base.clone(), up: vec![], hard: vec![], area: vec![] };
        for _ in 0..14 {
            c.soften(0.8);
        }
        c.h
    };
    for i in 0..l.h.len() {
        let t = smooth(60.0, 420.0, calm[i]);
        l.h[i] = calm[i] * (1.0 - t) + l.h[i] * t;
    }
    eprintln!("sim {:?}", t0.elapsed());
    let n = l.n;
    for (px, py, amp, reach) in [(0.479, 0.24, 330.0, 430.0), (0.2, 0.45, 200.0, 380.0), (0.83, 0.5, 210.0, 380.0), (0.62, 0.77, 180.0, 360.0), (0.56, 0.262, 120.0, 300.0)] {
        let r = (n as f64 * 0.05) as i64;
        let (cx, cy) = ((px * n as f64) as i64, (py * n as f64) as i64);
        let (mut bx, mut by, mut b) = (cx, cy, 0.0);
        for y in cy - r..cy + r {
            for x in cx - r..cx + r {
                let v = l.h[(y * n as i64 + x) as usize];
                if v > b {
                    (bx, by, b) = (x, y, v);
                }
            }
        }
        eprintln!("horn {bx} {by} {b:.0}");
        let cell = 16384.0 / n as f64;
        for y in by - 260..by + 260 {
            for x in bx - 260..bx + 260 {
                let i = (y.rem_euclid(n as i64) * n as i64 + x.rem_euclid(n as i64)) as usize;
                let d = (((x - bx).pow(2) + (y - by).pow(2)) as f64).sqrt() * cell;
                l.h[i] += amp * (-d / reach).exp() * (1.0 - smooth(1400.0, 2000.0, d));
            }
        }
    }
    let mut px = vec![0u8; n * n * 3];
    let mut top = 0.0f64;
    let mut where_ = 0;
    for i in 0..n * n {
        let (x, y) = ((i % n) as f64 / n as f64, (i / n) as f64 / n as f64);
        let y0 = if l.base[i] { -40.0 * smooth(0.0, 0.03, -lake(x, y)) - 0.3 } else { l.h[i] };
        if y0 > top {
            top = y0;
            where_ = i;
        }
        let v = ((y0 + 64.0) * 4.0).round().clamp(0.0, 65535.0) as u16;
        px[i * 3] = (v >> 8) as u8;
        px[i * 3 + 1] = v as u8;
    }
    println!("top {top:.0} m at {:.3} {:.3}", (where_ % n) as f64 / n as f64, (where_ / n) as f64 / n as f64);
    let out = std::env::args().nth(1).unwrap();
    let f = std::io::BufWriter::new(std::fs::File::create(&out).unwrap());
    let mut e = png::Encoder::new(f, n as u32, n as u32);
    e.set_color(png::ColorType::Rgb);
    e.set_depth(png::BitDepth::Eight);
    e.set_compression(png::Compression::High);
    e.set_filter(png::Filter::Adaptive);
    e.write_header().unwrap().write_image_data(&px).unwrap();
    println!("{} bytes, {:?}", std::fs::metadata(&out).unwrap().len(), t0.elapsed());
}
