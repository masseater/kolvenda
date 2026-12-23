const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:64,height:36}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8124/index.html');
const r=await p.evaluate(async()=>{const {ctl}=await import('/js/main.js');for(let i=0;i<250&&!ctl.ready;i++)await new Promise(r=>setTimeout(r,100));ctl.hold=true;const {tOf}=await import('/js/time.js');const v=ctl.view,gl=v.E.gl;v.E.size(64,36);
let calls=0,verts=0;const o=gl.drawArraysInstanced.bind(gl);gl.drawArraysInstanced=(m,a,n,c)=>{calls++;verts+=n*c};const R=[];
for(const b of [2,12,20,34,38,42,47,54,60,66,70,78,86,90,94,97,102,106,110,114,116,118,121,124]){calls=0;verts=0;v.draw(tOf(b),{sub:1});const c=calls,q=verts;const s=performance.now();for(let i=0;i<4;i++)v.draw(tOf(b)+i*.016,{sub:8});R.push([b,c,Math.round(q/1e3)+'k',((performance.now()-s)/4).toFixed(1)+'ms/8sub'].join(' '))}
return R.join('\n')});console.log(r);await b.close()})();
