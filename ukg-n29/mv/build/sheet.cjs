const {chromium}=require('playwright');const http=require('http'),fs=require('fs');
(async()=>{const [,,dir,out,w,cols,...ps]=process.argv;const W=+w;
const list=ps.flatMap(s=>{const m=s.match(/^([\d.]+)-([\d.]+)\/([\d.]+)$/);if(!m)return[+s];const r=[];for(let x=+m[1];x<+m[2]-1e-6;x+=+m[3])r.push(+x.toFixed(4));return r});
const s=http.createServer((q,r)=>{const f=dir+q.url.split('?')[0];if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':{html:'text/html',js:'text/javascript',json:'application/json'}[f.split('.').pop()]||'application/octet-stream'});r.end(fs.readFileSync(f))}).listen(0);
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const N=Math.min(4,list.length),res=[];
await Promise.all([...Array(N)].map(async(_,k)=>{const p=await b.newPage({viewport:{width:W,height:W*9/16}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()=='error')console.log(m.text().slice(0,200))});
await p.goto(`http://localhost:${s.address().port}/sheet.html?w=${W}`);await p.waitForFunction('window.ready',{timeout:15000});
for(let i=k;i<list.length;i+=N){try{res[i]=await p.evaluate(q=>go(q*BAR),list[i])}catch(e){console.log('ERR at',list[i],e.message.slice(0,300))}}}));
const C=+cols,pg=await b.newPage({viewport:{width:C*W+C*4,height:100}});
await pg.setContent('<body style="margin:0;display:grid;gap:4px;background:#888;grid-template-columns:repeat('+C+','+W+'px)">'+list.map((q,i)=>'<div style="position:relative"><img style="width:100%;display:block" src="'+res[i]+'"><b style="position:absolute;left:0;top:0;background:#000;color:#fff;font:13px monospace;padding:1px 4px">'+q+'</b></div>').join(''));
await pg.waitForTimeout(300);await pg.screenshot({path:out,fullPage:true});await b.close();s.close()})()
