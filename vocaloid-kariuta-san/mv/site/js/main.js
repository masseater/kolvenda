import { D, ST, END, clamp, hit } from "./core.js";
import { makeGL } from "./gl.js";
import { scene, warm } from "./scenes.js";
import { setView } from "./type.js";
import { player, TOTAL } from "./player.js";

const $ = (s) => document.getElementById(s);
const cv = $("v"), src = document.createElement("canvas"), c = src.getContext("2d");
const go = $("go"), bar = $("bar"), pp = $("pp"), seek = $("seek"), wv = $("wv"), tm = $("tm"), mu = $("mu"), fs = $("fs");
let gl = null, flat = null;
try {
  gl = makeGL(cv);
} catch (e) {
  console.warn(e);
}
if (!gl) flat = cv.getContext("2d");
cv.addEventListener("webglcontextlost", (e) => e.preventDefault());
cv.addEventListener("webglcontextrestored", () => (gl = makeGL(cv)));
let W = 1920, H = 1080, scale = 1, quality = 1;
export const S = { look: [0, 0], hot: [], erased: 0 };
export const ctl = { hold: false };
const calm = matchMedia("(prefers-reduced-motion: reduce)");

export function size() {
  const w = innerWidth, h = innerHeight, r = w / h;
  if (r >= 1) {
    W = Math.min(2600, Math.max(1440, 1080 * r));
    H = W / r;
  } else {
    W = 1080;
    H = 1080 / r;
  }
  const px = Math.min(1920, Math.max(w, h) * Math.min(2, devicePixelRatio || 1)) * quality;
  scale = px / Math.max(W, H);
  src.width = Math.round(W * scale);
  src.height = Math.round(H * scale);
  Object.assign(S, { W, H, P: r < 1 });
  setView(W);
  wave();
}
export function draw(p, playing = true) {
  Object.assign(S, { fx: { world: 0, a: "#ffffff", b: "#111111", c: "#ffffff", q: [0, 0, 0, 0], split: 0, zoom: 0, glitch: 0, grain: 0.03, flash: 0, mosaic: 0, desat: 0, rot: 0, scl: 1, dx: 0, dy: 0 }, hot: [], btn: null });
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, src.width, src.height);
  c.setTransform(scale, 0, 0, scale, 0, 0);
  scene(c, p, S, playing);
  if (calm.matches) Object.assign(S.fx, { split: 0, zoom: 0, glitch: 0, flash: 0, dx: 0, dy: 0, rot: 0, scl: 1 });
  if (gl) gl(src, S.fx, p * ST, hit("kick", p));
  else {
    cv.width = src.width;
    cv.height = src.height;
    flat.fillStyle = S.fx.a;
    flat.fillRect(0, 0, cv.width, cv.height);
    flat.drawImage(src, 0, 0);
  }
}

