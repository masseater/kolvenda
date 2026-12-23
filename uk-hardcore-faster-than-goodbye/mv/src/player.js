export function player(url, total, onLoad) {
  let ctx, buf, node, gain, trim = 0, playing = false, origin = 0, pos = 0, shown = 0, stamp = 0, lat = 0, vol = 1, muted = false;
  const lim = (t) => Math.min(total, Math.max(0, t));
  const ready = (async () => {
    const r = await fetch(url);
    if (!r.ok) throw new Error(String(r.status));
    const size = +r.headers.get("content-length") || 0, rd = r.body.getReader(), parts = [];
    for (let got = 0; ;) {
      const { done, value } = await rd.read();
      if (done) break;
      parts.push(value);
      got += value.length;
      onLoad(size ? Math.min(0.95, got / size) : 0.5);
    }
    buf = await new OfflineAudioContext(2, 1, 48000).decodeAudioData(await new Blob(parts).arrayBuffer());
    trim = buf.duration > 244.21 ? 1105 / 48000 : 0;
    onLoad(1);
  })();
  const stop = () => {
    if (!node) return;
    node.onended = null;
    try { node.stop(); } catch {}
    node.disconnect();
    node = null;
  };
  const begin = (t) => {
    stop();
    node = ctx.createBufferSource();
    node.buffer = buf;
    node.connect(gain);
    const at = ctx.currentTime + 0.04;
    origin = at - t;
    node.start(at, t + trim);
    pos = shown = t;
    stamp = performance.now();
  };
  const level = () => gain && gain.gain.setTargetAtTime(muted ? 0 : vol * vol, ctx.currentTime, 0.01);
  const raw = () => {
    const l = ctx.outputLatency || ctx.baseLatency || 0;
    lat = lat ? lat + (l - lat) * 0.05 : l;
    return lim(ctx.currentTime - origin - lat);
  };
  return {
    ready,
    unlock() {
      if (!ctx) {
        if (navigator.audioSession) navigator.audioSession.type = "playback";
        ctx = new AudioContext({ sampleRate: 48000 });
        gain = ctx.createGain();
        gain.gain.value = muted ? 0 : vol * vol;
        gain.connect(ctx.destination);
      }
      return ctx.resume();
    },
    get playing() { return playing; },
    get muted() { return muted; },
    async play(t = pos) {
      await this.unlock();
      await ready;
      begin(t >= total - 0.05 ? 0 : t);
      playing = true;
    },
    pause() {
      if (!playing) return;
      pos = shown;
      playing = false;
      stop();
    },
    seek(t) {
      t = Math.min(lim(t), total - 0.02);
      if (playing) begin(t);
      else pos = shown = t;
    },
    volume(v) { vol = v; muted = v === 0; level(); },
    mute() { muted = !muted; level(); return muted; },
    time() {
      if (!playing) return pos;
      const now = performance.now(), dt = (now - stamp) / 1000, tgt = raw(), guess = shown + dt, e = tgt - guess;
      stamp = now;
      shown = Math.abs(e) > 0.06 || dt > 0.2 ? tgt : guess + e * 0.08;
      if (tgt >= total - 0.02) { playing = false; pos = shown = total; stop(); }
      return shown;
    },
    debug: () => ({ buf, trim, lat, shown, raw: ctx && playing ? raw() : 0 }),
  };
}
