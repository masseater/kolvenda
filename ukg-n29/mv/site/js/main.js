import { BAR, B, D, T, load, clamp } from "./core.js";
import { makeGL } from "./ink.js";
import { show, frameNo, flags } from "./show.js";
import { WARM } from "./shots.js";
import { player } from "./player.js";
const $ = (i) => document.getElementById(i);
const cv = $("v"), stage = $("stage"), go = $("go"), note = $("note"), bar = $("bar"), pp = $("pp"), seek = $("seek"), tm = $("tm"), mu = $("mu"), fs = $("fs"), line = $("line");
const src = document.createElement("canvas"), c = src.getContext("2d", { alpha: false });
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const POSTER = 3.97 * BAR, STOPS = [0, 8, 16, 24, 40, 56, 72, 76, 92, 100, 108];
let gl = null, flat = null, quality = 1, scale = 1, started = false, over = false, wanted = false, failed = false, frac = 0, pl, shownFrame = -1, dirty = true, TOTAL = 199.7;
flags.calm = calm.matches;
calm.addEventListener("change", () => ((flags.calm = calm.matches), (dirty = true)));
const make = () => {
  try {
    gl = makeGL(cv);
  } catch (e) {
    console.warn(e);
  }
  if (!gl) flat = cv.getContext("2d");
};
cv.addEventListener("webglcontextlost", (e) => e.preventDefault());
cv.addEventListener("webglcontextrestored", () => ((gl = makeGL(cv)), (dirty = true)));
function size() {
  const w = Math.min(innerWidth, (innerHeight * 16) / 9), h = (w * 9) / 16;
  stage.style.width = `${w}px`;
  stage.style.height = `${h}px`;
  stage.style.setProperty("--u", `${w / 1920}px`);
  const px = Math.round(Math.min(1920, Math.max(640, w * Math.min(2, devicePixelRatio || 1))) * quality / 16) * 16;
  src.width = px;
  src.height = (px * 9) / 16;
  scale = px / 1920;
  dirty = true;
}
function draw(t) {
  c.setTransform(scale, 0, 0, scale, 0, 0);
  c.globalAlpha = 1;
  const pal = show(c, t);
  if (gl) gl(src, pal, frameNo(t));
  else {
    cv.width = src.width;
    cv.height = src.height;
    flat.drawImage(src, 0, 0);
  }
}
const label = () => {
  note.textContent = failed ? "読み込めませんでした。もう一度押してください" : wanted ? `読み込み中 ${Math.round(frac * 100)}%` : over ? "もう一度再生" : "再生";
  go.setAttribute("aria-label", note.textContent);
};
const open = () => {
  failed = false;
  pl = player("n29.mp3", TOTAL, (f) => ((frac = f), label()));
  pl.ready.catch((e) => {
    console.warn(e);
    failed = true;
    wanted = false;
    label();
  });
};
const sync = () => {
  go.hidden = started && !over;
  bar.hidden = !started;
  stage.classList.toggle("over", over);
  pp.dataset.on = pl.playing;
  pp.setAttribute("aria-label", pl.playing ? "一時停止" : "再生");
  mu.dataset.on = pl.muted;
  mu.setAttribute("aria-label", pl.muted ? "音を出す" : "音を消す");
  dirty = true;
  label();
};
async function play(t) {
  if (failed) open();
  wanted = true;
  label();
  try {
    await pl.play(t);
  } catch {
    return;
  }
  wanted = false;
  started = true;
  over = false;
  wake();
  sync();
}
const toggle = () => (!started || over ? play(0) : pl.playing ? (pl.pause(), sync()) : play());
const jump = (t) => {
  if (!started) return;
  over = false;
  pl.seek(clamp(t, 0, TOTAL - 0.05));
  sync();
};
let seen = -1e9;
const wake = () => (seen = performance.now());
go.onclick = () => play(0);
pp.onclick = toggle;
mu.onclick = () => (pl.mute(), sync());
seek.oninput = () => (wake(), jump((seek.value / 1000) * TOTAL));
const root = document.documentElement;
fs.hidden = !(document.fullscreenEnabled && root.requestFullscreen);
fs.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(() => (fs.hidden = true));
document.addEventListener("fullscreenchange", () => fs.setAttribute("aria-label", document.fullscreenElement ? "全画面を終える" : "全画面"));
addEventListener("pointermove", (e) => e.pointerType === "mouse" && wake());
cv.addEventListener("click", (e) => {
  if (!started || over) return play(0);
  if (e.pointerType === "touch") performance.now() - seen < 2400 ? (seen = -1e9) : wake();
  else toggle();
});
bar.addEventListener("focusin", wake);
addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if ((e.key === " " || e.key === "Enter") && e.target.tagName === "BUTTON") return;
  const f = { " ": toggle, k: toggle, ArrowRight: () => jump(pl.time() + 5), ArrowLeft: () => jump(pl.time() - 5), m: mu.onclick, f: () => fs.hidden || fs.onclick() }[e.key];
  if (!f || (e.target === seek && e.key.startsWith("Arrow"))) return;
  e.preventDefault();
  wake();
  f();
});
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
let prev = 0, acc = 0, n = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = now - prev;
  prev = now;
  const t = started ? Math.min(pl.time(), TOTAL - 0.01) : POSTER;
  if (started && !pl.playing && !over && pl.time() >= TOTAL - 0.03) {
    over = true;
    sync();
  }
  const idle = started && pl.playing && now - seen > 2400 && !bar.matches(":focus-within,:hover");
  bar.classList.toggle("away", idle);
  stage.classList.toggle("quiet", idle);
  if (!pl.playing && !dirty) return;
  dirty = false;
  draw(t);
  if (started) {
    seek.value = (t / TOTAL) * 1000;
    line.style.setProperty("--p", t / TOTAL);
    tm.textContent = `${mmss(t)} / ${mmss(TOTAL)}`;
  }
  if (pl.playing && dt < 400) {
    acc += dt;
    if (++n === 50) {
      const f = acc / n;
      if (f > 24 && quality > 0.45) (quality *= f > 38 ? 0.66 : 0.82), size();
      acc = n = 0;
    }
  }
}
await load();
TOTAL = D.len;
line.innerHTML = STOPS.map((s) => `<i style="left:${((s * BAR) / TOTAL) * 100}%"></i>`).join("");
await document.fonts.load("700 40px Cabin").catch(() => {});
make();
open();
addEventListener("resize", size);
size();
sync();
requestAnimationFrame(frame);
WARM.forEach((f, i) => setTimeout(f, 120 + i * 60));
window.mv = { draw, seek: jump, play, get pl() { return pl; }, get q() { return quality; }, src };
