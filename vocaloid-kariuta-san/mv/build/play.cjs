const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(!/GPU stall/.test(m.text()))console.log(m.type(),m.text())});
await p.goto('http://127.0.0.1:8123/index.html');await p.waitForTimeout(1500);await p.screenshot({path:'../t0.png'});
await p.click('#go');await p.waitForTimeout(1500);
const st=()=>p.evaluate(async()=>{const m=await import('/js/main.js');const d=m.pl.debug();return {dur:d.dur,trim:d.trim,lat:d.lat,raw:d.raw,shown:d.shown,gone:m.pl.gone,erased:m.S.erased,playing:m.pl.playing,W:m.S.W,H:m.S.H,hot:m.S.hot}});
console.log(await st());
await p.evaluate(async()=>{const m=await import('/js/main.js');m.pl.seek(692*.09375)});await p.waitForTimeout(500);let s=await st();console.log(s);
const h=s.hot[0];if(h){await p.mouse.move((h.x+h.w/2)/s.W*1280,(h.y+h.h/2)/s.H*720);await p.waitForTimeout(200);await p.mouse.down();await p.mouse.up();await p.waitForTimeout(500);await p.screenshot({path:'../t1.png'});console.log(await st());}
await p.waitForTimeout(4500);await p.screenshot({path:'../t2.png'});console.log(await st());
await p.keyboard.press('Space');await p.waitForTimeout(400);await p.screenshot({path:'../t3.png'});
await p.evaluate(async()=>{const m=await import('/js/main.js');m.pl.seek(202.5)});await p.keyboard.press('Space');await p.waitForTimeout(3000);await p.screenshot({path:'../t4.png'});console.log(await st());
await b.close()})()
