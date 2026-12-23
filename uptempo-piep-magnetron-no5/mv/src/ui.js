import { T } from "./kit.js";
import { D, S16, clamp } from "./song.js";
import { CUTS } from "./shots.js";
import { player } from "./player.js";

const $ = (s) => document.getElementById(s);
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

export function ui({ render, idle, size, g, W, st, cv }) {
  const go = $("go"), note = $("note"), bar = $("bar"), pp = $("pp"), seek = $("seek"), wv = $("wv"), tm = $("tm"), mu = $("mu"), fs = $("fs"), root = document.documentElement;
  let pl, started = false, over = false, want = false, failed = false, frac = 0, seen = -1e9, hover = 0, press = -1e9, wi = 0, last = 0, slow = 16, tick = 0, drawn = -1, resized = false, lock = null;
  const load = () => {
    failed = false;
    pl = player("audio/magnetron-no5.mp3", (f) => (frac = f));
    pl.ready.catch((e) => {
      console.warn(e);
      failed = true;
      want = false;
      sync();
    });
  };
  const wave = () => {
    const r = Math.min(2, devicePixelRatio || 1), w = Math.round(wv.clientWidth * r), h = Math.round(wv.clientHeight * r);
    if (!w || !h) return;
    if (wv.width !== w || wv.height !== h) Object.assign(wv, { width: w, height: h });
    const x = wv.getContext("2d"), st = 4 * r, n = Math.floor(w / st), rows = Math.floor(h / st), now = pl.time() / pl.LEN;
    x.clearRect(0, 0, w, h);
    for (let i = 0; i < n; i++) {
      const a = Math.floor((i / n) * D.wave.length), b = Math.max(a + 1, Math.floor(((i + 1) / n) * D.wave.length)), v = Math.max(...D.wave.slice(a, b)) / 97, k = Math.max(1, Math.round(v * rows)), on = (i + 0.5) / n < now;
      for (let j = 0; j < rows; j++) {
        const lit = Math.abs(j - (rows - 1) / 2) <= k / 2;
        x.fillStyle = lit ? (on ? "#ff6b35" : "#9c5a42") : "#43281f";
        x.fillRect(i * st, j * st, 3 * r, 3 * r);
      }
    }
    x.fillStyle = "#fffdf5";
    x.fillRect(Math.min(w - 3 * r, now * w), 0, 3 * r, h);
  };
  const sync = () => {
    go.hidden = note.hidden = started && !over;
    note.classList.toggle("over", over);
    $("say").textContent = over ? "もう一回見るときは、" : "赤いボタンで始まります";
    $("len").textContent = over ? "赤いボタンを押してください" : "音が出ます（3分52秒）";
    go.setAttribute("aria-label", failed ? "もう一度読み込む" : over ? "もう一回見る" : "MVを再生する");
    pp.setAttribute("aria-label", pl.playing ? "一時停止" : "再生");
    pp.classList.toggle("on", pl.playing);
    bar.hidden = !started;
    mu.setAttribute("aria-pressed", pl.muted);
    mu.textContent = pl.muted ? "音を出す" : "消音";
    if (pl.playing && !lock) navigator.wakeLock?.request("screen").then((l) => { lock = l; l.addEventListener("release", () => (lock = null)); }).catch(() => {});
    if (!pl.playing && lock) lock.release();
  };
  const play = async (t) => {
    if (want) return;
    if (failed) load();
    want = true;
    press = performance.now();
    try {
      await pl.play(t);
    } catch {
      return;
    }
    want = false;
    started = true;
    over = false;
    sync();
  };
  const toggle = () => {
    if (!started || over) play(0);
    else if (pl.playing) {
      pl.pause();
      sync();
    } else play();
  };
  const jump = (t) => {
    if (!started) return;
    over = false;
    drawn = -1;
    pl.seek(t);
    sync();
  };
  const wake = () => (seen = performance.now());
  go.onclick = () => play(0);
  go.onpointerenter = go.onfocus = () => (hover = 1);
  go.onpointerleave = go.onblur = () => (hover = 0);
  pp.onclick = toggle;
  mu.onclick = () => {
    pl.mute();
    sync();
  };
  fs.hidden = !(document.fullscreenEnabled && root.requestFullscreen);
  fs.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(() => (fs.hidden = true));
  document.addEventListener("fullscreenchange", () => (fs.textContent = document.fullscreenElement ? "戻る" : "全画面"));
  document.addEventListener("visibilitychange", () => !document.hidden && started && sync());
  seek.oninput = () => jump((seek.value / 1000) * pl.LEN);
  addEventListener("pointermove", (e) => e.pointerType === "mouse" && wake());
  cv.addEventListener("pointerup", (e) => {
    if (!started || over || e.pointerType === "mouse") return toggle();
    seen = performance.now() - seen < 2600 ? -1e9 : performance.now();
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

  const v = new T.Vector3();
  let placed = false;
  const place = () => {
    placed = true;
    const q = [[0.92, 0.76], [1.62, 1.12]].map(([x, y]) => (v.set(x, y, 1.07), W.mg.r.localToWorld(v).project(g.cam), [(v.x * 0.5 + 0.5) * innerWidth, (0.5 - v.y * 0.5) * innerHeight]));
    const w = Math.max(64, (q[1][0] - q[0][0]) * 1.12), h = Math.max(48, (q[0][1] - q[1][1]) * 1.2);
    go.style.cssText = `left:${(q[0][0] + q[1][0] - w) / 2}px;top:${(q[0][1] + q[1][1] - h) / 2}px;width:${w}px;height:${h}px`;
  };
  function frame(now) {
    requestAnimationFrame(frame);
    if (st.hold) return;
    const dt = now - last;
    last = now;
    if (resized) {
      resized = false;
      size();
      drawn = -1;
    }
    const t = pl.time();
    if (started && !over && t >= pl.LEN) {
      over = true;
      sync();
    }
    if (!started || over) {
      if (wi < CUTS.length) render((CUTS[wi] + (CUTS[wi + 1] ?? 202)) * 8);
      wi++;
      idle(now / 1000, { over, failed, want, frac, hover, press: Math.exp(-Math.max(0, now - press) / 130) });
      if (!placed && wi > 1) place();
    } else if (pl.playing || Math.abs(t - drawn) > 1e-4) {
      render(Math.min(t / S16, 202 * 16 - 0.01));
      drawn = t;
    }
    const show = started && !over && (now - seen < 2600 || !pl.playing || bar.matches(":focus-within:has(:focus-visible)"));
    bar.classList.toggle("on", show);
    cv.style.cursor = !started || over || show ? "pointer" : "none";
    if (show && ++tick % 5 === 0) {
      wave();
      if (document.activeElement !== seek || pl.playing) seek.value = Math.round((t / pl.LEN) * 1000);
      seek.setAttribute("aria-valuetext", `${mmss(t)} / ${mmss(pl.LEN)}`);
      tm.textContent = mmss(t);
    }
    if (pl.playing && !document.hidden && dt < 250) {
      slow += (dt - slow) * 0.03;
      if (slow > 25 && (st.ss > 1 || st.q > 0.45)) {
        if (st.ss > 1) st.ss = 1;
        else st.q = Math.max(0.45, st.q * 0.8);
        slow = 12;
        resized = true;
      }
    }
  }
  addEventListener("resize", () => {
    resized = true;
    placed = false;
  });
  load();
  sync();
  requestAnimationFrame(frame);
  window.MV.ui = { get pl() { return pl; }, play, jump, get slow() { return slow; } };
}
