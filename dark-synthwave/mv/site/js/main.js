import { D, ST, END, clamp, hit } from "./core.js";
import { engine } from "./engine.js";
import { shot } from "./shots.js";
import { lettering } from "./lettering.js";
import { player, TOTAL } from "./player.js";
import choir from "./sc_choir.js";
import nave from "./sc_nave.js";
import march from "./sc_march.js";
import stair from "./sc_stair.js";
import hall from "./sc_hall.js";
import organ from "./sc_organ.js";
import sea from "./sc_sea.js";
import burn from "./sc_burn.js";

const $ = (s) => document.getElementById(s);
const cv = $("v"), go = $("go"), bar = $("bar"), pp = $("pp"), seek = $("seek"), wv = $("wv"), tm = $("tm"), mu = $("mu"), fs = $("fs");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
export const S = { W: 0, H: 0, q: 0.56, out: 1, load: 0 };
export const ctl = { hold: false };
const scenes = { march, choir, nave, stair, hall, organ, sea, burn };
let eng = null;
const NT = new Float32Array(64), LIT = new Float32Array(16);
const boot = () => {
  try {
    eng = engine(cv, scenes);
    S.load = 0;
  } catch (e) {
    console.warn(e);
    eng = null;
    $("no").hidden = false;
    go.hidden = true;
  }
};
export function size() {
  const w = innerWidth, h = innerHeight, k = Math.min(devicePixelRatio || 1, 1920 / Math.max(w, h)) * S.out;
  S.W = Math.round(w * k);
  S.H = Math.round(h * k);
  if (eng) eng.size(S.W, S.H, S.q);
  wave();
}
export function draw(p, idle = null) {
  const s = shot(p);
  if (!eng.has(s.scene)) return;
  const sec = idle ?? p * ST, S12 = Math.floor(sec * 12 + 1e-4) / 12, soft = calm.matches;
  const K = idle === null ? hit("kick", p, 1.9) : 0;
  const zoom = soft || p < 256 ? 1 : 1 + 0.018 * K;
  eng.scene(s.scene, { ...s, fov: s.fov * zoom, nt: s.nt || NT, lit: s.lit || LIT, T: S12 / ST, S: S12, K, N: hit("snare", p) });
  let tx = [0, 0, 0, 0];
  const kind = idle !== null ? "title2" : s.text === "title" ? (p < 264 ? "title1" : "title2") : s.text;
  if (kind) {
    lettering(eng, kind, S.W, S.H);
    tx = [idle !== null ? 1 : s.ta0, 1, kind === "end" ? 0 : 1 / 26, 0];
  }
  eng.print({ ...s.pal, fx: [s.ink || 0, 0, s.scene === "burn" ? 0 : 0.9, 0.5], tx, boil: Math.floor(sec * 12) % 97, px: Math.max(0.6, Math.min(S.W, S.H) / 1080), mis: soft ? 1 : 1 + 3.2 * K * K, neg: soft ? 0 : s.neg || 0 });
}

let started = false, over = false, want = false, failed = false, frac = 0, pl;
const label = () => {
  const f = Math.min(frac, S.load);
  go.textContent = failed ? "読み込み直す" : want ? `準備中 ${Math.round(f * 100)}%` : over ? "もう一回再生" : "再生";
};
const load = () => {
  failed = false;
  pl = player("audio/kerosene-choir.mp3", D.dur || TOTAL, (f) => {
    frac = f;
    label();
  });
  pl.ready.catch((e) => {
    console.warn(e);
    failed = true;
    want = false;
    label();
  });
};
function wave() {
  const r = devicePixelRatio || 1, w = Math.round(wv.clientWidth * r), h = Math.round(wv.clientHeight * r);
  if (!w || !h) return;
  wv.width = w;
  wv.height = h;
  const x = wv.getContext("2d"), a = D.wave, now = (S.t || 0) / TOTAL, st = 3 * r;
  for (let i = 0; i < w; i += st) {
    const u = i / w, k0 = Math.floor(u * a.length), k1 = Math.max(k0 + 1, Math.floor(((i + st) / w) * a.length));
    let m = 0;
    for (let k = k0; k < k1; k++) m = Math.max(m, a[k] || 0);
    const y = Math.max(2 * r, (m / 99) ** 1.4 * h * 0.94);
    x.fillStyle = u < now ? "#b3151f" : "#8f8272";
    x.fillRect(i, h - y, 1.6 * r, y);
  }
}
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
function sync() {
  go.hidden = !eng || (started && !over);
  pp.textContent = pl.playing ? "停止" : "再生";
  bar.hidden = !started;
  mu.setAttribute("aria-pressed", pl.muted);
  mu.textContent = pl.muted ? "音を出す" : "消音";
  label();
}
const compiled = () => new Promise((r) => {
  const f = () => (S.load >= 1 ? r() : setTimeout(f, 30));
  f();
});
async function play(t) {
  if (failed) load();
  want = true;
  label();
  const id = pl.unlock();
  try {
    await id;
    await compiled();
    await pl.play(t);
  } catch {
    return;
  }
  want = false;
  started = true;
  over = false;
  sync();
}
const toggle = () => {
  if (!started || over) return play(0);
  if (pl.playing) {
    pl.pause();
    sync();
  } else play();
};
const jump = (t) => {
  if (!started) return;
  over = false;
  pl.seek(t);
  sync();
};
go.onclick = () => play(0);
pp.onclick = toggle;
mu.onclick = () => {
  pl.mute();
  sync();
};
const root = document.documentElement;
fs.hidden = !(document.fullscreenEnabled && root.requestFullscreen);
fs.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(() => (fs.hidden = true));
document.addEventListener("fullscreenchange", () => (fs.textContent = document.fullscreenElement ? "戻る" : "全画面"));
seek.oninput = () => jump((seek.value / 1000) * TOTAL);

