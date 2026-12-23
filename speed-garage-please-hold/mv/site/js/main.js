import { D, ST, TOTAL, END, clamp } from "./song.js";
import { world } from "./world.js";
import { attach, frame, after, idle } from "./cut.js";
import { player } from "./player.js";

const $ = (s) => document.getElementById(s);
const cv = $("v"), go = $("go"), bar = $("bar"), pp = $("pp"), re = $("re"), mu = $("mu"), fs = $("fs"), seek = $("seek"), wv = $("wv"), tm = $("tm"), root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
let w = null, quality = 1, lost = false, dirty = false;
const boot = () => {
  try {
    w = world(cv);
  } catch (e) {
    console.warn(e);
    w = null;
  }
  if (w) attach(w);
  $("no").hidden = !!w;
  cv.hidden = !w;
};
boot();
cv.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  lost = true;
});
cv.addEventListener("webglcontextrestored", () => {
  boot();
  lost = false;
  dirty = true;
});
function size() {
  const vw = innerWidth, vh = innerHeight, asp = clamp(vw / vh, 0.8, 2.3), cw = Math.min(vw, vh * asp), ch = cw / asp;
  cv.style.width = `${cw}px`;
  cv.style.height = `${ch}px`;
  const cap = matchMedia("(pointer:coarse)").matches ? 1.15e6 : 2.1e6, d = Math.min(2, devicePixelRatio || 1), k = Math.min(1, Math.sqrt(cap / (cw * d * ch * d))) * quality;
  cv.width = Math.max(320, Math.round(cw * d * k));
  cv.height = Math.max(200, Math.round(ch * d * k));
  if (w) w.size(cv.width, cv.height);
  go.style.bottom = `${(vh - ch) / 2 + ch * 0.07}px`;
  wave();
}

let started = false, over = false, want = false, failed = false, frac = 0, overAt = 0, pl;
const label = () => {
  const busy = want && !failed;
  go.classList.toggle("busy", busy);
  go.firstChild.style.width = busy ? `${frac * 100}%` : 0;
  go.lastChild.textContent = failed ? "読み込み直す" : over ? "もう一回" : busy ? `読み込み中 ${Math.round(frac * 100)}%` : "再生";
};
const load = () => {
  failed = false;
  pl = player("audio/please-hold.mp3", (f) => {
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

const COL = ["#fff", "#ff0", "#f0f", "#0f0", "#0ff", "#f33"];
const loud = Uint8Array.from(atob(D.loud), (c) => c.charCodeAt(0));
function wave() {
  const r = devicePixelRatio || 1, W = Math.round(wv.clientWidth * r), H = Math.round(wv.clientHeight * r);
  if (!W || !H) return;
  wv.width = W;
  wv.height = H;
  const x = wv.getContext("2d"), rows = 9, c = Math.round(H / rows), n = Math.floor(W / c), now = pl ? pl.time() / TOTAL : 0;
  for (let i = 0; i < n; i++) {
    const a = Math.floor((i / n) * loud.length), b = Math.max(a + 1, Math.floor(((i + 1) / n) * loud.length));
    let m = 0;
    for (let k = a; k < b; k++) m = Math.max(m, loud[k] || 0);
    const h = Math.max(1, Math.round((m / 255) ** 2.4 * rows)), step = (i / n) * TOTAL / ST / 16, s = D.sec.findLastIndex((e) => e[1] <= step);
    x.fillStyle = i / n <= now ? COL[Math.max(0, s) % COL.length] : "#555";
    x.fillRect(i * c, H - h * c, c - Math.max(1, r | 0), h * c);
  }
  x.fillStyle = "#fff";
  x.fillRect(Math.min(W - c, Math.floor(now * n) * c), 0, c, H);
}
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`, FULL = mmss(Math.round(TOTAL));

async function play(t) {
  if (failed) load();
  want = true;
  label();
  try {
    await pl.play(t);
  } catch (e) {
    want = false;
    label();
    return;
  }
  want = false;
  started = true;
  over = false;
  sync();
}
function sync() {
  go.hidden = started && !over;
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
  over = false;
  pl.seek(t);
  sync();
};
go.onclick = () => play(0);
pp.onclick = toggle;
re.onclick = () => (over ? play(0) : jump(0));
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
cv.addEventListener("click", (e) => {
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

const t0 = performance.now();
let lastT = 0, drawn = 0, tick = 0, avg = 14, n = 0, trial = null, locked = false;
export const ctl = { hold: false };
const adapt = (dt) => {
  if (!pl.playing || document.hidden || dt > 250 || locked) return;
  avg += (dt - avg) * 0.04;
  if (++n < 70) return;
  if (trial) {
    if (avg > trial.avg * 0.93) {
      quality = trial.quality;
      locked = true;
      dirty = true;
    }
    trial = null;
  } else if (avg > 21 && quality > 0.5) {
    trial = { avg, quality };
    quality = Math.max(0.5, quality * 0.8);
    dirty = true;
  }
  n = 0;
};
function loop(now) {
  requestAnimationFrame(loop);
  if (ctl.hold) return;
  const dt = now - lastT, t = pl.time();
  lastT = now;
  if (started && t >= TOTAL && !over) {
    over = true;
    overAt = now;
    sync();
  }
  if (dirty) {
    dirty = false;
    drawn = 0;
    size();
  }
  if (w && !lost && (!started || over || pl.playing || now - drawn > 90)) {
    const F = !started ? idle((now - t0) / 1000) : over ? after(TOTAL / ST, (now - overAt) / 1000) : frame(Math.min(t, TOTAL) / ST);
    if (calm.matches) Object.assign(F, { split: 0, vhs: 0, conv: 1 });
    w.render(F);
    drawn = now;
  }
  const show = started && (now - seen < 2600 || (!pl.playing && !over) || bar.matches(":has(:focus-visible)"));
  bar.classList.toggle("on", show);
  cv.style.cursor = show || !started || over ? "default" : "none";
  if (show && ++tick % 6 === 0) {
    wave();
    seek.value = Math.round((t / TOTAL) * 1000);
    seek.setAttribute("aria-valuetext", `${mmss(t)} / ${FULL}`);
    tm.textContent = `${mmss(t)} / ${FULL}`;
  }
  adapt(dt);
}
addEventListener("resize", () => (dirty = true));
size();
sync();
requestAnimationFrame(loop);
export { pl, END };
