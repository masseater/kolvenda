use crate::mesh::*;
use crate::render::Inst;
use crate::title::{Type, plates};
use crate::util::*;
use glam::{Affine3A, Quat, Vec3A, vec3a};
use std::sync::Arc;

pub struct Pieces {
    pub first: usize,
    pub mot: Vec<Motion>,
    pub hit: Vec3A,
    pub dir: Vec3A,
}

pub struct Kit {
    pub mesh: Vec<Arc<Mesh>>,
    pub cut: Vec<Pieces>,
    pub shard: usize,
    pub mirror: usize,
}
pub const METEOR: usize = 0;
pub const STAGE: usize = 1;
pub const FLAT: usize = 2;
pub const TITLE: usize = 3;
pub const C_BODY: usize = 0;
pub const C_WING: usize = 1;
pub const C_STAGE: usize = 2;
pub const C_FLAT: usize = 3;
pub const C_TITLE: usize = 4;
pub const SHARDS: usize = 16;
pub const MIRRORS: usize = 6;

impl Kit {
    pub fn new(ty: &Type) -> Kit {
        let tris = [meteor(), stage(), flat(), plates(&ty.wide, "KESSLER", 1.25, 0.16)];
        let mut mesh: Vec<Arc<Mesh>> = tris.iter().map(|t| Arc::new(Mesh::bake(t))).collect();
        let mut cut = vec![];
        for (i, hit, dir, n, power, crush, seed) in [
            (METEOR, vec3a(0.3, -0.5, 0.2), vec3a(-0.35, 0.9, 0.15), 700, 9.0, 0.75, 5u64),
            (METEOR, vec3a(2.6, -0.1, 0.1), vec3a(-0.5, 0.25, -0.8), 650, 8.0, 0.8, 6),
            (STAGE, vec3a(1.3, 0.3, 0.4), vec3a(-0.95, -0.1, -0.2), 900, 12.0, 1.4, 7),
            (FLAT, vec3a(0.3, 1.6, 0.0), vec3a(0.1, 0.5, -0.85), 800, 10.0, 1.1, 8),
            (TITLE, vec3a(0.15, 0.0, 0.0), vec3a(0.1, 0.06, 1.0), 900, 9.0, 1.5, 9),
        ] {
            let dir = dir.normalize();
            let f = shatter(&tris[i], hit, dir, n, power, crush, seed);
            let first = mesh.len();
            let mot = f.iter().map(|x| x.1).collect();
            mesh.extend(f.into_iter().map(|x| Arc::new(x.0)));
            cut.push(Pieces { first, mot, hit, dir });
        }
        let shard0 = mesh.len();
        for i in 0..SHARDS {
            let m = [[Mat::Alu, Mat::Alu], [Mat::Gold, Mat::Silver], [Mat::Cell, Mat::Comb], [Mat::White, Mat::Alu], [Mat::Gold, Mat::Kapton], [Mat::Silver, Mat::Alu], [Mat::Alu, Mat::Comb], [Mat::Cell, Mat::Kapton]][i % 8];
            mesh.push(Arc::new(shard(300 + i as u64, m)));
        }
        let mirror = mesh.len();
        for i in 0..MIRRORS {
            let mut b = Build::new(500 + i as u64);
            let mut r = Rng::new(900 + i as u64);
            b.slab(vec3a(-0.8, -0.5, 0.0), vec3a(1.6, 0.0, 0.0), vec3a(0.0, 1.0, 0.0), 0.02, Mat::Cell, if i % 2 == 0 { Mat::Kapton } else { Mat::White });
            let hole = vec3a(r.r(-0.9, 0.9), r.r(-0.7, 0.7), 0.0);
            let (p, q) = (r.dir(), r.dir());
            b.t.retain(|t| {
                let c = (t.v[0] + t.v[1] + t.v[2]) / 3.0;
                let e = (c.x * 7.0 + p.x * 5.0).sin() * 0.06 + (c.y * 11.0 + q.x * 5.0).sin() * 0.05;
                (c - hole).length() > 0.42 + e && (c * vec3a(1.0, 1.0, 0.0)).dot(p) < 0.5 + e && (c * vec3a(1.0, 1.0, 0.0)).dot(q) < 0.55 + e
            });
            mesh.push(Arc::new(Mesh::bake(&b.t)));
        }
        Kit { mesh, cut, shard: shard0, mirror }
    }

