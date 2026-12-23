import { D, clamp, lerp, TAU, rnd, noise, hit, last, level, warpAt, orgAt, singAt, lastKey, keyHit, sayAt, sirenAt, tones, clock, NUMBER, find, smooth, outExpo, outBack, ST } from "./song.js";
import { Page, K, R, G, Y, B, M, C, W, CLEAR, COLS, ROWS, PW, PH } from "./tt.js";
import { person, raster, fit, slotMove } from "./people.js";
const ASP = 1.25;
const RB = [R, Y, G, C, B, M];
const fr = (x) => x - Math.floor(x);
const chunk = (b) => Math.floor(b * 8) / 8;
export const dance = (pg, mv, b, o, cx, foot, size, flip = 1) => raster((x, y, c) => (pg.sx[y * PW + x] = c), PW, PH, ASP, person(mv, chunk(b), o), cx, foot, size, flip);
export function header(pg, p, num = "134", o = {}) {
  const [h, m, s] = clock(o.at ?? p);
  pg.band(0, K);
  pg.text(0, 0, "P" + num, o.hold ? G : W);
  if (o.hold) pg.text(0, 5, "HOLD", G);
  else {
    pg.text(0, 8, "HOLDFAX", G);
    pg.text(0, 16, num, W);
  }
  pg.text(0, 20, "Wed 31 Dec", o.hold ? C : W);
  pg.text(0, 32, `${h}:${m}/${s}`, Y);
}
const fast = (pg, a) => a.forEach((s, i) => pg.text(24, i * 10, s, [R, G, Y, C][i]));
const riseIn = (p, a, n = 25, sp = 0.35) => clamp((p - a) / sp, 0, n);

