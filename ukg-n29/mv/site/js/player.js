import { clamp } from "./core.js";
export function player(url, total, onLoad) {
  let ctx, buf, node, gain, playing = false, origin = 0, pos = 0, shown = 0, stamp = 0, lat = 0, muted = false;
  const ready = (async () => {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${r.status}`);
    const size = +r.headers.get("content-length") || 0, rd = r.body.getReader(), parts = [];
    let got = 0;
    for (;;) {
      const { done, value } = await rd.read();
      if (done) break;
      parts.push(value);
      got += value.length;
      onLoad(size ? Math.min(0.95, got / size) : 0);
    }
    buf = await new OfflineAudioContext(2, 1, 44100).decodeAudioData(await new Blob(parts).arrayBuffer());
    onLoad(1);
  })();
  const halt = () => {
    if (!node) return;
    node.onended = null;
    try {
      node.stop();
    } catch {}
    node.disconnect();
    node = null;
  };
  const begin = (t) => {
    halt();
    const at = ctx.currentTime + 0.04, trim = buf.duration > total + 0.02 ? 1105 / 44100 : 0;
    node = ctx.createBufferSource();
    node.buffer = buf;
    node.connect(gain);
    node.start(at, t + trim);
    origin = at - t;
    pos = shown = t;
    stamp = performance.now();
  };
  const raw = () => {
    const l = ctx.outputLatency || ctx.baseLatency || 0;
    lat = lat ? lat + (l - lat) * 0.05 : l;
    return clamp(ctx.currentTime - origin - lat, 0, total);
  };
  return {
    ready,
    get playing() { return playing; },
    get muted() { return muted; },
    async play(t = pos) {
      if (!ctx) {
        if (navigator.audioSession) navigator.audioSession.type = "playback";
        ctx = new AudioContext();
        gain = ctx.createGain();
        gain.gain.value = muted ? 0 : 1;
        gain.connect(ctx.destination);
      }
      const go = ctx.resume();
      await ready;
      await go;
      begin(t >= total - 0.05 ? 0 : t);
      playing = true;
    },
    pause() {
      if (!playing) return;
      pos = shown;
      playing = false;
      halt();
    },
    seek(t) {
      t = clamp(t, 0, total - 0.02);
      playing ? begin(t) : (pos = shown = t);
    },
    mute() {
      muted = !muted;
      if (gain) gain.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.01);
      return muted;
    },
    time() {
      if (!playing) return pos;
      const now = performance.now(), dt = (now - stamp) / 1000, tgt = raw(), guess = shown + dt, e = tgt - guess;
      stamp = now;
      shown = Math.abs(e) > 0.06 || dt > 0.2 ? tgt : guess + e * 0.08;
      if (tgt >= total - 0.02) {
        playing = false;
        pos = shown = total;
        halt();
      }
      return shown;
    },
    raw: () => (ctx ? raw() : 0),
    get buffer() { return buf; },
  };
}
