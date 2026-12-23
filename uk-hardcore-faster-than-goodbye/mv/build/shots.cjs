const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,page,out,vw,vh,cols,file]=process.argv;const list=JSON.parse(fs.readFileSync(file));const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const seen=new Set();const log=x=>{if(!seen.has(x)){seen.add(x);console.log(x)}};const res=[];const N=Math.min(4,list.length);
await Promise.all([...Array(N)].map(async(_,k)=>{const p=await b.newPage({viewport:{width:+vw,height:+vh}});p.on('pageerror',e=>console.log('ERR',e.message.slice(0,600)));p.on('console',m=>{if(/error|warn/.test(m.type())&&!/GPU stall|swiftshader/i.test(m.text()))log(m.text().slice(0,900))});
await p.goto('http://127.0.0.1:8124/'+page);await p.waitForFunction('window.ready',null,{timeout:60000}).catch(()=>console.log('no ready'));
for(let i=k;i<list.length;i+=N){try{await p.evaluate(o=>window.shot(o),list[i]);res[i]=(await p.screenshot()).toString('base64')}catch(e){console.log('ERR',i,e.message.slice(0,300))}}}));
const C=+cols,z=+(process.env.Z||1);const pg=await b.newPage({viewport:{width:C*Math.round(vw*z)+C*4,height:100}});
await pg.setContent('<body style="margin:0;display:grid;gap:4px;background:#888;grid-template-columns:repeat('+C+',1fr)">'+res.map((r,i)=>'<div style="position:relative"><img style="width:100%;display:block" src="data:image/png;base64,'+r+'"><b style="position:absolute;left:0;top:0;background:#000;color:#fff;font:12px monospace">'+(list[i].n||i)+'</b></div>').join(''));
await pg.waitForTimeout(200);await pg.screenshot({path:out,fullPage:true});await b.close()})()
