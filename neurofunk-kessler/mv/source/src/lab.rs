use crate::gas::{Body, Gas};
use crate::render::Film;
use crate::signal::Sig;
use crate::util::*;
use crate::wave::{Horn, Wave};
use glam::{Vec2, Vec3, vec2};
use rayon::prelude::*;

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Test {
    Plates { flip: bool, y: f32, r: f32 },
    Rain { flat: bool },
    Tunnel { blunt: bool, mach: f32 },
    Hum { horns: usize, shape: usize },
}

#[derive(Clone, Copy)]
pub struct Optic {
    pub ring: f32,
    pub zoom: (f32, f32),
    pub roll: (f32, f32),
    pub knife: f32,
}

pub fn lens(f: Film, zoom: f32, roll: f32, off: Vec2, ring: f32) -> Film {
    let (w, h) = (f.w, f.h);
    let c = vec2(w as f32, h as f32) * 0.5;
    let r = Vec2::from_angle(roll);
    let px = (0..w * h)
        .into_par_iter()
        .map(|i| {
            let p = vec2((i % w) as f32 + 0.5, (i / w) as f32 + 0.5) - c;
            let e = p.length() / (h as f32 * 0.5);
            let mask = if ring > 0.0 { 1.0 - smooth(ring - 0.006, ring + 0.004, e) } else { 1.0 };
            if mask <= 0.0 {
                return Vec3::ZERO;
            }
            let shade = if ring > 0.0 { 1.0 - 0.45 * smooth(ring * 0.75, ring, e) } else { 1.0 };
            let q = r.rotate(p) / zoom + c + off - Vec2::splat(0.5);
            let (x, y) = (q.x.clamp(2.0, w as f32 - 3.01), q.y.clamp(2.0, h as f32 - 3.01));
            let (a, b) = (x as usize, y as usize);
            let (u, v) = (x - a as f32, y - b as f32);
            let g = |i: usize, j: usize| f.px[j * w + i];
            g(a, b).lerp(g(a + 1, b), u).lerp(g(a, b + 1).lerp(g(a + 1, b + 1), u), v) * mask * shade
        })
        .collect();
    Film { w, h, px }
}

fn part(p: Vec2, a: f32, poly: Vec<Vec2>) -> Body {
    let mut b = Body::new(p, Vec2::ZERO, poly);
    b.a = a;
    b.fixed = true;
    b
}
fn quad(hx: f32, hy: f32) -> Vec<Vec2> {
    vec![vec2(-hx, -hy), vec2(hx, -hy), vec2(hx, hy), vec2(-hx, hy)]
}

pub fn silhouette(kind: usize, c: Vec2, a: f32, s: f32) -> Vec<Body> {
    let r = Vec2::from_angle(a);
    let at = |x: f32, y: f32| c + r.rotate(vec2(x, y) * s);
    match kind {
        0 => {
            let mut v = vec![
                part(at(0.0, 10.0), a, vec![vec2(-68.0, -60.0) * s, vec2(68.0, -60.0) * s, vec2(68.0, 62.0) * s, vec2(56.0, 78.0) * s, vec2(-56.0, 78.0) * s, vec2(-68.0, 62.0) * s]),
                part(at(0.0, -85.0), a, vec![vec2(-68.0, 36.0) * s, vec2(-50.0, 10.0) * s, vec2(-50.0, -50.0) * s, vec2(50.0, -50.0) * s, vec2(50.0, 10.0) * s, vec2(68.0, 36.0) * s]),
                part(at(14.0, -170.0), a + 0.4, vec![vec2(-52.0, -12.0) * s, vec2(-30.0, 3.0) * s, vec2(0.0, 9.0) * s, vec2(30.0, 3.0) * s, vec2(52.0, -12.0) * s, vec2(0.0, 0.0) * s]),
                part(at(8.0, -145.0), a, quad(3.0 * s, 14.0 * s)),
            ];
            for d in [-1.0f32, 1.0] {
                v.push(part(at(d * 96.0, 0.0), a, quad(28.0 * s, 3.0 * s)));
                for i in 0..3 {
                    v.push(part(at(d * (188.0 + 130.0 * i as f32), 0.0), a, quad(62.0 * s, 5.0 * s)));
                }
            }
            v
        }
        1 => vec![
            part(at(0.0, 0.0), a, vec![vec2(-260.0, -145.0) * s, vec2(190.0, -145.0) * s, vec2(235.0, -100.0) * s, vec2(250.0, 0.0) * s, vec2(235.0, 100.0) * s, vec2(190.0, 145.0) * s, vec2(-260.0, 145.0) * s, vec2(-292.0, 80.0) * s, vec2(-292.0, -80.0) * s]),
            part(at(-300.0, 0.0), a, vec![vec2(0.0, -13.0) * s, vec2(-30.0, -42.0) * s, vec2(-75.0, -64.0) * s, vec2(-135.0, -76.0) * s, vec2(-135.0, 76.0) * s, vec2(-75.0, 64.0) * s, vec2(-30.0, 42.0) * s, vec2(0.0, 13.0) * s]),
        ],
        _ => {
            let mut v = vec![part(at(0.0, 0.0), a, quad(150.0 * s, 9.0 * s))];
            for i in 0..9 {
                v.push(part(at(-60.0 + 0.0 * i as f32, 0.0) + r.rotate(vec2(0.0, -40.0 - 74.0 * i as f32) * s), a, quad(3.5 * s, 35.0 * s)));
            }
            v
        }
    }
}

