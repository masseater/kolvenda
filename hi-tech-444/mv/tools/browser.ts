import { chromium, type Page } from "playwright";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const BASE = "http://127.0.0.1:8471/";
export const SHOTS = fileURLToPath(new URL("shots/", import.meta.url));
mkdirSync(SHOTS, { recursive: true });
export const open = (...more: string[]) => chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", ...more] });
export async function lab(p: Page, w: number, h: number) {
  p.on("pageerror", (e) => console.log("ERR", e.stack?.slice(0, 400)));
  await p.goto(`${BASE}lab.html?w=${w}&h=${h}`);
  await p.waitForFunction(() => "ready" in window, null, { timeout: 60000 });
}
export const shot = (p: Page, bar: number) => p.evaluate((b) => (window as unknown as { shot: (b: number) => void }).shot(b), bar);