export const P = {
  dial(pg, p) {
    pg.clear();
    const u = p - 32;
    let n = 0;
    for (const e of D.tone) if (e[0] === "dtmf" && e[1] < 200 && p >= e[1]) n++;
    const k = lastKey(p);
    pg.sx.fill(K);
    if (p >= 32 && p < 66) {
      const s = NUMBER.slice(0, n), a = s.slice(0, 5), b = s.slice(5);
      const col = (ch, i, tot) => (i === tot - 1 && k && k.u < 1.4 ? Y : W);
      [...a].forEach((ch, i) => pg.big(ch, 4 + i * 15, 24, 2, col(ch, i, n)));
      [...b].forEach((ch, i) => pg.big(ch, 1 + i * 13, 47, 2, col(ch, i + 5, n), 0));
      if (n < 5) pg.rect(4 + n * 15, 40, 12, 2, fr(p / 4) < 0.5 ? W : K);
      else if (n < 11) pg.rect(1 + (n - 5) * 13, 63, 12, 2, fr(p / 4) < 0.5 ? W : K);
    }
    pg.flush(1, 24);
    if (p >= 32 && p < 66) pg.text(5, 2, "DIAL", C, K, { dh: 1 });
    header(pg, p, p < 32 ? "100" : "134");
    return pg;
  },
  index(pg, p, a = 0) {
    pg.clear();
    const L = ["H", "O", "L", "D", "F", "A", "X"];
    pg.rect(0, 3, 80, 21, B);
    pg.big("HOLD", 2, 5, 2, (x, y) => (y > 13 ? C : W), 1);
    pg.big("FAX", 57, 14, 1, Y, 1);
    pg.flush(1, 8);
    const T = [["Please hold", "134"], ["Newsflash", "150"], ["Football", "302"], ["Weather", "400"], ["Late holidays", "220"], ["Horoscope", "450"], ["Quiz", "570"], ["TV tonight", "606"], ["Subtitles", "888"]];
    pg.text(9, 1, "NEW YEAR'S EVE", Y, K, { dh: 1 });
    T.forEach(([s, n], i) => {
      const r = 12 + i;
      const sel = i === 0 && p - a > 20;
      pg.text(r, 1, s, sel ? Y : i % 2 ? C : W);
      pg.text(r, 17, ".".repeat(4), B);
      pg.text(r, 22, n, sel ? Y : W);
    });
    pg.text(12, 28, "CALL NOW", R, K, { flash: 1 });
    pg.text(14, 28, "07700", W);
    pg.text(15, 28, "900134", W);
    fast(pg, ["Hold", "Weather", "Sport", "Phone"]);
    header(pg, p, "100");
    return pg;
  },
  ringing(pg, p) {
    pg.clear();
    const on = tones("ring", p), u = fr(p / 2);
    const j = on ? Math.round(Math.sin(p * 9) * 1.5) : 0;
    const cx = 40 + j, cy = 40;
    if (on) for (let r = 0; r < 3; r++) pg.fill((x, y, o) => {
      const d = Math.hypot((x - 40) * ASP, y - cy), q = 30 + r * 8 + fr(p / 2) * 8;
      return Math.abs(d - q) < 1.4 && Math.abs(y - cy) < Math.abs(x - 40) * 0.9 ? [Y, R, M][r] : -1;
    }, 0, 6, 80, 70);
    handset(pg, cx, cy - 9, on ? j : 0, R);
    pg.rect(cx - 16, cy + 1, 32, 6, R);
    pg.fill((x, y) => (Math.abs(x - cx) < 15 + (y - cy) * 0.35 ? R : -1), 0, cy + 5, 80, cy + 26);
    for (let i = 0; i < 12; i++) pg.rect(cx - 8 + (i % 3) * 6, cy + 8 + Math.floor(i / 3) * 4, 4, 3, W);
    pg.flush(1, 24);
    pg.center(21, "RINGING", W, K, { dh: 1 });
    header(pg, p);
    return pg;
  },
  title(pg, p, a) {
    const u = p - a;
    const cyc = Math.floor(p / 4);
    pg.clear();
    const sh = (o) => (x, y) => RB[(((Math.floor((y + x * 0 - (o ? p * 1.2 : 0)) / 4) + cyc) % 6) + 6) % 6];
    const k = hit("kick", p, 0.5);
    pg.rect(0, 3, 80, 72, K);
    const y1 = 9, y2 = 36;
    pg.big("PLEASE", 2 + 1, y1 + 2, 2, B);
    pg.big("PLEASE", 2, y1, 2, W);
    pg.big("HOLD", 2, y2 + 2, 3, B, 2);
    pg.big("HOLD", 1, y2, 3, sh(1), 2);
    const e = Math.round(2 + k * 4);
    pg.rect(0, 67, 80, e, R);
    pg.flush(1, 24);
    header(pg, p);
    fast(pg, ["Hang up", "Hold", "Hold", "Hold"]);
    return pg;
  },
  hold(pg, p) {
    pg.clear();
    const y = 21;
    pg.big("HOLD", 4, y, 3, G, 1);
    pg.flush(1, 24);
    header(pg, p, "134", { hold: 1 });
    return pg;
  },
  queue(pg, p, a, n0 = 1) {
    pg.clear();
    const b = p / 4, k = sayAt(p), num = p < 240 ? 0 : 1;
    const cnt = clamp(Math.floor((p - a) / 8) + 1, 1, 7);
    for (let i = 6; i >= 0; i--) {
      if (i >= cnt) continue;
      const q = i === 0 ? "call" : ["wait", "step", "wait", "call", "step", "wait", "call"][i], x = 14 + i * 11.5, y = 66 - i * 0.6;
      dance(pg, q, b + i * 0.25, { ...fit(i), phone: Y }, x, y, 36 - i * 1.2, i % 2 ? -1 : 1);
    }
    pg.rect(0, 67, 80, 2, B);
    pg.flush(1, 24);
    pg.text(3, 2, "YOU ARE CALLER NUMBER", C);
    pg.text(23, 1, "We value your call and it will be", W);
    pg.text(24, 1, "answered in 1998.", W);
    pg.big("1", 62, 7, 2, Y);
    pg.flush(2, 9);
    pg.text(3, 2, "YOU ARE CALLER NUMBER", C);
    header(pg, p, "135");
    return pg;
  },
  busy(pg, p, a) {
    const on = fr(p / 4) < 0.5, bg = R;
    pg.clear();
    pg.rect(0, 3, 80, 24, bg);
    pg.big("BUSY", 14, 6, 2, W, 1);
    pg.rect(0, 30, 80, 42, K);
    for (let i = 0; i < 40; i++) {
      const x = (i % 10) * 8 + 1, y = 31 + Math.floor(i / 10) * 9, w = level("say", p - (i % 10) * 0.25);
      const q = rnd(i, Math.floor(p / 2)) < 0.35 + w * 0.6;
      pg.rect(x, y, 6, 6, q ? (rnd(i, 9) < 0.5 ? R : Y) : B);
    }
    pg.flush(1, 24, 0);
    pg.text(23, 1, "ALL CIRCUITS", W);
    pg.text(23, 22, "TRY AGAIN IN 1998", Y);
    header(pg, p, "150");
    return pg;
  },
  wrong(pg, p, a, amt = 0.3) {
    P.title(pg, p, a);
    corrupt(pg, p, amt);
    return pg;
  },
  solo(pg, p, o = {}) {
    const b = p / 4, bar = Math.floor(p / 16), i = o.i ?? bar >> 1, bgc = o.bg ?? [B, R, M, G, B, R][i % 6];
    pg.clear();
    const w = level("wob", p), wa = warpAt(p), amp = wa && !wa.off ? (1 - wa.k * 0.6) : 0;
    pg.fill((x, y) => {
      const d = Math.abs(((x - 40) * ASP) / (1 + 0.001 * y) + Math.sin(y * 0.12 + p * 0.5) * amp * (6 + 14 * w));
      return Math.floor(d / 7 - p * 0.25) & 1 ? bgc : K;
    }, 0, 3);
    const f = { ...fit(i) }, mv = o.move ?? slotMove(i, bar);
    for (const q of ["top", "legs", "hair", "shoes"]) if (f[q] === bgc) f[q] = bgc === W ? Y : f.top === W || q !== "top" ? (bgc === Y ? W : Y) : W;
    const sh = person(mv, chunk(b), { ...f, top: K, legs: K, skin: K, shoes: K, hair: K });
    raster((x, y) => (pg.sx[y * PW + x] = K), PW, PH, ASP, sh.map(([a, c, r, s, q]) => [a, c, r + 0.022, s + 0.022, q]), 40, 73, 62);
    dance(pg, mv, b, f, 40, 73, 62);
    pg.flush(1, 25);
    header(pg, p, o.num ?? "134");
    return pg;
  },
  crew(pg, p, o = {}) {
    const b = p / 4, bar = Math.floor(p / 16), n = o.n ?? 4;
    pg.clear();
    const sq = Math.floor(b) & 1;
    pg.fill((x, y) => {
      const d = y - 50, z = 26 / Math.max(d, 1), X = ((x - 40) * ASP) * z * 0.11;
      return d > 1 ? ((Math.floor(X + 50) + Math.floor(z * 3 + 20) + sq) & 1 ? o.floor ?? M : K) : -1;
    }, 0, 51);
    for (let i = 0; i < 9; i++) {
      const h = 4 + 40 * level("loud", p - i * 0.35) * (0.4 + 0.6 * rnd(i, Math.floor(p)));
      if (o.bars) pg.rect(i * 9 + 1, 50 - h, 7, h, B);
    }
    for (let i = 0; i < n; i++) dance(pg, o.move ?? slotMove(i, bar), b, fit(i + (o.i ?? 0)), (80 / n) * (i + 0.5), 69 - (i % 2) * 3, o.size ?? 47, i % 2 ? -1 : 1);
    pg.flush(1, 25);
    header(pg, p, o.num ?? "134");
    return pg;
  },
  cone(pg, p, o = {}) {
    const wa = warpAt(p), w = level("wob", p), e = level("warp", p);
    pg.clear();
    const c = wa ? RB[wa.e[2] % 6] : B, c2 = wa ? RB[(wa.e[2] + 2) % 6] : B;
    pg.fill((x, y) => {
      const X = (x - 39.5) * ASP, Y0 = y - 39, d = Math.hypot(X, Y0), an = Math.atan2(Y0, X);
      if (d > 35) return Math.abs(X) > 44 || Math.abs(Y0) > 32 ? -1 : -1;
      const q = d + Math.sin(an * 3 + p) * e * 5 * w;
      if (d > 32.5) return W;
      if (q < 8 + e * 5) return c2;
      return Math.floor((q - e * 12) / (3 + 3 * (1 - w))) & 1 ? c : K;
    }, 0, 3);
    pg.flush(1, 25);
    header(pg, p);
    return pg;
  },
  keys(pg, p) {
    pg.clear();
    const Ks = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"], cs = [R, G, Y, C];
    Ks.forEach((k, i) => {
      const x = 3 + (i % 3) * 26, y = 4 + Math.floor(i / 3) * 18, v = keyHit(k, p, 0.4), on = v > 0.25;
      pg.rect(x, y, 22, 15, on ? cs[Math.floor(i / 3)] : B);
      pg.big(k, x + 8, y + 3, 1, on ? K : W);
    });
    pg.flush(1, 25);
    header(pg, p);
    return pg;
  },
  digit(pg, p, o = {}) {
    pg.clear();
    const s = o.sing ? singAt(p) : null, k = o.sing ? (s ? { n: s.e[2], u: s.u, i: s.i } : null) : lastKey(p);
    if (!k) return header(pg, p), pg;
    const c = RB[k.i % 6], inv = o.inv && k.u < 1.2;
    if (inv) pg.rect(0, 3, 80, 72, c);
    pg.big(k.n, 22, 8, 6, inv ? K : c);
    pg.flush(1, 25);
    header(pg, p);
    return pg;
  },
  siren(pg, p) {
    pg.clear();
    const a = p * 0.55;
    pg.fill((x, y) => {
      const X = (x - 39.5) * ASP, Y0 = y - 58, an = Math.atan2(Y0, X) + a, q = fr((an / TAU) * 4);
      return Y0 < 0 && q < 0.42 ? (q < 0.06 || q > 0.36 ? M : R) : -1;
    }, 0, 3);
    pg.fill((x, y) => {
      const X = (x - 39.5) * ASP, Y0 = y - 58;
      return Math.hypot(X, Y0 * 0.85) < 17 && Y0 <= 0 ? (Math.abs(Math.sin(a * 2) * 13 - X) < 5 ? W : Y) : Math.abs(X) < 22 && Y0 > 0 && Y0 < 9 ? W : -1;
    }, 0, 30);
    pg.flush(1, 25);
    header(pg, p);
    return pg;
  },
  lips(pg, p, o = {}) {
    pg.clear();
    const v = clamp(level("say", p) * 1.3), cx = 39.5, cy = 38, op = 2 + v * 17, bg = o.bg ?? K;
    if (bg) pg.rect(0, 3, 80, 72, bg);
    const w = 33 - v * 5;
    pg.fill((x, y) => {
      const X = ((x - cx) * ASP) / w / 1.15, Y0 = y - cy;
      if (Math.abs(X) > 1) return -1;
      const c = Math.sqrt(1 - X * X), up = -(9 * (c ** 0.8) * (1 - 0.32 * Math.exp(-((X * 5) ** 2))) + op * 0.55 * c), lo = 12 * c ** 0.9 + op * 0.75 * c, iu = -op * 0.55 * c, il = op * 0.75 * c;
      if (Y0 < up || Y0 > lo) return -1;
      if (Y0 > iu && Y0 < il) return Y0 < iu + 4 && v > 0.12 ? (Math.abs(X) < 0.75 ? W : K) : Y0 > il - 5 * v ? M : K;
      return Y0 > lo - 7 && Y0 < lo - 4 && Math.abs(X - 0.12) < 0.24 ? W : R;
    }, 0, 6, 80, 72);
    pg.flush(1, 25);
    header(pg, p, "888");
    return pg;
  },
  clockface(pg, p) {
    pg.clear();
    const [h, m, s] = clock(p);
    pg.big(h, 1, 28, 2, Y, 1);
    pg.big(m, 28, 28, 2, Y, 1);
    pg.big(s, 55, 28, 2, W, 1);
    if (fr(p / 8) < 0.5) for (const x of [26, 53]) {
      pg.rect(x, 33, 1.6, 3, Y);
      pg.rect(x, 40, 1.6, 3, Y);
    }
    pg.flush(1, 25);
    header(pg, p);
    return pg;
  },
  stripes(pg, p, o = {}) {
    pg.clear();
    const s = Math.floor(p / 2);
    pg.fill((x, y) => RB[(Math.floor((x + (o.dir ?? 1) * s * 4 + y * 0.5) / 8) + 600) % 6], 0, 0);
    pg.flush(0, 25);
    return pg;
  },
  football(pg, p, a) {
    pg.clear();
    pg.rect(0, 3, 80, 12, G);
    pg.big("SPORT", 2, 5, 1, W, 1);
    const b = p / 4, u = fr(b / 2), kick = Math.floor(b / 2);
    pg.rect(0, 70, 80, 5, G);
    const x = lerp(10, 66, u), y = 66 - Math.sin(u * Math.PI) * 13;
    pg.flush(1, 25);
    const gs = Math.max(0, Math.floor((p - a) / 8));
    pg.text(6, 1, "LEAGUE OF WAITING", Y);
    [["HOLD UTD", 1 + (gs > 0 ? 1 : 0), "ENGAGED", 1], ["DIAL TONE", 0, "REDIAL", gs > 1 ? 1 : 0], ["CROSSED", 3, "LINES", 3], ["CALLER", 1, "WAITING", gs > 2 ? 34 : 4]].forEach(([h, i, w, j], n) => {
      const r = 8 + n * 3;
      pg.text(r, 1, h, W, K, { dh: 1 });
      pg.text(r, 14, String(i), Y, K, { dh: 1 });
      pg.text(r, 18, String(j), Y, K, { dh: 1 });
      pg.text(r, 22, w, C, K, { dh: 1 });
    });
    pg.text(21, 1, "Match abandoned: nobody answered", G);
    const run = [["Scorers: 1, 3, 4", W]];
    pg.text(22, 1, run[0][0], run[0][1]);
    header(pg, p, "302");
    return pg;
  },
  weather(pg, p) {
    pg.clear();
    pg.rect(0, 3, 80, 72, B);
    uk(pg, 28, 9, G);
    const o = orgAt(p), j = o && !o.off ? Math.exp(-o.u) * 2 : 0;
    [[18, 20], [34, 34], [27, 50], [42, 58]].forEach(([x, y], i) => {
      const jj = Math.round((o && o.i % 4 === i ? j : 0) * 1.5);
      pg.rect(x - 5, y - jj, 13, 7, K);
      pg.rect(x - 5, y - jj, 13, 2, R);
      pg.rect(x - 5, y + 1 - jj, 3, 2, R);
      pg.rect(x + 5, y + 1 - jj, 3, 2, R);
      pg.rect(x - 1, y + 3 - jj, 5, 4, R);
    });
    pg.flush(1, 25);
    pg.text(3, 24, "WEATHER", Y, B, { dh: 1 });
    ["Engaged in the", "north. Heavy", "ringing later.", "", "Lines freezing", "after midnight.", "", "MAX 134 BPM", "MIN hope"].forEach((s, i) => pg.text(7 + i, 24, s, i > 6 ? C : W, B));
    header(pg, p, "400");
    return pg;
  },
  holiday(pg, p) {
    pg.clear();
    pg.rect(0, 3, 80, 30, C);
    pg.fill((x, y) => (Math.hypot((x - 62) * ASP, y - 15) < 8 ? Y : -1), 0, 3, 80, 33);
    pg.rect(0, 28, 80, 5, B);
    const s = Math.sin((p / 8) * TAU) * 2;
    pg.fill((x, y) => {
      const tx = 17 + (33 - y) * 0.2;
      if (y > 14 && y < 33 && Math.abs(x - tx) < 1.6) return R;
      const dx = (x - 21 - s) * ASP, dy = y - 13;
      for (let i = 0; i < 6; i++) {
        const q = -0.3 + (i * TAU) / 10 + 2.85, l = Math.hypot(dx, dy);
        const an = Math.atan2(dy + (l * l) / -40, dx);
        if (l < 15 && l > 0.5 && Math.abs(Math.atan2(Math.sin(an - q), Math.cos(an - q))) < 0.17) return G;
      }
      return -1;
    }, 0, 3, 80, 33);
    pg.flush(1, 11);
    [["TENERIFE", "7 nts", "£134"], ["IBIZA", "14 nts", "£077"], ["MAGALUF", "7 nts", "£090"], ["MARGATE", "0 nts", "£001"]].forEach(([a, b, c], i) => {
      pg.text(12 + i * 2, 1, a, W);
      pg.text(12 + i * 2, 16, b, C);
      pg.text(12 + i * 2, 28, c, Y);
    });
    pg.text(21, 1, "Ring now. Then keep ringing.", M);
    pg.text(23, 1, "07700 900134", W, R);
    pg.text(23, 14, "LINES CLOSE AT MIDNIGHT", Y);
    header(pg, p, "220");
    return pg;
  },
  stars(pg, p) {
    pg.clear();
    pg.rect(0, 3, 80, 14, M);
    pg.big("STARS", 3, 5, 1, Y, 2);
    pg.fill((x, y) => (rnd(x, y) < 0.03 + 0.05 * hit("oh", p) ? W : -1), 44, 4, 78, 16);
    pg.flush(1, 6);
    const T = [["ARIES", "Someone will call. Not you."], ["LEO", "You are number one in the queue."], ["VIRGO", "Avoid tall, dark handsets."], ["LIBRA", "Balance the call. Hold it."], ["PISCES", "Something is terribly wrong."]], n = Math.floor(p / 8) % 5;
    T.forEach(([a, b], i) => {
      pg.text(7 + i * 3, 1, a, i === n ? K : Y, i === n ? Y : K);
      pg.text(8 + i * 3, 1, b, i === n ? W : C);
    });
    pg.text(23, 1, "Lucky number: 07700 900134", G);
    header(pg, p, "450");
    return pg;
  },
  quiz(pg, p, a) {
    pg.clear();
    pg.rect(0, 3, 80, 15, Y);
    pg.big("QUIZ", 2, 5, 1, R, 1);
    pg.flush(1, 6);
    pg.text(8, 1, "What comes after 07700?", W, K, { dh: 1 });
    const n = Math.floor((p - a) / 4) % 4, done = p - a > 22, A = ["An answer", "Midnight", "900134", "More holding"];
    A.forEach((s, i) => {
      const on = done ? i === 2 : i === n;
      pg.text(12 + i * 3, 1, "   ", W, [R, G, Y, C][i]);
      pg.text(12 + i * 3, 5, s.padEnd(on ? 34 : 0), on ? (i ? K : W) : W, on ? [R, G, Y, C][i] : K);
    });
    if (done) pg.text(24, 1, "Correct. Please hold for your prize.", W);
    else fast(pg, ["A", "B", "C", "D"]);
    header(pg, p, "570");
    return pg;
  },
  listings(pg, p) {
    pg.clear();
    pg.rect(0, 3, 80, 14, B);
    pg.big("TONIGHT", 2, 5, 1, C, 1);
    pg.flush(1, 6);
    const [h, m] = clock(p);
    [["23.56", "Please Hold", "Live from the queue."], ["23.57", "Please Hold", "The queue gets longer."], ["23.58", "Please Hold", "Repeat."], ["23.59", "Please Hold", "(S) Subtitles on 888"], ["00.00", "Line goes dead", "Followed by 1998."]].forEach(([t, a, b], i) => {
      const on = t.slice(3) === m;
      pg.text(7 + i * 3, 1, t, Y);
      pg.text(7 + i * 3, 8, a, on ? K : W, on ? C : K);
      pg.text(8 + i * 3, 8, b, G);
    });
    fast(pg, ["Hold", "Hold", "Hold", "Hold"]);
    header(pg, p, "606");
    return pg;
  },
  recipe(pg, p, a) {
    pg.clear();
    pg.rect(0, 3, 80, 14, R);
    pg.big("1998", 2, 5, 1, W, 1);
    pg.flush(1, 6);
    pg.text(7, 1, "RESOLUTIONS", Y, K, { dh: 1 });
    ["1  Call back", "2  Hang up first", "3  Learn the hold music", "4  Dance to it"].forEach((s, i) => p - a > i * 6 && pg.text(10 + i * 2, 1, s, i === 3 ? C : W));
    for (let i = 0; i < 80 * 21; i++) pg.sx[54 * PW + i] = K;
    if (p - a > 18) for (let i = 0; i < 6; i++) dance(pg, ["gun", "low", "wave", "step", "skank", "run"][i], p / 4, fit(i), 8 + i * 13, 74, 20, i % 2 ? -1 : 1);
    pg.flush(18, 25);
    header(pg, p, "640");
    return pg;
  },
  thanks(pg, p) {
    pg.clear();
    pg.big("THANK", 8, 12, 2, Y, 1);
    pg.big("YOU", 21, 36, 2, C, 1);
    pg.flush(1, 24);
    pg.center(20, "for your patience", W, K, { dh: 1 });
    header(pg, p);
    return pg;
  },
  bye(pg, p) {
    pg.clear();
    pg.flush(1, 25);
    pg.center(11, "Goodbye.", W, K, { dh: 1 });
    header(pg, p);
    return pg;
  },
  subs(pg, p) {
    pg.clear(CLEAR);
    pg.flush(0, 25);
    const s = sayAt(p);
    if (!s) return pg;
    const L = s.text.split("|"), col = s.mode === "raw" ? Y : s.mode === "phone" ? W : C, short = L.length === 1 && L[0].length < 5;
    const u = p - s.a;
    const words = s.text.replace("|", " | ").split(" ").filter(Boolean), nw = words.filter((w) => w !== "|").length, n = Math.ceil(clamp(u / (s.d * 0.8)) * nw + 0.35);
    let c = 0;
    const vis = [""];
    for (const w of words) {
      if (w === "|") vis.push("");
      else if (c++ < n) vis[vis.length - 1] += (vis[vis.length - 1] ? " " : "") + w;
    }
    vis.forEach((l, i) => {
      if (!l) return;
      const r = 21 - (L.length - 1 - i) * 2, f = Math.floor((COLS - L[i].length) / 2);
      pg.text(r, f - 1, ` ${l} `, col, K, { dh: 1 });
    });
    return pg;
  },
  noise(pg, p) {
    pg.clear();
    corrupt(pg, p, 1);
    return pg;
  },
};
export function corrupt(pg, p, amt, seed = 0) {
  const t = Math.floor(p * 1.5) + seed * 91;
  for (let i = 0; i < 1000; i++) {
    const row = Math.floor(i / 40), band = rnd(row, t) < amt ? 1 : 0;
    if (rnd(i, t + 7) < amt * (band ? 0.8 : 0.12)) {
      const k = i * 4, q = rnd(i, t + 3);
      pg.cells[k] = q < 0.6 ? 128 + Math.floor(rnd(i, t + 4) * 64) : 33 + Math.floor(rnd(i, t + 5) * 88);
      pg.cells[k + 1] = 1 + Math.floor(rnd(i, t + 6) * 7) | (q > 0.85 ? (1 + Math.floor(rnd(i, t + 8) * 6)) << 4 : 0);
      pg.cells[k + 2] = 0;
    }
  }
  return pg;
}
function handset(pg, cx, cy, j, c) {
  pg.fill((x, y) => {
    const X = (x - cx) * ASP, Y0 = y - cy;
    const arc = -Math.sqrt(Math.max(0, 1 - (X / 34) ** 2)) * 9 + 6;
    if (Math.abs(X) < 30 && Y0 > arc - 4 && Y0 < arc + 4) return c;
    if (Math.abs(Math.abs(X) - 24) < 8 && Y0 > -2 && Y0 < 9) return c;
    return -1;
  });
}
const UKM = ["......######......", ".....#######......", "....########......", "..#..######.......", ".##.#######.......", "..#.######........", "....#######.......", "....########......", "...#########......", "....#######.......", ".....######.......", "......######......", "......#######.....", ".##...########....", "####..########....", "####...########...", "###....########...", ".#.....#########..", ".......#########..", "......##########..", ".....###########..", "....#############.", "....##############", ".....#############", "......###########.", "....#############.", "...##############.", "..###..#########..", ".##......#.......#"];
const uk = (pg, x, y, c) => UKM.forEach((r, j) => [...r].forEach((q, i) => q === "#" && pg.rect(x - 14 + i * 1.7, y + j * 2.1, 2, 2.4, c)));
