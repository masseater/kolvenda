import { load, BAR } from "/js/score.js";
import { film } from "/js/shots.js";
export default async (w) => {
  const sc = await load("/score.json"), f = film(sc, w.ground), o = {};
  return new Proxy(o, { get: (_, k) => String(k)[0] !== "b" ? undefined : () => f(Number(String(k).slice(1)) * BAR, window.ASP), ownKeys: () => [], has: () => true });
};
