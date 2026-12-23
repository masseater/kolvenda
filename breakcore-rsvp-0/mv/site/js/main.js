import { player } from "./player.js";

const $ = (s) => document.getElementById(s);
const cv = $("v"), menu = $("menu"), go = $("go"), join = $("join"), calm = $("calm"), note = $("note"), bar = $("bar"), pp = $("pp"), seek = $("seek"), tick = $("tick"), tm = $("tm"), mu = $("mu"), cm = $("cm"), fs = $("fs");
const say = (s) => {
  note.textContent = s;
  note.hidden = !s;
};
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
const phone = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 820;
let st, sc, core, world, started = false, over = false, frac = 0, gl = 0, broken = false, quality = 1, seen = -1e9, busy = false;

const label = () => {
  go.disabled = broken || frac < 1 || gl < 1;
  go.textContent = over ? "もう一度見る" : go.disabled ? `読み込み中 ${Math.floor((frac * 0.8 + gl * 0.2) * 100)}%` : "再生する";
};
const pl = player("rsvp-0.mp3", (f) => {
  frac = f;
  label();
});
pl.ready.catch(() => {
  broken = true;
  say("音声を読み込めませんでした。ページを開き直してください。");
  go.hidden = true;
});

const size = () => {
  st.resize(innerWidth, innerHeight, Math.min(phone ? 1280 : 1920, Math.max(innerWidth, innerHeight) * Math.min(2, devicePixelRatio || 1)) * quality);
  ticks();
};
function ticks() {
  const r = Math.min(2, devicePixelRatio || 1), w = Math.round(tick.clientWidth * r), h = Math.round(tick.clientHeight * r);
  if (!w || !h) return;
  tick.width = w;
  tick.height = h;
  const g = tick.getContext("2d"), n = Math.floor(w / (3 * r)), a = new Float32Array(n), now = pl.time() / pl.total;
  for (const q of core.H) a[Math.min(n - 1, Math.floor((q.t / core.END) * n))]++;
  const m = Math.max(...a);
  for (let i = 0; i < n; i++) {
    const y = Math.max(2 * r, Math.sqrt(a[i] / m) * h);
    g.fillStyle = i / n < now ? "#ffd23f" : "#8a5a63";
    g.fillRect(i * 3 * r, h - y, 2 * r, y);
  }
  g.fillStyle = "#fff6ef";
  g.fillRect(Math.min(w - 2 * r, now * w), 0, 2 * r, h);
}
function sync() {
  menu.hidden = started && !over;
  join.hidden = !over || !!sc.opt.rsvp;
  $("warn").hidden = over;
  bar.hidden = !started || over;
  pp.textContent = pl.playing ? "一時停止" : "再生";
  mu.textContent = pl.muted ? "音を出す" : "消音";
  mu.setAttribute("aria-pressed", pl.muted);
  cm.setAttribute("aria-pressed", sc.opt.calm);
  calm.checked = sc.opt.calm;
  label();
}
const setCalm = (v) => {
  sc.opt.calm = v;
  sync();
};
async function play(t) {
  if (busy || go.disabled) return;
  busy = true;
  try {
    await pl.play(t);
    started = true;
    over = false;
    cv.focus({ preventScroll: true });
  } finally {
    busy = false;
  }
  sync();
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
const root = document.documentElement;
go.onclick = () => play(0);
join.onclick = () => {
  if (busy) return;
  sc.opt.rsvp = 1;
  world.setRsvp(1);
  join.hidden = true;
  go.disabled = true;
  setTimeout(() => {
    go.disabled = false;
    play(0);
  }, 1600);
};
calm.onchange = () => setCalm(calm.checked);
cm.onclick = () => setCalm(!sc.opt.calm);
pp.onclick = toggle;
mu.onclick = () => {
  pl.mute();
  sync();
};
fs.hidden = !(document.fullscreenEnabled && root.requestFullscreen);
fs.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(() => (fs.hidden = true));
document.addEventListener("fullscreenchange", () => (fs.textContent = document.fullscreenElement ? "全画面を終える" : "全画面"));
seek.oninput = () => jump((seek.value / 1000) * pl.total);

const wake = () => (seen = performance.now());
addEventListener("pointermove", (e) => e.pointerType === "mouse" && wake());
cv.addEventListener("pointerup", (e) => {
  if (!started || over) return;
  if (e.pointerType === "mouse") return toggle();
  if (performance.now() - seen < 2600) seen = -1e9;
  else wake();
});
addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || !sc) return;
  const k = e.key, on = e.target.tagName;
  if ((k === " " || k === "Enter") && (on === "BUTTON" || on === "INPUT")) return;
  if (e.target === seek && k.startsWith("Arrow")) return;
  const t = pl.time(), f = { " ": toggle, k: toggle, ArrowRight: () => jump(t + 5), ArrowLeft: () => jump(t - 5), Home: () => jump(0), f: () => !fs.hidden && fs.onclick(), m: mu.onclick }[k];
  if (!f) return;
  e.preventDefault();
  wake();
  f();
});
bar.addEventListener("focusin", wake);

