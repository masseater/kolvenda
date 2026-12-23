import http from "node:http";
import { readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const tools = fileURLToPath(new URL(".", import.meta.url)), site = join(tools, "../site");
const TYPES: Record<string, string> = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".json": "application/json", ".mp3": "audio/mpeg", ".woff2": "font/woff2" };
http.createServer((q, s) => {
  const u = decodeURIComponent(q.url!.split("?")[0]), f = [site, tools].map((d) => join(d, u === "/" ? "index.html" : u)).find((x) => statSync(x, { throwIfNoEntry: false })?.isFile());
  if (!f) return s.writeHead(404).end();
  s.writeHead(200, { "content-type": TYPES[extname(f)] || "application/octet-stream", "cache-control": "no-store" }).end(readFileSync(f));
}).listen(8471, "127.0.0.1", () => console.log("http://127.0.0.1:8471/"));
