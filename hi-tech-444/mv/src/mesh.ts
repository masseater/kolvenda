import { TAU, type M, type V, cross, sub, unit, at } from "./math.ts";

export interface Geo {
  p: number[];
  n: number[];
  i: number[];
}
const empty = (): Geo => ({ p: [], n: [], i: [] });

function normals(g: Geo) {
  const n = new Array(g.p.length).fill(0), key = new Map<string, number[]>();
  for (let t = 0; t < g.i.length; t += 3) {
    const [a, b, c] = [g.i[t], g.i[t + 1], g.i[t + 2]].map((k) => [g.p[k * 3], g.p[k * 3 + 1], g.p[k * 3 + 2]] as V);
    const f = cross(sub(b, a), sub(c, a));
    for (const k of [g.i[t], g.i[t + 1], g.i[t + 2]]) for (let j = 0; j < 3; j++) n[k * 3 + j] += f[j];
  }
  for (let k = 0; k < g.p.length / 3; k++) {
    const s = `${g.p[k * 3].toFixed(4)},${g.p[k * 3 + 1].toFixed(4)},${g.p[k * 3 + 2].toFixed(4)}`;
    const e = key.get(s);
    e ? e.push(k) : key.set(s, [k]);
  }
  for (const ks of key.values()) {
    const s: V = [0, 0, 0];
    for (const k of ks) for (let j = 0; j < 3; j++) s[j] += n[k * 3 + j];
    const u = unit(s);
    for (const k of ks) for (let j = 0; j < 3; j++) n[k * 3 + j] = u[j];
  }
  g.n = n;
  return g;
}

export function hull(g: Geo) {
  const key = new Map<string, V>(), o = new Array(g.p.length);
  const name = (k: number) => `${g.p[k * 3].toFixed(4)},${g.p[k * 3 + 1].toFixed(4)},${g.p[k * 3 + 2].toFixed(4)}`;
  const seen = new Set<string>();
  for (let k = 0; k < g.p.length / 3; k++) {
    const s = name(k), d = `${s}|${g.n[k * 3].toFixed(2)},${g.n[k * 3 + 1].toFixed(2)},${g.n[k * 3 + 2].toFixed(2)}`;
    if (seen.has(d)) continue;
    seen.add(d);
    const v = key.get(s) || ([0, 0, 0] as V);
    for (let j = 0; j < 3; j++) v[j] += g.n[k * 3 + j];
    key.set(s, v);
  }
  for (let k = 0; k < g.p.length / 3; k++) {
    const u = unit(key.get(name(k))!);
    for (let j = 0; j < 3; j++) o[k * 3 + j] = u[j];
  }
  return o as number[];
}

function grid(rows: V[][], closed: boolean, flip = false) {
  const g = empty(), w = rows[0].length;
  rows.forEach((r) => r.forEach((v) => g.p.push(...v)));
  const m = closed ? w : w - 1;
  for (let a = 0; a < rows.length - 1; a++)
    for (let b = 0; b < m; b++) {
      const q = [a * w + b, a * w + ((b + 1) % w), (a + 1) * w + ((b + 1) % w), (a + 1) * w + b];
      flip ? g.i.push(q[0], q[1], q[2], q[0], q[2], q[3]) : g.i.push(q[0], q[2], q[1], q[0], q[3], q[2]);
    }
  return g;
}

export const lathe = (profile: [number, number][], seg = 24) =>
  normals(grid(profile.map(([r, y]) => Array.from({ length: seg }, (_, k) => [Math.max(r, 1e-5) * Math.cos((k / seg) * TAU), y, Math.max(r, 1e-5) * Math.sin((k / seg) * TAU)] as V)), true, true));

export function sphere(seg = 16, rings = 10): Geo {
  const g = lathe(Array.from({ length: rings + 1 }, (_, k) => [Math.sin((k / rings) * Math.PI), Math.cos((k / rings) * Math.PI)] as [number, number]), seg);
  g.n = g.p.slice();
  return g;
}
export function capsule(seg = 10, rings = 4): Geo {
  const pr: [number, number][] = [];
  for (let k = 0; k <= rings; k++) pr.push([Math.sin((k / rings) * Math.PI * 0.5), 1 + 0.0001 * Math.cos((k / rings) * Math.PI * 0.5)]);
  for (let k = 0; k <= rings; k++) pr.push([Math.cos((k / rings) * Math.PI * 0.5), -0.0001 * Math.sin((k / rings) * Math.PI * 0.5)]);
  return lathe(pr, seg);
}
export const disc = (r: number, h: number, b: number, seg = 40) =>
  lathe([[0, h / 2], [r - b * 2, h / 2], [r - b, h / 2], [r - b * 0.3, h / 2 - b * 0.3], [r, h / 2 - b], [r, -h / 2 + b], [r - b * 0.3, -h / 2 + b * 0.3], [r - b, -h / 2], [0, -h / 2]], seg);

