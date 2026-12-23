import { BAR, DUR } from "./core.js";
import { tideAt as level } from "./film.js";
import { view } from "./view.js";
const $ = (s) => document.getElementById(s);
const cv = $("v"), go = $("go"), note = $("note"), bar = $("bar"), pp = $("pp"), line = $("cv"), seek = $("seek"), tm = $("tm"), mu = $("mu"), fs = $("fs"), au = $("au");
const say = (s) => {
  note.textContent = s;
  note.hidden = !s;
};
const V = view(cv);
if (!V) say("この端末ではWebGL2が使えないため映像を描けません。曲だけ再生します。");
cv.style.visibility = "hidden";
go.disabled = false;
go.setAttribute("aria-busy", "false");
go.textContent = "再生";

const calm = matchMedia("(prefers-reduced-motion: reduce)"), touch = matchMedia("(pointer: coarse)").matches;
const TIER = [1, 0.8, 0.64, 0.5, 0.4];
let tier = 0, asp = 16 / 9;
const size = () => {
  const w = innerWidth, h = innerHeight, k = Math.min(devicePixelRatio || 1, 2, (touch ? 1280 : 1760) / Math.max(w, h)) * TIER[tier];
  asp = w / h;
  if (V) V.size(Math.max(2, Math.round(w * k)), Math.max(2, Math.round(h * k)));
  curve();
};

let started = false, over = false, shown = 0, stamp = 0, blobbed = false, want = null;
const time = () => {
  const now = performance.now(), dt = (now - stamp) / 1000, raw = au.currentTime;
  stamp = now;
  if (au.paused || au.seeking || want !== null) return (shown = want ?? raw);
  const g = shown + dt * au.playbackRate, e = raw - g;
  return (shown = Math.abs(e) > 0.12 || dt > 0.3 ? raw : g + e * 0.06);
};
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

const curve = () => {
  const r = Math.min(devicePixelRatio || 1, 2), w = Math.round(line.clientWidth * r), h = Math.round(line.clientHeight * r);
  if (!w || !h) return;
  if (line.width !== w || line.height !== h) (line.width = w), (line.height = h);
  const x = line.getContext("2d"), t = shown, m = 13 * r, X = (s) => m + (s / DUR) * (w - 2 * m), Y = (s) => h * 0.36 + ((3.05 - level(s / BAR)) / 6) * h * 0.44;
  const path = (a, b) => {
    x.beginPath();
    for (let s = a; s < b; s += 1.2) x.lineTo(X(s), Y(s));
    x.lineTo(X(b), Y(b));
  };
  x.clearRect(0, 0, w, h);
  path(0, DUR);
  x.lineTo(X(DUR), h);
  x.lineTo(X(0), h);
  x.fillStyle = "#cfe6ea";
  x.fill();
  path(0, Math.max(t, 0.1));
  x.lineTo(X(t), h);
  x.lineTo(X(0), h);
  x.fillStyle = "#6fb6d2";
  x.fill();
  x.strokeStyle = "#2b2a3d";
  x.lineWidth = 1.5 * r;
  path(0, DUR);
  x.stroke();
  const a = Math.atan2(Y(Math.min(DUR, t + 2)) - Y(Math.max(0, t - 2)), X(4) - X(0));
  x.save();
  x.translate(X(t), Y(t) + 1.5 * r);
  x.rotate(a);
  x.scale(r, r);
  const f = (c, p) => {
    x.fillStyle = c;
    x.beginPath();
    p.forEach((q) => x.lineTo(...q));
    x.fill();
  };
  f("#b0127a", [[-6, -5], [0, -17], [6, -5]]);
  f("#2b2a3d", [[-13, -7], [13, -7], [6, 1.5], [-6, 1.5]]);
  f("#fff", [[-10, -6], [10, -6], [5.2, 0.2], [-5.2, 0.2]]);
  x.restore();
};

