const {chromium}=require('playwright');const http=require('http'),fs=require('fs');
(async()=>{const [,,dir,out]=process.argv;
const s=http.createServer((q,r)=>{const u=q.url.split('?')[0],f=dir+(u==='/'?'/index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}const b=fs.readFileSync(f);r.writeHead(200,{'content-length':b.length,'content-type':{html:'text/html',js:'text/javascript',json:'application/json',mp3:'audio/mpeg',woff2:'font/woff2'}[f.split('.').pop()]||'application/octet-stream'});r.end(b)}).listen(0);
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const [n,w,h] of [['d',1200,760],['m',375,700]]){const p=await b.newPage({viewport:{width:w,height:h},hasTouch:n==='m'});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(/error/.test(m.type()))console.log(m.text().slice(0,200))});
await p.goto(`http://localhost:${s.address().port}/`);await p.waitForFunction('window.mv');await p.waitForTimeout(500);await p.screenshot({path:`${out}_${n}0.png`});
await p.click('#go');await p.waitForFunction('mv.pl.playing',{timeout:30000});await p.waitForTimeout(1500);
console.log(n,await p.evaluate(()=>[mv.pl.time(),mv.pl.raw(),mv.pl.buffer.duration,mv.q,mv.src.width,document.documentElement.scrollWidth]));
await p.evaluate(()=>mv.seek(64.8*1.79104));await p.mouse.move(200,200);await p.waitForTimeout(700);await p.screenshot({path:`${out}_${n}1.png`});
await p.click('#pp');await p.waitForTimeout(200);const a=await p.evaluate(()=>mv.pl.time());await p.waitForTimeout(400);console.log('pause',a===await p.evaluate(()=>mv.pl.time()));
await p.click('#pp');await p.waitForTimeout(200);await p.evaluate(()=>mv.seek(198.9));await p.waitForTimeout(3000);await p.screenshot({path:`${out}_${n}2.png`});console.log('end',await p.evaluate(()=>[mv.pl.playing,document.getElementById('note').textContent]));await p.close()}
await b.close();s.close()})()
