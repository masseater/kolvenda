const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const W=+(process.argv[2]||640),H=+(process.argv[3]||360),tag=process.argv[4]||'u';
const p=await b.newPage({viewport:{width:W,height:H}});p.on('pageerror',e=>console.log('ERR',(e.stack||e.message).slice(0,600)));p.on('console',m=>{if(/error|warn/.test(m.type())&&!/GPU stall/.test(m.text()))console.log(m.text().slice(0,400))});
const t0=Date.now();await p.goto('http://127.0.0.1:8123/index.html');await p.waitForFunction(()=>document.body.classList.contains('ready'),{timeout:90000});console.log('ready ms',Date.now()-t0);
await p.waitForTimeout(1500);await p.screenshot({path:`../shots/${tag}0.png`});
await p.click('#go');await p.waitForTimeout(6000);
const st=()=>p.evaluate(async()=>{const m=await import('/js/main.js');return {t:m.pl.time(),play:m.pl.playing,...m.pl.debug(),go:document.getElementById('go').hidden,bar:document.getElementById('bar').className}});
console.log('after start',await st());
await p.mouse.move(W/2,H/2);await p.waitForTimeout(1200);await p.screenshot({path:`../shots/${tag}1.png`});
await p.keyboard.press(' ');await p.waitForTimeout(500);const a=await st();await p.waitForTimeout(1000);const c=await st();console.log('paused',a.t.toFixed(3),c.t.toFixed(3),a.play);
await p.evaluate(()=>{const s=document.getElementById('seek');s.value=800;s.dispatchEvent(new Event('input'))});await p.keyboard.press(' ');await p.waitForTimeout(2500);console.log('seek .8 =',(await st()).t.toFixed(2),'expect ~',(234*.8).toFixed(1),'+');
await p.evaluate(async()=>{const m=await import('/js/main.js');m.pl.seek(232.4)});await p.waitForTimeout(7000);console.log('end',await st(),await p.textContent('#go'));await p.screenshot({path:`../shots/${tag}2.png`});
await p.click('#go');await p.waitForTimeout(3000);console.log('replay',(await st()).t.toFixed(2));
await b.close()})()
