const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const [,,out,vw,vh,cols,...ps]=process.argv;const W=+vw,H=+vh,C=+cols;
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const N=+(process.env.N||1);const list=ps.flatMap(s=>{const m=s.match(/^([\d.]+)-([\d.]+)\/([\d.]+)$/);if(!m)return[+s];const r=[];for(let x=+m[1];x<+m[2];x+=+m[3])r.push(x);return r});
const res={},tm=[];const t0=Date.now();
await Promise.all([...Array(N)].map(async(_,k)=>{const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:1});p.on('pageerror',e=>console.log('ERR',e.message.slice(0,1500)));p.on('console',m=>{if(/error|warning/.test(m.type())&&!/GPU stall/.test(m.text()))console.log(m.text().slice(0,1500))});
await p.goto('http://127.0.0.1:8123/index.html');
await p.evaluate(async(e)=>{window.__m=await import('/js/main.js');__m.ctl.hold=true;Object.assign(__m.ctl,e);if(e.q)__m.S.q=e.q;__m.size();__m.prepare();document.getElementById('go').hidden=true},JSON.parse(process.env.E||'{}'));
for(let i=k;i<list.length;i+=N){try{const u=await p.evaluate((q)=>{const t=performance.now();__m.draw(Math.abs(q),q<0?3:null);const c=document.getElementById('v');const u=c.toDataURL('image/png');return [u.split(',')[1],performance.now()-t]},list[i]);res[i]=u[0];tm.push(Math.round(u[1]))}catch(e){console.log('ERR at',list[i],e.message.slice(0,900))}}
}));
console.log('ms',Math.max(...tm),'total',Date.now()-t0);
if(process.env.RAW)for(const i in res)fs.writeFileSync(process.env.RAW+'-'+list[i]+'.png',Buffer.from(res[i],'base64'));
const pg=await b.newPage({viewport:{width:C*Math.round(W*+(process.env.Z||.5))+C*4,height:100}});
await pg.setContent('<body style="margin:0;display:grid;gap:4px;background:#888;grid-template-columns:repeat('+C+',1fr)">'+list.map((q,i)=>'<div style="position:relative"><img style="width:100%;display:block" src="data:image/png;base64,'+res[i]+'"><b style="position:absolute;left:0;top:0;background:#000;color:#fff;font:12px monospace">'+q+'</b></div>').join(''));
await pg.waitForTimeout(200);await pg.screenshot({path:out,fullPage:true});await b.close()})()
