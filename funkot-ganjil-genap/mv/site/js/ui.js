import * as mv from "./main.js";
import { player } from "./player.js";
const $ = (i) => document.getElementById(i), stage = $("stage"), canvas = $("c"), { score } = mv;
const TOTAL = 239.6, coarse = matchMedia("(pointer:coarse)").matches, calm = matchMedia("(prefers-reduced-motion:reduce)");
const LEVELS = [1, 0.8, 0.64, 0.5, 0.4];
let lv = 0, started = false, dirty = true, hide = 0, cc = true, slow = 0, frames = 0, hold = 0, last = 0, scrub = false, dead = false, subs = [], shownSub = "";
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
const fit = () => {
  const w = stage.clientWidth, h = stage.clientHeight, d = Math.min(devicePixelRatio || 1, 2), cap = Math.sqrt((coarse ? 1.6e6 : 3.7e6) / (w * h * d * d));
  const s = d * Math.min(1, cap) * LEVELS[lv];
  mv.size(w * s, h * s, coarse ? 2 : lv > 2 ? 2 : 4);
  dirty = true;
};
const bar = (on, ms = 2600) => {
  stage.classList.toggle("bar", on && started);
  stage.classList.toggle("idle", !on && started && au.playing);
  clearTimeout(hide);
  if (on && started && au.playing) hide = setTimeout(() => !scrub && !$("bar").contains(document.activeElement?.matches(":focus-visible") ? document.activeElement : null) && bar(false), ms);
};
const fail = (text, act, run) => {
  dead = true;
  $("gate").hidden = false;
  $("go").disabled = false;
  $("label").textContent = act;
  $("note").textContent = text;
  $("go").onclick = run;
};
const ready = { audio: 0, pic: 0 };
const progress = () => {
  if (dead) return;
  const k = ready.audio * 0.8 + ready.pic * 0.2;
  $("label").textContent = k >= 1 ? "再生" : `準備中 ${Math.floor(k * 100)}%`;
  $("go").disabled = k < 1;
};
const au = player("ganjil-genap.mp3", TOTAL, (k) => ((ready.audio = k), progress()));
au.ready.catch(() => fail("曲を読み込めませんでした。", "やり直す", () => location.reload()));
const makeSubs = () => {
  const { D, lines, secOf } = score, ja = { Ganjil: "奇数", Genap: "偶数", "Ganjil genap": "奇数、偶数", Ayo: "行こう", Goyang: "踊れ", Macet: "渋滞", "Macet, macet": "渋滞だ、渋滞だ", "Macet lagi": "また渋滞", Aduh: "あーあ", "Tancap gas": "アクセル全開" };
  subs = [[1.5, 2.32, "お知らせします"], [2.36, 3.78, "本日は偶数日です"], [3.84, 6.9, "奇数ナンバーの車は通行できません"], [147.3, 149.4, "赤信号"], [231.45, 233.15, "明日は奇数日です"], [233.2, 235.4, "ではまた明日"]].map(([a, b, j]) => ({ a, b, j }));
  for (const l of lines) subs.push({ a: l.words[0].at[0] - 0.05, b: l.b - 0.05, j: l.ja, who: l.a >= secOf(120) - 0.1 && l.a < secOf(128) ? l.who : "" });
  for (const y of D.yells) if (ja[y.text]) subs.push({ a: y.t[0] - 0.03, b: y.t.at(-1) + 0.75, j: ja[y.text], id: y.text });
};
const sub = (t) => {
  const now = cc && started ? subs.filter((s) => t >= s.a && t < s.b) : [], key = now.map((s) => s.a + s.j).join();
  if (key === shownSub) return;
  shownSub = key;
  $("sub").replaceChildren(...now.map((s) => {
    const p = document.createElement("p");
    if (s.id) {
      const i = document.createElement("i");
      i.lang = "id";
      i.textContent = s.id + "!";
      p.append(i);
    }
    p.append(s.j);
    if (s.who) p.className = s.who;
    return p;
  }));
};
const panel = (t) => {
  if (!stage.classList.contains("bar")) return;
  if (!scrub) $("seek").value = t;
  $("seek").style.setProperty("--p", `${(t / TOTAL) * 100}%`);
  const c = `${mmss(t)} / ${mmss(TOTAL)}`, b = score.barOf(t), s = score.PARTS.findLast((q) => q[1] <= b + 1e-6), n = s[2];
  if ($("clock").textContent !== c) $("clock").textContent = c;
  if ($("part").textContent !== n) ($("part").textContent = n), $("seek").setAttribute("aria-valuetext", `${mmss(t)} ${n}`);
};
const icons = () => {
  $("ppi").setAttribute("d", au.playing ? "M5 3h5v18H5zM14 3h5v18h-5z" : "M5 2.5 21 12 5 21.5z");
  $("pp").setAttribute("aria-label", au.playing ? "一時停止" : "再生");
  $("mui").setAttribute("d", au.muted ? "m15.5 8.6 1.4-1.4 2.1 2.1 2.1-2.1 1.4 1.4-2.1 2.1 2.1 2.1-1.4 1.4-2.1-2.1-2.1 2.1-1.4-1.4 2.1-2.1z" : "M15.4 7.2 17 5.8a9 9 0 0 1 0 12.4l-1.6-1.4a6.8 6.8 0 0 0 0-9.6z");
  $("mu").setAttribute("aria-label", au.muted ? "消音を解く" : "消音");
};
const toggle = async () => {
  if (dead || !started) return;
  au.playing ? au.pause() : await au.play();
  icons();
  bar(true);
  dirty = true;
};
const jump = (t) => {
  au.seek(t);
  dirty = true;
  bar(true);
};
$("go").onclick = async () => {
  await au.play(0);
  started = true;
  $("gate").hidden = true;
  icons();
  bar(false);
  $("pp").focus({ preventScroll: true, focusVisible: false });
};
$("pp").onclick = toggle;
$("mu").onclick = () => (au.mute(), icons(), bar(true));
$("cc").onclick = () => ((cc = !cc), $("cc").setAttribute("aria-pressed", cc), (shownSub = "?"), (dirty = true), bar(true));
const root = document.documentElement;
if (!(root.requestFullscreen || root.webkitRequestFullscreen)) $("fs").hidden = true;
$("fs").onclick = () => {
  const on = document.fullscreenElement || document.webkitFullscreenElement;
  const p = on ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : (stage.requestFullscreen || stage.webkitRequestFullscreen).call(stage);
  p?.catch?.(() => {});
};
$("seek").oninput = (e) => ((scrub = true), jump(+e.target.value));
$("seek").onchange = () => ((scrub = false), bar(true));
stage.addEventListener("pointermove", (e) => e.pointerType === "mouse" && bar(true));
canvas.addEventListener("click", (e) => {
  if (!started) return;
  e.pointerType === "touch" ? bar(!stage.classList.contains("bar")) : toggle();
});
addEventListener("keydown", (e) => {
  if (!started || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "Tab") return bar(true, 6000);
  const t = au.time(), on = document.activeElement;
  const k = { ArrowRight: () => jump(t + 5), ArrowLeft: () => jump(t - 5), m: () => $("mu").click(), f: () => $("fs").click(), c: () => $("cc").click() }[e.key] || (e.key === " " && on?.tagName !== "BUTTON" ? toggle : on === $("pp") && e.key === " " ? toggle : null);
  if (!k || (on === $("seek") && /Arrow/.test(e.key))) return;
  e.preventDefault();
  k();
});
const setCalm = () => ((mv.calm.on = calm.matches), (dirty = true));
calm.addEventListener("change", setCalm);
setCalm();
canvas.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  au.pause();
  fail("描画が止まりました。", "読み込み直す", () => location.reload());
});
const loop = (now) => {
  if (dead) return;
  requestAnimationFrame(loop);
  const dt = now - last;
  if (!started) {
    if (dt < 30) return;
    last = now;
    mv.drawPoster(calm.matches ? 2 : now / 1000);
    return;
  }
  last = now;
  const was = au.playing, t = au.time();
  if (was && !au.playing) {
    icons();
    bar(true);
    $("label").textContent = "もう一度";
    $("note").textContent = "";
    $("gate").hidden = false;
    stage.classList.remove("bar");
    started = false;
    sub(0);
    return;
  }
  if (!au.playing && !dirty) return;
  dirty = false;
  mv.draw(t);
  sub(t);
  panel(t);
  if (au.playing && dt < 400 && now > hold) {
    slow += dt;
    if (++frames >= 40) {
      if (slow / frames > 23 && lv < LEVELS.length - 1) {
        lv++;
        fit();
        hold = now + 900;
      }
      slow = frames = 0;
    }
  }
};
(async () => {
  try {
    await mv.init(canvas, coarse && Math.min(screen.width, screen.height) < 900 ? 0.5 : 1);
  } catch (e) {
    console.error(e);
    return fail("この端末では映像を描けませんでした。", "やり直す", () => location.reload());
  }
  makeSubs();
  $("seek").style.setProperty("--ticks", score.PARTS.slice(1).map(([, b]) => { const p = (score.secOf(b) / TOTAL) * 100; return `linear-gradient(90deg,#0000 calc(${p}% - 1px),#17101f 0 calc(${p}% + 1px),#0000 0)`; }).join());
  new ResizeObserver(fit).observe(stage);
  fit();
  ready.pic = 1;
  progress();
  requestAnimationFrame(loop);
})();
