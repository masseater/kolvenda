const http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "../site"), type = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".mp3": "audio/mpeg", ".woff2": "font/woff2" };
module.exports = (port) => new Promise((ok) => {
  const s = http.createServer((q, r) => {
    const u = decodeURIComponent(q.url.split("?")[0]), f = path.join(u.startsWith("/build/") ? path.join(root, "..") : root, u === "/" ? "index.html" : u);
    fs.readFile(f, (e, d) => (e ? r.writeHead(404).end() : r.writeHead(200, { "content-type": type[path.extname(f)] || "application/octet-stream", "cache-control": "no-store", "content-length": d.length }).end(d)));
  });
  s.listen(port, "127.0.0.1", () => ok(s));
});