    pub fn whole(&self, o: &mut Vec<Inst>, i: usize, xf: Affine3A) {
        o.push(Inst { mesh: i as u32, xf, seed: 0 });
    }

    pub fn broken(&self, o: &mut Vec<Inst>, c: usize, xf: Affine3A, tau: f32) {
        let p = &self.cut[c];
        for (i, m) in p.mot.iter().enumerate() {
            let q = Affine3A::from_rotation_translation(Quat::from_axis_angle(m.ax.into(), m.w * tau), (m.c + m.v * tau).into());
            o.push(Inst { mesh: (p.first + i) as u32, xf: xf * q, seed: 0 });
        }
    }

    pub fn burst(&self, o: &mut Vec<Inst>, at: Vec3A, dir: Vec3A, tau: f32, n: usize, v: f32, size: f32, seed: u64) {
        let mut r = Rng::new(seed);
        for i in 0..n {
            let fwd = r.u() < 0.65;
            let d = (r.dir() + dir * if fwd { 1.15 } else { -0.55 }).normalize();
            let s = v * if fwd { 0.35 + 0.75 * r.u().powf(0.4) } else { 0.5 * r.u() + 0.05 };
            let (ax, w, a0) = (r.dir(), r.r(2.0, 26.0), r.r(0.0, 6.28));
            let z = size * (r.n() * 0.75).exp();
            let p = at + d * (0.05 + s * tau);
            let q = Quat::from_axis_angle(ax.into(), a0 + w * tau);
            o.push(Inst { mesh: (self.shard + i % SHARDS) as u32, xf: Affine3A::from_scale_rotation_translation(glam::Vec3::splat(z), q, p.into()), seed: i as u32 & 63 });
        }
    }

    pub fn field(&self, o: &mut Vec<Inst>, half: Vec3A, w: f32, n: usize, size: f32, drift: f32, seed: u64) {
        let mut r = Rng::new(seed);
        for i in 0..n {
            let p = vec3a(r.r(-1.0, 1.0), r.r(-1.0, 1.0), r.r(-1.0, 1.0)) * half;
            let v = r.dir() * drift * r.r(0.2, 1.0);
            let (ax, s, a0) = (r.dir(), r.r(0.3, 5.0), r.r(0.0, 6.28));
            let z = size * (r.n() * 0.95 - 0.3).exp();
            let q = Quat::from_axis_angle(ax.into(), a0 + s * w);
            o.push(Inst { mesh: (self.shard + i % SHARDS) as u32, xf: Affine3A::from_scale_rotation_translation(glam::Vec3::splat(z.min(size * 6.0)), q, (p + v * w).into()), seed: i as u32 & 63 });
        }
    }

    pub fn wreck(&self, o: &mut Vec<Inst>, c: usize, half: Vec3A, w: f32, n: usize, seed: u64) {
        let p = &self.cut[c];
        let mut r = Rng::new(seed);
        for _ in 0..n {
            let i = (r.u() * p.mot.len() as f32) as usize % p.mot.len();
            let q = vec3a(r.r(-1.0, 1.0), r.r(-1.0, 1.0), r.r(-1.0, 1.0)) * half;
            let (ax, s, a0) = (r.dir(), r.r(0.1, 1.1), r.r(0.0, 6.28));
            o.push(Inst { mesh: (p.first + i) as u32, xf: Affine3A::from_rotation_translation(Quat::from_axis_angle(ax.into(), a0 + s * w), q.into()), seed: 0 });
        }
    }

    pub fn glint(&self, o: &mut Vec<Inst>, k: usize, p: Vec3A, eye: Vec3A, sun: Vec3A, dt: f32, spin: f32, scale: f32) {
        let h = ((eye - p).normalize() + sun).normalize();
        let mut r = Rng::new(k as u64 + 4000);
        let ax = h.cross(r.dir()).normalize();
        let q = Quat::from_axis_angle(ax.into(), spin * dt) * Quat::from_rotation_arc(glam::Vec3::Z, h.into());
        o.push(Inst { mesh: (self.mirror + k % MIRRORS) as u32, xf: Affine3A::from_scale_rotation_translation(glam::Vec3::splat(scale), q, p.into()), seed: k as u32 });
    }
}
