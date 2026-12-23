import { ST, TOTAL, MIX, D, clamp } from "./core.js";
import { player } from "./player.js";

const $ = (s) => document.getElementById(s);
const cv = $("v"), go = $("go"), note = $("note"), bar = $("bar"), pp = $("pp"), seek = $("seek"), dots = $("dots"), tm = $("tm"), mu = $("mu"), fs = $("fs");
export const ctl = { hold: false };
let look = null, dir = null, quality = 1, scale = 1;
let frac = 0, built = 0, failed = "", want = false, started = false, over = false, pl = null;

const label = () => {
  const ready = built >= 1;
  go.disabled = !ready && !failed;
  go.textContent = failed === "audio" ? "読み込み直す" : !ready ? `準備中 ${Math.round(built * 100)}%` : want ? `準備中 ${Math.round(frac * 100)}%` : over ? "もう100円" : "100円いれる";
};
const load = () => {
  failed = "";
  pl = player("audio/mou-100yen.mp3", (f) => {
    frac = f;
    label();
  });
  pl.ready.catch((e) => {
    console.warn(e);
    failed = "audio";
    want = false;
    label();
  });
};

export function size() {
  if (!look) return;
  const w = innerWidth, h = innerHeight, cap = look.mobile ? 1280 : 1920, long = Math.max(w, h);
  scale = (Math.min(cap, long * Math.min(look.mobile ? 1.5 : 2, devicePixelRatio || 1)) / long) * quality;
  look.size(w, h, scale);
  dir?.invalidate();
  dot();
}
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
let T0 = 0;
function dot() {
  const r = devicePixelRatio || 1, w = Math.round(dots.clientWidth * r), h = Math.round(dots.clientHeight * r);
  if (!w || !h) return;
  if (dots.width !== w || dots.height !== h) Object.assign(dots, { width: w, height: h });
  const x = dots.getContext("2d"), n = Math.max(20, Math.floor(w / (9 * r))), now = T0 / TOTAL;
  x.clearRect(0, 0, w, h);
  for (let i = 0; i < n; i++) {
    const a = Math.floor((i / n) * MIX.length), b = Math.floor(((i + 1) / n) * MIX.length);
    let m = 0;
    for (let k = a; k < b; k += 4) m += MIX[k];
    m /= ((b - a) / 4) * 255;
    x.fillStyle = (i + 0.5) / n < now ? "#ffc93c" : "#3f6a6c";
    x.beginPath();
    x.arc(((i + 0.5) / n) * w, h / 2, (1.2 + 3.2 * clamp(m * 1.5)) * r, 0, 7);
    x.fill();
  }
  x.fillStyle = "#e8412f";
  x.beginPath();
  x.arc(clamp(now * w, 7 * r, w - 7 * r), h / 2, 7 * r, 0, 7);
  x.fill();
}
function sync() {
  go.hidden = started && !over;
  bar.hidden = !started;
  pp.textContent = pl.playing ? "停止" : "再生";
  mu.textContent = pl.muted ? "音を出す" : "消音";
  mu.setAttribute("aria-pressed", pl.muted);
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
  if (e.metaKey || e.ctrlKey || e.altKey || built < 1) return;
  const k = e.key;
  if ((k === " " || k === "Enter") && e.target.tagName === "BUTTON") return;
  const t = pl.time(), f = { " ": toggle, k: toggle, ArrowRight: () => jump(t + 5), ArrowLeft: () => jump(t - 5), Home: () => jump(0), f: () => !fs.hidden && fs.onclick(), m: mu.onclick }[k];
  if (!f || (e.target === seek && k.startsWith("Arrow"))) return;
  e.preventDefault();
  wake();
  f();
});
bar.addEventListener("focusin", wake);

let lastT = 0, slow = 0, tick = 0, idle0 = 0, grace = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (ctl.hold) return;
  const dt = now - lastT;
  lastT = now;
  const t = (T0 = pl.time());
  if (started && t >= TOTAL && !over) {
    over = true;
    sync();
  }
  const p = !started ? -16 + (((now - idle0) / 1000 / ST) % 12) : over ? D.bars * 16 + 48 + (((now / 1000 / ST) % 32) + 32) % 32 : Math.min(t / ST, TOTAL / ST - 0.01);
  dir.draw(p);
  const show = started && !over && (now - seen < 2600 || !pl.playing || bar.matches(":has(:focus-visible)"));
  bar.classList.toggle("on", show);
  cv.style.cursor = show || !started || over ? "default" : "none";
  if (show && ++tick % 6 === 0) {
    dot();
    seek.value = Math.round((t / TOTAL) * 1000);
    seek.setAttribute("aria-valuetext", `${mmss(t)} / ${mmss(TOTAL)}`);
    tm.textContent = `${mmss(t)} / ${mmss(TOTAL)}`;
  }
  if (pl.playing && !document.hidden && dt < 400) {
    slow = slow * 0.97 + dt * 0.03;
    if (now > grace && slow > 25) {
      if (quality > 0.55) quality *= 0.8;
      else dir.lighten();
      slow = 14;
      grace = now + 1500;
      size();
    }
  }
}

const breathe = () => new Promise((r) => setTimeout(r, 0));
async function build() {
  await Promise.all([document.fonts.load("40px pop", "もA100"), document.fonts.load("16px dot", "もA100")]);
  await breathe();
  const [{ makeLook }, { makeDirector }] = await Promise.all([import("./look.js"), import("./director.js")]);
  look = makeLook(cv);
  dir = makeDirector(look);
  built = 0.3;
  label();
  await breathe();
  look.size(160, 90, 1);
  const warm = [-14, 12, 40, 150, 290, 470, 552, 660, 788, 920, 1010, 1300, 1600, 1700, 1790, 1850, 1950, 2010, 2100, 2230, 2320, 2420];
  for (const [i, p] of warm.entries()) {
    dir.draw(p);
    built = 0.3 + (0.69 * (i + 1)) / warm.length;
    label();
    await breathe();
  }
  size();
  built = 1;
  idle0 = performance.now();
  dir.draw(-16);
  document.body.classList.add("ready");
  sync();
  requestAnimationFrame(frame);
}
load();
label();
const ok = (() => {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
})();
if (!ok) {
  note.hidden = false;
  go.hidden = true;
} else
  build().catch((e) => {
    console.error(e);
    note.hidden = false;
    go.hidden = true;
  });
cv.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  pl.pause();
  note.textContent = "描画が止まりました。ページを開き直すと続きが見られます。";
  note.hidden = false;
});
addEventListener("resize", size);
export { pl, dir, look };
