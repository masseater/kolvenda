import { D, clamp } from "./core.js";
const FULL = D.dur;
export const TOTAL = FULL;

export function player(url, onLoad) {
  let ctx, buf, trim = 0, nodes = [], master, gMain, playing = false, origin = 0, pos = 0, shown = 0, stamp = 0, lat = 0, muted = false;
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
  const begin = (t) => {
    stopAll();
    if (gMain) gMain.disconnect();
    gMain = ctx.createGain();
    gMain.connect(master);
    const at = ctx.currentTime + 0.04;
    origin = at - t;
    node(at, t, TOTAL - t, gMain);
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
      if (playing) begin(t);
      else pos = shown = t;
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
