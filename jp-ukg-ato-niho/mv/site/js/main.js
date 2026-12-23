import { D, BAR, clamp } from "./core.js";
import { makeGfx } from "./gfx.js";
import { director } from "./director.js";
import { player, TOTAL } from "./player.js";

const $ = (s) => document.getElementById(s);
const root = document.documentElement, cv = $("v"), go = $("go"), bar = $("bar"), pp = $("pp"), seek = $("seek"), ticks = $("ticks"), tm = $("tm"), mu = $("mu"), fs = $("fs"), note = $("note");
const calm = matchMedia("(prefers-reduced-motion: reduce)"), small = matchMedia("(pointer: coarse)").matches;
export const ctl = { hold: false };
let G = null, film = null, step = small ? 1 : 0;
const LEVEL = [[1920, 4], [1600, 2], [1280, 2], [1120, 0], [900, 0], [720, 0]];

function size() {
  const w = innerWidth, h = innerHeight, r = Math.min(2, devicePixelRatio || 1), k = Math.min(1, LEVEL[step][0] / (Math.max(w, h) * r)) * r;
  cv.width = Math.round(w * k);
  cv.height = Math.round(h * k);
  if (film) film.size(cv.width, cv.height, { ms: LEVEL[step][1], ov: small ? 1100 : 1500 });
}
function build() {
  G = makeGfx(cv);
  film = G && director(G);
  size();
}
const tame = (post) => {
  if (calm.matches) post.zoomB = 0;
};
export const draw = (t) => film && film.draw(t, { over: tame });

let started = false, over = false, want = false, failed = false, frac = 0, booting = true, pl;
const label = () => {
  go.textContent = failed ? "読み込み直す" : booting ? "準備中" : over ? "もう一度" : want ? `読み込み中 ${Math.round(frac * 100)}%` : "再生";
};
const load = () => {
  failed = false;
  pl = player("audio/ato-niho.mp3", (f) => {
    frac = f;
    label();
  });
  pl.ready.catch(() => {
    failed = true;
    want = false;
    label();
  });
};
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
function sync() {
  go.hidden = started && !over;
  go.classList.toggle("end", over);
  bar.hidden = !started;
  pp.textContent = pl.playing ? "停止" : "再生";
  mu.setAttribute("aria-pressed", pl.muted);
  mu.textContent = pl.muted ? "音を出す" : "消音";
  label();
}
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
  sync();
}
const toggle = () => {
  if (booting) return;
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
go.onclick = () => !booting && play(0);
pp.onclick = toggle;
mu.onclick = () => {
  pl.mute();
  sync();
};
fs.hidden = !(document.fullscreenEnabled && root.requestFullscreen);
fs.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(() => (fs.hidden = true));
document.addEventListener("fullscreenchange", () => (fs.textContent = document.fullscreenElement ? "戻る" : "全画面"));
seek.oninput = () => jump((seek.value / 1000) * TOTAL);
for (const [n, b] of D.sec) if (b > 0 && b < 120) ticks.append(Object.assign(document.createElement("i"), { title: n, style: `left:${((b * BAR) / TOTAL) * 100}%` }));

let seen = -1e9;
const wake = () => (seen = performance.now());
addEventListener("pointermove", (e) => e.pointerType === "mouse" && wake());
cv.addEventListener("click", (e) => {
  if (!started || over) return;
  if (e.pointerType === "mouse" || !e.pointerType) return toggle();
  if (performance.now() - seen < 2600) seen = -1e9;
  else wake();
});
addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if ((k === " " || k === "Enter") && e.target.tagName === "BUTTON") return;
  if (e.target === seek && k.startsWith("Arrow")) return wake();
  const t = pl.time(), f = { " ": toggle, k: toggle, ArrowRight: () => jump(t + 5), ArrowLeft: () => jump(t - 5), Home: () => jump(0), f: () => !fs.hidden && fs.onclick(), m: mu.onclick }[k];
  if (!f) return;
  e.preventDefault();
  wake();
  f();
});
bar.addEventListener("focusin", wake);

let lastT = 0, slow = 12, n = 0, dirty = true, drawnAt = -1;
const idle0 = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  if (ctl.hold) return;
  const dt = now - lastT;
  lastT = now;
  const t = pl.time(), live = started ? t : -32 * BAR + (((now - idle0) / 1000) % (30 * BAR));
  if (started && t >= TOTAL && !over) {
    over = true;
    sync();
  }
  if (!started || pl.playing || dirty || live !== drawnAt) {
    draw(Math.min(live, TOTAL - 0.01));
    drawnAt = live;
    dirty = false;
  }
  const show = started && (now - seen < 2600 || (!pl.playing && !over) || bar.matches(":focus-within:has(:focus-visible)"));
  bar.classList.toggle("on", show);
  cv.style.cursor = show || !started || over ? "default" : "none";
  if (show && ++n % 6 === 0) {
    const p = t / TOTAL;
    seek.value = Math.round(p * 1000);
    seek.setAttribute("aria-valuetext", `${mmss(t)} / ${mmss(TOTAL)}`);
    ticks.style.setProperty("--p", p);
    tm.textContent = `${mmss(t)} / ${mmss(TOTAL)}`;
  }
  if (!document.hidden && dt < 300 && (pl.playing || !started)) {
    slow += (dt - slow) * 0.03;
    if (slow > 27 && step < LEVEL.length - 1) {
      step++;
      slow = 14;
      size();
      dirty = true;
    }
  }
}
addEventListener("resize", () => {
  size();
  dirty = true;
});
cv.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  film = null;
});
cv.addEventListener("webglcontextrestored", () => {
  build();
  dirty = true;
});
load();
label();
await Promise.all(["zant", "zkk", "dot"].map((f) => document.fonts.load(`40px ${f}`, "あと二歩")));
await new Promise((r) => setTimeout(r, 30));
try {
  build();
} catch (e) {
  console.warn(e);
  film = null;
}
note.hidden = !!film;
booting = false;
sync();
requestAnimationFrame(frame);
export { pl };
export const info = () => ({ step, slow, w: cv.width, h: cv.height });
