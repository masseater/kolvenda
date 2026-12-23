const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:270}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{window.C={d:0,t:0,u:0};const P=WebGL2RenderingContext.prototype;for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const f=P[k];P[k]=function(...a){C.d++;C.t+=(k.includes('Elements')?a[1]:a[2])/3*(k.includes('Instanced')?a[a.length-1]:1);return f.apply(this,a)}}for(const k of ['texImage2D','texSubImage2D']){const f=P[k];P[k]=function(...a){if(a.some(x=>x instanceof HTMLCanvasElement))C.u++;return f.apply(this,a)}}});
await p.goto('http://127.0.0.1:8123/index.html');await p.waitForFunction(()=>document.getElementById('go').textContent==='再生',null,{timeout:60000});
const r=await p.evaluate(async()=>{const m=await import('/js/main.js');m.ctl.hold=true;const B=4/2.2,out=[],gl=document.getElementById('v').getContext('webgl2');const px=new Uint8Array(4);
for(let q=0.5;q<121;q+=1.5){m.draw(q*B);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);C.d=C.t=C.u=0;const t=performance.now();for(let i=1;i<4;i++)m.draw(q*B+i/60);const c=(performance.now()-t)/3;gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);out.push([q,+c.toFixed(1),Math.round(C.d/3),Math.round(C.t/3),+(C.u/3).toFixed(1)])}return out});
const top=(i)=>[...r].sort((a,b)=>b[i]-a[i]).slice(0,5).map(x=>x[0]+':'+x[i]).join(' ');const med=(i)=>[...r].map(x=>x[i]).sort((a,b)=>a-b)[r.length>>1];
console.log('PERF js ms median',med(1),'max',top(1),'| draws',med(2),top(2),'| tris',med(3),top(3),'| canvas uploads',med(4),top(4));await b.close()})()
