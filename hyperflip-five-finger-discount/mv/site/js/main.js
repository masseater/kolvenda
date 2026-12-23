import { STEP, END, wave as env, rnd, D } from "./core.js";
import { init, draw, idle, marks } from "./show.js";
import { player, TOTAL } from "./player.js";
import { STRIPE } from "./paint.js";

const $ = (s) => document.getElementById(s);
const stage = $("stage"), cv = $("v"), front = $("front"), go = $("go"), note = $("note"), bar = $("bar"), pp = $("pp"), seek = $("seek"), wv = $("wv"), tm = $("tm"), mu = $("mu"), fs = $("fs");
const still = matchMedia("(prefers-reduced-motion: reduce)");
export const ctl = { hold: false, frames: 0 };
let W = 1920, H = 1080, quality = 1, started = false, over = false, want = false, failed = false, frac = 0, lost = false, pl;

export function size() {
  const r = Math.min(innerWidth / 16, innerHeight / 9), w = Math.round(r * 16), h = Math.round(r * 9);
  stage.style.width = `${w}px`;
  stage.style.height = `${h}px`;
  stage.style.fontSize = `${w / 100}px`;
  W = Math.max(320, Math.round((Math.min(1920, w * Math.min(2, devicePixelRatio || 1)) * quality) / 16) * 16);
  H = (W / 16) * 9;
  scan(true);
}
const label = () => {
  go.textContent = failed ? "読み込み直す" : want ? `読み込み中 ${Math.round(frac * 100)}%` : over ? "もう一回" : "再生";
};
const load = () => {
  failed = false;
  pl = player("audio/five-finger-discount.mp3", (f) => {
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

const BARS = [];
for (let x = 0, i = 0; x < 1; i++) {
  const w = (1 + Math.floor(rnd(i, 7) * 3)) / 620, g = (1 + Math.floor(rnd(i, 8) * 2)) / 620;
  const a = Math.floor(x * env.length), b = Math.floor((x + w + g) * env.length);
  let m = 0;
  for (let k = a; k < b; k++) m = Math.max(m, env[k] || 0);
  BARS.push([x, w, m / 255]);
  x += w + g;
}
const PART = [[0, 20, "#15102b"], [20, 36, "#e8357f"], [36, 44, STRIPE[1]], [44, 52, STRIPE[2]], [52, 56, "#15102b"], [56, 64, STRIPE[4]], [64, 72, STRIPE[0]], [72, 88, "#e8357f"], [88, 96, "#15102b"], [96, 104, "#e8357f"], [104, 112, "#15102b"]].map(([a, b, c]) => [a / 112, b / 112, c]);
function scan(force) {
  if (!force && !bar.classList.contains("on")) return;
  const r = devicePixelRatio || 1, w = Math.round(wv.clientWidth * r), h = Math.round(wv.clientHeight * r);
  if (!w || !h) return;
  if (wv.width !== w || wv.height !== h) (wv.width = w), (wv.height = h);
  const x = wv.getContext("2d"), now = pl ? pl.time() / TOTAL : 0;
  x.clearRect(0, 0, w, h);
  for (const [a, b, m] of BARS) {
    const y = Math.max(0.16, m) * h;
    x.fillStyle = a <= now ? PART.find((q) => a < q[1])?.[2] || "#15102b" : "#b9b6c6";
    x.fillRect(Math.round(a * w), h - y, Math.max(1, Math.round(b * w)), y);
  }
  x.fillStyle = "#ff1030";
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
  sync();
}
function sync() {
  front.hidden = started && !over;
  note.hidden = over;
  front.classList.toggle("end", over);
  bar.hidden = !started;
  pp.textContent = pl.playing ? "停止" : "再生";
  mu.setAttribute("aria-pressed", pl.muted);
  mu.textContent = pl.muted ? "音を出す" : "消音";
  label();
}
const toggle = () => {
  if (!started || over) return play(0);
  if (!pl.playing) return play();
  pl.pause();
  sync();
};
const jump = (t) => {
  if (!started) return;
  const again = over;
  over = false;
  pl.seek(t);
  again ? play(Math.max(0, t)) : sync();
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

let seen = -1e9, stay = 2600;
const wake = () => (seen = performance.now());
addEventListener("pointermove", (e) => e.pointerType === "mouse" && wake());
stage.addEventListener("click", (e) => {
  if (!started || over || e.target !== cv) return;
  if (e.pointerType === "mouse" || !e.pointerType) toggle();
  else if (performance.now() - seen < stay) seen = -1e9;
  else (stay = 4500), wake();
});
addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if ((k === " " || k === "Enter") && e.target.tagName === "BUTTON") return;
  const t = pl.time(), f = { " ": toggle, k: toggle, ArrowRight: () => jump(t + 5), ArrowLeft: () => jump(t - 5), Home: () => jump(0), f: () => !fs.hidden && fs.onclick(), m: mu.onclick }[k];
  if (!f || (e.target === seek && k.startsWith("Arrow"))) return;
  e.preventDefault();
  wake();
  f();
});
bar.addEventListener("focusin", wake);

let trial = null, fixed = false, since = 0;
let lastT = 0, slow = 0, drawn = -1, warm = 0, tick = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (ctl.hold || lost) return;
  const dt = now - lastT;
  lastT = now;
  const t = pl.time();
  if (started && t >= TOTAL && !over) {
    over = true;
    sync();
  }
  if (!started) {
    const till = performance.now() + 9;
    while (warm < marks.length && performance.now() < till) draw(marks[warm++], W, H);
    idle(now / 1000, W, H);
  } else if (pl.playing || t !== drawn || tick % 20 === 0) {
    draw(t / STEP, W, H, still.matches);
    drawn = t;
  }
  tick++;
  ctl.frames++;
  const show = started && (now - seen < stay || (!pl.playing && !over) || bar.matches(":focus-within:has(:focus-visible)"));
  bar.classList.toggle("on", show);
  stage.style.cursor = show || !started || over ? "default" : "none";
  if (show && tick % 5 === 0) {
    scan();
    seek.value = Math.round((t / TOTAL) * 1000);
    seek.setAttribute("aria-valuetext", `${mmss(t)} / ${mmss(TOTAL)}`);
    tm.textContent = `${mmss(t)} / ${mmss(TOTAL)}`;
  }
  if (pl.playing && !document.hidden && dt < 250) {
    slow = slow * 0.97 + dt * 0.03;
    since++;
    if (trial && since > 90) {
      if (slow > trial.slow * 0.93) (quality = trial.quality), (fixed = true), size();
      trial = null;
    } else if (!trial && !fixed && since > 45 && slow > 24 && quality > 0.45) {
      trial = { slow, quality };
      quality = Math.max(0.45, quality * 0.8);
      since = 0;
      size();
    }
  }
}

cv.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  lost = true;
});
cv.addEventListener("webglcontextrestored", () => (lost = false));
addEventListener("resize", size);
load();
let fine = true;
try {
  init(cv);
} catch (e) {
  console.warn(e);
  fine = false;
}
if (fine) {
  await Promise.all(["dela", "potta", "dot16", "reggae", "mur", "rampart", "ean"].map((f) => document.fonts.load(`40px ${f}`, "あA0")));
  size();
  sync();
  requestAnimationFrame(frame);
} else {
  front.hidden = false;
  go.hidden = true;
  note.textContent = "このブラウザでは3D描画（WebGL2）が使えないため、再生できません。";
}
export { pl, D };
