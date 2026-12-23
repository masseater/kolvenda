const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const [,,out,vw,vh,cols,...ps]=process.argv;const W=+vw,H=+vh,C=+cols;
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const N=4;const list=ps.flatMap(s=>{const m=s.match(/^([\d.]+)-([\d.]+)\/([\d.]+)$/);if(!m)return[+s];const r=[];for(let x=+m[1];x<+m[2];x+=+m[3])r.push(x);return r});
const res={};
await Promise.all([...Array(N)].map(async(_,k)=>{const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:1});p.on('pageerror',e=>console.log('ERR',e.message.slice(0,300)));p.on('console',m=>{if(/error|warning/.test(m.type())&&!/GPU stall/.test(m.text()))console.log(m.text().slice(0,300))});
await p.goto('http://127.0.0.1:8123/index.html');await p.waitForTimeout(300);
await p.evaluate(async()=>{window.__m=await import('/js/main.js');__m.ctl.hold=true;document.getElementById('go').hidden=true});
for(let i=k;i<list.length;i+=N){try{await p.evaluate(([q,g])=>{__m.S.gone=!!g;__m.draw(q,q>=0)},[list[i],+(process.env.G||0)]);res[i]=(await p.screenshot()).toString('base64')}catch(e){console.log('ERR at',list[i],e.message.slice(0,300))}}
}));
const pg=await b.newPage({viewport:{width:C*Math.round(W*+(process.env.Z||.5))+C*4,height:100}});
await pg.setContent('<body style="margin:0;display:grid;gap:4px;background:#888;grid-template-columns:repeat('+C+',1fr)">'+list.map((q,i)=>'<div style="position:relative"><img style="width:100%;display:block" src="data:image/png;base64,'+res[i]+'"><b style="position:absolute;left:0;top:0;background:#000;color:#fff;font:12px monospace">'+q+'</b></div>').join(''));
await pg.waitForTimeout(200);await pg.screenshot({path:out,fullPage:true});await b.close()})()
