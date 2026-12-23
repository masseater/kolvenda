import {            setData, D } from "./data.js";
import { clamp } from "./math.js";
import { renderer } from "./gl.js";
import { frame, idle, SCENES } from "./show.js";
import { player, TOTAL } from "./player.js";

const $ =                        (s        ) => document.getElementById(s)     ;
const cv = $                   ("v"), go = $                   ("go"), bar = $("bar"), pp = $                   ("pp"), seek = $                  ("seek"), head = $("head"), line = $("line"), tm = $("tm"), mu = $                   ("mu"), fs = $                   ("fs"), note = $("note");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const mmss = (t        ) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
export const ctl = { hold: false, size: 0 };
export const cost = { build: 0, draw: 0 };

let R                                     = null, W = 1920, H = 1080, quality = 1;
export function size() {
  const w = innerWidth, h = innerHeight, r = w / h;
  [W, H] = r >= 1 ? [1080 * r, 1080] : [1080, 1080 / r];
  const long = ctl.size || Math.min(1920, Math.max(w, h) * Math.min(2, devicePixelRatio || 1)) * quality, s = long / Math.max(W, H);
  cv.width = Math.max(2, Math.round(W * s));
  cv.height = Math.max(2, Math.round(H * s));
}
const gaze                   = [0, 0];
let moved = -1e9, mx = 0, my = 0;
export function draw(p               , now = performance.now()) {
  if (!R) return;
  const live = now - moved < 2400, a = performance.now();
  if (live) {
    gaze[0] += (clamp((mx / innerWidth) * 2 - 1, -1, 1) * 0.85 - gaze[0]) * 0.18;
    gaze[1] += (clamp(1 - (my / innerHeight) * 2, -1, 1) * 0.7 - gaze[1]) * 0.18;
  }
  const o = { gaze: live ? gaze : null, calm: calm.matches }, F = p === null ? idle(now / 1000, W, H, o) : frame(p, W, H, o), b = performance.now();
  R.draw(F);
  cost.build = b - a;
  cost.draw = performance.now() - b;
}

let started = false, over = false, want = false, failed = false, got = 0;
export let pl                           ;
const load = () => {
  failed = false;
  pl = player("audio/444-nin-machi.mp3", (f) => {
    got = f;
    label();
  });
  pl.ready.catch((e) => {
    console.warn(e);
    failed = true;
    want = false;
    label();
  });
};
function label() {
  go.textContent = failed ? "つながりませんでした。かけ直す" : over ? "かけ直す" : want ? `つないでいます ${Math.round(got * 100)}%` : "電話をかける";
  go.setAttribute("aria-label", failed ? "音声を読み込めませんでした。もう一度読み込む" : over ? "もう一度再生" : want ? "読み込み中" : "音を出して再生");
}
function sync() {
  go.hidden = started && !over;
  bar.hidden = !started;
  pp.textContent = pl.playing ? "停止" : "再生";
  mu.textContent = pl.muted ? "音を出す" : "消音";
  label();
}
async function play(t         ) {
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
  if (!started || over) play(0);
  else if (pl.playing) {
    pl.pause();
    sync();
  } else play();
};
const jump = (t        ) => {
  if (!started) return;
  over = false;
  pl.seek(t);
  dirty = true;
  sync();
};
let seen = -1e9, dirty = true;
const wake = () => (seen = performance.now());
go.onclick = () => play(0);
pp.onclick = toggle;
mu.onclick = () => {
  pl.mute();
  sync();
};
const root = document.documentElement;
fs.hidden = !(document.fullscreenEnabled && root.requestFullscreen);
fs.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(() => void (fs.hidden = true));
document.addEventListener("fullscreenchange", () => (fs.textContent = document.fullscreenElement ? "戻る" : "全画面"));
seek.oninput = () => jump((+seek.value / 1000) * TOTAL);
const slide = (e              ) => {
  const r = line.getBoundingClientRect();
  wake();
  jump(Math.min(0.999, Math.max(0, (e.clientX - r.left) / r.width)) * TOTAL);
};
line.onpointerdown = (e) => {
  if (e.button) return;
  line.setPointerCapture(e.pointerId);
  slide(e);
};
line.onpointermove = (e) => line.hasPointerCapture(e.pointerId) && slide(e);
addEventListener("pointermove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  moved = performance.now();
  dirty = true;
  if (e.pointerType === "mouse") wake();
});
cv.addEventListener("pointerdown", (e) => {
  mx = e.clientX;
  my = e.clientY;
  moved = performance.now();
  if (!started || over) return;
  if (e.pointerType === "mouse") toggle();
  else if (performance.now() - seen < 2600) seen = -1e9;
  else wake();
});
addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key, el = e.target               ;
  if ((k === " " || k === "Enter") && el.tagName === "BUTTON") return;
  if (el === seek && k.startsWith("Arrow")) return;
  const t = pl.time(), act                             = { " ": toggle, k: toggle, ArrowRight: () => jump(t + 5), ArrowLeft: () => jump(t - 5), Home: () => jump(0), f: () => void (fs.hidden || fs.click()), m: () => mu.click() };
  if (!act[k]) return;
  e.preventDefault();
  wake();
  act[k]();
});
bar.addEventListener("focusin", wake);

function strip() {
  const css = (c          ) => `rgb(${c.map((v) => Math.round(v * 255)).join(",")})`, end = TOTAL / D.step / 16;
  SCENES.forEach(([b, , c], i) => {
    const s = document.createElement("i");
    s.style.cssText = `left:${(b / end) * 100}%;width:${(((i + 1 < SCENES.length ? SCENES[i + 1][0] : end) - b) / end) * 100}%;background:${css(c)}`;
    line.insertBefore(s, head);
  });
}
let lastT = 0, slow = 0, tick = 0, drawn = 0;
function loop(now        ) {
  requestAnimationFrame(loop);
  if (ctl.hold) return;
  const dt = now - lastT, t = pl.time();
  lastT = now;
  if (started && t >= TOTAL && !over) {
    over = true;
    sync();
  }
  const still = started && !pl.playing;
  if (!still || dirty || now - drawn > 200) {
    draw(started ? Math.min(t, TOTAL) / D.step : null, now);
    drawn = now;
    dirty = false;
  }
  const show = started && (now - seen < 2600 || (still && !over) || bar.matches(":has(:focus-visible)"));
  bar.classList.toggle("on", show);
  go.classList.toggle("up", show);
  cv.style.cursor = show || !started || over ? "default" : "none";
  if (show && ++tick % 5 === 0) {
    head.style.left = `${(t / TOTAL) * 100}%`;
    seek.value = String(Math.round((t / TOTAL) * 1000));
    seek.setAttribute("aria-valuetext", `${mmss(t)} / ${mmss(TOTAL)}`);
    tm.textContent = `${mmss(t)} / ${mmss(TOTAL)}`;
  }
  if (!document.hidden && dt < 250) {
    slow = slow * 0.96 + dt * 0.04;
    if (slow > 24 && quality > 0.42 && !ctl.size) {
      quality = Math.max(0.42, quality * 0.82);
      slow = 14;
      size();
    }
  }
}

load();
try {
  R = renderer(cv);
} catch (e) {
  console.warn(e);
  note.hidden = false;
}
cv.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  R = null;
});
cv.addEventListener("webglcontextrestored", () => (R = renderer(cv)));
const [d] = await Promise.all([fetch("data.json").then((r) => r.json()                 ), document.fonts.load("40px dela", "待4")]);
setData(d);
addEventListener("resize", () => {
  size();
  dirty = true;
});
size();
strip();
sync();
requestAnimationFrame(loop);
