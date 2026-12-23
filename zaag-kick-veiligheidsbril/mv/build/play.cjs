const {chromium}=require('playwright'),h=require('http'),f=require('fs'),path=require('path');const S=path.resolve(__dirname,'../site');
const sv=h.createServer((q,r)=>{const p=S+(q.url==='/'?'/index.html':q.url.split('?')[0]);if(!f.existsSync(p)){r.writeHead(404);return r.end()}const b=f.readFileSync(p);r.writeHead(200,{'content-type':p.endsWith('html')?'text/html':p.endsWith('js')?'text/javascript':'audio/mpeg','content-length':b.length});r.end(b)}).listen(8125);
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});const errs=[];
for(const [n,w,hh] of [['desk',1280,720],['phone',390,780]]){const p=await b.newPage({viewport:{width:w,height:hh}});p.on('pageerror',e=>errs.push(n+e.message));p.on('console',m=>m.type()==='error'&&errs.push(n+m.text()));
const t0=Date.now();await p.goto('http://127.0.0.1:8125/');await p.waitForFunction(()=>document.getElementById('cv').style.visibility==='visible',null,{timeout:60000});console.log(n,'warm ms',Date.now()-t0);await p.waitForTimeout(600);
await p.screenshot({path:path.resolve(__dirname,`../shots/ui-${n}-0.png`)});await p.click('#go');await p.waitForTimeout(1200);
const bx=await p.locator('#saw').boundingBox();await p.mouse.click(bx.x+bx.width*.455,bx.y+20);await p.waitForTimeout(1500);
console.log(n,await p.evaluate(()=>({t:mv.t,au:document.getElementById('au').currentTime,paused:document.getElementById('au').paused,dpr:mv.dpr,ov:document.documentElement.scrollWidth-innerWidth})));
await p.mouse.move(100,100);await p.screenshot({path:path.resolve(__dirname,`../shots/ui-${n}-1.png`)});
await p.keyboard.press('Space');await p.waitForTimeout(300);console.log(n,'space paused',await p.evaluate(()=>document.getElementById('au').paused));
await p.evaluate(()=>{mv.seek(184);document.getElementById('au').play()});await p.waitForTimeout(2500);console.log(n,'end',await p.evaluate(()=>[document.getElementById('au').ended,document.getElementById('intro').hidden,document.getElementById('label').textContent]));
await p.close()}
console.log('errors',errs);await b.close();sv.close();process.exit()})()
