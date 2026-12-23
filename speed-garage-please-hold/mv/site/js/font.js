const ROM = {
  A: "4ahhvhh", B: "uhhuhhu", C: "ehggghe", D: "uhhhhhu", E: "vgguggv", F: "vgguggg", G: "ehggjhf", H: "hhhvhhh", I: "e44444e", J: "11111he", K: "hikokih", L: "ggggggv", M: "hrllhhh", N: "hhpljhh",
  O: "ehhhhhe", P: "uhhuggg", Q: "ehhhlid", R: "uhhukih", S: "ehge1he", T: "v444444", U: "hhhhhhe", V: "hhhaa44", W: "hhhllla", X: "hha4ahh", Y: "hha4444", Z: "v1248gv",
  0: "4ahhha4", 1: "4c4444e", 2: "eh168gv", 3: "v1261he", 4: "26aiv22", 5: "vgu11he", 6: "68guhhe", 7: "v124888", 8: "ehhehhe", 9: "ehhf12c",
  a: "00e1fhf", b: "gguhhhu", c: "00fgggf", d: "11fhhhf", e: "00ehvge", f: "244e444", g: "00fhhhf1e", h: "gguhhhh", i: "40c444e", j: "404444448", k: "889aca9", l: "c44444e", m: "00qllll", n: "00uhhhh",
  o: "00ehhhe", p: "00uhhhugg", q: "00fhhhf11", r: "00bc888", s: "00fge1u", t: "44e4442", u: "00hhhhf", v: "00hhaa4", w: "00hhlla", x: "00ha4ah", y: "00hhhhf1e", z: "00v248v",
  ".": "0000004", ",": "00000448", ":": "0040040", ";": "00400448", "!": "4444404", "?": "eh24404", "-": "000e000", "/": "01248g0", "'": "4440000", '"': "aaa0000", "(": "2488842", ")": "8422248",
  "£": "698s88v", "&": "8kk8lid", "%": "op248j3", "+": "044v440", "*": "4le4el4", "=": "00v0v00", "#": "aavavaa", ">": "8421248", "<": "248g842", "^": "04el444", "@": "ehnlnge", "|": "4444444", "~": "042v240",
};
const HB = { F: 63, X: 51, L: 48, R: 3, M: 12, T: 30, U: 62, Y: 31, D: 60, K: 54, Z: 6, V: 24, N: 59, J: 55, W: 15, ".": 0, C: 14 };
const HEAVY = {
  A: "TFXXFFXXX", B: "UFXUUXXFU", C: "TFXLLLXFT", D: "UFXXXXXFU", E: "FFLUULLFF", F: "FFLUULLLL", G: "TFLLJXXFT", H: "XXXFFXXXX", I: "FFMMMMMFF", J: "RRRRRRXFT", K: "XXKDDKXXX", L: "LLLLLLLFF", M: "XFFFXXXXX",
  N: "XXNNFJJXX", O: "TFXXXXXFT", P: "UFXXFULLL", Q: "TFXXXXNFY", R: "UFXXUUKXX", S: "YFLUYRRFU", T: "FFMMMMMMM", U: "XXXXXXXFT", V: "XXXXXXTTM", W: "XXXXXFFFX", X: "XXTTMTTXX", Y: "XXXTTMMMM", Z: "FFRZMVLFF",
  0: "TFXXXXXFT", 1: "MDMMMMMFF", 2: "TFXRZMVFF", 3: "TFXRWRXFT", 4: "XXXXFFRRR", 5: "FFLUFRXFT", 6: "TFLUFXXFT", 7: "FFRRZZMMM", 8: "TFXTTXXFT", 9: "TFXXFYRFT",
  "!": "MMMMMM.MM", "?": "TFXRZM.MM", "-": "...FF....", ".": ".......MM", ":": "..MM.MM..", " ": ".........", "/": "RRZZMVVLL", "+": "..MFFM...", "*": ".XTFTX...", "#": ".XFXFX...", "'": "MM.......",
};
const smoothBits = (w, h, on) => {
  const o = new Uint8Array(w * 2 * h * 2);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      for (let q = 0; q < 4; q++) {
        const dx = q & 1 ? 1 : -1, dy = q & 2 ? 1 : -1;
        const v = on(x, y) || (on(x + dx, y) && on(x, y + dy) && !on(x + dx, y + dy));
        o[(y * 2 + (q >> 1)) * w * 2 + x * 2 + (q & 1)] = v ? 1 : 0;
      }
  return o;
};
export const GW = 12, GH = 20;
export function atlas() {
  const o = new Uint8Array(GW * 16 * GH * 16);
  for (const [k, s] of Object.entries(ROM)) {
    const c = k === "£" ? 35 + 128 : k.charCodeAt(0), rows = [...s].map((q) => parseInt(q, 32));
    const g = smoothBits(6, 10, (x, y) => x > 0 && x < 6 && y > 0 && ((rows[y - 1] || 0) >> (5 - x)) & 1);
    const ox = (c % 16) * GW, oy = (c >> 4) * GH;
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) o[(oy + y) * GW * 16 + ox + x] = g[y * GW + x] * 255;
  }
  return { w: GW * 16, h: GH * 16, data: o };
}
const cache = new Map();
export function heavy(ch, scale) {
  const key = ch + scale;
  if (cache.has(key)) return cache.get(key);
  const rows = [...(HEAVY[ch] || HEAVY["?"])].map((q) => HB[q]);
  let w = 6, h = 9, bits = new Uint8Array(54);
  for (let y = 0; y < 9; y++) for (let x = 0; x < 6; x++) bits[y * 6 + x] = (rows[y] >> (5 - x)) & 1;
  if (scale % 2 === 0) {
    const b = bits;
    bits = smoothBits(6, 9, (x, y) => x >= 0 && x < 6 && y >= 0 && y < 9 && b[y * 6 + x]);
    w = 12;
    h = 18;
    scale /= 2;
  }
  const o = new Uint8Array(w * scale * h * scale);
  for (let y = 0; y < h * scale; y++) for (let x = 0; x < w * scale; x++) o[y * w * scale + x] = bits[Math.floor(y / scale) * w + Math.floor(x / scale)];
  const r = { w: w * scale, h: h * scale, bits: o };
  cache.set(key, r);
  return r;
}
