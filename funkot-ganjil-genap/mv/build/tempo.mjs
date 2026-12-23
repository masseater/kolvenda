import fs from "fs";
globalThis.fetch=async p=>({json:async()=>JSON.parse(fs.readFileSync(p))});
const s=await import("../site/js/score.js");await s.load("/home/claude/work/mv/site/data.json");
const p=JSON.parse(fs.readFileSync("/home/claude/work/page/data.json"));
let e=0;p.beats.forEach((t,i)=>{if(i/4<164)e=Math.max(e,Math.abs(t-s.secOf(i/4)),Math.abs(s.barOf(t)-i/4))});
console.log("max err",e);console.log(s.lines.map(l=>l.words.map(w=>w.w+w.at.length).join(" ")).join("\n"));
