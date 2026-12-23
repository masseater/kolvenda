use crate::earth::R;
use crate::kit::*;
use crate::lab::{Optic, Test};
use crate::planet::{self, Orbit};
use crate::post::Grade;
use crate::render::*;
use crate::signal::{BAR, Sig};
use crate::util::*;
use glam::{Affine3A, DVec3, Quat, Vec3, Vec3A, vec3, vec3a};
use std::f32::consts::TAU;

pub type At = Box<dyn Fn(f64) -> (Cam, Vec<Inst>) + Sync>;

pub struct Set {
    pub sun: Vec3A,
    pub up: Vec3A,
    pub alt: f64,
    pub rot: Quat,
    pub lamp: Option<(f64, Vec3A)>,
    pub shutter: f32,
    pub g: Grade,
}

pub enum Kind {
    Orb(At, Set),
    Far(Box<dyn Fn(&Ctx, f64, usize, usize) -> Film + Sync>, Grade),
    Lab(Test, Optic, u64, Grade),
}

pub struct Cut {
    pub a: f64,
    pub b: f64,
    pub name: &'static str,
    pub kind: Kind,
}

fn v(x: f32, y: f32, z: f32) -> Vec3A {
    vec3a(x, y, z)
}
fn turn(y: f32, x: f32, z: f32) -> Quat {
    Quat::from_euler(glam::EulerRot::YXZ, y, x, z)
}
fn globe(lon: f32, tilt: f32) -> Quat {
    Quat::from_rotation_x(tilt) * Quat::from_rotation_y(lon)
}

#[derive(Clone, Copy)]
struct Pose {
    p: Vec3A,
    at: Vec3A,
    fov: f32,
    roll: f32,
}
fn ps(p: Vec3A, at: Vec3A, fov: f32, roll: f32) -> Pose {
    Pose { p, at, fov, roll }
}

fn glide(sig: &Sig, t: f64, u: f32, a: Pose, b: Pose, shake: f32) -> Cam {
    let l = |x: f32, y: f32| x + (y - x) * u;
    let k = Sig::pulse(&sig.kick, t, 0.08) as f32;
    let s = sig.sub(t) * shake;
    let n = |c: u64| {
        let x = t * 14.0;
        let i = x.floor();
        let f = (x - i) as f32;
        let f = f * f * (3.0 - 2.0 * f);
        (h3(i as i32, 0, 0, c) * (1.0 - f) + h3(i as i32 + 1, 0, 0, c) * f) - 0.5
    };
    let p = a.p.lerp(b.p, u);
    let q = a.at.lerp(b.at, u);
    let sn = {
        let n = sig.snare.partition_point(|x| *x <= t + 1e-4);
        let e = Sig::pulse(&sig.snare, t, 0.09) as f32;
        e * if n % 2 == 0 { 0.045 } else { -0.045 } * shake.min(1.0)
    };
    let mut c = Cam::look(p, q, Vec3A::Y, l(a.fov, b.fov) * (1.0 - 0.025 * k * shake.min(1.0))).roll(l(a.roll, b.roll) + n(3) * 0.018 * s + sn);
    c.rot *= Quat::from_rotation_x(n(1) * 0.016 * s) * Quat::from_rotation_y(n(2) * 0.016 * s);
    c
}

fn set(sun: Vec3A, up: Vec3A, lon: f32, tilt: f32) -> Set {
    assert!(sun.normalize().dot(up.normalize()) > -0.34, "sun below the horizon {sun} {up}");
    Set { sun: sun.normalize(), up: up.normalize(), alt: 480.0, rot: globe(lon, tilt), lamp: None, shutter: 0.010, g: Grade::default() }
}

struct Hit {
    whole: usize,
    cut: usize,
    pose: Quat,
    pos: Vec3A,
    spin: (Vec3A, f32),
    boom: f64,
    n: usize,
    scale: f32,
}

pub struct Far {
    fam: Vec<Orbit>,
}

pub struct Show {
    pub cuts: Vec<Cut>,
}

fn off() -> usize {
    std::env::var("OFF").ok().and_then(|x| x.parse().ok()).unwrap_or(0)
}

type S = &'static Sig;
type K = &'static Kit;

fn flow(sig: S, a: f64, t: f64, f: (f64, f64, f64)) -> f32 {
    if t >= a { sig.flow(a, t, f.0, f.1, f.2) as f32 } else { -(sig.flow(t, a, f.0, f.1, f.2) as f32) }
}

fn strike(sig: S, kit: K, a: f64, b: f64, hits: Vec<Hit>, f: (f64, f64, f64), from: Pose, to: Pose, shake: f32, mut st: Set, extra: usize) -> Kind {
    let (ta, tb) = (a * BAR, b * BAR);
    if let Some(h) = hits.first().filter(|h| h.boom >= a - 0.01) {
        st.lamp = Some((h.boom * BAR, h.pos + h.pose * (kit.cut[h.cut].hit * h.scale)));
    }
    let at = Box::new(move |t: f64| {
        let u = ((t - ta) / (tb - ta)).clamp(-0.1, 1.1) as f32;
        let mut o = vec![];
        for (i, h) in hits.iter().enumerate() {
            let tau = flow(sig, h.boom * BAR, t, f);
            let q = Quat::from_axis_angle(h.spin.0.normalize().into(), h.spin.1 * tau) * h.pose;
            let xf = Affine3A::from_scale_rotation_translation(Vec3::splat(h.scale), q, h.pos.into());
            if tau < 0.0 {
                kit.whole(&mut o, h.whole, xf);
                let c = &kit.cut[h.cut];
                let p = h.pos + h.pose * (c.hit * h.scale);
                let d = h.pose * c.dir;
                let s = Affine3A::from_scale_rotation_translation(Vec3::splat(0.12), Quat::from_rotation_x(tau * 40.0), (p + d * (tau * 34.0)).into());
                o.push(Inst { mesh: kit.shard as u32, xf: s, seed: 3 });
            } else {
                kit.broken(&mut o, h.cut, xf, tau);
                let c = &kit.cut[h.cut];
                kit.burst(&mut o, h.pos + h.pose * (c.hit * h.scale), h.pose * c.dir, tau, h.n, 13.0 * h.scale, 0.02 * h.scale.sqrt(), 40 + i as u64);
            }
        }
        if extra > 0 {
            kit.field(&mut o, v(30.0, 18.0, 30.0), flow(sig, ta, t, f), extra, 0.05, 0.5, 91);
        }
        (glide(sig, t, u, from, to, shake), o)
    });
    Kind::Orb(at, st)
}

fn drift(sig: S, kit: K, a: f64, b: f64, whole: usize, pose: (Quat, Quat), f: (f64, f64, f64), from: Pose, to: Pose, st: Set) -> Kind {
    let (ta, tb) = (a * BAR, b * BAR);
    let at = Box::new(move |t: f64| {
        let u = ((t - ta) / (tb - ta)) as f32;
        let w = flow(sig, ta, t, f);
        let full = flow(sig, ta, tb, f).max(1e-3);
        let mut o = vec![];
        kit.whole(&mut o, whole, Affine3A::from_quat(pose.0.slerp(pose.1, w / full)));
        (glide(sig, t, u, from, to, 0.5), o)
    });
    Kind::Orb(at, st)
}

fn rush(sig: S, kit: K, a: f64, b: f64, seed: u64, dense: (usize, usize), dir: Vec3A, look: Vec3A, f: (f64, f64, f64), roll: (f32, f32), fov: f32, mut st: Set) -> Kind {
    let ta = a * BAR;
    let tb = b * BAR;
    st.shutter = 0.014;
    let at = Box::new(move |t: f64| {
        let u = ((t - ta) / (tb - ta)) as f32;
        let w = flow(sig, ta, t, f);
        let mut o = vec![];
        let half = v(11.0, 7.0, 24.0);
        kit.field(&mut o, half, w, dense.0, 0.13, 0.8, seed);
        for (k, c) in [C_BODY, C_WING, C_FLAT, C_STAGE].into_iter().enumerate() {
            let n = if k == seed as usize % 4 { dense.1 * 4 } else { dense.1 };
            kit.wreck(&mut o, c, half, w * 1.6, n, seed + 1 + k as u64 * 31);
        }
        let p = dir * (w * 13.0 - 13.0);
        o.retain(|i| {
            let q: Vec3A = i.xf.translation;
            let r = q - p;
            r.length() > 1.1 && (r - dir * r.dot(dir)).length() > 0.62
        });
        (glide(sig, t, u, ps(p, p + look, fov, roll.0), ps(p, p + look, fov, roll.1), 1.0), o)
    });
    Kind::Orb(at, st)
}

