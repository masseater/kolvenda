import { stripTypeScriptTypes } from "node:module";
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";

mkdirSync("site/js", { recursive: true });
for (const f of readdirSync("src").filter((x) => x.endsWith(".ts"))) {
  const js = stripTypeScriptTypes(readFileSync(`src/${f}`, "utf8"), { mode: "strip" });
  writeFileSync(`site/js/${f.replace(".ts", ".js")}`, js.replace(/(from\s+"\.\/[\w-]+)\.ts"/g, '$1.js"').replace(/[ \t]+$/gm, ""));
}
