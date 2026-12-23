const {chromium}=require('playwright');
(async()=>{const [,,out,wh,cols,...ps]=process.argv;const [w,h]=wh.split('x').map(Number),C=+cols;
const list=ps.flatMap(s=>{const m=s.match(/^([\d.]+)-([\d.]+)\/([\d.]+)$/);if(!m)return[+s];const r=[];for(let x=+m[1];x<+m[2]-1e-6;x+=+m[3])r.push(+x.toFixed(4));return r});
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const N=Math.min(3,list.length),res={};
await Promise.all([...Array(N)].map(async(_,k)=>{const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('ERR',e.message.slice(0,900)));p.on('console',m=>{if(!/GPU stall/.test(m.text()))console.log(m.text().slice(0,400))});
await p.goto('http://127.0.0.1:8123/dev.html');await p.waitForFunction('window.ready',null,{timeout:60000});
for(let i=k;i<list.length;i+=N){try{await p.evaluate(q=>window.go(q),list[i]);res[i]=(await p.screenshot({type:'jpeg',quality:88})).toString('base64')}catch(e){console.log('ERR at',list[i],e.message.slice(0,500))}}}));
const z=+(process.env.Z||1);const pg=await b.newPage({viewport:{width:C*Math.round(w*z)+(C-1)*4,height:100}});
await pg.setContent('<body style="margin:0;display:grid;gap:4px;background:#888;grid-template-columns:repeat('+C+',1fr)">'+list.map((q,i)=>'<div style="position:relative"><img style="width:100%;display:block" src="data:image/jpeg;base64,'+res[i]+'"><b style="position:absolute;left:0;top:0;background:#000;color:#fff;font:12px monospace">'+q+'</b></div>').join(''));
await pg.waitForTimeout(200);await pg.screenshot({path:out,fullPage:true});await b.close()})()