fn close(sig: S, kit: K, a: f64, b: f64, cut: usize, idx: usize, tone: f32, f: (f64, f64, f64), st: Set) -> Kind {
    let (ta, tb) = (a * BAR, b * BAR);
    let idx = idx + off();
    let mut r = Rng::new(idx as u64 * 71 + cut as u64);
    let sun = st.sun;
    let pose = turn(r.r(0.0, 6.28), r.r(-0.9, 0.9), r.r(0.0, 6.28));
    let p = &kit.cut[cut];
    let aim = pose * (p.hit * 0.6);
    let side = {
        let q = (r.dir() * 0.75 + sun).normalize();
        if q.dot(sun) < 0.35 { sun } else { q }
    };
    let d = [2.3, 2.5, 4.4, 3.2][cut];
    let turn_axis = sun.cross(side).normalize_or(Vec3A::Y);
    let at = Box::new(move |t: f64| {
        let u = ((t - ta) / (tb - ta)) as f32;
        let w = flow(sig, ta, t, f);
        let m = (sig.tone(t) * sig.bass(t).min(1.0) - 0.3) * tone;
        let mut o = vec![];
        let tau = 0.13 + 0.03 * (idx % 4) as f32 + w * 0.26;
        kit.broken(&mut o, cut, Affine3A::from_quat(pose), tau);
        kit.burst(&mut o, pose * kit.cut[cut].hit, pose * kit.cut[cut].dir, tau, 1800, 13.0, 0.02, idx as u64);
        let e = |k: f32| aim + Quat::from_axis_angle(turn_axis.into(), 0.35 * (k - 0.5) + 0.22 * m) * side * d * (1.08 - 0.22 * k);
        o.retain(|i| (Vec3A::from(i.xf.translation) - e(u)).length() > d * 0.38);
        (glide(sig, t, u, ps(e(u), aim, 0.72, 0.25), ps(e(u), aim, 0.72, -0.25), 1.0).roll(m * 0.35), o)
    });
    Kind::Orb(at, st)
}

fn flick(sig: S, kit: K, a: f64, seed: u64, whole: bool, st: Set) -> Kind {
    let ta = a * BAR;
    let sun = st.sun;
    let seed = seed + off() as u64;
    let at = Box::new(move |t: f64| {
        let n = sig.metal.iter().filter(|m| **m >= ta - 0.02 && **m <= t + 0.004).count() as u64;
        let last = sig.metal.iter().copied().filter(|m| *m >= ta - 0.02 && *m <= t + 0.004).last().unwrap_or(ta);
        let mut r = Rng::new(seed * 977 + n);
        let w = (t - last) as f32;
        let mut o = vec![];
        let which = r.u();
        let xf = Affine3A::from_quat(Quat::from_axis_angle(r.dir().into(), r.r(0.0, 6.28) + w * 0.6));
        let focus = r.dir() * v(0.7, 0.7, 0.7) + if which < 0.35 { v(2.2, 0.0, 0.0) } else { Vec3A::ZERO };
        if whole {
            kit.whole(&mut o, METEOR, xf);
        } else {
            let tau = 0.10 + 0.045 * n as f32;
            kit.broken(&mut o, [C_BODY, C_STAGE, C_FLAT, C_WING][((n + seed) % 4) as usize], xf, tau);
            kit.burst(&mut o, Vec3A::ZERO, r.dir(), tau, 900, 14.0, 0.02, seed);
        }
        let d = r.r(1.9, 3.6) * if whole { 1.0 } else { 1.5 };
        let mut e = focus + (r.dir() * 0.8 + sun).normalize() * d;
        let back = 3.1;
        if e.length() < back {
            e = e.normalize_or(sun) * back;
        }
        let c = Cam::look(e, focus, Vec3A::Y, r.r(0.45, 0.8) * (1.0 - 0.25 * w)).roll(r.r(-0.9, 0.9));
        (c, o)
    });
    Kind::Orb(at, st)
}

fn stars(sig: S, kit: K, a: f64, b: f64, seed: u64, notes: (f64, f64), from: Pose, to: Pose, n: usize, st: Set) -> Kind {
    let (ta, tb) = (a * BAR, b * BAR);
    let sun = st.sun;
    let at = Box::new(move |t: f64| {
        let u = ((t - ta) / (tb - ta)) as f32;
        let w = (t - ta) as f32 * 0.11 + 0.4 + 0.5 * sig.flow(ta, t, 0.0, 0.03, 0.0) as f32;
        let c = glide(sig, t, u, from, to, 0.35);
        let mut o = vec![];
        kit.field(&mut o, v(19.0, 10.0, 19.0), w, n * 3 / 2, 0.07, 0.5, seed);
        kit.wreck(&mut o, C_BODY, v(15.0, 7.0, 15.0), w * 0.5, 60, seed + 2);
        kit.wreck(&mut o, C_WING, v(15.0, 7.0, 15.0), w * 0.5, 60, seed + 3);
        for (k, (tn, _, midi)) in sig.lead.iter().enumerate() {
            if *tn < notes.0 * BAR - 0.2 || *tn > notes.1 * BAR + 0.2 {
                continue;
            }
            let un = ((tn - ta) / (tb - ta)) as f32;
            let cn = glide(sig, *tn, un, from, to, 0.0);
            let x = (h3(k as i32, 1, 0, seed) - 0.5) * 1.25;
            let y = ((*midi as f32 - 76.0) / 20.0).clamp(-0.5, 0.5);
            let d = 3.4 + 4.6 * h3(k as i32, 2, 0, seed);
            let q = (cn.fov * 0.5).tan();
            let p = cn.pos + cn.rot * v(x * q * 1.45 * d, y * q * 1.35 * d, -d);
            kit.glint(&mut o, k, p, cn.pos, sun, (t - tn - 0.03) as f32, 0.42, 0.42 + 0.35 * h3(k as i32, 3, 0, seed));
        }
        o.retain(|i| (Vec3A::from(i.xf.translation) - c.pos).length() > 1.3);
        (c, o)
    });
    Kind::Orb(at, st)
}

fn train(sig: S, kit: K, a: f64, b: f64, gap: f32, speed: f32, from: Pose, to: Pose, st: Set) -> Kind {
    let (ta, tb) = (a * BAR, b * BAR);
    let sun = st.sun;
    let step = BAR / 16.0;
    let mut beats: Vec<f64> = vec![];
    for bar in 0..(b - a).ceil() as usize + 1 {
        for s in [0.0, 3.0, 6.0, 8.0, 11.0, 14.0] {
            beats.push((a.floor() + bar as f64) * BAR + s * step);
        }
    }
    let at = Box::new(move |t: f64| {
        let u = ((t - ta) / (tb - ta)) as f32;
        let w = ((t - ta) as f32) * speed * 0.5 + 0.5 * flow(sig, ta, t, (0.0, 0.5, 0.0));
        let c = glide(sig, t, u, from, to, 0.6);
        let mut o = vec![];
        for i in 0..34i32 {
            let z = 3.0 - i as f32 * gap + w;
            let p = v(0.35 * (i as f32 * 0.9).sin(), 0.25 * (i as f32 * 1.3).cos(), z);
            let near = beats.iter().enumerate().filter(|(n, _)| (*n as i32 * 3 + i) % 6 < 2).map(|(_, x)| (t - x) as f32).fold(9.0f32, |m, d| if d.abs() < m.abs() { d } else { m });
            let h = ((c.pos - (p + v(0.0, 4.0, 0.0))).normalize() + sun).normalize();
            let q = Quat::from_rotation_arc(Vec3::Z, h.into()) * Quat::from_rotation_x((near * 0.9).clamp(-0.4, 0.4) + 0.02 * (i as f32 * 2.1).sin());
            kit.whole(&mut o, FLAT, Affine3A::from_rotation_translation(q, p.into()));
        }
        (c, o)
    });
    Kind::Orb(at, st)
}

