import { BAR, D, clamp, lerp, rnd, last } from "./core.js";
import { makeStage } from "./stage.js";
import { SHOTS, setDrums } from "./shots.js";
import { Plate } from "./plate.js";
import { lyric, lyricKey, SUMI } from "./type.js";

SHOTS.sort((a, b) => a.a - b.a);

setDrums(D.drums);
const DEF = { lineW: 0.95, bleed: 0, keyA: 1, ichi: 0.5, gloom: 0, slope: 0.055, inv: 0, gain: [1, 1, 1, 1], wipe: [1, 1, 1, 1], reg: [1.1, -0.7, -0.9, 0.8], flat4: [0, 0, 0, 0], flatA: 0, ovA: 1, zoomB: 0, zc: [0.5, 0.5], fadeP: 0 };
export const LIM = [0.56, 2.05];
export function director(G) {
  const st = makeStage(G), P = new Plate(16, 16);
  let vw = 0, vh = 0, B = [0, 0, 1, 1], A = 16 / 9, key = "", ow = 0;
  const shotAt = (b) => {
    let s = SHOTS[0];
    for (const q of SHOTS) if (b >= q.a - 1e-6) s = q;
    return s;
  };
  return {
    st, shotAt,
    size(w, h, o = {}) {
      vw = w;
      vh = h;
      const a = w / h;
      A = clamp(a, ...LIM);
      const m = a < LIM[0] || a > LIM[1] ? 0.03 : 0;
      B = a > A ? [(1 - ((1 - 2 * m) * A) / a) / 2, m, ((1 - 2 * m) * A) / a, 1 - 2 * m] : a < A ? [m, (1 - ((1 - 2 * m) * a) / A) / 2, 1 - 2 * m, ((1 - 2 * m) * a) / A] : [0, 0, 1, 1];
      const pw = Math.round(B[2] * w), ph = Math.round(B[3] * h);
      G.size(w, h, pw, ph, o.ms ?? 4);
      const os = Math.min(1, (o.ov || 1500) / Math.max(pw, ph));
      ow = Math.round(ph * os);
      P.resize(Math.round(pw * os), ow);
      key = "";
    },
    draw(t, o = {}) {
      const b = t / BAR, sh = shotAt(b), u = clamp((b - sh.a) / (sh.b - sh.a)), W = 1080 * A;
      const S = st.base({ X: st.X, asp: A, W, tall: A < 1.05, mood: b < 24 ? "night" : b < 48 ? "deep" : b < 64 ? "teal" : b < 80 ? "glow" : b < 96 ? "deep" : "night", post: { ...DEF } });
      sh.f(S, u, t, b, st);
      let pic = B, asp = A;
      if (S.pic) {
        const [x, y, w, h] = S.pic;
        pic = [B[0] + x * B[2], B[1] + (1 - y - h) * B[3], w * B[2], h * B[3]];
        asp = (A * w) / h;
      }
      S.asp = asp;
      if (!S.keepFov) S.fov = 2 * Math.atan(Math.tan(S.fov / 2) * clamp((1.5 / asp) ** 0.8, 1, 2.1));
      if (S.flat) S.hide = { world: 1, ground: 1 };
      const r = st.render(S, t);
      const bt = Math.floor((t / BAR) * 4 + 0.02), a = last("snare", t), jig = Math.exp(-Math.max(0, a.u) * 14) * (a.i < 0 ? 0 : 1);
      const post = { ...S.post, pic, ovP: S.pic ? B : pic, time: t, seed: (bt % 64) * 0.37, rainA: S.rain, ...r.S.ink };
      post.reg = S.post.reg.map((v, i) => v + (rnd(bt, i) - 0.5) * 1.1 + jig * (rnd(a.i, i + 5) - 0.5) * 5);
      if (S.flat) Object.assign(post, { flatA: 1 });
      const lk = (sh.ly ? lyricKey(sh.ly[0], sh.ly[1], t, sh.ly[2].join) : "") + (sh.k ? sh.k(t, b) : "") + sh.a;
      if (sh.live || lk !== key) {
        P.clear();
        const z = P.h / 1080;
        P.each((x) => x.setTransform(z, 0, 0, z, 0, 0));
        if (sh.o) sh.o(P, W, u, t, b, st, S);
        if (sh.ly) {
          const q = sh.ly[2], sc = W < 900 ? 0.86 : 1;
          lyric(P, sh.ly[0], sh.ly[1], t, { ...(S.day > 0.6 ? { ink: SUMI, halo: 1 } : {}), ...q, x: q.x * W, y: q.y * 1080, s: q.s * sc });
        }
        G.overlay(0, P.C);
        G.overlay(1, P.K);
        key = lk;
      }
      if (o.over) o.over(post, S);
      G.frame(r.L, { ...r.S, wet: S.flat ? 0 : r.S.wet, post });
      return sh;
    },
  };
}
