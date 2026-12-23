use crate::mesh::{Mat, Tri};
use fontdue::Font;
use glam::{Vec3A, vec2, vec3a};

pub struct Type {
    pub wide: Font,
    pub mono: Font,
}
impl Type {
    pub fn load(dir: &str) -> Type {
        let f = |n: &str| Font::from_bytes(std::fs::read(format!("{dir}/{n}")).unwrap(), Default::default()).unwrap();
        Type { wide: f("syncopate-latin-700-normal.ttf"), mono: f("b612-mono-latin-400-normal.ttf") }
    }
}

pub fn line(f: &Font, s: &str, px: f32, track: f32) -> (usize, usize, Vec<u8>) {
    let m = f.horizontal_line_metrics(px).unwrap();
    let (asc, h) = (m.ascent.ceil(), (m.ascent - m.descent).ceil() as usize + 2);
    let mut x = 1.0f32;
    let mut parts = vec![];
    for c in s.chars() {
        let (g, b) = f.rasterize(c, px);
        parts.push((x, g, b));
        x += g.advance_width + track;
    }
    let w = x.ceil() as usize + 2;
    let mut o = vec![0u8; w * h];
    for (x, g, b) in parts {
        let x0 = (x + g.xmin as f32).round() as i64;
        let y0 = (asc - g.ymin as f32 - g.height as f32) as i64;
        for j in 0..g.height {
            for i in 0..g.width {
                let (u, v) = (x0 + i as i64, y0 + j as i64);
                if u >= 0 && v >= 0 && (u as usize) < w && (v as usize) < h {
                    let q = &mut o[v as usize * w + u as usize];
                    *q = (*q).max(b[j * g.width + i]);
                }
            }
        }
    }
    (w, h, o)
}

pub fn plates(f: &Font, s: &str, height: f32, depth: f32) -> Vec<Tri> {
    let k = 4usize;
    let rows = 84.0;
    let (w, h, b) = line(f, s, rows * k as f32, 9.0 * k as f32);
    let (cw, ch) = (w / k, h / k);
    let at = |i: usize, j: usize| -> f32 {
        let mut a = 0.0;
        for y in 0..k {
            for x in 0..k {
                a += b[(j * k + y).min(h - 1) * w + (i * k + x).min(w - 1)] as f32;
            }
        }
        a / (255 * k * k) as f32
    };
    let v: Vec<f32> = (0..cw * ch).map(|i| at(i % cw, i / cw)).collect();
    let mut label = vec![0u16; cw * ch];
    let mut n = 0;
    for s in 0..cw * ch {
        if v[s] >= 0.5 && label[s] == 0 {
            n += 1;
            let mut st = vec![s];
            label[s] = n;
            while let Some(q) = st.pop() {
                for d in [1i64, -1, cw as i64, -(cw as i64)] {
                    let r = q as i64 + d;
                    if r >= 0 && (r as usize) < cw * ch && v[r as usize] >= 0.5 && label[r as usize] == 0 {
                        label[r as usize] = n;
                        st.push(r as usize);
                    }
                }
            }
        }
    }
    let sc = height / (rows * 0.70);
    let pos = |x: f32, y: f32, z: f32| vec3a((x - cw as f32 * 0.5) * sc, (ch as f32 * 0.5 - y) * sc, z);
    let mut o = vec![];
    let mut tri = |p: [Vec3A; 3], m: [Mat; 2], c: u16| {
        let n = (p[1] - p[0]).cross(p[2] - p[0]);
        if n.length_squared() > 1e-14 {
            let n = n.normalize();
            o.push(Tri { v: p, n: [n; 3], o: p, uv: p.map(|q| vec2(q.x + q.z, q.y)), m, comp: c });
        }
    };
    for j in 0..ch - 1 {
        for i in 0..cw - 1 {
            let c = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)];
            let q = c.map(|(x, y)| v[y * cw + x]);
            let lab = c.iter().map(|(x, y)| label[y * cw + x]).max().unwrap();
            let mut poly: Vec<(f32, f32, bool)> = vec![];
            for a in 0..4 {
                let e = (a + 1) % 4;
                if q[a] >= 0.5 {
                    poly.push((c[a].0 as f32, c[a].1 as f32, false));
                }
                if (q[a] >= 0.5) != (q[e] >= 0.5) {
                    let t = (0.5 - q[a]) / (q[e] - q[a]);
                    poly.push((c[a].0 as f32 + t * (c[e].0 as f32 - c[a].0 as f32), c[a].1 as f32 + t * (c[e].1 as f32 - c[a].1 as f32), true));
                }
            }
            if poly.len() < 3 {
                continue;
            }
            let z = depth * 0.5;
            for t in 1..poly.len() - 1 {
                let (a, b, d) = (poly[0], poly[t], poly[t + 1]);
                tri([pos(a.0, a.1, z), pos(d.0, d.1, z), pos(b.0, b.1, z)], [Mat::White, Mat::Comb], lab);
                tri([pos(a.0, a.1, -z), pos(b.0, b.1, -z), pos(d.0, d.1, -z)], [Mat::Alu, Mat::Comb], lab);
            }
            for t in 0..poly.len() {
                let (a, b) = (poly[t], poly[(t + 1) % poly.len()]);
                if a.2 && b.2 {
                    for s in 0..3 {
                        let (z0, z1) = (-z + depth * s as f32 / 3.0, -z + depth * (s + 1) as f32 / 3.0);
                        let (p, q, r, u) = (pos(a.0, a.1, z0), pos(b.0, b.1, z0), pos(b.0, b.1, z1), pos(a.0, a.1, z1));
                        tri([p, q, r], [Mat::Gold, Mat::Comb], lab);
                        tri([p, r, u], [Mat::Gold, Mat::Comb], lab);
                    }
                }
            }
        }
    }
    o
}
