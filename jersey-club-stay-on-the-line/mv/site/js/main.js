import { D, ST, END, clamp } from "./core.js";
import { player, TOTAL } from "./player.js";
import { makeShow } from "./show.js";

const $ = (s) => document.getElementById(s), root = document.documentElement;
const cv = $("v"), go = $("go"), bar = $("bar"), pp = $("pp"), seek = $("seek"), bird = $("bird"), done = $("done"), tm = $("tm"), mu = $("mu"), fs = $("fs"), note = $("note");
export const ctl = { hold: false };
let show = null, quality = 1;
await document.fonts.load("900 40px over", "please");
try {
  show = makeShow(cv);
} catch (e) {
  console.warn(e);
  note.hidden = false;
}
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const mood = () => show && show.calm(calm.matches);
calm.addEventListener("change", mood);
mood();
function size() {
  if (!show) return;
  const w = innerWidth, h = innerHeight, full = Math.min(1920, Math.max(w, h) * Math.min(2, devicePixelRatio || 1)), k = Math.max(Math.min(full, 800), full * quality) / Math.max(w, h);
  show.size(Math.max(64, Math.round((w * k) / 2) * 2), Math.max(64, Math.round((h * k) / 2) * 2), quality < 0.6 ? 0.6 : 1);
  dirty = true;
}
let started = false, over = false, want = false, failed = false, frac = 0, dirty = true, overAt = 0;
const label = () => (go.textContent = failed ? "読み込み直す" : over ? "もう一回" : want ? `読み込み中 ${Math.round(frac * 100)}%` : "再生");
export let pl;
const load = () => {
  failed = false;
  pl = player("stay-on-the-line.mp3", (f) => {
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
  go.hidden = started && (!over || performance.now() - overAt < 1900);
  root.classList.toggle("end", over);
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
  dirty = true;
  pl.seek(t);
  sync();
};
go.onclick = () => play(0);
pp.onclick = toggle;
mu.onclick = () => {
  pl.mute();
  sync();
};
fs.hidden = !(document.fullscreenEnabled && root.requestFullscreen);
fs.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(() => (fs.hidden = true));
document.addEventListener("fullscreenchange", () => (fs.textContent = document.fullscreenElement ? "戻る" : "全画面"));
seek.oninput = () => jump((seek.value / 1000) * TOTAL);
let seen = -1e9;
const wake = () => (seen = performance.now());
addEventListener("pointermove", (e) => e.pointerType === "mouse" && wake());
cv.addEventListener("pointerdown", (e) => {
  if (!started || over) return;
  if (e.pointerType === "mouse") return toggle();
  if (performance.now() - seen < 2600) seen = -1e9;
  else wake();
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

const warm = [18.4, 23.8, 25.2, 36.8, 41.5, 50.5, 52.6, 57.4, 71.5, 72.5, 80.5, 83, 87.5, 95.5];
let lastT = 0, slow = 0, drawn = 0, tick = 0;
const t00 = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  if (ctl.hold) return;
  const dt = now - lastT, t = pl.time();
  lastT = now;
  if (started && t >= TOTAL && !over) {
    over = true;
    overAt = now;
    sync();
  }
  if (over && go.hidden && now - overAt > 1900) sync();
  const rest = !started || over, pace = rest ? 30 : 120;
  if (show && (pl.playing || dirty || (rest && now - drawn > pace))) {
    if (!started && warm.length && now - t00 > 200) show.render(warm.shift() * 16);
    show.render(started ? Math.min(t / ST, END - 0.01) : 0, over ? (now - overAt) / 1000 : started ? 0 : (now - t00) / 1000);
    drawn = now;
    dirty = false;
  }
  const on = started && !over && (now - seen < 2600 || !pl.playing || bar.matches(":has(:focus-visible)"));
  bar.classList.toggle("on", on);
  cv.style.cursor = on || rest ? "default" : "none";
  if (on && ++tick % 3 === 0) {
    const f = t / TOTAL;
    seek.value = Math.round(f * 1000);
    seek.setAttribute("aria-valuetext", `${mmss(t)} / ${mmss(TOTAL)}`);
    bird.style.left = `${f * 100}%`;
    done.style.width = `${f * 100}%`;
    tm.textContent = `${mmss(t)} / ${mmss(TOTAL)}`;
  }
  if (pl.playing && !document.hidden && dt < 250) {
    slow = slow * 0.97 + dt * 0.03;
    if (slow > 26 && quality > 0.4) {
      quality = Math.max(0.4, quality * 0.82);
      slow = 14;
      size();
    }
  }
}
addEventListener("resize", size);
size();
sync();
root.classList.add("ready");
requestAnimationFrame(frame);
export { show };
export const state = () => ({ started, over, quality, playing: pl.playing });
