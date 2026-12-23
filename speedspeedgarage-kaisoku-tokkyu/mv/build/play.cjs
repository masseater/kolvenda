const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=user-gesture-required']});
const shot=async(name,opt,at)=>{const c=await b.newContext(opt);const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()=='error'&&er.push(m.text()));p.on('response',r=>r.status()>=400&&er.push(r.status()+r.url()));
await p.goto('http://127.0.0.1:8124/index.html');await p.waitForSelector('#go.ok',{timeout:40000});await p.waitForTimeout(1500);await p.screenshot({path:`ui_${name}_0.png`});
await p.click('#go');await p.waitForTimeout(1500);
const a=await p.evaluate(async()=>{const {ctl}=await import('/js/main.js');const t0=ctl.pl.time(),n0=performance.now();await new Promise(r=>setTimeout(r,2000));return {dt:ctl.pl.time()-t0,wall:(performance.now()-n0)/1000,stat:ctl.stat(),playing:ctl.pl.playing}});
await p.evaluate(async(at)=>{const {ctl}=await import('/js/main.js');ctl.pl.seek(at)},at);await p.waitForTimeout(900);await p.mouse.move(100,100);await p.mouse.move(120,110);await p.waitForTimeout(400);await p.screenshot({path:`ui_${name}_1.png`});
const ov=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,document.documentElement.scrollHeight,innerHeight]);
console.log(name,JSON.stringify(a),ov.join(),er.join('|')||'no errors');await c.close()};
const w=process.argv[2];
if(w=='pc')await shot('pc',{viewport:{width:1280,height:720}},150);
if(w=='ph'){const {deviceScaleFactor,...d}=devices['iPhone 14'];await shot('port',{...devices['iPhone 14'],defaultBrowserType:undefined},58)}
if(w=='ls')await shot('land',{...devices['iPhone 14 landscape'],defaultBrowserType:undefined},98.5);
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,600));process.exit(1)});
