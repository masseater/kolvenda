import { clamp, mod } from "./math.js";












































export let D      ;
const env                             = {};
export function setData(d      ) {
  D = d;
  for (const k in d.env) env[k] = Uint8Array.from(atob(d.env[k]), (c) => c.charCodeAt(0));
}
export function level(name        , p        ) {
  const a = env[name], x = p * D.step * D.rate, i = Math.floor(x);
  if (!a || i < 0 || i >= a.length - 1) return 0;
  return (a[i] + (a[i + 1] - a[i]) * (x - i)) / 255;
}

export function idx(list                 , p        ) {
  let a = 0, b = list.length;
  while (a < b) {
    const m = (a + b) >> 1;
    list[m][0] <= p + 1e-6 ? (a = m + 1) : (b = m);
  }
  return a - 1;
}
export const age = (list                 , p        ) => {
  const i = idx(list, p);
  return i < 0 ? 1e3 : p - list[i][0];
};
export const hit = (list                 , p        , d        ) => Math.exp(-age(list, p) / d);
export function live                                    (list     , p        )           {
  const i = idx(list, p);
  return i >= 0 && p < list[i][0] + list[i][1] ? list[i] : null;
}
export function between                         (list     , a        , b        )      {
  return list.slice(idx(list, a - 1e-4) + 1, idx(list, b - 1e-4) + 1);
}
export const count = (list                 , a        , b        ) => idx(list, b) - idx(list, a - 1e-4);

const VOWEL = /^[aiueoAIUEO]$/;








export function speech(p        )                {
  for (const s of D.says) {
    const e = s.ph[s.ph.length - 1], to = e[0] + e[1];
    if (p < s.at - 0.5 || p > to + 6) continue;
    let mora = 0, open = 0, shape = "";
    for (const [a, d, f] of s.ph) {
      if (a > p) break;
      if (VOWEL.test(f) || f === "N" || f === "cl") mora++;
      if (p < a + d) {
        shape = f;
        const v = f.toLowerCase(), t = clamp((p - a) / d), k = Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.1));
        if (VOWEL.test(f)) open = k * ({ a: 1, e: 0.7, o: 0.72, i: 0.4, u: 0.34 }[v] || 0.5);
        else if (f === "N") open = 0.12;
        else if (f === "pau" || f === "cl") open = 0;
        else open = "mbp".includes(f[0]) ? 0.02 : 0.2;
      }
    }
    return { line: s.line, mora, open, shape, from: s.at, to };
  }
  return null;
}
export const moraOf = (p        , tail = 1.5)              => {
  const i = idx(D.morae, p);
  return i >= 0 && p < D.morae[i][0] + D.morae[i][1] + tail ? D.morae[i] : null;
};








export function warp(p        )       {
  const w       = { p, phone: false, halt: 0, stutter: 0, gap: 0 };
  for (const e of D.edits) {
    const a = e[1];
    if (p < a) continue;
    if (e[0] === "phone" && p < a + e[2]) w.phone = true;
    if (e[0] === "stutter" && p < a + e[2] * e[3]) {
      w.stutter = 1 + Math.floor((p - a) / e[2]);
      w.p = a + mod(p - a, e[2]);
    }
    if (e[0] === "halt" && p < a + e[2]) {
      const u = (p - a) / e[2];
      w.halt = u;
      w.p = a + e[2] * (u - 0.5 * u * u) * 0.96;
    }
    if (e[0] === "gap" && p < a + e[2]) w.gap = (p - a) / e[2];
  }
  return w;
}