const label = () => {
  go.hidden = started && !over;
  if (over) go.textContent = "もう一度";
  pp.textContent = au.paused ? "再生" : "停止";
  mu.setAttribute("aria-pressed", au.muted);
  mu.textContent = au.muted ? "音を出す" : "消音";
  bar.hidden = !started;
};
const reach = async (t) => {
  want = t;
  if (au.readyState < 1) await new Promise((r) => au.addEventListener("loadedmetadata", r, { once: true }));
  const n = au.seekable.length, can = n && au.seekable.end(n - 1) >= t;
  if (can) {
    au.currentTime = t;
    await new Promise((r) => (au.seeking ? au.addEventListener("seeked", r, { once: true }) : r()));
  }
  if ((!can || au.currentTime < t - 0.3) && want === t && !blobbed) {
    blobbed = true;
    const on = !au.paused, b = await (await fetch("slack-water.mp3")).blob();
    au.src = URL.createObjectURL(b);
    await new Promise((r) => au.addEventListener("loadedmetadata", r, { once: true }));
    au.currentTime = t;
    if (on) await au.play().catch(() => {});
  }
  if (want === t) {
    want = null;
    stamp = performance.now();
    shown = au.currentTime;
  }
  label();
};
const play = async () => {
  if (navigator.audioSession) navigator.audioSession.type = "playback";
  if (over) {
    over = false;
    au.currentTime = 0;
  }
  try {
    await au.play();
    started = true;
    say(V ? "" : note.textContent);
    wake();
  } catch (e) {
    if (e.name !== "AbortError") say("曲を再生できませんでした。もう一度押してください。");
  }
  label();
  size();
};
const toggle = () => (au.paused ? play() : au.pause());
const jump = (t) => {
  if (!started) return;
  over = false;
  reach(Math.min(Math.max(t, 0), DUR - 0.05)).catch((e) => (console.warn(e), say("再生位置を動かせませんでした。もう一度押してください。")));
};
go.onclick = play;
pp.onclick = toggle;
mu.onclick = () => {
  au.muted = !au.muted;
  label();
};
au.addEventListener("play", label);
au.addEventListener("pause", label);
au.addEventListener("ended", () => {
  over = true;
  label();
});
au.addEventListener("error", () => !blobbed && say("曲を読み込めませんでした。ページを開き直してください。"));
seek.oninput = () => {
  jump((seek.value / 1000) * DUR);
  wake();
};
const root = document.documentElement;
fs.hidden = !(document.fullscreenEnabled && root.requestFullscreen);
fs.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(() => (fs.hidden = true));
document.addEventListener("fullscreenchange", () => (fs.textContent = document.fullscreenElement ? "戻る" : "全画面"));

let seen = -1e9;
const wake = () => (seen = performance.now());
addEventListener("pointermove", (e) => e.pointerType === "mouse" && wake());
cv.addEventListener("pointerup", (e) => {
  if (!started || over) return;
  if (e.pointerType === "mouse") return toggle();
  if (performance.now() - seen < 3000) seen = -1e9;
  else wake();
});
bar.addEventListener("pointerdown", wake);
bar.addEventListener("focusin", wake);
addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if ((k === " " || k === "Enter") && e.target.tagName === "BUTTON") return;
  if (!started) return k === " " ? (e.preventDefault(), play()) : undefined;
  const f = { " ": toggle, k: toggle, ArrowRight: () => jump(shown + 5), ArrowLeft: () => jump(shown - 5), Home: () => jump(0), f: () => !fs.hidden && fs.onclick(), m: mu.onclick }[k];
  if (!f) return;
  e.preventDefault();
  wake();
  f();
});

let lastT = 0, slow = 14, tick = 0, held = 0;
const ctl = (globalThis.__mv = { hold: false, get tier() { return tier; }, set tier(v) { tier = v; size(); }, time: () => shown, slow: () => slow });
const paint = (now) => {
  requestAnimationFrame(paint);
  if (ctl.hold) return;
  const dt = now - lastT;
  lastT = now;
  const t = started ? time() : 0;
  if (V && (!started || !au.paused || want !== null || now - held > 120)) {
    held = now;
    V.draw(t, asp, { calm: calm.matches, fine: tier < 2, idle: started ? 0 : now / 1000 });
    cv.style.visibility = "";
  }
  const show = started && !over && (now - seen < 3000 || au.paused || bar.matches(":has(:focus-visible)"));
  bar.classList.toggle("on", show);
  bar.inert = !show;
  cv.style.cursor = show || !started || over ? "default" : "none";
  if (show && ++tick % 5 === 0) {
    curve();
    seek.value = Math.round((t / DUR) * 1000);
    seek.setAttribute("aria-valuetext", `${mmss(t)} / ${mmss(DUR)}`);
    tm.textContent = `${mmss(t)} / ${mmss(DUR)}`;
  }
  if (V && !document.hidden && dt < 1500 && (!started || !au.paused)) {
    slow = slow * 0.96 + Math.min(dt, 150) * 0.04;
    if (slow > 25 && tier < TIER.length - 1) {
      tier++;
      slow = 14;
      size();
    }
  }
};
addEventListener("resize", size);
size();
label();
requestAnimationFrame(paint);
