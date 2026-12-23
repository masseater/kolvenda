import { stage } from "./render.js";
import { CUTS } from "./director.js";
import { BEAT, D, END } from "./time.js";

const $ = (id) => document.getElementById(id), cv = $("cv"), go = $("go"), bar = $("bar"), pp = $("pp"), saw = $("saw"), tm = $("tm"), fs = $("fs"), intro = $("intro"), label = $("label"), fill = $("fill"), au = $("au");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let st, dpr = 1, frac = 0, ready = false, want = false, started = false, over = false, failed = false, t = 0, clock = 0, stamp = 0, hide = 0, drag = false, dirty = true;

const mm = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, "0")}`;
const say = () => {
  label.textContent = failed ? "読み込み直す" : over ? "もう一回" : want && !ready ? `読み込み中 ${Math.round(frac * 100)}%` : "再生";
  fill.style.transform = `scaleX(${want && !ready ? frac : 0})`;
};
const teeth = () => {
  const r = devicePixelRatio || 1, W = saw.clientWidth, H = saw.clientHeight;
  if (!W) return;
  if (saw.width !== Math.round(W * r) || saw.height !== Math.round(H * r)) (saw.width = Math.round(W * r)), (saw.height = Math.round(H * r));
  const c = saw.getContext("2d"), n = Math.max(12, Math.round(W / 9)), s = W / n, k = D.rms.length / n, px = (t / END) * W, y = 10;
  c.setTransform(r, 0, 0, r, 0, 0);
  c.clearRect(0, 0, W, H);
  for (let i = 0; i < n; i++) {
    let v = 0;
    for (let j = Math.floor(i * k); j < (i + 1) * k && j < D.rms.length; j++) v = Math.max(v, D.rms[j]);
    const x = i * s;
    c.fillStyle = x + s * 0.5 <= px ? "#d0121f" : "#17181a";
    c.beginPath();
    c.moveTo(x, y - 4);
    c.lineTo(x + s + 0.5, y - 4);
    c.lineTo(x + s + 0.5, y);
    c.lineTo(x + s * 0.2, y + 3 + v * (H - y - 6));
    c.lineTo(x, y);
    c.fill();
  }
  c.fillStyle = "#d0121f";
  c.fillRect(Math.min(W - 3, px), 0, 3, H);
  tm.textContent = `${mm(t)} / ${mm(END)}`;
  saw.setAttribute("aria-valuenow", Math.round(t));
  saw.setAttribute("aria-valuetext", mm(t));
};
const size = () => {
  st.size(innerWidth, innerHeight, dpr);
  dirty = true;
};
const show = () => {
  bar.classList.remove("off");
  document.body.classList.remove("quiet");
  clearTimeout(hide);
  if (started && !au.paused) hide = setTimeout(() => (bar.contains(document.activeElement) && document.activeElement.matches(":focus-visible")) || drag || (bar.classList.add("off"), document.body.classList.add("quiet")), 2400);
};
const sync = () => {
  intro.hidden = started && !over;
  bar.hidden = !started;
  pp.setAttribute("aria-label", au.paused ? "再生" : "一時停止");
  pp.firstElementChild.firstElementChild.setAttribute("d", au.paused ? "M6 3l15 9-15 9z" : "M5 3h5v18H5zM14 3h5v18h-5z");
  say();
  show();
  dirty = true;
};
const seek = (x) => {
  t = clock = Math.min(END - 0.05, Math.max(0, x));
  stamp = performance.now();
  if (au.readyState) au.currentTime = t;
  over = false;
  sync();
};
const play = async () => {
  if (failed) return location.reload();
  want = true;
  say();
  if (!ready) return;
  if (over) seek(0);
  try {
    await au.play();
    started = true;
    want = false;
  } catch {
    want = false;
  }
  sync();
};
const toggle = () => (au.paused ? play() : au.pause());

let slow = 0, seen = 0, prev = 0;
const loop = (now) => {
  requestAnimationFrame(loop);
  if (!started || over) {
    if (dirty) st.frame(0, true), (dirty = false);
    return;
  }
  const live = !au.paused && !au.ended;
  if (live) {
    clock += Math.min(0.2, (now - stamp) / 1000);
    const d = au.currentTime - clock;
    clock += Math.abs(d) > 0.08 ? d : d * 0.06;
    t = Math.min(END - 0.01, clock);
    if (prev && now - prev < 250) (slow += now - prev), seen++;
    if (seen >= 40) {
      if (slow / seen > 21 && dpr > 0.55) (dpr = Math.max(0.5, dpr * 0.8)), size();
      slow = seen = 0;
    }
  }
  prev = live ? now : 0;
  stamp = now;
  if (live || dirty) st.frame(t);
  dirty = false;
  if (!bar.classList.contains("off")) teeth();
};

const load = async () => {
  const r = await fetch("veiligheidsbril.mp3");
  if (!r.ok) throw new Error(String(r.status));
  const total = +r.headers.get("content-length") || 7.4e6, rd = r.body.getReader(), parts = [];
  for (let got = 0; ; ) {
    const { done, value } = await rd.read();
    if (done) break;
    parts.push(value);
    got += value.length;
    frac = Math.min(0.99, got / total);
    say();
  }
  au.src = URL.createObjectURL(new Blob(parts, { type: "audio/mpeg" }));
  await new Promise((ok, no) => ((au.onloadedmetadata = ok), (au.onerror = no)));
};
const warm = async () => {
  st.size(320, 180, 1);
  for (let i = 0; i < CUTS.length; i++) {
    st.frame((CUTS[i] + 0.6) * BEAT);
    if (i % 6 === 5) await new Promise((ok) => setTimeout(ok));
  }
  for (const q of [189, 304.5, 480.5, 430, 570]) st.frame(q * BEAT);
};

(async () => {
  try {
    st = stage(cv, calm);
  } catch {
    label.textContent = "このブラウザではWebGLが使えません";
    go.disabled = true;
    return;
  }
  dpr = Math.min(devicePixelRatio || 1, innerWidth * innerHeight > 2.2e6 ? 1.25 : 2);
  const song = load().then(() => (ready = true), () => ((failed = true), (want = false)));
  await warm();
  size();
  st.frame(0, true);
  cv.style.visibility = "visible";
  addEventListener("resize", size);
  requestAnimationFrame(loop);
  await song;
  say();
  if (want && ready) play();
})();

go.onclick = play;
pp.onclick = toggle;
au.onplay = () => ((clock = au.currentTime), (stamp = performance.now()), sync());
au.onpause = sync;
au.onended = () => ((over = true), sync());
cv.onclick = (e) => {
  if (!started || over) return;
  if (e.pointerType === "mouse" || !bar.classList.contains("off")) toggle();
  else show();
};
addEventListener("pointermove", (e) => started && e.pointerType === "mouse" && show());
const place = (e) => seek(((e.clientX - saw.getBoundingClientRect().left) / saw.clientWidth) * END);
saw.onpointerdown = (e) => ((drag = true), saw.setPointerCapture(e.pointerId), place(e));
saw.onpointermove = (e) => drag && place(e);
saw.onpointerup = saw.onpointercancel = () => ((drag = false), show());
if (document.fullscreenEnabled) fs.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}));
else fs.hidden = true;
addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === " " && !e.target.closest?.("button")) e.preventDefault(), toggle();
  else if (started && (e.key === "ArrowRight" || e.key === "ArrowLeft")) e.preventDefault(), seek(t + (e.key === "ArrowRight" ? 5 : -5));
  else if (e.key === "f" && !fs.hidden) fs.click();
});
window.mv = { get t() { return t; }, seek, frame: (x) => st.frame(x), get dpr() { return dpr; } };