export function rbox(w: number, h: number, d: number, r: number, s = 3): Geo {
  const g = empty(), n = 2 * s + 2, hs = [w / 2 - r, h / 2 - r, d / 2 - r];
  const ax = (i: number): [number, number] => (i <= s ? [Math.tan(-Math.PI / 4 + (Math.PI / 4) * (i / s)), -1] : [Math.tan((Math.PI / 4) * ((i - s - 1) / s)), 1]);
  for (let f = 0; f < 6; f++) {
    const a = f >> 1, sg = f & 1 ? -1 : 1, u = (a + 1) % 3, v = (a + 2) % 3, base = g.p.length / 3;
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const [tu, su] = ax(i), [tv, sv] = ax(j), q: V = [0, 0, 0];
        q[a] = sg;
        q[u] = tu;
        q[v] = tv;
        const e = unit(q), p: V = [0, 0, 0];
        p[a] = sg * hs[a] + e[a] * r;
        p[u] = su * hs[u] + e[u] * r;
        p[v] = sv * hs[v] + e[v] * r;
        g.p.push(...p);
        g.n.push(...e);
      }
    for (let i = 0; i < n - 1; i++)
      for (let j = 0; j < n - 1; j++) {
        const k = base + i * n + j;
        sg > 0 ? g.i.push(k, k + n, k + n + 1, k, k + n + 1, k + 1) : g.i.push(k, k + n + 1, k + n, k, k + 1, k + n + 1);
      }
  }
  return g;
}

export function loft(levels: { y: number; a: number; f: number; b: number; e?: number }[], seg = 48): Geo {
  const rows = levels.map((l) => {
    const cz = (l.f + l.b) / 2, dz = (l.f - l.b) / 2, e = 2 / (l.e || 4.5);
    return Array.from({ length: seg }, (_, k) => {
      const t = (k / seg) * TAU, c = Math.cos(t), s = Math.sin(t);
      return [l.a * Math.sign(c) * Math.abs(c) ** e, l.y, cz + dz * Math.sign(s) * Math.abs(s) ** e] as V;
    });
  });
  const tip = (l: V[]) => {
    const c = l.reduce((a, b) => [a[0] + b[0] / l.length, b[1], a[2] + b[2] / l.length] as V, [0, 0, 0] as V);
    return l.map((v) => [c[0] + (v[0] - c[0]) * 0.001, v[1], c[2] + (v[2] - c[2]) * 0.001] as V);
  };
  return normals(grid([tip(rows[0]), ...rows, tip(rows[rows.length - 1])], true));
}

export function tube(path: V[], rad: (t: number) => [number, number], seg = 12): Geo {
  const rows = path.map((c, k) => {
    const t = unit(sub(path[Math.min(k + 1, path.length - 1)], path[Math.max(k - 1, 0)]));
    const z: V = [0, 0, 1], y = unit(cross(z, t)), [ry, rz] = rad(k / (path.length - 1));
    return Array.from({ length: seg }, (_, j) => {
      const a = (j / seg) * TAU;
      return [c[0] + y[0] * Math.cos(a) * ry, c[1] + y[1] * Math.cos(a) * ry, c[2] + Math.sin(a) * rz] as V;
    });
  });
  return normals(grid(rows, true, true));
}

export function slab(tris: [number, number][][], rims: [number, number][][], d: number): Geo {
  const g = empty(), face = (ps: V[], n: V) => {
    const b = g.p.length / 3;
    ps.forEach((p) => {
      g.p.push(...p);
      g.n.push(...n);
    });
    for (let k = 1; k < ps.length - 1; k++) g.i.push(b, b + k, b + k + 1);
  };
  for (const t of tris) {
    face(t.map(([x, y]) => [x, y, d / 2] as V), [0, 0, 1]);
    face([...t].reverse().map(([x, y]) => [x, y, -d / 2] as V), [0, 0, -1]);
  }
  for (const r of rims)
    r.forEach(([x, y], k) => {
      const [u, v] = r[(k + 1) % r.length], n = unit([v - y, x - u, 0]);
      face([[x, y, d / 2], [x, y, -d / 2], [u, v, -d / 2], [u, v, d / 2]], n);
    });
  return g;
}

export function join(...gs: [Geo, M?][]): Geo {
  const o = empty();
  for (const [g, m] of gs) {
    const b = o.p.length / 3;
    for (let k = 0; k < g.p.length; k += 3) {
      const p: V = [g.p[k], g.p[k + 1], g.p[k + 2]], n: V = [g.n[k], g.n[k + 1], g.n[k + 2]];
      if (!m) {
        o.p.push(...p);
        o.n.push(...n);
        continue;
      }
      o.p.push(...at(m, ...p));
      const r0: V = [m[0], m[1], m[2]], r1: V = [m[4], m[5], m[6]], r2: V = [m[8], m[9], m[10]];
      const d = (a: V, c: V) => {
        const x = cross(a, c);
        return x[0] * n[0] + x[1] * n[1] + x[2] * n[2];
      };
      o.n.push(...unit([d(r1, r2), d(r2, r0), d(r0, r1)]));
    }
    g.i.forEach((k) => o.i.push(k + b));
  }
  return o;
}
