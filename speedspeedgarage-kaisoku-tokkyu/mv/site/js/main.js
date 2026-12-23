import { LEN, clamp } from "./time.js";
import { player } from "./player.js";
const $ = (i) => document.getElementById(i);
const cv = $("v"), go = $("go"), bar = $("bar"), seek = $("seek"), msg = $("msg");
const fmt = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
const pl = player("kaisoku-tokkyu.mp3", (p) => go.style.setProperty("--p", p));
const IDLE = 2.9;
let base = 16.7, idles = [], view, q = 1, sub = 8, slow = 0, fast = 0, lastT = -1, dirty = true, hide = 0, prev = 0;
export const ctl = { hold: false, pl, get view() { return view; }, stat: () => ({ q, sub, w: cv.width, h: cv.height }) };
const fit = () => {
  const r = Math.min(devicePixelRatio || 1, 2), W = innerWidth * r, H = innerHeight * r, k = Math.min(1, Math.sqrt(2.1e6 / (W * H))) * q;
  const w = Math.round(W * k), h = Math.round(H * k);
  if (cv.width !== w || cv.height !== h) {
    cv.width = w;
    cv.height = h;
    view.E.size(w, h);
    dirty = true;
  }
};
const LEV = [[1, 8], [1, 5], [0.8, 5], [0.8, 3], [0.62, 3], [0.5, 2]];
let lev = matchMedia("(pointer:coarse)").matches ? 2 : 0;
const level = (i) => {
  lev = clamp(i, 0, LEV.length - 1);
  [q, sub] = LEV[lev];
  view.sub = sub;
};
const pos = (t) => {
  seek.value = t;
  seek.style.setProperty("--x", (t / LEN) * 100 + "%");
  $("tm").textContent = fmt(t) + " / " + fmt(LEN);
};
const show = () => {
  if (!pl.loaded) return;
  bar.classList.add("on");
  document.body.style.cursor = "";
  clearTimeout(hide);
  hide = setTimeout(() => {
    if (!pl.playing || bar.matches(":focus-within") && bar.querySelector(":focus-visible")) return;
    bar.classList.remove("on");
    document.body.style.cursor = "none";
  }, 2200);
};
const ui = () => {
  $("pp").textContent = pl.playing ? "停止" : "再生";
  $("mu").textContent = pl.muted ? "音を出す" : "消音";
  $("mu").setAttribute("aria-pressed", pl.muted);
};
const toggle = async () => {
  if (!go.classList.contains("ok")) return;
  if (pl.playing) pl.pause();
  else {
    go.classList.add("wait");
    await pl.play().catch(() => {});
    go.hidden = true;
    bar.hidden = false;
  }
  dirty = true;
  ui();
  show();
};
const tick = (now) => {
  requestAnimationFrame(tick);
  if (ctl.hold) return;
  const t = pl.time(), idle = !go.hidden;
  fit();
  if (pl.playing || dirty || t !== lastT) {
    view.draw(idle ? IDLE : t, { idle, sub: pl.playing ? sub : 8 });
    dirty = false;
    lastT = t;
  }
  const dt = now - prev;
  if (!pl.playing && dt < 60) {
    idles.push(dt);
    if (idles.length > 24) (idles.shift(), (base = [...idles].sort((a, b) => a - b)[8]));
  }
  if (pl.playing) {
    if (dt < 200) {
      slow = dt > Math.max(21, base * 1.3) ? slow + 1 : Math.max(0, slow - 0.5);
      if (slow > 14 && lev < LEV.length - 1) (level(lev + 1), (slow = -20));
    }
    pos(t);
  } else if (!idle && $("pp").textContent === "停止") {
    ui();
    show();
  }
  prev = now;
};
const boot = async () => {
  await Promise.all([document.fonts.load("800 40px mp", "快"), document.fonts.load("900 40px mp", "快"), document.fonts.load("16px dot", "快")]);
  const { View } = await import("./view.js");
  view = new View(cv);
  level(lev);
  fit();
  requestAnimationFrame(tick);
  ctl.ready = true;
};
const fail = (text) => (e) => {
  console.error(e);
  go.hidden = true;
  msg.hidden = false;
  msg.textContent = text;
  throw e;
};
Promise.all([
  boot().catch(fail("この端末では映像を描けません。WebGL2に対応したブラウザで開いてください。")),
  pl.ready.catch(fail("音源を読み込めませんでした。ページを開き直してください。")),
]).then(() => go.classList.add("ok"), () => {});
seek.max = LEN;
go.addEventListener("click", toggle);
$("pp").addEventListener("click", toggle);
$("mu").addEventListener("click", () => (pl.mute(), ui()));
$("fs").addEventListener("click", () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {}));
seek.addEventListener("input", () => (pl.seek(+seek.value), pos(+seek.value), show()));
addEventListener("pointermove", () => go.hidden && show());
cv.addEventListener("click", () => go.hidden && (bar.classList.contains("on") || matchMedia("(pointer:fine)").matches ? toggle() : show()));
addEventListener("keydown", (e) => {
  if (e.target.tagName === "BUTTON" && (e.key === " " || e.key === "Enter")) return;
  if (e.key === " " || e.key === "k") (e.preventDefault(), toggle());
  else if (go.hidden && (e.key === "ArrowLeft" || e.key === "ArrowRight") && e.target !== seek) (pl.seek(pl.time() + (e.key === "ArrowLeft" ? -5 : 5)), (dirty = true), pos(pl.time()), show());
  else if (e.key === "f") $("fs").click();
  else if (e.key === "m") $("mu").click();
});
cv.addEventListener("webglcontextlost", (e) => (e.preventDefault(), location.reload()));
