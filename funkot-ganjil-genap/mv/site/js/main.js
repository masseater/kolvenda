import { boot, size, begin, view, finish, stat, aspect, setRes } from "./gl.js";
import * as score from "./score.js";
import * as art from "./art.js";
import * as models from "./models.js";
import { frame, poster, calm } from "./scenes.js";
export async function init(canvas, res = 1) {
  const f = new FontFace("Titan One", "url(fonts/titan-one.woff2)");
  await Promise.all([f.load().then((x) => document.fonts.add(x)), score.load("data.json")]);
  setRes(res);
  art.build();
  const seen = new Set(), list = [];
  for (const l of score.lines) for (const w of l.words) {
    const k = l.who + w.w;
    if (!seen.has(k)) seen.add(k), list.push([w.w, l.who]);
  }
  art.words(list);
  models.build(list);
  boot(canvas);
}
export function draw(t) {
  begin();
  const f = frame(t, score.barOf(t));
  if (Array.isArray(f.views)) for (const [rect, fn] of f.views) begin(), fn(), view(rect);
  else view(null);
  finish();
}
export function drawPoster(t) {
  begin();
  poster(t);
  view(null);
  finish();
}
export { size, stat, aspect, score, calm };