let seen = -1e9;
const wake = () => (seen = performance.now());
addEventListener("pointermove", (e) => e.pointerType === "mouse" && wake());
cv.addEventListener("pointerdown", (e) => {
  if (!started || over) return;
  if (e.pointerType === "mouse") toggle();
  else if (performance.now() - seen < 2600) seen = -1e9;
  else wake();
});
addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if ((k === " " || k === "Enter") && e.target.tagName === "BUTTON") return;
  const t = pl.time();
  const f = { " ": toggle, k: toggle, ArrowRight: () => jump(t + 5), ArrowLeft: () => jump(t - 5), Home: () => jump(0), f: () => !fs.hidden && fs.onclick(), m: mu.onclick }[k];
  if (!f) return;
  e.preventDefault();
  wake();
  f();
});
bar.addEventListener("focusin", wake);
cv.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  eng = null;
});
cv.addEventListener("webglcontextrestored", () => {
  boot();
  size();
});

const STEPS = [[0.72, 1], [0.56, 1], [0.46, 1], [0.4, 0.84], [0.36, 0.7], [0.32, 0.56]];
let level = 1, avg = 0, seenFrames = 0, drawn = 0, tick = 0;
const setLevel = (l) => {
  level = l;
  [S.q, S.out] = STEPS[l];
  avg = 0;
  seenFrames = 0;
  size();
};
function pace(gap) {
  if (gap > 250 || document.hidden) return;
  seenFrames++;
  if (seenFrames < 5) return;
  avg = avg ? avg * 0.93 + gap * 0.07 : gap;
  if (seenFrames > 24 && avg > 43 && level < STEPS.length - 1) setLevel(level + 1);
}
function frame(now) {
  requestAnimationFrame(frame);
  if (ctl.hold || !eng) return;
  if (S.load < 1) {
    S.load = eng.step();
    if (want) label();
  }
  const t = pl.time();
  S.t = t;
  if (started && t >= TOTAL && !over) {
    over = true;
    sync();
  }
  const live = started && pl.playing, gap = now - drawn;
  if (gap > (live ? 29 : 78)) {
    if (started) draw(Math.min(t / ST, END - 0.01));
    else draw(272, now / 1000);
    if (live) pace(gap);
    drawn = now;
  }
  const show = started && (now - seen < 2600 || (!pl.playing && !over) || bar.matches(":focus-within:has(:focus-visible)"));
  bar.classList.toggle("on", show);
  cv.style.cursor = show || !started || over ? "default" : "none";
  if (show && ++tick % 6 === 0) {
    wave();
    seek.value = Math.round((t / TOTAL) * 1000);
    seek.setAttribute("aria-valuetext", `${mmss(t)} / ${mmss(TOTAL)}`);
    tm.textContent = `${mmss(t)} / ${mmss(TOTAL)}`;
  }
}
export function prepare() {
  while (eng.step() < 1);
  S.load = 1;
}
addEventListener("resize", size);
load();
boot();
await Promise.all([document.fonts.load("800 40px grenze", "Kerosene"), document.fonts.load("700 20px zen", "再生")]);
size();
sync();
requestAnimationFrame(frame);
export { pl };
