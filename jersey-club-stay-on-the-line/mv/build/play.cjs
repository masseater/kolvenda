const {chromium}=require('playwright');const [,,w='1280',h='720',tag='p']=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:+w,height:+h}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(!/GPU stall/.test(m.text()))console.log(m.type(),m.text())});
const shot=n=>p.screenshot({path:`/home/claude/mv/shots/${tag}${n}.png`});
await p.goto('http://127.0.0.1:8123/index.html');await p.waitForSelector('.ready',{timeout:20000});await p.waitForTimeout(6000);await shot(0);
await p.click('#go');await p.waitForTimeout(2500);
const st=()=>p.evaluate(async()=>{const m=await import('/js/main.js');const d=m.pl.debug();return {dur:d.dur,trim:d.trim,lat:+d.lat.toFixed(3),raw:+d.raw.toFixed(2),shown:+d.shown.toFixed(2),...m.state()}});
console.log(await st());
await p.evaluate(async()=>{const m=await import('/js/main.js');m.pl.seek(29.5)});await p.mouse.move(600,300);await p.waitForTimeout(900);await shot(1);console.log(await st());
await p.keyboard.press('Space');await p.waitForTimeout(700);const a=await st();await p.waitForTimeout(500);const c=await st();console.log('paused',a.playing,a.shown===c.shown);
await p.evaluate(()=>{const s=document.getElementById('seek');s.value=600;s.dispatchEvent(new Event('input'))});await p.waitForTimeout(1200);await shot(2);console.log(await st());
await p.keyboard.press('ArrowRight');await p.waitForTimeout(200);console.log(await st());
await p.evaluate(async()=>{const m=await import('/js/main.js');m.pl.seek(166)});await p.keyboard.press('Space');await p.waitForTimeout(4500);await shot(3);console.log(await st());
await p.click('#go');await p.waitForTimeout(1500);console.log('again',await st());
await b.close()})()
