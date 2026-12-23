import { clamp } from "./math.ts";

export const TOTAL = 234.56;
const DELAY = 1105 / 48000;

export function player(url: string, onLoad: (f: number) => void) {
  let ctx: AudioContext | null = null, buf: AudioBuffer | null = null, node: AudioBufferSourceNode | null = null, master: GainNode;
  let trim = 0, playing = false, origin = 0, pos = 0, shown = 0, stamp = 0, lat = 0, muted = false;
  const ready = (async () => {
    const r = await fetch(url);
    if (!r.ok || !r.body) throw new Error(String(r.status));
    const size = +(r.headers.get("content-length") || 0), rd = r.body.getReader(), parts: BlobPart[] = [];
    let got = 0;
    for (;;) {
      const { done, value } = await rd.read();
      if (done) break;
      parts.push(value);
      got += value.length;
      onLoad(size ? Math.min(0.95, got / size) : 0);
    }
    buf = await new OfflineAudioContext(2, 1, 48000).decodeAudioData(await new Blob(parts).arrayBuffer());
    trim = buf.duration > TOTAL + 0.015 ? DELAY : 0;
    onLoad(1);
  })();
  const stop = () => {
    if (!node) return;
    node.onended = null;
    node.stop();
    node.disconnect();
    node = null;
  };
  const begin = (t: number) => {
    if (!ctx || !buf) return;
    stop();
    const at = ctx.currentTime + 0.04;
    origin = at - t;
    node = ctx.createBufferSource();
    node.buffer = buf;
    node.connect(master);
    node.start(at, t + trim, TOTAL - t);
    pos = shown = t;
    stamp = performance.now();
  };
  const unlock = () => {
    if (!ctx) {
      const s = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
      if (s) s.type = "playback";
      ctx = new AudioContext({ sampleRate: 48000 });
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 1;
      master.connect(ctx.destination);
    }
    return ctx.resume();
  };
  const heard = () => {
    if (!ctx) return pos;
    const l = ctx.outputLatency || ctx.baseLatency || 0;
    lat = lat ? lat + (l - lat) * 0.05 : l;
    return clamp(ctx.currentTime - origin - lat, 0, TOTAL);
  };
  return {
    ready,
    get playing() {
      return playing;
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
      stop();
    },
    seek(t: number) {
      t = clamp(t, 0, TOTAL - 0.02);
      if (playing) begin(t);
      else pos = shown = t;
    },
    mute() {
      muted = !muted;
      if (ctx) master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.01);
      return muted;
    },
    time() {
      if (!playing) return pos;
      const now = performance.now(), dt = (now - stamp) / 1000, target = heard(), guess = shown + dt, e = target - guess;
      stamp = now;
      shown = Math.abs(e) > 0.06 || dt > 0.2 ? target : guess + e * 0.08;
      if (target >= TOTAL - 0.02) {
        playing = false;
        pos = shown = TOTAL;
        stop();
      }
      return shown;
    },
    debug: () => ({ duration: buf && buf.duration, trim, lat, heard: heard(), shown, ctx, master, buf }),
  };
}
