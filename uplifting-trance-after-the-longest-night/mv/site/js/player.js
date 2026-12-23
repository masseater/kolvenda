export function player(end) {
  const a = new Audio();
  a.preload = "auto";
  let on = false, base = 0, mark = 0, tail = false;
  const now = () => performance.now() / 1000;
  const self = {
    ended: () => {},
    load(blob) {
      a.src = URL.createObjectURL(blob);
    },
    on: () => on,
    async play() {
      if (base < (a.duration || end) - 0.05) {
        tail = false;
        await a.play();
      } else tail = true;
      base = tail ? base : a.currentTime;
      mark = now();
      on = true;
    },
    pause() {
      base = self.time();
      on = false;
      a.pause();
    },
    seek(t) {
      base = t;
      mark = now();
      tail = a.duration && t > a.duration - 0.05;
      a.currentTime = tail ? 0 : t;
      if (tail) a.pause();
      else if (on && a.paused) a.play().catch(() => {});
    },
    mute: () => (a.muted = !a.muted),
    time() {
      if (!on) return base;
      let t = base + now() - mark;
      if (!tail) {
        const e = a.currentTime - t;
        if (Math.abs(e) > 0.12) t = a.currentTime;
        else t += e * 0.04;
        base = t;
        mark = now();
      }
      if (t >= end) {
        base = end;
        on = false;
        a.pause();
        self.ended();
        return end;
      }
      return t;
    },
  };
  a.addEventListener("ended", () => {
    tail = true;
    mark = now();
  });
  return self;
}
