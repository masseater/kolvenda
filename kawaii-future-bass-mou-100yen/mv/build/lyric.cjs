const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const N=4,out=[];await Promise.all([...Array(N)].map(async(_,k)=>{const p=await b.newPage({viewport:{width:64,height:36}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://127.0.0.1:8123/b/dev.html');await p.waitForFunction(()=>window.done,{timeout:60000});
out.push(...await p.evaluate(async([k,N])=>{const {D}=await import('/js/core.js');const {chars4}=await import('/js/text.js');const bad=[];const w=dir.w;
const seen=()=>w.ov.n+(w.letters.g.visible?w.letters.g.count/6:0);let n=0;
D.lines.forEach((l,i)=>{if(i%N!==k)return;const cs=chars4(l);cs.forEach((c,j)=>{n++;if(j%2&&j!==cs.length-1)return;const exp=cs.filter(x=>x.t<=c.t+.55).length;dir.invalidate();dir.draw(c.t+.55);const s=seen();dir.invalidate();if(s<exp)bad.push(`${l.b} ${c.c} at ${(c.t/16).toFixed(2)} shows ${s} of ${exp}`)})});
return [`lines ${k}: glyphs ${n}`,...bad]},[k,N]))}));console.log(out.join('\n'));await b.close()})()