pub fn swarm(sig: S, till: f64, seed: u64, start: f64, goal: usize) -> Far {
    let mut r = Rng::new(seed);
    let root = Orbit { r: R as f32 + 900.0, inc: 1.28, node: 0.6, ph: 1.2, d: [0.0; 4], seed: 1, size: 3.0, born: -1.0 };
    let ks: Vec<f64> = sig.kick.iter().copied().filter(|k| *k >= start * BAR && *k <= till * BAR).collect();
    let mut fam = vec![root];
    for _ in 0..60 {
        fam.push(Orbit { r: R as f32 + r.r(500.0, 1500.0), inc: r.r(0.4, 1.75), node: r.r(0.0, TAU), ph: r.r(0.0, TAU), d: [0.0; 4], seed: r.0, size: 1.6, born: -1.0 });
    }
    let n = ks.len().max(1);
    let mut have = 0usize;
    for (i, k) in ks.iter().enumerate() {
        let want = (goal as f64).powf((i + 1) as f64 / n as f64 * 0.38 + 0.62) as usize;
        let add = want.saturating_sub(have).max(60);
        have += add;
        let p = 1 + (r.u() * 60.0) as usize;
        let parent = Orbit { d: [0.0; 4], ..clone(&fam[if i == 0 { 0 } else { p }]) };
        fam.extend(planet::family(&parent, ((k - start * BAR) * 0.42) as f32, add, seed * 31 + i as u64, 0.16 + 0.5 * i as f32 / n as f32));
    }
    Far { fam }
}
fn clone(o: &Orbit) -> Orbit {
    Orbit { r: o.r, inc: o.inc, node: o.node, ph: o.ph, d: o.d, seed: o.seed, size: o.size, born: o.born }
}

struct Eye {
    lat: f32,
    lon: f32,
    alt: f64,
    look: (f32, f32),
    fov: f32,
    roll: f32,
}

fn far(sig: S, sw: &'static Far, a: f64, b: f64, start: f64, e0: Eye, e1: Eye, sun: Vec3A, spin: f32, gain: (f32, f32), g: Grade) -> Kind {
    let (ta, tb) = (a * BAR, b * BAR);
    let sun = sun.normalize();
    Kind::Far(
        Box::new(move |cx, t, w, h| {
            let u = ((t - ta) / (tb - ta)) as f32;
            let l = |x: f32, y: f32| x + (y - x) * u;
            let (lat, lon) = (l(e0.lat, e1.lat), l(e0.lon, e1.lon));
            let alt = e0.alt * (e1.alt / e0.alt).powf(u as f64);
            let up = v(lat.cos() * lon.sin(), lat.sin(), lat.cos() * lon.cos());
            let eye = up.as_dvec3() * (R + alt);
            let east = Vec3A::Y.cross(up).normalize();
            let north = up.cross(east);
            let (px, py) = (l(e0.look.0, e1.look.0), l(e0.look.1, e1.look.1));
            let fwd = (-up * py.cos() + (north * px.cos() + east * px.sin()) * py.sin()).normalize();
            let upv = if py < 0.3 { north } else { up };
            let mut c = Cam::look(Vec3A::ZERO, fwd, upv, l(e0.fov, e1.fov)).roll(l(e0.roll, e1.roll));
            let s = sig.sub(t) * 0.0016;
            let j = |c: u64| h3((t * 30.0) as i32, 0, 0, c) - 0.5;
            c.rot *= Quat::from_rotation_x(j(1) * s) * Quat::from_rotation_y(j(2) * s);
            let wt = ((t - start * BAR) * 0.42) as f32;
            let mut sp = planet::splats(&sw.fam, wt, 0.0065, sun, eye, gain.0 * (gain.1 / gain.0).powf(u));
            for k in &sig.kick {
                let d = t - k;
                if (0.0..0.4).contains(&d) && *k >= start * BAR {
                    let i = sw.fam.iter().position(|o| (o.born - ((k - start * BAR) * 0.42) as f32).abs() < 1e-4);
                    if let Some(i) = i {
                        let p = sw.fam[i].at(sw.fam[i].born);
                        let e = 90.0 * (-(d as f32) / 0.06).exp();
                        sp.push(planet::Splat { a: p, b: p, c: vec3(1.0, 0.8, 0.55) * e, own: true });
                    }
                }
            }
            planet::draw(cx, eye, &c, sun, globe(0.8 + spin * (t - ta) as f32, 0.2), &sp, w, h)
        }),
        g,
    )
}

fn first(sig: S, a: f64, b: f64) -> Kind {
    let (ta, tb) = (a * BAR, b * BAR);
    let g = Grade { ev: 3.4, sat: 0.7, bloom: 0.09, grain: 0.03, cool: 1.0 };
    Kind::Far(
        Box::new(move |cx, t, w, h| {
            let u = ((t - ta) / (tb - ta)) as f32;
            let eye = DVec3::Y * (R + 620.0);
            let c = Cam::look(Vec3A::ZERO, v(0.05 + 0.05 * u, -0.40 + 0.03 * u, -1.0), Vec3A::Y, 0.62).roll(0.10 - 0.04 * u);
            let sun = v(0.25, -0.62 + 0.15 * u, -1.0).normalize();
            let p = eye + c.rot.as_dquat() * DVec3::new(-0.12, 0.085, -1.0) * 1700.0;
            let mut sp = vec![];
            let x = (t - ta) as f32;
            let e = 420.0 * (-x / 0.09).exp() + 9.0 * (-x / 0.9).exp();
            sp.push(planet::Splat { a: p, b: p, c: vec3(1.0, 0.84, 0.62) * e, own: true });
            let mut r = Rng::new(77);
            let jets: Vec<Vec3A> = (0..17).map(|_| r.dir() * r.r(0.55, 1.5)).collect();
            for i in 0..2600usize {
                let j = if i % 5 < 3 { jets[(r.u() * 17.0) as usize % 17] + r.dir() * 0.16 } else { r.dir() * r.r(0.2, 1.0) };
                let s = 210.0 * r.u().powf(0.7) * (1.0 - (-x * 0.30).exp()) + 6.0 * x;
                let q = p + (c.rot * j).as_dvec3() * s as f64 * 1.6;
                let f = (r.u() * 6.28 + x * r.r(3.0, 30.0)).sin().abs().powi(16);
                let k = (f * 2.6 + 0.05) * (r.n() * 1.35 - 2.1).exp() * (0.35 + 0.65 * (-x * 0.25).exp());
                sp.push(planet::Splat { a: q, b: q, c: vec3(1.0, 0.8, 0.58) * k, own: false });
            }
            let _ = sig;
            planet::draw(cx, eye, &c, sun, globe(4.1 + 0.01 * x, 0.6), &sp, w, h)
        }),
        g,
    )
}

fn op(ring: f32, z0: f32, z1: f32, r0: f32, r1: f32, knife: f32) -> Optic {
    Optic { ring, zoom: (z0, z1), roll: (r0, r1), knife }
}

fn hit(whole: usize, cut: usize, pose: Quat, pos: Vec3A, spin: f32, boom: f64) -> Hit {
    Hit { whole, cut, pose, pos, spin: (v(0.3, 1.0, 0.4), spin), boom, n: 1500, scale: 1.0 }
}