const WARM = [20.05, 24.6, 28.3, 34.1, 44.6, 54, 64.8, 70.3, 78.4, 86.1, 98.3, 102.5, 110.5, 118, 124, 130.3, 141, 146.3, 154, 157, 159, 163];
let last = 0, slow = 12, n = 0, still = -1, t0 = 0;
export const ctl = { hold: false, cost: [] };
function frame(now) {
  requestAnimationFrame(frame);
  if (ctl.hold) return;
  const dt = now - last;
  last = now;
  if (gl < 1) {
    const i = Math.round(gl * WARM.length);
    sc.render(WARM[i] * 16);
    gl = Math.min(1, (i + 1) / WARM.length);
    if (gl === 1) t0 = now;
    label();
  }
  const t = pl.time(), idle = !started;
  if (started && t >= pl.total && !over) {
    over = true;
    sync();
  }
  if (idle) sc.render(33.5 + Math.sin((now - t0) * 0.0004) * 0.8, { idle: true });
  else if (pl.playing || over || still !== t) sc.render(Math.min(t / core.ST, core.END - 0.01));
  st.R.info.reset();
  still = pl.playing ? -1 : t;
  const show = started && !over && (now - seen < 2600 || !pl.playing || bar.matches(":focus-within:has(:focus-visible)"));
  bar.classList.toggle("on", show);
  bar.inert = !show;
  cv.style.cursor = show || idle || over ? "default" : "none";
  if (show && ++n % 6 === 0) {
    ticks();
    seek.value = Math.round((t / pl.total) * 1000);
    tm.textContent = `${mmss(t)} / ${mmss(pl.total)}`;
    seek.setAttribute("aria-valuetext", tm.textContent);
  }
  if (pl.playing && !document.hidden && dt < 250) {
    slow = slow * 0.97 + dt * 0.03;
    if (slow > 25 && quality > 0.45) {
      quality = Math.max(0.45, quality * 0.8);
      slow = 13;
      size();
    }
  }
}
try {
  await Promise.all([document.fonts.load('40px "dela"', "RSVP0"), document.fonts.load('40px "kaku"', "誕生日会")]);
  [st, sc, core, { world }] = await Promise.all([import("./stage.js"), import("./scenes.js"), import("./core.js"), import("./props.js")]);
  st.init(cv, phone ? 0 : 1);
  sc.opt.calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  size();
  addEventListener("resize", size);
  cv.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    pl.pause();
    broken = true;
    menu.hidden = false;
    go.hidden = true;
    say("描画が止まりました。ページを開き直してください。");
  });
  sync();
  requestAnimationFrame(frame);
} catch (e) {
  console.warn(e);
  broken = true;
  go.hidden = true;
  $("warn").hidden = true;
  say("このブラウザでは3D描画（WebGL 2）が使えないため、再生できません。");
}
export { pl, sc, st, core };