let started = false, over = false, want = false, failed = false, frac = 0;
const label = () => {
  go.textContent = failed ? "読み込み直す" : over ? "もう一回" : want ? `読み込み中 ${Math.round(frac * 100)}%` : "再生";
};
let pl;
const load = () => {
  failed = false;
  pl = player("audio/kariuta-san.mp3", (f) => {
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
load();

const cuts = [];
function wave() {
  const r = devicePixelRatio || 1, w = Math.round(wv.clientWidth * r), h = Math.round(wv.clientHeight * r);
  if (!w || !h) return;
  wv.width = w;
  wv.height = h;
  const x = wv.getContext("2d"), a = Uint8Array.from(atob(D.wave.v), (k) => k.charCodeAt(0)), now = (S.t || 0) / TOTAL, st = 3 * r;
  for (let i = 0; i < w; i += st) {
    const u = i / w, k0 = Math.floor(u * TOTAL * D.wave.rate), k1 = Math.floor(((i + st) / w) * TOTAL * D.wave.rate);
    let m = 0;
    for (let k = k0; k < k1; k++) m = Math.max(m, a[k] || 0);
    const cut = cuts.some(([s, e]) => u * TOTAL >= s && u * TOTAL < e), v = cut ? 0 : m / 255;
    const y = Math.max(2 * r, v * h * 0.92);
    x.fillStyle = u < now ? "#00b84a" : "#9a9a9a";
    x.fillRect(i, (h - y) / 2, 2 * r, y);
  }
  x.fillStyle = "#ff2d55";
  x.fillRect(Math.min(w - 2 * r, now * w), 0, 2 * r, h);
}
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

async function play(t) {
  if (failed) load();
  want = true;
  label();
  try {
    await pl.play(t);
  } catch {
    return;
  }
  want = false;
  started = true;
  over = false;
  if (t === 0) {
    S.erased = 0;
    S.press3 = 0;
    cuts.length = 0;
  }
  sync();
}
function sync() {
  go.hidden = started && !over;
  pp.textContent = pl.playing ? "停止" : "再生";
  bar.hidden = !started;
  mu.setAttribute("aria-pressed", pl.muted);
  mu.textContent = pl.muted ? "音を出す" : "消音";
  label();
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

let seen = -1e9, mx = 0, my = 0, moved = -1e9;
const wake = () => (seen = performance.now());
const at = (e) => [(e.clientX / innerWidth) * W, (e.clientY / innerHeight) * H];
const under = (x, y) => S.hot.find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h);
addEventListener("pointermove", (e) => {
  [mx, my] = at(e);
  moved = performance.now();
  if (e.pointerType === "mouse") wake();
});
cv.addEventListener("pointerdown", (e) => {
  [mx, my] = at(e);
  moved = performance.now();
  const h = under(mx, my);
  if (h) {
    S.pressAt = performance.now();
    if (h.id === "erase") {
      const t = pl.time();
      if (pl.erase()) {
        S.erased++;
        cuts.push([t, pl.until()]);
      }
    } else S.press3 = (S.press3 || 0) + 1;
    return;
  }
  if (e.pointerType !== "mouse" && started && !over) {
    if (performance.now() - seen < 2600) seen = -1e9;
    else wake();
  } else if (started && !over) toggle();
});
addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if ((k === " " || k === "Enter") && e.target.tagName === "BUTTON") return;
  const t = pl.time();
  const f = { " ": toggle, k: toggle, ArrowRight: () => jump(t + 5), ArrowLeft: () => jump(t - 5), Home: () => jump(0), f: () => !fs.hidden && fs.onclick(), m: mu.onclick }[k];
  if (!f || (e.target === seek && k.startsWith("Arrow"))) return;
  e.preventDefault();
  wake();
  f();
});
bar.addEventListener("focusin", wake);

let lastT = 0, slow = 0, drawn = 0, warmI = 0, tick = 0;
const idle0 = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  if (ctl.hold) return;
  const dt = now - lastT;
  lastT = now;
  const t = pl.time(), p = started ? Math.min(t / ST, END - 0.01) : (now - idle0) / 1000 / ST;
  S.t = t;
  S.gone = pl.gone;
  const live = now - moved < 2600, tx = live ? clamp(((mx - W / 2) / W) * 2.6, -1, 1) : Math.sin(now * 0.0007) * 0.35, ty = live ? clamp(((my - H * 0.45) / H) * 2.4, -1, 1) : Math.sin(now * 0.0011) * 0.2;
  S.look[0] += (tx - S.look[0]) * 0.16;
  S.look[1] += (ty - S.look[1]) * 0.16;
  const h = live ? under(mx, my) : null;
  S.over = h && h.id;
  S.touched = !!h || (S.pressAt && now - S.pressAt < 4000);
  S.press = S.pressAt ? Math.exp(-(now - S.pressAt) / 160) : 0;
  if (started && t >= TOTAL && !over) {
    over = true;
    sync();
  }
  if (!started || pl.playing || now - drawn > 60) {
    draw(p, started);
    drawn = now;
  }
  if (started && p > 1500 && p < 1760 && warmI < 180 && warmI++ % 4 === 0) warm(warmI >> 2, S.P);
  const show = started && (now - seen < 2600 || (!pl.playing && !over) || bar.matches(":focus-within:has(:focus-visible)"));
  bar.classList.toggle("on", show);
  cv.style.cursor = h ? "pointer" : show || !started || over ? "default" : "none";
  if (S.btn) {
    go.style.left = `${((S.btn.x ?? W / 2) / W) * 100}%`;
    go.style.top = `${(S.btn.y / H) * 100}%`;
    go.style.fontSize = `${Math.max(16, S.P ? 0.044 * innerWidth : (38 / H) * innerHeight)}px`;
  }
  if (show && ++tick % 6 === 0) {
    wave();
    seek.value = Math.round((t / TOTAL) * 1000);
    seek.setAttribute("aria-valuetext", `${mmss(t)} / ${mmss(TOTAL)}`);
    tm.textContent = `${mmss(t)} / ${mmss(TOTAL)}`;
  }
  if (pl.playing && !document.hidden && dt < 250) {
    slow = slow * 0.97 + dt * 0.03;
    if (slow > 26 && quality > 0.5) {
      quality = Math.max(0.5, quality * 0.82);
      slow = 14;
      size();
    }
  }
}
addEventListener("resize", size);
await Promise.all(["kaku", "kakub", "magic", "lub"].map((f) => document.fonts.load(`40px ${f}`, "仮A")));
size();
sync();
requestAnimationFrame(frame);
export { pl };
