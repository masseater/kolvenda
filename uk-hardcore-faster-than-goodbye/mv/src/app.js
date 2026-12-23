import { init, resize, draw, poster, warm, stage, opt, TOTAL } from "./main.js";
import { player } from "./player.js";
import { lineAt, SPS } from "./song.js";
const $ = (id) => document.getElementById(id), root = document.documentElement, body = document.body, cv = $("v"), frame = $("frame");
const BANDS = [[0, "#e08600"], [32, "#c58a5c"], [36, "#e08600"], [38, "#2a3f8f"], [56, "#8a7fc0"], [64, "#ff3d7f"], [72, "#ffdc00"], [80, "#b765ad"], [96, "#ff3d7f"], [104, "#8a97a3"], [121, "#ff9a2e"], [132, "#1f86e8"], [156, "#e08600"], [160, "#1f86e8"], [164, "#f0d08a"], [175.1, ""]];
const t2 = (b) => (b * 960) / 688, mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
opt.calm = calm.matches;
calm.addEventListener("change", () => { opt.calm = calm.matches; dirty = true; });
let a, up = false, started = false, want = false, dirty = true, q = 1, scrub = false, resume = false, hideAt = 0, load = 0, heat = 0, sub = null, subs = true, lock = null, last = 0, slow = [], dead = false, hid = false;
$("strip").style.background = `linear-gradient(90deg,${BANDS.slice(0, -1).flatMap(([b, c], i) => [`${c} ${(t2(b) / TOTAL) * 100}%`, `${c} ${Math.min(100, (t2(BANDS[i + 1][0]) / TOTAL) * 100)}%`]).join(",")})`;
const fit = () => {
  const r = frame.getBoundingClientRect(), w = Math.max(320, Math.min(1920, Math.round(r.width * Math.min(devicePixelRatio || 1, 2) * q)));
  root.style.setProperty("--w", r.width + "px");
  root.style.setProperty("--lift", Math.max(0, r.bottom - (innerHeight - $("bar").offsetHeight)) + "px");
  if (stage && !(stage.ink.w === w)) resize(w, Math.round((w * 9) / 16));
  dirty = true;
};
const wake = () => { hideAt = performance.now() + 2600; body.classList.remove("idle"); };
const label = () => {
  const on = a.playing;
  $("pp").classList.toggle("on", on);
  $("pp").setAttribute("aria-label", on ? "一時停止" : "再生");
  body.classList.toggle("playing", on);
  body.classList.toggle("started", started);
};
const awake = async (on) => {
  try {
    if (on && navigator.wakeLock) lock = await navigator.wakeLock.request("screen");
    else if (lock) { await lock.release(); lock = null; }
  } catch {}
};
const go = async () => {
  if (dead) return location.reload();
  a.unlock();
  if (!up) { want = true; $("go").classList.add("wait"); return bar(); }
  started = true;
  await a.play();
  awake(true);
  wake();
  label();
};
const toggle = () => { if (!a.playing) return go(); a.pause(); awake(false); wake(); label(); dirty = true; };
const bar = () => {
  const p = Math.round((load * 0.6 + heat * 0.4) * 100);
  $("go").style.setProperty("--p", p + "%");
  $("gt").textContent = want && !up ? `読み込み中 ${p}%` : started ? "もう一度再生" : "再生";
};
const fail = (m) => { dead = true; up = false; body.classList.add("dead"); $("msg").textContent = m; $("gt").textContent = "読み込み直す"; body.classList.remove("started", "playing", "idle"); };
const jump = (t) => { started = true; a.seek(t); dirty = true; wake(); label(); };
const show = (t) => {
  const l = subs && started ? lineAt(t * SPS) : null;
  if (l !== sub) { sub = l; $("ja").textContent = l ? l.ja : ""; }
};
const paint = (t) => {
  $("strip").style.setProperty("--t", (t / TOTAL) * 100 + "%");
  if (!scrub) $("seek").value = Math.round(t * 10);
  const s = mmss(t);
  if ($("tm").textContent !== s) { $("tm").textContent = s; $("seek").setAttribute("aria-valuetext", s); }
};
const loop = (now) => {
  requestAnimationFrame(loop);
  if (!up || dead) return;
  const was = a.playing, t = a.time();
  if (was) {
    draw(t);
    const d = now - last;
    if (d < 200) slow.push(d);
    if (slow.length >= 45) {
      const m = slow.sort((x, y) => x - y)[30];
      slow = [];
      if (m > 23 && q > 0.36) { q *= 0.8; fit(); }
    }
    if (!a.playing) { awake(false); label(); bar(); wake(); }
  } else if (dirty) { started ? draw(t) : poster(); dirty = false; }
  body.classList.toggle("ended", started && !a.playing && t >= TOTAL - 0.05);
  last = now;
  paint(t);
  show(t);
  if (a.playing && !scrub && now > hideAt && !$("bar").matches(":focus-within:has(:focus-visible)")) body.classList.add("idle");
};
const boot = async () => {
  a = player("faster-than-goodbye.mp3", TOTAL, (p) => { load = p; bar(); });
  a.ready.catch(() => fail("音声を読み込めませんでした。"));
  try { await init(cv); } catch (e) { console.error(e); return fail("このブラウザでは3D描画（WebGL 2）が使えません。"); }
  await Promise.all([document.fonts.load("20px kaku", "さ"), document.fonts.load("20px dela", "再")]).catch(() => {});
  fit();
  poster();
  body.classList.add("seen");
  const T0 = performance.now(), w = stage.ink.w;
  await new Promise((r) => setTimeout(r, 60));
  stage.ink.size(256, 144, true);
  for (let b = 0.1; b < 175.4;) {
    const f = performance.now();
    while (performance.now() - f < 24 && b < 175.4) { warm(b); b += 0.25; }
    heat = b / 175.4;
    bar();
    if (performance.now() - T0 > 12000) break;
    await new Promise((r) => setTimeout(r));
  }
  resize(w, Math.round((w * 9) / 16));
  poster();
  try { await a.ready; } catch { return; }
  heat = 1;
  up = true;
  bar();
  $("go").classList.remove("wait");
  if (want) go();
};
$("go").onclick = go;
$("pp").onclick = toggle;
$("hit").onclick = () => { if (!hid && up) toggle(); };
$("seek").max = Math.round(TOTAL * 10);
$("seek").oninput = (e) => { if (!up) return; if (!scrub) { scrub = true; resume = a.playing; a.pause(); } jump(e.target.value / 10); };
$("seek").onchange = () => { if (!scrub) return; scrub = false; if (resume) go(); };
$("mu").onclick = () => { const m = a.mute(); $("mu").classList.toggle("off", m); $("mu").setAttribute("aria-pressed", m); };
$("vol").oninput = (e) => { a.volume(e.target.value / 100); $("mu").classList.toggle("off", e.target.value === "0"); };
$("cc").onclick = () => { subs = !subs; sub = undefined; $("cc").setAttribute("aria-pressed", subs); body.classList.toggle("nosub", !subs); };
const FS = root.requestFullscreen || root.webkitRequestFullscreen;
if (!FS || document.fullscreenEnabled === false) $("fs").hidden = true;
$("fs").onclick = () => { const e = document.fullscreenElement || document.webkitFullscreenElement; if (e) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else Promise.resolve(FS.call(root)).catch(() => {}); };
addEventListener("pointerdown", (e) => { hid = e.pointerType !== "mouse" && body.classList.contains("idle"); }, true);
for (const e of ["pointermove", "pointerdown", "focusin"]) addEventListener(e, wake);
addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key.toLowerCase(), btn = e.target.tagName === "BUTTON";
  if ((k === " " && !btn) || k === "k") { e.preventDefault(); toggle(); }
  else if (up && (k === "arrowleft" || k === "arrowright") && e.target.id !== "vol") { e.preventDefault(); jump(a.time() + (k === "arrowleft" ? -5 : 5)); }
  else if (k === "m") $("mu").click();
  else if (k === "c") $("cc").click();
  else if (k === "f" && !$("fs").hidden) $("fs").click();
  else return;
  wake();
});
new ResizeObserver(() => { slow = []; fit(); }).observe(frame);
cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); a.pause(); fail("描画が止まりました。"); });
document.addEventListener("visibilitychange", () => { slow = []; last = performance.now(); if (!document.hidden && a.playing) awake(true); });
window.mv = { get a() { return a; }, get q() { return q; }, get up() { return up; }, stage: () => stage };
requestAnimationFrame(loop);
boot();
