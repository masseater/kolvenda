use crate::signal::*;
use crate::title::{Type, line};
use crate::util::*;
use rayon::prelude::*;
use std::io::Write;
use std::process::{Command, Stdio};

const TRACE: [(f64, f64); 12] = [(0.0, 0.302), (0.02, 1.2), (3.0, 3.24), (20.0, 3.30), (28.0, 3.42), (40.0, 3.95), (56.0, 4.52), (76.0, 4.56), (96.0, 5.31), (104.0, 5.50), (120.0, 6.61), (134.9, 6.61)];

pub struct Tally {
    step: Vec<(f64, f64)>,
}

impl Tally {
    pub fn new(sig: &Sig) -> Tally {
        let level = |b: f64| -> f64 {
            let i = TRACE.partition_point(|p| p.0 <= b).clamp(1, TRACE.len() - 1);
            let (p, q) = (TRACE[i - 1], TRACE[i]);
            p.1 + (q.1 - p.1) * ((b - p.0) / (q.0 - p.0)).clamp(0.0, 1.0)
        };
        let mut step: Vec<(f64, f64)> = vec![(-1.0, level(0.0))];
        for i in 0..28 {
            let t = 0.03 + 3.6 * (i as f64 / 28.0).powf(1.5);
            step.push((t, level(t / BAR)));
        }
        let mut hits: Vec<f64> = sig.kick.iter().chain(&sig.snare).copied().filter(|t| *t > 4.0 * BAR && *t < 121.0 * BAR).collect();
        hits.sort_by(f64::total_cmp);
        let mut last = step.last().unwrap().1;
        for (i, t) in hits.iter().enumerate() {
            let e = level(t / BAR);
            let j = 0.35 * (e - last) * (h3(i as i32, 0, 0, 8) as f64 - 0.5);
            last = (e + j).max(last + 2e-5);
            step.push((*t, last));
        }
        for i in 0..34 {
            step.push((135.0 * BAR + 0.03 + 5.2 * (i as f64 / 34.0).powf(1.4), last + 0.16 * ((i + 1) as f64 / 34.0).powf(0.6)));
        }
        Tally { step }
    }
    pub fn at(&self, t: f64) -> u64 {
        let i = self.step.partition_point(|s| s.0 <= t);
        let b = self.step[i.max(1) - 1];
        let a = self.step[i.max(2) - 2];
        let k = ((t - b.0) / 0.10).clamp(0.0, 1.0);
        10f64.powf(a.1 + (b.1 - a.1) * (1.0 - (1.0 - k).powi(3))).round() as u64
    }
}

fn group(n: u64) -> String {
    let s = n.to_string();
    let mut o = String::new();
    for (i, c) in s.chars().enumerate() {
        if i > 0 && (s.len() - i) % 3 == 0 {
            o.push(' ');
        }
        o.push(c);
    }
    o
}

fn set(k: &str, d: &str) -> String {
    std::env::var(k).unwrap_or(d.into())
}

pub fn assemble(sig: &Sig, ty: &Type, cuts: &[(f64, f64)], dir: &str, wav: &str, out: &str, crf: &str) {
    let total = (BARS * BAR * FPS).round() as usize;
    let tally = Tally::new(sig);
    let (w, h) = image::image_dimensions(format!("{dir}/00000.jpg")).map(|x| (x.0 as usize, x.1 as usize)).unwrap();
    let from = |f: usize| -> usize {
        let t = f as f64 / FPS;
        let c = sig.content(t);
        if (c - t).abs() < 1e-9 { f } else { ((c * FPS).round() as usize).min(total - 1) }
    };
    let px = (h as f32 * 0.0232).max(9.0);
    let read = |f: usize| image::open(format!("{dir}/{f:05}.jpg")).unwrap_or_else(|e| panic!("{f}: {e}")).to_rgb8().into_raw();
    let edge: Vec<usize> = cuts.iter().map(|c| (c.0 * BAR * FPS - 0.2).ceil() as usize).collect();
    let dark: Vec<bool> = cuts
        .par_iter()
        .enumerate()
        .map(|(i, _)| {
            let (a, b) = (edge[i], *edge.get(i + 1).unwrap_or(&total));
            let mut m = 0.0;
            for k in 0..3 {
                let p = read((a + (b - a) * (2 * k + 1) / 6).min(total - 1));
                let (mut s, mut n) = (0.0f32, 0.0f32);
                for y in (h as f32 * 0.915) as usize..(h as f32 * 0.945) as usize {
                    for x in (w as f32 * 0.032) as usize..(w as f32 * 0.12) as usize {
                        s += p[(y * w + x) * 3 + 1] as f32;
                        n += 1.0;
                    }
                }
                m += s / n / 3.0;
            }
            m > 128.0
        })
        .collect();
    let grain: f32 = set("GRAIN", "1").parse().unwrap();
    let head: usize = set("FROM", "0").parse().unwrap();
    let tail: usize = set("TO", &total.to_string()).parse().unwrap();
    let mut ff = Command::new("ffmpeg")
        .args(["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", &format!("{w}x{h}"), "-r", "30", "-i", "-", "-i", wav])
        .args(["-map", "0:v", "-map", "1:a", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p"])
        .args(["-c:v", "libx264", "-preset", &set("PRESET", "slow"), "-tune", "film", "-crf", crf, "-maxrate", &set("PEAK", "24M"), "-bufsize", "48M", "-aq-mode", "3", "-g", "60", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv"])
        .args(["-c:a", "copy", "-movflags", "+faststart", out])
        .stdin(Stdio::piped())
        .spawn()
        .unwrap();
    let mut pipe = ff.stdin.take().unwrap();
    for lo in (head..tail).step_by(48) {
        let part: Vec<Vec<u8>> = (lo..(lo + 48).min(tail))
            .into_par_iter()
            .map(|f| {
                let mut p = read(from(f));
                let t = f as f64 / FPS;
                let fade = smooth(0.0, 1.0, (total as f32 - 1.0 - f as f32) / 42.0);
                let mut rng = Rng::new(f as u64 * 7919 + 11);
                let n: Vec<f32> = (0..w * h).map(|_| rng.n()).collect();
                let (lw, lh, l) = line(&ty.mono, &group(tally.at(sig.content(t))), px, px * 0.06);
                let c = edge.partition_point(|e| *e <= from(f)).max(1) - 1;
                let ink = if dark[c] { 14.0 } else { 232.0 };
                let (x0, y0) = ((w as f32 * 0.034) as usize, h - (h as f32 * 0.058) as usize - lh);
                for y in 0..h {
                    for x in 0..w {
                        let i = y * w + x;
                        let g = n[i] * 0.72 + (n[y * w + (x + 1) % w] + n[(y + 1) % h * w + x]) * 0.42;
                        let m = (p[i * 3] as f32 + p[i * 3 + 1] as f32 + p[i * 3 + 2] as f32) / 765.0;
                        let k = g * 3.6 * grain * (0.42 + 1.1 * (m * (1.0 - m)).sqrt());
                        let q = if x >= x0 && x < x0 + lw && y >= y0 && y < y0 + lh { l[(y - y0) * lw + x - x0] as f32 / 255.0 * 0.86 } else { 0.0 };
                        for j in 0..3 {
                            let v = p[i * 3 + j] as f32;
                            let v = v + (ink - v) * q;
                            p[i * 3 + j] = ((v + k) * fade + 0.5).clamp(0.0, 255.0) as u8;
                        }
                    }
                }
                p
            })
            .collect();
        for p in part {
            pipe.write_all(&p).unwrap();
        }
    }
    drop(pipe);
    assert!(ff.wait().unwrap().success());
}
