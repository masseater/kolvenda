const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8123/index.html');await p.waitForTimeout(300);
const r=await p.evaluate(async()=>{const m=await import('/js/main.js');const {scene}=await import('/js/scenes.js');m.ctl.hold=true;
const k=document.createElement('canvas');k.width=1280;k.height=720;const c=k.getContext('2d',{willReadFrequently:false});const out=[];const S={W:1920,H:1080,P:false,look:[0,0],hot:[]};
for(let q=1;q<2176;q+=8){S.fx={q:[0,0,0,0],a:'#fff'};S.hot=[];const t=performance.now();for(let i=0;i<4;i++){c.setTransform(.6667,0,0,.6667,0,0);c.clearRect(0,0,1920,1080);scene(c,q+i*.3,S,true)}out.push([q,+((performance.now()-t)/4).toFixed(2)])}
return out});
r.sort((a,b)=>b[1]-a[1]);console.log('max',JSON.stringify(r.slice(0,14)),'median',r[r.length>>1][1]);await b.close()})()
