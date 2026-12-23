import { makeGfx } from "./gfx.js";
import { makeWorld } from "./world.js";
import { draw as drawShot, idle as drawIdle } from "./shots.js";
import { END, S16 } from "./song.js";
import { ui } from "./ui.js";

const cv = document.getElementById("v");
function boot() {
  try {
    const g = makeGfx(cv);
    return { g, W: makeWorld(g.cam) };
  } catch (e) {
    console.warn(e);
    for (const id of ["v", "go", "note"]) document.getElementById(id).hidden = true;
    document.getElementById("err").hidden = false;
  }
}
const eng = boot();
if (eng) {
  const { g, W } = eng, st = { ss: 1.5, q: 1, hold: false };
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const size = (w = innerWidth, h = innerHeight, dpr = devicePixelRatio || 1) => {
    const k = Math.min(dpr, 2, 2560 / Math.max(w, h)) * st.q, pw = Math.max(2, Math.round(w * k)), ph = Math.max(2, Math.round(h * k));
    W.asp = w / h;
    g.size(pw, ph, Math.max(1, Math.min(st.ss, Math.sqrt(5e6 / (pw * ph)))));
  };
  const pass = (p, f) => {
    W.calm = calm.matches;
    W.begin(p);
    f();
    W.end();
    g.render(W.scene, W.over, W.F);
  };
  const render = (p) => pass(p, () => drawShot(W, p));
  const idle = (t, o) => pass(t / S16, () => drawIdle(W, t, o));
  await Promise.all([document.fonts.load("40px dela", "あ"), document.fonts.load("16px dotg", "あ")]);
  W.mg.label("あたため");
  window.MV = { render, idle, size, g, W, st, END, S16 };
  size();
  if (!location.hash.includes("bench")) ui({ render, idle, size, g, W, st, cv });
}
