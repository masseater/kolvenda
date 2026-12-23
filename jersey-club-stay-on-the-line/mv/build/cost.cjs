const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:320,height:180}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8123/b/view.html');await p.waitForFunction('window.ready',{timeout:25000});
console.log(JSON.stringify(await p.evaluate(async()=>{const pts=[];for(let b=.5;b<97;b+=3.1)pts.push(b);const R=show.F.R,gl=R.getContext();const real={};for(const k of ['drawElementsInstanced','drawElements','drawArrays','drawArraysInstanced']){real[k]=gl[k].bind(gl)}
show.size(64,36);for(const b of pts){show.render(b*16);await new Promise(r=>setTimeout(r,0))}
let tri=0;for(const k in real)gl[k]=(...a)=>{tri+=(k.includes('Elements')?a[1]:a[2])/3*(k.endsWith('Instanced')?a[a.length-1]:1)};
const o=[];for(const b of pts){tri=0;show.render(b*16);const T=tri;const t=performance.now();for(let i=0;i<10;i++)show.render(b*16+i*.05);o.push([+b.toFixed(1),+((performance.now()-t)/10).toFixed(2),Math.round(T/1000)])}
const ms=o.map(x=>x[1]).sort((a,b)=>a-b),tr=o.map(x=>x[2]).sort((a,b)=>a-b);return {median:ms[ms.length>>1],max:ms.at(-1),triK:[tr[tr.length>>1],tr.at(-1)],worst:o.sort((a,b)=>b[1]-a[1]).slice(0,4)}})));await b.close()})()
