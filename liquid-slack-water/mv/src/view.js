import { engine } from "./gl.js";
import { GEO } from "./model.js";
import { frame } from "./film.js";
import { chart, atlas } from "./print.js";
export const view = (cv) => {
  let E, M, uP, uG;
  const make = () => {
    E = engine(cv);
    if (!E) return false;
    M = Object.fromEntries(Object.entries(GEO).map(([k, v]) => [k, E.mesh(v)]));
    M.fleet = E.mesh(GEO.boat);
    uP = E.fromCanvas(chart(Math.min(screen.width, screen.height) < 700), true);
    uG = E.fromCanvas(atlas(), true);
    return true;
  };
  if (!make()) return null;
  cv.addEventListener("webglcontextlost", (e) => e.preventDefault());
  cv.addEventListener("webglcontextrestored", make);
  return {
    size: (w, h) => E.size(w, h),
    draw(t, asp, opt) {
      if (E.g.isContextLost()) return null;
      const f = frame(t, asp, { ...opt, h: cv.height });
      Object.assign(f.u, { uP, uG });
      E.draw(f.u, Object.entries(f.lists).map(([k, list]) => ({ mesh: M[k], list, hero: k === "boat", shadow: k !== "bridge" && (k !== "bird" || f.free) })), f.sp);
      return f;
    },
    finish: () => E.g.finish(),
  };
};
