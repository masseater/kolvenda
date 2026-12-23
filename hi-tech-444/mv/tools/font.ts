import subsetFont from "subset-font";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const at = (p: string) => fileURLToPath(new URL(p, import.meta.url)), text = [at("../site/index.html"), ...readdirSync(at("../src")).map((f) => at(`../src/${f}`))].map((f) => readFileSync(f, "utf8")).join("");
const chars = [...new Set(text.match(/[\u3000-\u30ff\u4e00-\u9fff\uff00-\uffef]/gu) || [])].join("");
const buf = await subsetFont(readFileSync(process.argv[2]), `${chars}0123456789#*:/.,% ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`, { targetFormat: "woff2" });
writeFileSync(at("../site/fonts/dela.woff2"), buf);
console.log(chars.length, buf.length);
