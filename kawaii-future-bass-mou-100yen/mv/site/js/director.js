import { clamp, srnd, at, ease, hit } from "./core.js";
import { makeWorld, U } from "./world.js";
import { part1 } from "./shots1.js";
import { part2 } from "./shots2.js";
import { part3 } from "./shots3.js";

export function makeDirector(look) {
  const w = makeWorld(look), list = [];
  const S = (b, s, f) => list.push({ t: at(b, s), f });
  part1(w, S);
  part2(w, S);
  part3(w, S);
  list.sort((x, y) => x.t - y.t);
  const find = (q) => {
    let k = 0;
    while (k + 1 < list.length && list[k + 1].t <= q) k++;
    return list[k];
  };
  let cq = null, cur = null;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const paint = (q) => {
    const s = find(q), a = Math.floor(q);
    U.boil.value = a % 97;
    w.begin();
    const o = s.f(q, q - s.t, a);
    w.end();
    const li = { ...o.L };
    li.k = [li.k[0], li.k[1], li.k[2] * (1 + 0.025 * srnd(a, 5))];
    look.lights(li);
    const [p, l, f, r = 0, near] = o.cam, j = calm.matches ? 0 : Math.hypot(p[0] - l[0], p[1] - l[1], p[2] - l[2]) * 0.0009;
    look.aim([p[0] + srnd(a, 1) * j, p[1] + srnd(a, 2) * j, p[2]], [l[0] + srnd(a, 3) * j, l[1] + srnd(a, 4) * j, l[2]], f, r, near);
    look.draw3d({ focus: o.focus, ap: o.ap, aoR: o.aoR ?? 0.9, aoK: o.aoK ?? 1 });
    cur = o;
  };
  return {
    w, list,
    invalidate: () => (cq = null),
    lighten() {
      for (const k in w.crowd) w.crowd[k].lighten();
    },
    draw(P) {
      const q = Math.floor(P * 2 + 0.002) / 2;
      if (q !== cq) paint((cq = q));
      const x = { pix: 0, pal: 0, mask: 0, desat: 0, zoom: 1, rot: 0, off: [0, 0], exp: w.stage.g.visible ? 1.12 : 1.04, fade: 1, vig: 0.22, flash: [0, 0, 0, 0], grain: 0.055, bloom: 0.5, tint: [1, 1, 1], ...(cur.fin ? cur.fin(P) : null) };
      if (calm.matches) Object.assign(x, { zoom: 1, rot: 0, off: [0, 0], flash: [0, 0, 0, 0] });
      const F = look.fin;
      F.uPix.value = x.pix * Math.max(1, 1 / look.cam.aspect);
      F.uPal.value = x.pal;
      F.uMask.value = x.mask;
      F.uDesat.value = x.desat;
      F.uZoom.value = x.zoom;
      F.uRot.value = x.rot;
      F.uOff.value.set(...x.off);
      F.uExp.value = x.exp;
      F.uFade.value = x.fade;
      F.uVig.value = x.vig;
      F.uFlash.value.set(...x.flash);
      F.uGrain.value = x.grain;
      F.uBloom.value = x.bloom;
      F.uTint.value.set(...x.tint);
      F.uSeed.value = Math.floor(P) % 61;
      w.ov.asp = look.cam.aspect;
      w.ov.begin();
      if (cur.ov) cur.ov(w.ov, P);
      look.finish((r, t) => w.ov.render(r, t));
    },
  };
}
export { clamp, ease, hit };