pub fn show(sig: S, kit: K) -> Show {
    let mut c: Vec<Cut> = vec![];
    let mut add = |a: f64, b: f64, name: &'static str, kind: Kind| c.push(Cut { a, b, name, kind });
    let lab = Grade { ev: 0.75, sat: 1.0, bloom: 0.05, grain: 0.03, cool: 1.0 };
    let o3 = Vec3A::ZERO;
    let slow = (0.05, 0.075, 0.0);
    let mid = (0.10, 0.09, 0.0);
    let fast = (0.18, 0.12, 0.05);

    add(0.0, 4.0, "first flash", first(sig, 0.0, 4.0));
    {
        let mut s = set(v(0.55, -0.335, -0.8), v(0.12, 1.0, 0.0), 5.2, 0.5);
        s.g.ev = 2.7;
        add(4.0, 8.0, "silhouette", drift(sig, kit, 4.0, 8.0, METEOR, (turn(0.55, 0.86, 0.47), turn(0.86, 1.05, 0.6)), (0.12, 0.10, 0.0), ps(v(1.0, 1.0, 10.5), v(0.4, -0.7, 0.0), 0.72, -0.08), ps(v(-0.8, 0.8, 9.2), v(0.1, -0.6, 0.0), 0.72, 0.05), s));
    }
    add(8.0, 10.5, "foil", drift(sig, kit, 8.0, 10.5, METEOR, (turn(0.2, 0.5, 0.2), turn(0.55, 0.6, 0.35)), (0.12, 0.12, 0.0), ps(v(-0.9, -0.6, 1.9), v(0.2, 0.0, 0.0), 0.7, 0.5), ps(v(-0.1, 0.25, 1.75), v(0.3, 0.3, 0.0), 0.7, 0.25), set(v(-0.7, 0.35, 0.65), v(-0.3, 1.0, 0.2), 1.4, 0.3)));
    add(10.5, 13.0, "cells", drift(sig, kit, 10.5, 13.0, METEOR, (turn(-0.10, -1.15, 0.0), turn(0.06, -1.02, 0.05)), (0.12, 0.12, 0.0), ps(v(5.6, 1.5, 1.6), v(2.6, 0.0, 0.0), 0.62, 0.35), ps(v(3.9, 1.6, 2.0), v(1.6, 0.0, 0.0), 0.62, 0.1), set(v(-0.62, 0.72, -0.22), v(0.2, 1.0, -0.1), 2.6, -0.2)));
    add(13.0, 14.0, "nozzle", drift(sig, kit, 13.0, 14.0, STAGE, (turn(0.6, 0.35, 0.1), turn(0.75, 0.45, 0.1)), (0.12, 0.12, 0.0), ps(v(-3.2, -1.2, -5.8), v(-0.8, -0.2, -1.2), 0.75, 0.2), ps(v(-2.8, -1.0, -5.2), v(-0.8, 0.0, -1.2), 0.75, 0.1), set(v(-0.8, 0.25, -0.7), v(0.5, 1.0, 0.3), 0.4, 0.6)));
    add(14.0, 16.0, "bow shock", Kind::Lab(Test::Tunnel { blunt: false, mach: 3.2 }, op(0.80, 1.0, 1.05, 0.0, 0.04, 0.9), 3, lab));

    add(16.0, 18.0, "approach", drift(sig, kit, 16.0, 18.0, METEOR, (turn(0.9, 0.8, 0.5), turn(1.3, 1.0, 0.7)), mid, ps(v(4.2, 2.0, 8.0), v(0.0, -0.4, 0.0), 0.75, 0.1), ps(v(2.4, 1.2, 5.6), v(0.0, -0.1, 0.0), 0.75, -0.05), set(v(0.8, 0.3, 0.35), v(0.1, 1.0, 0.1), 2.4, 0.45)));
    add(18.0, 19.0, "hum in", Kind::Lab(Test::Hum { horns: 1, shape: 0 }, op(0.92, 1.0, 1.06, 0.0, 0.05, 0.3), 5, lab));
    let title = |a: f64, b: f64, f: Pose, t: Pose| {
        let mut s = set(v(-0.70, 0.36, 0.60), v(-0.12, 1.0, 0.32), 1.9, 0.4);
        s.g.ev = 2.1;
        strike(sig, kit, a, b, vec![Hit { n: 2600, ..hit(TITLE, C_TITLE, turn(0.0, 0.0, 0.0), o3, 0.0, 24.0) }], (0.055, 0.05, 0.02), f, t, 0.8, s, 0)
    };
    add(19.0, 20.5, "title far", title(19.0, 20.5, ps(v(-7.5, -1.0, 8.5), v(-0.8, 0.0, 0.0), 0.62, 0.0), ps(v(-6.2, -0.8, 8.6), v(-0.5, 0.0, 0.0), 0.62, 0.0)));
    add(20.5, 21.0, "flats", train(sig, kit, 20.5, 21.0, 5.0, 9.0, ps(v(6.4, 3.4, 9.0), v(-0.5, 3.0, -9.0), 0.8, 0.1), ps(v(5.8, 3.2, 8.6), v(-0.5, 3.0, -9.0), 0.8, 0.2), set(v(-0.35, 0.42, 0.75), v(0.0, 1.0, 0.0), 0.2, 0.2)));
    add(21.0, 21.5, "wing glance", drift(sig, kit, 21.0, 21.5, METEOR, (turn(-0.4, 1.0, 0.3), turn(-0.2, 1.1, 0.4)), mid, ps(v(-3.6, 0.7, 2.6), v(-1.2, 0.1, 0.0), 0.6, -0.4), ps(v(-3.0, 0.6, 2.4), v(-0.8, 0.1, 0.0), 0.6, -0.5), set(v(0.8, 0.4, 0.3), v(0.4, 1.0, 0.1), 3.3, 0.2)));
    add(21.5, 22.0, "pellet", Kind::Lab(Test::Rain { flat: false }, op(0.0, 1.2, 1.35, 0.1, 0.0, 0.9), 2, lab));
    add(22.0, 23.0, "title near", title(22.0, 23.0, ps(v(5.2, 0.6, 5.0), v(1.2, 0.0, 0.0), 0.62, 0.05), ps(v(3.4, 0.5, 6.4), v(0.8, 0.0, 0.0), 0.62, 0.0)));
    add(23.0, 23.75, "flick a", flick(sig, kit, 23.0, 13, true, set(v(0.7, 0.35, 0.45), v(0.3, 1.0, 0.0), 2.4, 0.4)));
    add(23.75, 24.0, "title still", title(23.75, 24.0, ps(v(0.0, 0.0, 12.6), o3, 0.60, 0.0), ps(v(0.0, 0.0, 12.0), o3, 0.60, 0.0)));

    add(24.0, 25.25, "title breaks", title(24.0, 25.25, ps(v(0.0, 0.0, 12.0), o3, 0.62, 0.0), ps(v(0.6, 0.3, 9.6), o3, 0.72, 0.06)));
    add(25.25, 26.0, "title side", title(25.25, 26.0, ps(v(7.4, 1.4, 3.6), v(0.4, 0.0, 0.8), 0.72, -0.25), ps(v(5.6, 1.0, 4.6), v(0.2, 0.0, 1.2), 0.72, -0.4)));
    add(26.0, 27.75, "plates a", Kind::Lab(Test::Plates { flip: false, y: 0.5, r: 13.0 }, op(0.0, 1.02, 1.10, 0.0, 0.03, 0.6), 21, lab));
    add(27.75, 28.0, "before", drift(sig, kit, 27.75, 28.0, METEOR, (turn(0.75, 0.8, 0.45), turn(0.8, 0.82, 0.47)), mid, ps(v(1.6, 0.9, 2.6), v(0.0, 0.0, 0.0), 0.6, 0.3), ps(v(1.5, 0.8, 2.3), o3, 0.6, 0.3), set(v(0.75, 0.3, 0.3), v(0.1, 1.0, 0.0), 2.4, 0.45)));
    let m1 = |b: f64| vec![hit(METEOR, C_BODY, turn(0.8, 0.85, 0.5), o3, 0.35, b)];
    add(28.0, 29.25, "strike body", strike(sig, kit, 28.0, 29.25, m1(28.0), mid, ps(v(4.0, 1.8, 7.0), v(0.0, 0.1, 0.0), 0.8, 0.05), ps(v(2.6, 1.4, 6.0), v(0.0, 0.3, 0.0), 0.84, -0.05), 1.0, set(v(0.75, 0.3, -0.25), v(0.1, 1.0, 0.0), 2.4, 0.45), 0));
    add(29.25, 30.0, "strike under", strike(sig, kit, 29.25, 30.0, m1(28.0), mid, ps(v(0.6, -3.4, 4.6), v(0.2, 0.3, 0.0), 0.8, 0.5), ps(v(0.3, -2.8, 3.9), v(0.2, 0.5, 0.0), 0.8, 0.7), 1.0, set(v(0.75, 0.05, 0.5), v(0.25, 0.85, 0.45), 2.4, 0.45), 0));
    add(30.0, 31.25, "hum sat", Kind::Lab(Test::Hum { horns: 2, shape: 0 }, op(0.0, 1.03, 1.12, -0.04, 0.05, 0.3), 6, lab));
    add(31.25, 32.0, "close wing", close(sig, kit, 31.25, 32.0, C_WING, 3, 1.6, mid, set(v(0.6, 0.35, 0.5), v(0.2, 1.0, 0.1), 0.9, 0.2)));
    add(32.0, 33.25, "tunnel", Kind::Lab(Test::Tunnel { blunt: false, mach: 3.6 }, op(0.0, 1.05, 1.16, 0.0, -0.05, 0.9), 4, lab));
    add(33.25, 34.0, "rush a", rush(sig, kit, 33.25, 34.0, 12, (2600, 160), v(0.1, 0.02, -1.0).normalize(), v(0.12, -0.05, -1.0), (0.25, 0.14, 0.12), (0.2, -0.15), 1.0, set(v(0.9, 0.35, 0.25), v(0.1, 1.0, 0.1), 3.1, 0.4)));
    add(34.0, 35.0, "rain", Kind::Lab(Test::Rain { flat: false }, op(0.0, 1.03, 1.14, 0.03, -0.03, 0.7), 5, lab));
    add(35.0, 36.0, "close foil", close(sig, kit, 35.0, 36.0, C_BODY, 3, 1.8, fast, set(v(-0.5, 0.35, 0.6), v(-0.3, 1.0, 0.2), 1.6, 0.2)));
    let m2 = |b: f64| vec![hit(METEOR, C_WING, turn(-0.5, 0.6, -0.25), v(-1.4, 0.0, 0.0), -0.3, b)];
    add(36.0, 37.25, "strike wing", strike(sig, kit, 36.0, 37.25, m2(36.0), mid, ps(v(3.6, 1.2, 5.8), v(0.6, 0.0, 0.0), 0.78, -0.15), ps(v(4.4, 0.6, 4.6), v(0.8, 0.1, 0.0), 0.8, 0.0), 1.0, set(v(-0.6, 0.35, 0.5), v(-0.4, 1.0, 0.25), 0.7, 0.3), 0));
    add(37.25, 38.0, "strike wing b", strike(sig, kit, 37.25, 38.0, m2(36.0), mid, ps(v(0.4, 3.6, 3.6), v(0.9, 0.0, 0.2), 0.85, 0.7), ps(v(0.8, 3.0, 3.0), v(1.0, 0.0, 0.2), 0.85, 1.0), 1.0, set(v(-0.6, 0.35, 0.5), v(0.1, 0.5, 1.0), 0.7, 0.3), 0));
    add(38.0, 39.25, "plates b", Kind::Lab(Test::Plates { flip: true, y: 0.44, r: 20.0 }, op(0.0, 1.08, 1.18, -0.05, 0.0, 2.4), 22, lab));
    add(39.25, 40.0, "flick b", flick(sig, kit, 39.25, 24, false, set(v(0.6, 0.35, 0.4), v(-0.2, 1.0, 0.2), 1.1, 0.4)));

    let m3 = |b: f64| vec![Hit { n: 2600, ..hit(STAGE, C_STAGE, turn(1.15, 0.25, 0.35), o3, 0.22, b) }];
    let sx = |up: Vec3A| set(v(0.85, 0.28, 0.25), up, 3.9, 0.35);
    add(40.0, 41.25, "stage", strike(sig, kit, 40.0, 41.25, m3(40.0), mid, ps(v(-5.0, 1.8, 8.6), v(0.2, 0.0, 0.0), 0.8, 0.1), ps(v(-3.4, 1.4, 7.6), v(0.4, 0.2, 0.0), 0.84, 0.0), 1.2, sx(v(0.2, 1.0, 0.1)), 0));
    add(41.25, 42.0, "stage in", strike(sig, kit, 41.25, 42.0, m3(40.0), mid, ps(v(4.8, 0.6, 3.4), v(-0.4, 0.2, 0.0), 0.85, -0.35), ps(v(3.8, 0.6, 3.2), v(-0.4, 0.3, 0.0), 0.85, -0.5), 1.2, sx(v(-0.5, 0.8, 0.2)), 0));
    add(42.0, 43.0, "blunt", Kind::Lab(Test::Tunnel { blunt: true, mach: 3.0 }, op(0.0, 1.0, 1.08, 0.0, 0.05, 1.2), 5, lab));
    add(43.0, 44.0, "rush b", rush(sig, kit, 43.0, 44.0, 15, (3200, 200), v(-0.2, 0.0, -1.0).normalize(), v(0.2, 0.1, -1.0), (0.22, 0.16, 0.12), (-0.5, 0.1), 1.05, set(v(-0.85, 0.35, 0.2), v(-0.6, 1.0, 0.1), 5.6, 0.2)));
    let m4 = |b: f64| vec![Hit { n: 2200, ..hit(FLAT, C_FLAT, turn(0.5, -0.7, 0.55), v(1.6, -1.8, 0.0), 0.18, b) }];
    add(44.0, 45.25, "flat strike", strike(sig, kit, 44.0, 45.25, m4(44.0), mid, ps(v(-3.6, 1.6, 9.0), v(0.0, 0.4, 0.0), 0.8, 0.0), ps(v(-2.4, 1.2, 7.6), v(0.0, 0.5, 0.0), 0.84, -0.12), 1.0, set(v(-0.5, 0.4, 0.6), v(0.1, 1.0, 0.2), 0.1, 0.5), 0));
    add(45.25, 46.0, "flat strike b", strike(sig, kit, 45.25, 46.0, m4(44.0), mid, ps(v(-3.4, -0.6, 3.6), v(0.6, -0.4, 0.0), 0.9, 0.4), ps(v(-2.6, -0.2, 3.4), v(0.5, 0.0, 0.0), 0.9, 0.6), 1.0, set(v(-0.6, 0.35, 0.6), v(0.6, 0.7, -0.2), 0.1, 0.5), 0));
    add(46.0, 47.25, "hum three", Kind::Lab(Test::Hum { horns: 3, shape: 3 }, op(0.0, 1.03, 1.12, 0.05, -0.05, 0.3), 7, lab));
    add(47.25, 48.0, "close stage", close(sig, kit, 47.25, 48.0, C_STAGE, 5, 1.6, fast, set(v(0.55, 0.35, 0.5), v(0.4, 1.0, 0.2), 2.8, 0.2)));
    let sw1: &'static Far = Box::leak(Box::new(swarm(sig, 56.0, 5, 41.0, 60000)));
    let fg = Grade { ev: 1.9, sat: 0.5, bloom: 0.05, grain: 0.022, cool: 1.0 };
    let ey = |lat: f32, lon: f32, alt: f64, lx: f32, ly: f32, fov: f32, roll: f32| Eye { lat, lon, alt, look: (lx, ly), fov, roll };
    add(48.0, 49.25, "ring near", far(sig, sw1, 48.0, 49.25, 41.0, ey(0.55, 0.3, 2600.0, 0.4, 0.95, 0.9, 0.1), ey(0.52, 0.36, 2500.0, 0.4, 0.95, 0.85, 0.05), v(0.9, 0.35, 0.3), 0.004, (0.8, 0.8), fg));
    add(49.25, 50.0, "rush c", rush(sig, kit, 49.25, 50.0, 14, (3400, 200), v(0.0, 0.15, -1.0).normalize(), v(-0.1, -0.15, -1.0), (0.24, 0.16, 0.12), (0.8, 1.2), 1.0, set(v(0.7, 0.45, 0.4), v(0.9, 0.7, 0.0), 0.6, 0.3)));
    add(50.0, 51.25, "plates c", Kind::Lab(Test::Plates { flip: false, y: 0.56, r: 26.0 }, op(0.0, 1.05, 1.22, 0.04, -0.02, 0.6), 24, lab));
    add(51.25, 52.0, "close gold", close(sig, kit, 51.25, 52.0, C_BODY, 8, 2.0, fast, set(v(0.55, 0.45, 0.4), v(-0.8, 0.5, 0.2), 4.6, 0.2)));
    add(52.0, 53.25, "rain flat", Kind::Lab(Test::Rain { flat: true }, op(0.0, 1.05, 1.16, -0.03, 0.04, 2.2), 4, lab));
    let two = |b: f64| vec![Hit { n: 2600, ..hit(STAGE, C_STAGE, turn(1.2, 0.1, -0.25), v(-2.6, -0.4, -1.0), 0.2, b) }, Hit { n: 1600, ..hit(METEOR, C_BODY, turn(-0.4, 0.7, 0.9), v(2.4, 0.9, 0.6), -0.5, b) }];
    add(53.25, 54.0, "pair before", strike(sig, kit, 53.25, 54.0, two(54.0), (0.04, 0.02, 0.0), ps(v(0.5, 1.4, 10.0), v(0.0, 0.2, 0.0), 0.8, -0.1), ps(v(0.4, 1.2, 9.0), v(0.0, 0.2, 0.0), 0.8, -0.05), 0.8, set(v(0.4, 0.35, 0.55), v(0.2, 1.0, 0.0), 1.2, 0.4), 0));
    add(54.0, 55.0, "pair", strike(sig, kit, 54.0, 55.0, two(54.0), mid, ps(v(0.4, 1.2, 9.0), v(0.0, 0.2, 0.0), 0.8, 0.0), ps(v(0.2, 1.0, 7.0), v(0.0, 0.3, 0.0), 0.88, 0.1), 1.3, set(v(0.4, 0.35, 0.55), v(0.2, 1.0, 0.0), 1.2, 0.4), 0));
    add(55.0, 56.0, "flick c", flick(sig, kit, 55.0, 33, false, set(v(-0.5, 0.35, 0.5), v(0.5, 1.0, -0.2), 0.3, 0.2)));

    {
        let mut s = set(v(0.92, 0.02, -0.55), v(0.08, 1.0, 0.12), 5.0, 0.4);
        s.g.ev = 2.1;
        add(56.0, 60.0, "stillness", stars(sig, kit, 56.0, 60.0, 61, (56.0, 60.0), ps(v(0.0, 0.0, 9.0), v(0.6, -0.4, 0.0), 0.72, -0.06), ps(v(1.6, 0.3, 6.6), v(1.9, -0.2, -3.0), 0.72, 0.06), 4600, s));
    }
    let sw2: &'static Far = Box::leak(Box::new(swarm(sig, 56.0, 8, 40.0, 60000)));
    add(60.0, 64.0, "ring", far(sig, sw2, 60.0, 64.0, 40.0, ey(0.25, 0.4, 9500.0, 0.0, 0.10, 1.0, 0.35), ey(0.32, 0.75, 11500.0, 0.0, 0.06, 1.0, 0.25), v(-0.95, 0.25, 0.02), 0.006, (0.10, 0.08), Grade { ev: 2.2, ..fg }));
    {
        let mut s = set(v(-0.62, 0.22, -0.6), v(-0.55, 1.0, 0.15), 2.2, 0.3);
        s.g.ev = 1.9;
        add(64.0, 68.0, "stillness b", stars(sig, kit, 64.0, 68.0, 65, (64.0, 68.0), ps(v(-1.0, 0.4, 8.0), v(-0.4, 0.0, 0.0), 0.66, 0.22), ps(v(0.4, 0.0, 6.0), v(0.6, 0.1, -2.0), 0.66, 0.06), 3200, s));
    }
    {
        let mut s = set(v(0.05, -0.325, -1.0), v(0.0, 1.0, 0.0), 3.4, 0.2);
        s.g.ev = 2.3;
        let at = stars(sig, kit, 68.0, 72.0, 71, (68.0, 72.0), ps(v(0.0, -0.4, 10.0), v(0.0, -2.8, 0.0), 0.78, 0.0), ps(v(0.0, 0.2, 5.6), v(0.0, -1.6, -4.0), 0.78, 0.0), 3800, s);
        add(68.0, 72.0, "sunrise", at);
    }

    let tr = |x: f32| {
        let mut s = set(v(-0.35, 0.42, 0.75), v(x, 1.0, 0.1), 0.9, 0.3);
        s.g.ev = 1.9;
        s
    };
    add(72.0, 74.0, "train", train(sig, kit, 72.0, 74.0, 6.0, 7.0, ps(v(8.5, 4.6, 11.0), v(-0.6, 3.0, -14.0), 0.72, 0.05), ps(v(7.2, 4.2, 10.0), v(-0.6, 3.0, -14.0), 0.72, 0.0), tr(0.1)));
    add(74.0, 75.0, "hum d", Kind::Lab(Test::Hum { horns: 1, shape: 2 }, op(0.92, 1.0, 1.08, 0.0, 0.05, 0.3), 9, lab));
    add(75.0, 76.0, "train low", train(sig, kit, 75.0, 76.0, 5.0, 12.0, ps(v(-5.6, 0.2, 8.0), v(0.6, 3.4, -9.0), 0.85, -0.25), ps(v(-5.0, 0.4, 7.4), v(0.6, 3.4, -9.0), 0.85, -0.35), tr(-0.5)));
    add(76.0, 77.0, "stage comes", drift(sig, kit, 76.0, 77.0, STAGE, (turn(2.6, 0.2, 0.0), turn(2.9, 0.3, 0.2)), mid, ps(v(1.5, 0.8, 16.0), o3, 0.7, 0.0), ps(v(1.0, 0.5, 8.0), o3, 0.7, 0.1), sx(v(0.0, 1.0, 0.2))));
    add(77.0, 77.5, "train c", train(sig, kit, 77.0, 77.5, 4.4, 16.0, ps(v(1.4, 10.5, 8.0), v(0.0, 2.0, -9.0), 0.8, 0.4), ps(v(1.0, 10.0, 7.6), v(0.0, 2.0, -9.0), 0.8, 0.6), tr(0.2)));
    add(77.5, 78.0, "stage face", drift(sig, kit, 77.5, 78.0, STAGE, (turn(2.95, 0.3, 0.2), turn(3.05, 0.3, 0.3)), mid, ps(v(0.6, 0.4, 6.6), o3, 0.7, 0.1), ps(v(0.4, 0.3, 4.6), o3, 0.7, 0.2), sx(v(0.0, 1.0, 0.2))));
    add(78.0, 78.5, "rain pre", Kind::Lab(Test::Rain { flat: true }, op(0.0, 1.3, 1.5, 0.1, 0.0, 2.2), 8, lab));
    add(78.5, 79.0, "train d", train(sig, kit, 78.5, 79.0, 4.0, 22.0, ps(v(4.4, 3.0, 7.0), v(-0.4, 3.4, -8.0), 0.9, 0.9), ps(v(4.0, 2.8, 6.6), v(-0.4, 3.4, -8.0), 0.9, 1.2), tr(0.4)));
    add(79.0, 80.0, "flick d", flick(sig, kit, 79.0, 44, true, set(v(-0.6, 0.35, 0.4), v(0.2, 1.0, 0.3), 5.0, 0.4)));

    let big = |b: f64| {
        vec![
            Hit { n: 3000, scale: 1.0, ..hit(STAGE, C_STAGE, turn(1.4, 0.2, 0.1), v(-1.8, 0.0, 0.0), 0.2, b) },
            Hit { n: 2000, ..hit(FLAT, C_FLAT, turn(-0.3, -0.6, -0.8), v(3.0, -1.2, 0.8), -0.25, b) },
        ]
    };
    add(80.0, 81.25, "collision", strike(sig, kit, 80.0, 81.25, big(80.0), mid, ps(v(1.0, 2.0, 12.0), v(0.4, 0.3, 0.0), 0.8, 0.0), ps(v(0.6, 1.4, 9.6), v(0.4, 0.5, 0.0), 0.86, 0.1), 1.4, set(v(0.55, 0.3, 0.5), v(0.1, 1.0, 0.1), 2.0, 0.5), 0));
    add(81.25, 82.0, "collision in", strike(sig, kit, 81.25, 82.0, big(80.0), mid, ps(v(3.4, 2.6, 5.4), v(-0.4, 0.0, 0.0), 0.9, 0.35), ps(v(2.4, 2.2, 4.4), v(-0.2, 0.2, 0.0), 0.9, 0.6), 1.4, set(v(0.6, 0.35, 0.6), v(-0.6, 0.8, 0.1), 2.0, 0.5), 0));
    add(82.0, 83.0, "plates d", Kind::Lab(Test::Plates { flip: true, y: 0.5, r: 30.0 }, op(0.0, 1.05, 1.25, 0.0, 0.08, 2.4), 26, lab));
    add(83.0, 84.0, "rush d", rush(sig, kit, 83.0, 84.0, 19, (4200, 240), v(0.0, 0.0, -1.0), v(0.0, 0.0, -1.0), (0.28, 0.18, 0.14), (0.0, 0.9), 1.05, set(v(0.75, 0.3, -0.35), v(0.0, 1.0, 0.0), 4.0, 0.3)));
    add(84.0, 85.25, "tunnel b", Kind::Lab(Test::Tunnel { blunt: false, mach: 4.4 }, op(0.0, 1.10, 1.28, 0.05, -0.08, 0.9), 11, lab));
    add(85.25, 86.0, "close cells", close(sig, kit, 85.25, 86.0, C_FLAT, 3, 2.0, fast, set(v(0.6, 0.4, 0.45), v(0.5, 0.9, 0.1), 0.2, 0.2)));
    add(86.0, 87.25, "strike body b", strike(sig, kit, 86.0, 87.25, vec![hit(METEOR, C_BODY, turn(2.2, 0.4, -0.6), o3, -0.4, 86.0), Hit { n: 900, ..hit(METEOR, C_WING, turn(0.3, 1.2, 0.4), v(4.6, 2.6, -5.0), 0.5, 86.5) }], fast, ps(v(-3.0, -1.0, 6.6), v(0.6, 0.4, 0.0), 0.82, -0.2), ps(v(-2.0, -0.4, 5.4), v(0.6, 0.6, 0.0), 0.86, 0.0), 1.2, set(v(-0.7, 0.3, 0.4), v(0.5, 1.0, 0.1), 3.0, 0.5), 700));
    add(87.25, 88.0, "flick e", flick(sig, kit, 87.0, 58, false, set(v(0.5, 0.35, 0.5), v(-0.4, 1.0, 0.2), 2.9, 0.2)));
    let sw3: &'static Far = Box::leak(Box::new(swarm(sig, 97.0, 11, 78.0, 120000)));
    add(88.0, 89.25, "shell", far(sig, sw3, 88.0, 89.25, 78.0, ey(-0.35, 1.8, 5200.0, 0.3, 0.40, 0.95, -0.3), ey(-0.30, 2.0, 5000.0, 0.3, 0.36, 0.9, -0.2), v(0.9, 0.3, -0.35), 0.006, (0.42, 0.42), fg));
    add(89.25, 90.0, "rush e", rush(sig, kit, 89.25, 90.0, 17, (4200, 240), v(0.3, 0.1, -1.0).normalize(), v(-0.4, 0.0, -1.0), (0.3, 0.18, 0.14), (-0.9, -0.3), 1.05, set(v(-0.7, 0.4, 0.45), v(-0.9, 0.6, 0.1), 1.0, 0.3)));
    add(90.0, 91.0, "rain b", Kind::Lab(Test::Rain { flat: false }, op(0.0, 1.10, 1.30, -0.1, 0.05, 2.4), 13, lab));
    add(91.0, 92.0, "close stage b", close(sig, kit, 91.0, 92.0, C_STAGE, 4, 2.2, fast, set(v(-0.55, 0.4, 0.5), v(-0.2, 1.0, 0.3), 5.2, 0.3)));
    add(92.0, 93.25, "hum all", Kind::Lab(Test::Hum { horns: 3, shape: 0 }, op(0.0, 1.05, 1.25, 0.1, -0.1, 0.3), 15, lab));
    add(93.25, 94.0, "stage rear", strike(sig, kit, 93.25, 94.0, vec![Hit { n: 2600, ..hit(STAGE, C_STAGE, turn(2.5, 0.4, 0.3), o3, 0.2, 93.25) }], fast, ps(v(2.4, -0.8, 7.6), v(0.0, 0.0, 0.0), 0.8, -0.2), ps(v(2.0, -0.6, 6.0), v(0.0, 0.1, 0.0), 0.86, -0.3), 1.3, sx(v(-0.3, 1.0, 0.3)), 0));
    add(94.0, 95.0, "plates e", Kind::Lab(Test::Plates { flip: false, y: 0.5, r: 34.0 }, op(0.0, 1.1, 1.3, 0.0, -0.06, 0.6), 29, lab));
    {
        let st = set(v(0.5, 0.32, -0.45), v(0.1, 1.0, 0.0), 2.6, 0.4);
        let (ta, stop, tb) = (95.0 * BAR, (95.0 + 11.0 / 16.0) * BAR, 96.0 * BAR);
        let at = Box::new(move |t: f64| {
            let tt = if t < stop { t } else { let n = tb - stop; let u = ((t - stop) / n).min(1.0); stop + n * (u - 0.5 * u * u) * 0.98 };
            let x = ((t - ta) / (tb - ta)) as f32;
            let tau = flow(sig, ta, tt, (0.12, 0.09, 0.03));
            let mut o = vec![];
            let p = turn(0.4, 0.7, 0.3);
            kit.broken(&mut o, C_BODY, Affine3A::from_quat(p), tau);
            kit.burst(&mut o, p * kit.cut[C_BODY].hit, p * kit.cut[C_BODY].dir, tau, 3400, 13.0, 0.022, 5);
            let g = 0.5 + 0.5 * x + 1.9 * smooth(0.62, 1.05, x);
            let r = 7.4 - 2.2 * x;
            (glide(sig, t, x, ps(v(g.sin() * r, 1.0 + x, g.cos() * r), v(0.0, 0.2, 0.0), 0.8, 0.0), ps(v(g.sin() * r, 1.0 + x, g.cos() * r), v(0.0, 0.2, 0.0), 0.8, -0.1), 1.0 - smooth(0.68, 0.8, x)), o)
        });
        add(95.0, 96.0, "freeze", Kind::Orb(at, st));
    }

    add(96.0, 98.0, "colossus", strike(sig, kit, 96.0, 98.0, vec![Hit { n: 3000, scale: 1.0, ..hit(STAGE, C_STAGE, turn(1.9, 0.5, 0.2), v(0.0, 1.4, 0.0), 0.28, 95.7) }], (0.07, 0.07, 0.10), ps(v(-1.6, -3.6, 5.6), v(0.4, 1.6, 0.0), 0.95, 0.15), ps(v(0.8, -3.2, 5.0), v(0.2, 1.6, 0.0), 0.95, -0.1), 1.5, set(v(0.6, 0.35, 0.45), v(0.1, 0.3, -1.0), 2.2, 0.5), 900));
    add(98.0, 99.0, "blunt b", Kind::Lab(Test::Tunnel { blunt: true, mach: 4.0 }, op(0.0, 1.0, 1.12, 0.04, -0.04, 1.2), 17, lab));
    add(99.0, 100.0, "close half", close(sig, kit, 99.0, 100.0, C_WING, 4, 1.4, slow, set(v(0.5, 0.45, 0.5), v(0.1, 1.0, 0.3), 5.6, 0.3)));
    add(100.0, 102.0, "slow swarm", rush(sig, kit, 100.0, 102.0, 21, (4600, 260), v(0.1, 0.0, -1.0).normalize(), v(0.25, 0.05, -1.0), (0.07, 0.07, 0.10), (0.25, -0.2), 0.9, set(v(0.9, 0.28, -0.15), v(0.3, 1.0, 0.0), 0.8, 0.3)));
    add(102.0, 103.0, "hum half", Kind::Lab(Test::Hum { horns: 2, shape: 1 }, op(0.0, 1.0, 1.15, 0.0, 0.06, 0.3), 19, lab));
    add(103.0, 104.0, "flick f", flick(sig, kit, 103.0, 71, false, set(v(0.55, 0.4, 0.45), v(0.3, 1.0, 0.2), 4.4, 0.2)));

    let sw4: &'static Far = Box::leak(Box::new(swarm(sig, 121.0, 13, 84.0, 260000)));
    let sf = v(-0.8, 0.22, 0.42);
    add(104.0, 106.0, "world", far(sig, sw4, 104.0, 106.0, 84.0, ey(0.10, 0.2, 7600.0, 0.0, 0.05, 1.15, 0.25), ey(0.14, 0.34, 8600.0, 0.0, 0.02, 1.15, 0.18), sf, 0.006, (0.30, 0.26), fg));
    let gl = |a: f64, b: f64, seed: u64, sun: Vec3A, up: Vec3A, lon: f32, r: f32| {
        let mut s = set(sun, up, lon, 0.4);
        s.g.ev = 1.8;
        stars(sig, kit, a, b, seed, (a, b), ps(v(-1.6, 0.4, 9.0), v(0.0, 0.0, 0.0), 0.74, r), ps(v(1.0, 0.0, 3.4), v(0.8, 0.0, -5.0), 0.74, -r), 4200, s)
    };
    add(106.0, 107.0, "glints a", gl(106.0, 107.0, 81, v(0.5, 0.25, -0.75), v(0.3, 1.0, 0.0), 1.2, 0.2));
    add(107.0, 108.0, "plates f", Kind::Lab(Test::Plates { flip: true, y: 0.47, r: 24.0 }, op(0.0, 1.05, 1.2, 0.04, 0.0, 2.4), 33, lab));
    add(108.0, 109.25, "fin strike", strike(sig, kit, 108.0, 109.25, vec![Hit { n: 2400, ..hit(FLAT, C_FLAT, turn(-0.6, -0.5, -0.35), v(-1.4, -1.6, 0.0), 0.2, 108.0) }, hit(METEOR, C_WING, turn(0.4, 0.4, 0.6), v(2.6, 1.6, -1.8), 0.4, 108.0)], mid, ps(v(2.8, 1.2, 8.6), v(0.0, 0.6, 0.0), 0.82, 0.12), ps(v(1.8, 1.0, 6.8), v(0.0, 0.8, 0.0), 0.86, 0.0), 1.2, set(v(0.55, 0.38, 0.45), v(-0.2, 1.0, 0.1), 0.0, 0.5), 900));
    add(109.25, 110.0, "glints b", gl(109.25, 110.0, 84, v(-0.6, 0.3, -0.6), v(-0.5, 1.0, 0.0), 4.1, -0.3));
    add(110.0, 111.0, "tunnel c", Kind::Lab(Test::Tunnel { blunt: false, mach: 4.0 }, op(0.0, 1.1, 1.2, -0.06, 0.06, 0.9), 35, lab));
    add(111.0, 112.0, "world b", far(sig, sw4, 111.0, 112.0, 84.0, ey(0.45, 1.3, 3000.0, -0.4, 0.92, 0.95, 0.2), ey(0.43, 1.42, 2800.0, -0.4, 0.92, 0.9, 0.1), v(-0.75, 0.35, 0.55), 0.006, (0.30, 0.30), fg));
    add(112.0, 113.25, "fin stage", strike(sig, kit, 112.0, 113.25, big(112.0), fast, ps(v(-3.6, -1.2, 9.6), v(0.4, 0.2, 0.0), 0.84, -0.15), ps(v(-2.4, -0.8, 7.4), v(0.4, 0.4, 0.0), 0.9, 0.05), 1.4, set(v(-0.5, 0.35, 0.55), v(0.2, 1.0, 0.2), 5.0, 0.4), 900));
    add(113.25, 114.0, "glints c", gl(113.25, 114.0, 87, v(0.2, 0.28, -0.85), v(0.2, 1.0, 0.0), 2.0, 0.4));
    add(114.0, 115.0, "rain c", Kind::Lab(Test::Rain { flat: true }, op(0.0, 1.1, 1.25, 0.08, -0.04, 0.7), 37, lab));
    add(115.0, 116.0, "rush f", rush(sig, kit, 115.0, 116.0, 25, (5200, 260), v(0.0, 0.05, -1.0).normalize(), v(0.05, 0.0, -1.0), (0.3, 0.2, 0.14), (0.4, -0.5), 1.05, set(v(-0.8, 0.35, -0.1), v(0.2, 1.0, 0.0), 3.6, 0.3)));
    add(116.0, 117.0, "hum fin", Kind::Lab(Test::Hum { horns: 3, shape: 1 }, op(0.0, 1.0, 1.2, -0.05, 0.08, 0.3), 39, lab));
    add(117.0, 118.0, "glints d", gl(117.0, 118.0, 90, v(0.6, 0.3, -0.6), v(0.6, 0.9, 0.0), 0.5, -0.2));
    add(118.0, 119.0, "ring lab", Kind::Lab(Test::Plates { flip: false, y: 0.5, r: 30.0 }, op(0.80, 1.0, 1.0, 0.0, 0.0, 0.6), 41, lab));
    let far1 = |a: f64, b: f64, z0: f64, z1: f64, l0: f32, l1: f32, g: (f32, f32)| far(sig, sw4, a, b, 84.0, ey(0.12, l0, z0, 0.0, 0.0, 0.86, 0.2), ey(0.16, l1, z1, 0.0, 0.0, 0.86, 0.12), sf, 0.006, g, Grade { ev: 2.2, ..fg });
    add(119.0, 120.0, "circle", far1(119.0, 120.0, 13300.0, 14200.0, 0.6, 0.7, (0.065, 0.06)));

    add(120.0, 128.0, "aftermath", far1(120.0, 128.0, 14200.0, 27000.0, 0.7, 2.35, (0.06, 0.010)));
    {
        let mut s = set(v(0.55, -0.32, -0.8), v(0.04, 1.0, 0.0), 1.0, 0.5);
        s.g.ev = 2.7;
        let at = Box::new(move |t: f64| {
            let u = ((t - 128.0 * BAR) / (7.0 * BAR)) as f32;
            let mut o = vec![];
            let e = v(0.2 - 0.6 * u, 0.9, 7.2 + 4.6 * u * (1.4 - 0.4 * u));
            let aim = v(0.5, -0.75, 0.0);
            kit.field(&mut o, v(20.0, 10.0, 20.0), u * 1.1, 5200, 0.06, 0.3, 131);
            o.retain(|i| (Vec3A::from(i.xf.translation) - e).length() > 1.6 && Vec3A::from(i.xf.translation).length() > 2.4);
            let p = &kit.cut[C_WING];
            let xf = Affine3A::from_scale_rotation_translation(vec3(-1.0, 1.0, 1.0), turn(0.55, 0.86, 0.47).slerp(turn(0.88, 1.06, 0.61), smooth(0.0, 1.0, u)), Vec3::ZERO);
            for (i, m) in p.mot.iter().enumerate() {
                let edge = 1.5 + 0.9 * (h3(i as i32, 0, 0, 5) - 0.5);
                if m.c.x < edge {
                    let loose = smooth(0.7, 1.7, m.c.x) * 0.22;
                    let q = Affine3A::from_rotation_translation(Quat::from_axis_angle(m.ax.into(), loose * 1.6 * h3(i as i32, 1, 0, 5)), (m.c + m.v * loose * 0.12).into());
                    o.push(Inst { mesh: (p.first + i) as u32, xf: xf * q, seed: 0 });
                }
            }
            (glide(sig, t, 0.0, ps(e, aim, 0.72, 0.05), ps(e, aim, 0.72, 0.05), 0.0), o)
        });
        add(128.0, 135.0, "last piece", Kind::Orb(at, s));
    }
    add(135.0, 140.0, "next flash", first(sig, 135.0, 140.0));
    Show { cuts: c }
}
