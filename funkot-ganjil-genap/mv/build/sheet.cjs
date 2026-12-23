const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,out,vw,vh,cols,...ps]=process.argv;const W=+vw,H=+vh,C=+cols;
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const N=Math.min(4,ps.length);const list=ps.flatMap(s=>{const m=s.match(/^([\d.]+)-([\d.]+)\/([\d.]+)$/);if(!m)return[s];const r=[];for(let x=+m[1];x<+m[2]-1e-6;x+=+m[3])r.push(String(Math.round(x*1000)/1000));return r});
const res={},T0=Date.now();
await Promise.all([...Array(N)].map(async(_,k)=>{const p=await b.newPage({viewport:{width:W,height:H}});p.on('pageerror',e=>console.log('PE',e.message.slice(0,400)));p.on('console',m=>{if(!/GPU stall|swiftshader|Automatic fallback/i.test(m.text()))console.log(m.text().slice(0,900))});
await p.goto(`http://127.0.0.1:8137/test.html?w=${W}&h=${H}&s=${process.env.S||0}&res=${process.env.R||.5}`);await p.waitForFunction(()=>/ready|fail/.test(document.title),{timeout:90000});
for(let i=k;i<list.length;i+=N){try{res[i]=await p.evaluate(q=>{const m=window.__m;m.draw(q[0]==='s'?+q.slice(1):m.score.secOf(+q));return document.getElementById('c').toDataURL('image/jpeg',.88)},list[i])}catch(e){console.log('ERR at',list[i],e.message.slice(0,500))}}
}));
const z=+(process.env.Z||.5);const pg=await b.newPage({viewport:{width:Math.round(C*(W*z+4)),height:100}});
await pg.setContent('<body style="margin:0;display:grid;gap:4px;background:#888;grid-template-columns:repeat('+C+',1fr)">'+list.map((q,i)=>'<div style="position:relative"><img style="width:100%;display:block" src="'+res[i]+'"><b style="position:absolute;left:0;top:0;background:#000;color:#fff;font:12px monospace">'+q+'</b></div>').join(''));
await pg.waitForTimeout(200);await pg.screenshot({path:out,fullPage:true});await b.close();console.log('sec',(Date.now()-T0)/1000)})()
