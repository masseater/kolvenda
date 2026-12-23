const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,out,W,H,C,...ps]=process.argv;const list=ps.flatMap(s=>{let m=s.match(/^([\d.]+)-([\d.]+)\/([\d.]+)$/);if(m){const r=[];for(let x=+m[1];x<+m[2]-1e-6;x+=+m[3])r.push(x);return r}m=s.match(/^(\d+)\.(\d+(?:\.5)?)$/);return[+m[1]+(+m[2])/16]});
const N=Math.min(+(process.env.N||4),list.length);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const res=[],ms=[];const errs=new Set();
let next=0;
await Promise.all([...Array(N)].map(async(_,k)=>{const p=await b.newPage({viewport:{width:+W,height:+H}});p.on('pageerror',e=>{errs.add('ERR '+(e.stack||e.message).slice(0,900));p.evaluate(()=>window.done=window.done||'error').catch(()=>0)});p.on('console',m=>{if(/error|warn/.test(m.type())&&!/GPU stall/.test(m.text()))errs.add(m.text().slice(0,1200))});
await p.goto('http://127.0.0.1:8123/b/dev.html');await p.waitForFunction(()=>window.done,{timeout:90000});if(await p.evaluate(()=>window.done)==='error')return;
while(next<list.length){const i=next++;try{const [u,t]=await p.evaluate(q=>grab(q),list[i]*16);res[i]=u;ms[i]=t}catch(e){errs.add('AT '+list[i]+' '+e.message.slice(0,600))}}}));
for(const e of errs)console.log(e);
const z=+(process.env.Z||1),w=Math.round(W*z);const pg=await b.newPage({viewport:{width:C*(w+4),height:100}});
await pg.setContent('<body style="margin:0;display:grid;gap:4px;background:#888;grid-template-columns:repeat('+C+',1fr)">'+list.map((q,i)=>'<div style="position:relative"><img style="width:100%;display:block" src="'+(res[i]||'')+'"><b style="position:absolute;left:0;top:0;background:#000;color:#fff;font:11px monospace">'+Math.floor(q+1e-6)+'.'+(Math.round((q-Math.floor(q+1e-6))*32)/2)+'</b></div>').join(''));
await pg.waitForTimeout(200);await pg.screenshot({path:out,fullPage:true,type:'jpeg',quality:88});console.log('ms',ms.join(' '));await b.close()})()
