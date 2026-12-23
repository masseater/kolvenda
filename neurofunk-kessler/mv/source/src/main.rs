mod bvh;
mod director;
mod earth;
mod gas;
mod kit;
mod lab;
mod mesh;
mod planet;
mod post;
mod reel;
mod render;
mod signal;
mod title;
mod util;
mod wave;

use director::*;
use render::*;
use signal::*;

fn main() {
    let a: Vec<String> = std::env::args().collect();
    let (root, song, out) = (&a[1], &a[2], &a[3]);
    if a[4] == "tally" {
        let n = reel::Tally::new(&Sig::load(song));
        let v: Vec<u64> = (0..=(BARS * BAR * 2.0) as usize).map(|i| n.at(i as f64 / 2.0)).collect();
        std::fs::write(out, format!("{v:?}")).unwrap();
        return;
    }
    if a[4] == "reel" {
        let ty = title::Type::load(&format!("{root}/fonts"));
        let sig: &'static Sig = Box::leak(Box::new(Sig::load(song)));
        let kit: &'static kit::Kit = Box::leak(Box::new(kit::Kit::new(&ty)));
        let cuts: Vec<(f64, f64)> = show(sig, kit).cuts.iter().map(|c| (c.a, c.b)).collect();
        reel::assemble(sig, &ty, &cuts, out, &a[5], &a[6], &a[7]);
        return;
    }
    let w: usize = a[4].parse().unwrap();
    let h = w * 9 / 16;
    let spp: usize = a[5].parse().unwrap();
    let step: usize = a[6].parse().unwrap();
    let pick: Vec<&str> = a.get(7).map(|s| s.split(',').collect()).unwrap_or_default();
    std::fs::create_dir_all(out).unwrap();
    let ty = title::Type::load(&format!("{root}/fonts"));
    let sig: &'static Sig = Box::leak(Box::new(Sig::load(song)));
    let kit: &'static kit::Kit = Box::leak(Box::new(kit::Kit::new(&ty)));
    let cx = Ctx { nz: util::Noise::new(), earth: earth::Earth::new(&format!("{root}/tex")) };
    let show = show(sig, kit);
    let t0 = std::time::Instant::now();
    for (i, c) in show.cuts.iter().enumerate() {
        let n = i + 1;
        assert!(n == show.cuts.len() || (show.cuts[n].a - c.b).abs() < 1e-9, "gap after {}", c.name);
    }
    for c in &show.cuts {
        if !pick.is_empty() && !pick.iter().any(|p| c.name == *p) {
            continue;
        }
        let f0 = (c.a * BAR * FPS - 0.2).ceil() as usize;
        let f1 = (c.b * BAR * FPS - 0.2).ceil() as usize;
        let done = |f: usize| std::path::Path::new(&format!("{out}/{f:05}.jpg")).exists();
        let want: Vec<usize> = (f0..f1).filter(|f| (f - f0) % step == step / 2 || step == 1).filter(|f| !done(*f)).collect();
        if want.is_empty() {
            continue;
        }
        let t1 = std::time::Instant::now();
        let save = |f: usize, film: &Film, g: &post::Grade| {
            let px = post::finish(film, &post::Grade { grain: 0.0, ..*g }, f as u64);
            let tmp = format!("{out}/{f:05}.tmp");
            let mut file = std::io::BufWriter::new(std::fs::File::create(&tmp).unwrap());
            image::codecs::jpeg::JpegEncoder::new_with_quality(&mut file, 96).encode(&px, w as u32, h as u32, image::ExtendedColorType::Rgb8).unwrap();
            drop(file);
            std::fs::rename(&tmp, format!("{out}/{f:05}.jpg")).unwrap();
        };
        match &c.kind {
            Kind::Orb(at, s) => {
                for f in &want {
                    let t = *f as f64 / FPS;
                    let lamp = s.lamp.and_then(|(tb, p)| {
                        let d = (t - tb) as f32;
                        (0.0..0.35).contains(&(d + 0.02)).then(|| Lamp { p, e: glam::vec3(1.0, 0.8, 0.58) * 16.0 * (-d.max(0.0) / 0.06).exp() })
                    });
                    let q = |x: f32| at(t + x as f64);
                    let shot = Shot { mesh: &kit.mesh, world: World { alt: s.alt, up: s.up, sun: s.sun, rot: s.rot, earth: true }, lamp, shutter: s.shutter, at: &q };
                    let mut film = render(&cx, &shot, 0.0, w, h, spp, *f as u64);
                    if let Some((tb, p)) = s.lamp {
                        let d = (t - tb) as f32 + 0.012;
                        let cam = at(t).0;
                        let q = cam.rot.inverse() * (p - cam.pos);
                        if (0.0..0.4).contains(&d) && q.z < -0.1 {
                            let k = (cam.fov * 0.5).tan() * -q.z;
                            let (x, y) = ((q.x / k * 0.5 * h as f32) + w as f32 * 0.5, h as f32 * 0.5 - q.y / k * 0.5 * h as f32);
                            let r = h as f32 / k * (0.085 + 1.5 * d);
                            let e = 130.0 * (-d / 0.030).exp();
                            for (i, px) in film.px.iter_mut().enumerate() {
                                let g = (((i % w) as f32 - x).powi(2) + ((i / w) as f32 - y).powi(2)) / (r * r);
                                *px += glam::vec3(1.0, 0.86, 0.68) * e * (1.0 + g * 9.0).powf(-1.6);
                            }
                        }
                    }
                    save(*f, &film, &s.g);
                }
            }
            Kind::Far(draw, g) => {
                for f in &want {
                    save(*f, &draw(&cx, *f as f64 / FPS, w, h), g);
                }
            }
            Kind::Lab(test, op, seed, g) => {
                let mut sim = lab::run(sig, *test, *op, *seed, c.a * BAR, c.b * BAR, w, h);
                let last = *want.last().unwrap();
                for f in f0..=last {
                    let film = sim((f as f64 / FPS).max(c.a * BAR));
                    if want.contains(&f) {
                        save(f, &film, g);
                    }
                }
            }
        }
        let n = want.len();
        println!("{:<14} {:6.2}-{:6.2} {n:4} fr {:7.2}s {:6.3}s/fr total {:.0}s", c.name, c.a, c.b, t1.elapsed().as_secs_f32(), t1.elapsed().as_secs_f32() / n as f32, t0.elapsed().as_secs_f32());
    }
}