fn spray(g: &mut Gas, c: Vec2, dir: Vec2, v: f32, n: usize, s: f32, rng: &mut Rng) {
    let base = dir.y.atan2(dir.x);
    for i in 0..n {
        let back = i % 4 == 3;
        let a = base + if back { 3.1416 + rng.n() * 0.7 } else { rng.n() * 0.42 };
        let sp = if back { rng.r(0.8, 3.2) } else { v * rng.r(0.25, 0.95) };
        let r = (rng.r(1.6, 6.5) * if rng.u() < 0.12 { 1.9 } else { 1.0 } * if back { 0.6 } else { 1.0 }).max(1.7 / s);
        let o = vec2(-dir.y, dir.x) * rng.r(-22.0, 22.0) + dir * if back { -10.0 } else { 8.0 };
        g.body.push(Body::chunk(c + o * s, vec2(a.cos(), a.sin()) * sp, r * s, rng));
    }
}

pub fn run<'a>(sig: &'a Sig, test: Test, op: Optic, seed: u64, t0: f64, t1: f64, w: usize, h: usize) -> Box<dyn FnMut(f64) -> Film + 'a> {
    let s = w as f32 / 1920.0;
    let mut rng = Rng::new(seed);
    let look = move |f: Film, t: f64| -> Film {
        let u = ((t - t0) / (t1 - t0)) as f32;
        let k = Sig::pulse(&sig.kick, t, 0.07) as f32;
        let b = sig.sub(t);
        let j = |c: u64| h3((t * 30.0) as i32, 0, 0, c) - 0.5;
        lens(f, (op.zoom.0 + (op.zoom.1 - op.zoom.0) * u) * (1.0 + 0.03 * k), op.roll.0 + (op.roll.1 - op.roll.0) * u, vec2(j(1), j(2)) * 5.0 * s * b, op.ring)
    };
    let knife = move |t: f64| op.knife + 1.5708 * sig.snare.iter().filter(|x| **x > t0 && **x <= t + 1e-4).count() as f32;
    match test {
        Test::Plates { flip, y, r } => {
            let mut g = Gas::new(w, h);
            let (base, kick) = (62.0, 24.0);
            let hits: Vec<f64> = sig.kick.iter().copied().filter(|k| *k >= t0 - 0.02 && *k < t1 - 0.05).collect();
            let v0 = 7.0f32;
            let mut x = 330.0f32;
            let mut last = t0;
            let mut v = v0;
            let mut plan = vec![];
            for k in &hits {
                x += v * sig.flow(last, k.max(t0), base, kick, 0.0) as f32;
                last = k.max(t0);
                v *= 0.95;
                plan.push((last, x));
            }
            let cy = h as f32 * y;
            let pre = 55.0f32;
            g.body.push(Body::disc(vec2((330.0 - v0 * pre) * s, cy), vec2(v0, 0.0), r * s));
            let half = 0.36 * h as f32;
            for (_, x) in &plan {
                g.body.push(Body::rect(vec2((x + r) * s, h as f32 * 0.5), vec2(4.5 * s, half)));
            }
            g.advance(pre * s);
            let mut now = t0;
            let mut i = 0;
            let mut speed = v0;
            Box::new(move |t| {
                while now < t - 1e-6 || (i < plan.len() && plan[i].0 <= t + 1e-6) {
                    let stop = if i < plan.len() { plan[i].0.min(t) } else { t };
                    let d = sig.flow(now, stop, base, kick, 0.0) as f32;
                    g.advance(d.max(0.0) * s);
                    now = stop;
                    if i < plan.len() && plan[i].0 <= now + 1e-6 {
                        let px = (plan[i].1 + r) * s;
                        let c = vec2(px, cy);
                        let open = (30.0 + 26.0 * i as f32) * s;
                        g.body.retain(|b| !(b.fixed && (b.p.x - px).abs() < 1.0));
                        let (a, b) = (h as f32 * 0.5 - half, h as f32 * 0.5 + half);
                        for (lo, hi) in [(a, cy - open), (cy + open, b)] {
                            if hi > lo {
                                g.body.push(Body::rect(vec2(px, (lo + hi) * 0.5), vec2(4.5 * s, (hi - lo) * 0.5)));
                            }
                        }
                        speed *= 0.95;
                        if i == 0 {
                            g.body.remove(0);
                        }
                        g.body.push(Body::chunk(c + vec2(6.0 * s, 0.0), vec2(speed, 0.0), 7.0 * s, &mut rng));
                        spray(&mut g, c, Vec2::X, speed, if i == 0 { 84 } else { 44 }, s, &mut rng);
                        g.blast(c, 32.0 * s, 55.0, 1.4);
                        i += 1;
                    }
                    if stop >= t {
                        break;
                    }
                }
                let mut px = g.film(knife(t), 9.0 * s.max(0.4), 1.0);
                if flip {
                    px.par_chunks_mut(w).for_each(|r| r.reverse());
                }
                look(Film { w, h, px }, t)
            })
        }
        Test::Rain { flat } => {
            let mut g = Gas::new(w, h);
            let c = vec2(0.52 * w as f32, if flat { 0.8 } else { 0.55 } * h as f32);
            g.body = silhouette(if flat { 2 } else { 0 }, c, if flat { 0.5 } else { -0.32 }, 1.12 * s);
            let (base, kick) = (55.0, 20.0);
            let mut ev: Vec<f64> = sig.kick.iter().chain(&sig.snare).copied().filter(|k| *k >= t0 - 0.02 && *k < t1 - 0.03).collect();
            ev.sort_by(f64::total_cmp);
            let targets: Vec<Vec2> = g.body.iter().skip(1).step_by(2).map(|b| b.p).collect();
            let mut plan = vec![];
            for (i, k) in ev.iter().enumerate() {
                let q = targets[(i * 3 + seed as usize) % targets.len()];
                let a = rng.r(-0.6, 0.5) + if rng.u() < 0.35 { 2.6 } else { 0.0 };
                let v = vec2(a.cos(), a.sin()) * 7.5;
                plan.push((k.max(t0), q, v));
            }
            let shoot = |k: f64| sig.flow(t0, k, base, kick, 0.0) as f32 + 40.0;
            for (k, q, v) in &plan {
                g.body.push(Body::disc(*q - *v * shoot(*k) * s, *v, 9.0 * s));
            }
            g.advance(40.0 * s);
            let mut now = t0;
            let mut i = 0;
            Box::new(move |t| {
                loop {
                    let stop = if i < plan.len() { plan[i].0.min(t) } else { t };
                    g.advance((sig.flow(now, stop, base, kick, 0.0) as f32).max(0.0) * s);
                    now = stop;
                    if i < plan.len() && plan[i].0 <= t + 1e-6 {
                        let (_, q, v) = plan[i];
                        let near = |b: &Body| (b.p - q).length() < 26.0 * s;
                        g.body.retain(|b| !near(b));
                        let d = v.normalize();
                        spray(&mut g, q, d, 6.5, 64, s, &mut rng);
                        g.blast(q, 30.0 * s, 50.0, 1.3);
                        i += 1;
                        continue;
                    }
                    break;
                }
                look(Film { w, h, px: g.film(knife(t), 9.0 * s.max(0.4), 1.0) }, t)
            })
        }
        Test::Tunnel { blunt, mach } => {
            let mut g = Gas::new(w, h);
            g.wind(mach);
            let c = vec2(0.42 * w as f32, 0.5 * h as f32);
            if blunt {
                g.body = silhouette(1, c + vec2(60.0 * s, 0.0), 0.0, 0.92 * s);
            } else {
                let poly = [(-150.0, -18.0), (-90.0, -44.0), (-10.0, -30.0), (60.0, -52.0), (150.0, -14.0), (120.0, 16.0), (30.0, 22.0), (-40.0, 50.0), (-120.0, 24.0)].iter().map(|(x, y)| vec2(*x, *y) * 1.25 * s).collect();
                g.body = vec![part(c, 0.0, poly)];
                for i in 0..5 {
                    let a = i as f32 * 1.9;
                    let mut b = Body::chunk(c + vec2(330.0 + 120.0 * i as f32, a.sin() * 210.0) * s, Vec2::ZERO, (12.0 + 5.0 * (a * 2.0).cos()) * s, &mut rng);
                    b.fixed = true;
                    b.w *= 0.4;
                    g.body.push(b);
                }
            }
            let rest: Vec<Vec2> = g.body.iter().map(|b| b.p).collect();
            let n = if blunt { 2 } else { 1 };
            let goal = move |t: f64| -> f32 {
                let m = sig.tone(t) * sig.bass(t).min(1.0);
                (m - 0.32) * if blunt { 0.75 } else { 2.0 } + if blunt { 0.06 } else { 0.25 } * (t * 1.7).sin() as f32
            };
            let mut ang = goal(t0);
            for b in g.body.iter_mut().take(n) {
                b.a = ang;
            }
            for _ in 0..((760.0 / mach) as usize / 4) {
                g.inflow(mach);
                g.advance(4.0 * s);
            }
            let mut now = t0;
            Box::new(move |t| {
                let k = 6;
                for i in 0..k {
                    let a = now + (t - now) * (i as f64 + 1.0) / k as f64;
                    let d = (sig.flow(now, t, 95.0, 14.0, 0.0) as f32 / k as f32 * s).max(1e-3);
                    let next = ang + (goal(a) - ang) * 0.35;
                    let om = ((next - ang) / d).clamp(-0.012 / s, 0.012 / s);
                    ang += om * d;
                    for (j, b) in g.body.iter_mut().enumerate().take(n) {
                        b.w = om;
                        let o = rest[j] - c;
                        b.p = c + Vec2::from_angle(ang).rotate(o);
                        b.a = ang;
                    }
                    g.inflow(mach);
                    g.advance(d);
                }
                now = t;
                look(Film { w, h, px: g.film(knife(t), 8.0 * s.max(0.4), 0.5) }, t)
            })
        }
        Test::Hum { horns, shape } => {
            let mut g = Wave::new(w, h);
            let c = vec2(0.54 * w as f32, 0.5 * h as f32);
            let body = if shape < 3 { silhouette(shape, c, [-0.5, 0.35, 0.4][shape], [1.0, 0.8, 0.9][shape] * s) } else { (0..9).map(|i| part(vec2((560.0 + 420.0 * (i % 3) as f32 + 90.0 * (i / 3) as f32) * s, (250.0 + 290.0 * (i / 3) as f32) * s), rng.r(0.0, 3.0), quad(rng.r(30.0, 90.0) * s, rng.r(8.0, 30.0) * s))).collect() };
            g.stamp(&body);
            let hn: Vec<(Vec2, Vec2)> = (0..horns)
                .map(|i| match i {
                    0 => (vec2(110.0, 540.0) * s, Vec2::X),
                    1 => (vec2(1810.0, 320.0) * s, -Vec2::X),
                    _ => (vec2(960.0, 80.0) * s, Vec2::Y),
                })
                .collect();
            let cs = 0.42f32.sqrt();
            let mut ph = 0.0f32;
            let mut now = t0 - 0.45;
            Box::new(move |t| {
                let n = (((t - now) * 30.0 * 78.0) as f32 * s).round().max(1.0) as usize;
                for i in 0..n {
                    let tt = now + (t - now) * i as f64 / n as f64;
                    ph += cs / (270.0 * s);
                    let a = sig.wavelet(tt, ph.fract() as f64);
                    let src: Vec<(Horn, f32)> = hn.iter().map(|(p, d)| (Horn { p: *p, n: *d, len: 210.0 * s }, a * 0.5)).collect();
                    g.step(&src, 0.9994);
                }
                now = t;
                look(Film { w, h, px: g.film(knife(t), 3.0 / s) }, t)
            })
        }
    }
}
