const FULL = 199.2;

export function player(url, onLoad) {
  let ctx, buf, trim = 0, src, gain, playing = false, origin = 0, pos = 0, shown = 0, stamp = 0, lat = 0, muted = false;
  const lim = (t) => Math.min(FULL, Math.max(0, t));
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
    buf = await new OfflineAudioContext(2, 1, 48000).decodeAudioData(await new Blob(parts).arrayBuffer());
    trim = buf.duration > FULL + 0.015 ? 1105 / 48000 : 0;
    onLoad(1);
  })();
  const halt = () => {
    if (!src) return;
    src.stop();
    src.disconnect();
    src = null;
  };
  const begin = (t) => {
    halt();
    const at = ctx.currentTime + 0.04;
    src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(gain);
    src.start(at, t + trim, FULL - t);
    origin = at - t;
    pos = shown = t;
    stamp = performance.now();
  };
  const unlock = () => {
    if (!ctx) {
      if (navigator.audioSession) navigator.audioSession.type = "playback";
      ctx = new AudioContext({ sampleRate: 48000 });
      gain = ctx.createGain();
      gain.gain.value = muted ? 0 : 1;
      gain.connect(ctx.destination);
    }
    return ctx.resume();
  };
  const raw = () => {
    const l = ctx.outputLatency || ctx.baseLatency || 0;
    lat = lat ? lat + (l - lat) * 0.05 : l;
    return lim(ctx.currentTime - origin - lat);
  };
  return {
    ready,
    total: FULL,
    get playing() {
      return playing;
    },
    get muted() {
      return muted;
    },
    async play(t = pos) {
      await unlock();
      await ready;
      begin(t >= FULL - 0.05 ? 0 : t);
      playing = true;
    },
    pause() {
      if (!playing) return;
      pos = shown;
      playing = false;
      halt();
    },
    seek(t) {
      t = Math.min(lim(t), FULL - 0.02);
      if (playing) begin(t);
      else pos = shown = t;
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
      if (tgt >= FULL - 0.02) {
        playing = false;
        pos = shown = FULL;
        halt();
      }
      return shown;
    },
    debug: () => ({ dur: buf?.duration, trim, lat, raw: ctx ? raw() : 0, shown, buf }),
  };
}
