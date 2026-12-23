use serde_json::Value;

pub const BAR: f64 = 240.0 / 174.0;
pub const FPS: f64 = 30.0;
pub const BARS: f64 = 140.0;

pub struct Sig {
    pub kick: Vec<f64>,
    pub snare: Vec<f64>,
    pub metal: Vec<f64>,
    pub lead: Vec<(f64, f64, f64)>,
    pub level: Vec<f32>,
    pub bright: Vec<f32>,
    pub low: Vec<f32>,
    pub raw: Vec<f32>,
    pub note: Vec<(f64, f64)>,
    pub edits: Vec<(f64, f64, f64)>,
}
const SR: f64 = 240.0;

fn mono(p: &str) -> (Vec<f32>, f64) {
    let mut r = hound::WavReader::open(p).unwrap_or_else(|e| panic!("{p}: {e}"));
    let s = r.spec();
    let v: Vec<f32> = r.samples::<f32>().map(|x| x.unwrap()).collect();
    (v.chunks(s.channels as usize).map(|c| c.iter().sum::<f32>() / c.len() as f32).collect(), s.sample_rate as f64)
}

impl Sig {
    pub fn load(dir: &str) -> Sig {
        let p: Value = serde_json::from_slice(&std::fs::read(format!("{dir}/plan.json")).unwrap()).unwrap();
        let lane = |n: &[&str], min: f64| -> Vec<f64> {
            let mut v: Vec<f64> = p["hits"].as_array().unwrap().iter().filter(|h| n.contains(&h["lane"].as_str().unwrap()) && h["vel"].as_f64().unwrap() >= min).map(|h| h["t"].as_f64().unwrap()).collect();
            v.sort_by(f64::total_cmp);
            v.dedup_by(|a, b| (*a - *b).abs() < 0.01);
            v
        };
        const THEME: [(f64, f64, f64, f64); 19] = [
            (0.0, 0.0, 6.0, 72.0), (0.0, 6.0, 6.0, 79.0), (0.0, 12.0, 4.0, 77.0), (0.0, 16.0, 10.0, 75.0), (0.0, 26.0, 6.0, 77.0),
            (1.0, 0.0, 6.0, 75.0), (1.0, 6.0, 6.0, 72.0), (1.0, 12.0, 4.0, 68.0), (1.0, 16.0, 15.0, 72.0),
            (2.0, 0.0, 6.0, 70.0), (2.0, 6.0, 6.0, 77.0), (2.0, 12.0, 4.0, 73.0), (2.0, 16.0, 10.0, 72.0), (2.0, 26.0, 6.0, 73.0),
            (3.0, 0.0, 6.0, 76.0), (3.0, 6.0, 6.0, 79.0), (3.0, 12.0, 4.0, 82.0), (3.0, 16.0, 6.0, 85.0), (3.0, 22.0, 9.0, 84.0),
        ];
        let st = BAR / 16.0;
        let mut lead: Vec<(f64, f64, f64)> = THEME.iter().map(|(c, s, d, m)| ((56.0 + 4.0 * c) * BAR + 2.0 * s * st, 2.0 * d * st, *m)).collect();
        lead.extend(p["lead"].as_array().unwrap().iter().map(|n| (n["t"].as_f64().unwrap(), n["dur"].as_f64().unwrap(), n["midi"].as_f64().unwrap())));
        let env = |n: &str| -> (Vec<f32>, Vec<f32>) {
            let (x, sr) = mono(&format!("{dir}/stems/{n}.wav"));
            let hop = (sr / SR) as usize;
            let win = hop * 3;
            (0..x.len() / hop)
                .map(|i| {
                    let a = i * hop;
                    let b = (a + win).min(x.len());
                    let (mut e, mut d) = (1e-9f32, 0.0f32);
                    for k in a + 1..b {
                        e += x[k] * x[k];
                        d += (x[k] - x[k - 1]).powi(2);
                    }
                    ((e / win as f32).sqrt(), (d / e).sqrt())
                })
                .unzip()
        };
        let (level, br) = env("bass");
        let (low, _) = env("sub");
        let bright = br.iter().zip(&level).map(|(b, l)| if *l > 0.004 { ((b.max(1e-3) / 0.03).ln() / (0.5f32 / 0.03).ln()).clamp(0.0, 1.0) } else { 0.0 }).collect();
        const REP: [(f64, f64, f64, f64); 6] = [(35.0, 14.0, 0.5, 4.0), (43.0, 12.0, 1.0, 4.0), (83.0, 13.0, 0.75, 4.0), (91.0, 12.0, 0.5, 8.0), (99.0, 14.0, 0.5, 4.0), (115.0, 14.0, 0.5, 4.0)];
        let edits = REP.iter().map(|(b, s, l, n)| (b * BAR + s * st, l * st, n * l * st)).collect();
        Sig { kick: lane(&["K"], 0.0), snare: lane(&["S"], 0.6), metal: lane(&["M", "T"], 0.0), lead, level, bright, low, raw: mono(&format!("{dir}/stems/bass.wav")).0, note: p["bass"].as_array().unwrap().iter().map(|n| (n["t"].as_f64().unwrap(), n["midi"].as_f64().unwrap())).collect(), edits }
    }
    fn pick(v: &[f32], t: f64) -> f32 {
        let x = (t * SR).max(0.0);
        let i = x as usize;
        let f = (x - i as f64) as f32;
        let g = |i: usize| v.get(i).copied().unwrap_or(0.0);
        g(i) * (1.0 - f) + g(i + 1) * f
    }
    pub fn bass(&self, t: f64) -> f32 {
        (Self::pick(&self.level, t) / 0.25).min(1.4)
    }
    pub fn tone(&self, t: f64) -> f32 {
        (0..5).map(|k| Self::pick(&self.bright, t - k as f64 * 0.006)).sum::<f32>() / 5.0
    }
    pub fn wavelet(&self, t: f64, ph: f64) -> f32 {
        let i = self.note.partition_point(|n| n.0 <= t);
        if i == 0 {
            return 0.0;
        }
        let (t0, m) = self.note[i - 1];
        let p = 48000.0 / (440.0 * 2f64.powf((m - 69.0) / 12.0));
        let k = ((t - t0) * 48000.0 / p).floor();
        let x = t0 * 48000.0 + (k + ph) * p;
        self.raw.get(x as usize).copied().unwrap_or(0.0)
    }
    pub fn sub(&self, t: f64) -> f32 {
        (Self::pick(&self.low, t) / 0.22).min(1.3)
    }
    pub fn pulse(v: &[f64], t: f64, tau: f64) -> f64 {
        let i = v.partition_point(|x| *x <= t + 1e-4);
        if i == 0 { 0.0 } else { (-(t - v[i - 1]) / tau).exp() }
    }
    pub fn flow(&self, a: f64, t: f64, base: f64, kick: f64, snare: f64) -> f64 {
        let tau = 0.085;
        let sum = |v: &[f64], g: f64| -> f64 {
            if g == 0.0 {
                return 0.0;
            }
            let i = v.partition_point(|x| *x < a - 0.4);
            v[i..].iter().take_while(|x| **x <= t).map(|k| g * ((1.0 - (-(t - k) / tau).exp()) - if *k < a { 1.0 - (-(a - k) / tau).exp() } else { 0.0 })).sum()
        };
        base * (t - a) + sum(&self.kick, kick) + sum(&self.snare, snare)
    }
    pub fn content(&self, t: f64) -> f64 {
        for (s, l, d) in &self.edits {
            if t >= s - 1e-6 && t < s + d {
                return s + (t - s).rem_euclid(*l);
            }
        }
        t
    }
}
