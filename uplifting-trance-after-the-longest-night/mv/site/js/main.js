import { context } from "./gl.js";
import { world } from "./world.js";
import { load, BAR } from "./score.js";
import { film } from "./shots.js";
import { clamp } from "./math.js";
import { paint } from "./sheet.js";
import { player } from "./player.js";

const $ = (id) => document.getElementById(id);
const stage = $("stage"), view = $("view"), start = $("start"), label = $("label"), seek = $("seek"), wave = $("wave"), note = $("note");
const END = 184 * BAR + 9;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const small = matchMedia("(pointer: coarse)").matches;
const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

const fail = (text, again) => {
  note.textContent = text;
  if (again) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = "もう一度読み込む";
    b.onclick = () => location.reload();
    note.append(b);
  }
  note.hidden = false;
  start.hidden = true;
};

const bytes = async (url, on) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url} ${r.status}`);
  const total = 13150125, got = [], reader = r.body.getReader();
  let n = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    got.push(value);
    n += value.length;
    on(Math.min(0.99, n / total));
  }
  return new Blob(got, { type: "audio/mpeg" });
};

async function boot() {
  let gl;
  try {
    gl = context(view);
  } catch {}
  if (!gl) return fail("この映像はWebGL2で描いています。お使いのブラウザでは表示できません。");
  view.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    fail("描画が止まりました。", true);
  });
  const song = bytes("after-the-longest-night.mp3", (p) => (label.textContent = `読み込み中 ${Math.round(p * 100)}%`));
  song.catch(() => {});
  const [w, sc] = await Promise.all([world(gl, { land: "land.png", detail: small ? 0.62 : 1 }), load("score.json")]);
  const shot = film(sc, w.ground, { calm: calm.matches });
  await paint.ready();

  let W = 0, H = 0, scale = 1, dirty = true, samples = small ? 2 : 4;
  const fit = () => {
    const r = stage.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), k = Math.min(1, Math.sqrt((small ? 1.5e6 : 2.6e6) / (r.width * r.height * d * d)));
    const nw = Math.max(2, Math.round(r.width * d * k)), nh = Math.max(2, Math.round(r.height * d * k));
    if (nw !== W || nh !== H) {
      W = view.width = nw;
      H = view.height = nh;
      const place = paint.sheet(w, W, H, W / r.width);
      stage.style.setProperty("--right", `${place.right * 100}%`);
      stage.style.setProperty("--low", `${place.low * 100}%`);
      draw2d();
    }
    w.size(Math.max(2, Math.round(W * scale)), Math.max(2, Math.round(H * scale)), samples);
    dirty = true;
  };

  const p = player(END);
  const set = (s) => {
    stage.dataset.state = s;
    $("play").setAttribute("aria-label", s === "play" ? "一時停止" : "再生");
    dirty = true;
  };

  const c2 = wave.getContext("2d"), lv = sc.d.level;
  function draw2d() {
    const d = Math.min(devicePixelRatio || 1, 2), r = wave.getBoundingClientRect();
    if (!r.width) return;
    const ww = Math.round(r.width * d), hh = Math.round(r.height * d);
    if (wave.width !== ww || wave.height !== hh) (wave.width = ww), (wave.height = hh);
    const t = p.time(), n = Math.floor(r.width / 3);
    c2.clearRect(0, 0, ww, hh);
    for (let i = 0; i < n; i++) {
      const a = Math.floor((i / n) * lv.length), b = Math.max(a + 1, Math.floor(((i + 1) / n) * lv.length));
      let q = 0;
      for (let k = a; k < b; k++) q = Math.max(q, lv[k]);
      const h = Math.max(2 * d, (q / 99) ** 1.6 * hh * 0.9);
      c2.fillStyle = (i + 0.5) / n < t / END ? "#dcb35c" : "#5d4c30";
      c2.fillRect(i * 3 * d, (hh - h) / 2, 2 * d, h);
    }
  }

  let slow = 0, seen = 0, last = 0, shown = -1;
  const frame = (ms) => {
    requestAnimationFrame(frame);
    const t = p.time();
    if (!p.on() && !dirty) return;
    const gap = ms - last;
    if (p.on() && gap < 9) return;
    last = ms;
    if (p.on() && gap < 400) {
      seen++;
      if (gap > 24) slow++;
      if (seen >= 60) {
        if (slow > 22 && scale > 0.42) {
          if (samples > 2) samples = 2;
          else if (!w.lite) w.lite = true;
          else scale *= 0.84;
          w.reset();
          fit();
        }
        seen = slow = 0;
      }
    }
    dirty = false;
    w.draw(shot(t, W / H), { w: W, h: H });
    if (Math.floor(t) !== shown) {
      shown = Math.floor(t);
      $("now").textContent = clock(t);
      if (document.activeElement !== seek || p.on()) seek.value = t;
      seek.setAttribute("aria-valuetext", clock(t));
      draw2d();
    }
  };

  let rest = 0;
  const wake = () => {
    stage.dataset.idle = "false";
    clearTimeout(rest);
    if (stage.dataset.state === "play") rest = setTimeout(() => {
      if (!$("bar").matches(":hover, :has(:focus-visible)") && stage.dataset.state === "play") stage.dataset.idle = "true";
    }, 2400);
  };
  const play = async () => {
    try {
      if (stage.dataset.state === "end") p.seek(0);
      await p.play();
      set("play");
      wake();
    } catch {
      set(p.time() > 0 ? "pause" : "ready");
    }
  };
  const pause = () => {
    p.pause();
    set("pause");
    wake();
  };
  const toggle = () => (stage.dataset.state === "play" ? pause() : stage.dataset.state !== "load" && play());
  const go = (t) => {
    p.seek(clamp(t, 0, END - 0.05));
    if (stage.dataset.state === "end" || stage.dataset.state === "ready") set("pause");
    shown = -1;
    dirty = true;
    wake();
  };
  const mute = () => $("mute").setAttribute("aria-pressed", String(p.mute()));
  const full = () => (document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen?.())?.catch?.(() => {});

  p.ended = () => {
    set("end");
    wake();
  };
  start.onclick = play;
  $("play").onclick = toggle;
  $("mute").onclick = mute;
  $("full").onclick = full;
  if (!document.fullscreenEnabled) $("full").hidden = true;
  seek.max = END;
  $("all").textContent = clock(END);
  seek.oninput = () => go(Number(seek.value));
  view.onclick = (e) => {
    if (!["play", "pause"].includes(stage.dataset.state)) return;
    if (e.pointerType === "touch" && stage.dataset.idle === "true") return wake();
    toggle();
  };
  for (const n of ["pointermove", "pointerdown", "keydown"]) addEventListener(n, wake, { passive: true });
  addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || ["load", "ready"].includes(stage.dataset.state)) return;
    const k = e.key.toLowerCase(), own = e.target instanceof HTMLButtonElement;
    if ((k === " " && !own) || k === "k") toggle();
    else if (k === "arrowright") go(p.time() + 5);
    else if (k === "arrowleft") go(p.time() - 5);
    else if (k === "m") mute();
    else if (k === "f") full();
    else return;
    e.preventDefault();
  });
  new ResizeObserver(fit).observe(stage);
  fit();
  requestAnimationFrame(frame);

  p.load(await song);
  label.textContent = "再生";
  start.disabled = false;
  set("ready");
}

boot().catch((e) => {
  console.error(e);
  fail("読み込めませんでした。", true);
});
