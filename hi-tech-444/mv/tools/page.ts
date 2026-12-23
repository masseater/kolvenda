import type { BrowserContextOptions, Page } from "playwright";
import { BASE, SHOTS, open } from "./browser.ts";

const br = await open("--autoplay-policy=no-user-gesture-required"), fails: string[] = [];
const check = (name: string, ok: boolean, seen: unknown) => {
  console.log(ok ? "ok  " : "FAIL", name, seen);
  if (!ok) fails.push(name);
};
async function visit(name: string, opt: BrowserContextOptions, act?: (p: Page) => Promise<void>) {
  const c = await br.newContext(opt), p = await c.newPage(), errs: string[] = [];
  p.on("pageerror", (e) => errs.push(e.message));
  p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  p.on("requestfailed", (r) => errs.push(`fail ${r.url()}`));
  await p.goto(BASE);
  await p.waitForFunction(() => document.querySelector("#line i"), null, { timeout: 60000 });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${SHOTS}p-${name}-idle.png` });
  await act?.(p);
  check(`${name}: no errors`, !errs.length, errs);
  await c.close();
}
const state = (p: Page) => p.evaluate(async () => {
  const at = "./js/main.js", { pl } = await import(at);
  return { playing: pl.playing as boolean, t: +pl.time().toFixed(2), gap: Math.abs(pl.time() - pl.debug().heard) };
});
const begun = (p: Page) => p.waitForFunction(() => document.getElementById("go")!.hidden, null, { timeout: 30000 });

await Promise.all([
  visit("land", { viewport: { width: 960, height: 540 } }, async (p) => {
    await p.click("#go");
    await begun(p);
    await p.waitForTimeout(1500);
    const a = await state(p);
    check("plays, picture follows sound", a.playing && a.t > 0.5 && a.gap < 0.1, a);
    for (const f of [0.35, 0.8, 0.02]) {
      await p.mouse.move(300, 200);
      await p.mouse.move(310, 210);
      await p.waitForTimeout(700);
      const b = (await p.locator("#line").boundingBox())!;
      await p.mouse.click(b.x + b.width * f, b.y + b.height / 2);
      await p.waitForTimeout(200);
      const s = await state(p);
      check(`seek ${f}`, Math.abs(s.t - f * 234.56) < 2.5, s.t);
    }
    await p.screenshot({ path: `${SHOTS}p-land-bar.png` });
    await p.keyboard.press(" ");
    const q = await state(p);
    await p.waitForTimeout(500);
    check("space pauses", !q.playing && (await state(p)).t === q.t, q);
    await p.keyboard.press("ArrowRight");
    check("arrow moves 5 s", Math.abs((await state(p)).t - q.t - 5) < 0.05, (await state(p)).t);
    await p.keyboard.press("m");
    check("m mutes", (await p.textContent("#mu")) === "音を出す", await p.textContent("#mu"));
    await p.evaluate(async () => {
      const at = "./js/main.js";
      (await import(at)).pl.seek(233.2);
    });
    await p.keyboard.press(" ");
    await p.waitForFunction(() => !document.getElementById("go")!.hidden, null, { timeout: 20000 });
    await p.waitForTimeout(700);
    await p.screenshot({ path: `${SHOTS}p-land-end.png` });
    check("ends", (await p.textContent("#go")) === "かけ直す", await state(p));
    await p.click("#go");
    await p.waitForTimeout(900);
    const r = await state(p);
    check("plays again", r.playing && r.t < 5, r);
  }),
  visit("phone", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }, async (p) => {
    await p.tap("#go");
    await begun(p);
    await p.waitForTimeout(900);
    await p.touchscreen.tap(200, 300);
    await p.waitForTimeout(700);
    const b = (await p.locator("#line").boundingBox())!;
    await p.touchscreen.tap(b.x + b.width * 0.5, b.y + b.height / 2);
    await p.waitForTimeout(400);
    const s = await state(p);
    check("phone: tap on the bar seeks", Math.abs(s.t - 117.28) < 3, s.t);
    await p.screenshot({ path: `${SHOTS}p-phone-bar.png` });
    const o = await p.evaluate(() => ({ width: document.documentElement.scrollWidth, buttons: [...document.querySelectorAll("#bar button:not([hidden])")].map((e) => e.getBoundingClientRect()).map((r) => [Math.round(r.width), Math.round(r.height), Math.round(r.right)]) }));
    check("phone: fits, buttons 44px", o.width === 390 && o.buttons.every(([w, h, r]) => w >= 44 && h >= 44 && r <= 390), JSON.stringify(o));
  }),
  visit("mid", { viewport: { width: 700, height: 900 } }),
  visit("calm", { viewport: { width: 960, height: 540 }, reducedMotion: "reduce" }),
]);
await br.close();
process.exitCode = fails.length ? 1 : 0;
