import { bar, ST, END, clamp } from "./core.js";
const FULL = 218.5, XF = 0.015;
const SEG = [["chorus1", 204.5], ["chorus2", 211.5]].map(([s, at]) => ({ a: bar(s, 4) * ST, b: bar(s, 8) * ST, at, lead: 0.25 }));
export const TOTAL = END * ST;

export function player(url, onLoad) {
  let ctx, buf, trim = 0, nodes = [], master, gMain, playing = false, origin = 0, pos = 0, shown = 0, stamp = 0, lat = 0, muted = false, gone = null;
  const ready = (async () => {
    const r = await fetch(url);
    if (!r.ok) throw new Error(String(r.status));
    const size = +r.headers.get("content-length") || 0, rd = r.body.getReader(), parts = [];
    let got = 0;
    for (;;) {
      const { done, value } = await rd.read();
      if (done) break;
      parts.push(value);
      got += value.length;
      onLoad(size ? Math.min(0.95, got / size) : 0);
    }
    const data = await new Blob(parts).arrayBuffer();
    buf = await new OfflineAudioContext(2, 1, 48000).decodeAudioData(data);
    trim = buf.duration > FULL + 0.015 ? 1105 / 48000 : 0;
    onLoad(1);
  })();
  const seg = (t) => SEG.find((s) => t >= s.a && t < s.b);
  const stopAll = () => {
    for (const n of nodes) {
      try {
        n.stop();
      } catch {}
      n.disconnect();
    }
    nodes = [];
  };
  const node = (at, off, dur, out) => {
    const n = ctx.createBufferSource();
    n.buffer = buf;
    n.connect(out);
    n.start(at, off + trim, dur);
    nodes.push(n);
    return n;
  };
  const cover = (s, t, at) => {
    const g = ctx.createGain(), end = at + (s.b - t);
    g.connect(master);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(1, at + XF);
    g.gain.setValueAtTime(1, end);
    g.gain.linearRampToValueAtTime(0, end + XF);
    gMain.gain.cancelScheduledValues(at);
    gMain.gain.setValueAtTime(1, at);
    gMain.gain.linearRampToValueAtTime(0, at + XF);
    gMain.gain.setValueAtTime(0, end);
    gMain.gain.linearRampToValueAtTime(1, end + XF);
    node(at, s.at + s.lead + (t - s.a), s.b - t + XF * 2, g);
  };
  const begin = (t) => {
    stopAll();
    if (gMain) gMain.disconnect();
    gMain = ctx.createGain();
    gMain.connect(master);
    const at = ctx.currentTime + 0.04;
    origin = at - t;
    node(at, t, TOTAL - t, gMain);
    if (gone && t >= gone.a && t < gone.b) cover(gone, t, at);
    else gone = null;
    pos = shown = t;
    stamp = performance.now();
  };
  const unlock = () => {
    if (!ctx) {
      if (navigator.audioSession) navigator.audioSession.type = "playback";
      ctx = new AudioContext({ sampleRate: 48000 });
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 1;
      master.connect(ctx.destination);
    }
    return ctx.resume();
  };
  const raw = () => {
    const l = ctx.outputLatency || ctx.baseLatency || 0;
    lat = lat ? lat + (l - lat) * 0.05 : l;
    return clamp(ctx.currentTime - origin - lat, 0, TOTAL);
  };
  return {
    ready, unlock,
    get playing() {
      return playing;
    },
    get gone() {
      return !!gone && shown < gone.b;
    },
    until: () => (gone ? gone.b : 0),
    get loaded() {
      return !!buf;
    },
    get muted() {
      return muted;
    },
    async play(t = pos) {
      await unlock();
      await ready;
      begin(t >= TOTAL - 0.05 ? 0 : t);
      playing = true;
    },
    pause() {
      if (!playing) return;
      pos = shown;
      playing = false;
      stopAll();
    },
    seek(t) {
      t = clamp(t, 0, TOTAL - 0.02);
      gone = null;
      if (playing) begin(t);
      else pos = shown = t;
    },
    erase() {
      if (!playing) return false;
      const at = ctx.currentTime + 0.01, t = at - origin, s = seg(t);
      if (!s || gone || s.b - t < 0.1) return false;
      gone = s;
      cover(s, t, at);
      return true;
    },
    mute() {
      muted = !muted;
      if (master) master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.01);
      return muted;
    },
    time() {
      if (!playing) return pos;
      const now = performance.now(), dt = (now - stamp) / 1000, tgt = raw(), guess = shown + dt;
      stamp = now;
      const e = tgt - guess;
      shown = Math.abs(e) > 0.06 || dt > 0.2 ? tgt : guess + e * 0.08;
      if (gone && shown >= gone.b) gone = null;
      if (tgt >= TOTAL - 0.02) {
        playing = false;
        pos = shown = TOTAL;
        stopAll();
      }
      return shown;
    },
    debug: () => ({ dur: buf && buf.duration, trim, lat, raw: ctx ? raw() : 0, shown, ctx, master, buf }),
  };
}
