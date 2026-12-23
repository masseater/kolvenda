import { LEN, clamp } from "./time.js";
export const player = (url, onLoad) => {
  let ctx, dec, buf, node, master, playing = false, origin = 0, pos = 0, shown = 0, stamp = 0, lat = 0, muted = false;
  const ready = (async () => {
    const r = await fetch(url);
    if (!r.ok) throw new Error(String(r.status));
    const size = +r.headers.get("content-length") || 7396956, rd = r.body.getReader(), parts = [];
    let got = 0;
    for (;;) {
      const { done, value } = await rd.read();
      if (done) break;
      parts.push(value);
      got += value.length;
      onLoad(Math.min(0.97, got / size));
    }
    const data = await new Blob(parts).arrayBuffer();
    dec = new OfflineAudioContext(2, 1, 44100);
    buf = await dec.decodeAudioData(data);
    onLoad(1);
  })();
  const stop = () => {
    if (!node) return;
    node.stop();
    node.disconnect();
    node = null;
  };
  const begin = (t) => {
    stop();
    const at = ctx.currentTime + 0.04;
    origin = at - t;
    node = ctx.createBufferSource();
    node.buffer = buf;
    node.connect(master);
    node.start(at, t);
    pos = shown = t;
    stamp = performance.now();
  };
  const raw = () => {
    const l = ctx.outputLatency || ctx.baseLatency || 0;
    lat = lat ? lat + (l - lat) * 0.05 : l;
    return clamp(ctx.currentTime - origin - lat, 0, LEN);
  };
  return {
    ready,
    get playing() { return playing; },
    get loaded() { return !!buf; },
    get muted() { return muted; },
    get dur() { return buf && buf.duration; },
    async play(t = pos) {
      if (!ctx) {
        if (navigator.audioSession) navigator.audioSession.type = "playback";
        ctx = new AudioContext({ sampleRate: 44100 });
        master = ctx.createGain();
        master.gain.value = muted ? 0 : 1;
        master.connect(ctx.destination);
      }
      await ctx.resume();
      await ready;
      begin(t >= LEN - 0.1 ? 0 : t);
      playing = true;
    },
    pause() {
      if (!playing) return;
      pos = shown;
      playing = false;
      stop();
    },
    seek(t) {
      t = clamp(t, 0, LEN - 0.05);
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
      const now = performance.now(), dt = (now - stamp) / 1000, tgt = raw(), e = tgt - (shown + dt);
      stamp = now;
      shown = Math.abs(e) > 0.06 || dt > 0.2 ? tgt : shown + dt + e * 0.08;
      if (tgt >= LEN - 0.02) {
        playing = false;
        pos = shown = LEN;
        stop();
      }
      return shown;
    },
  };
};
