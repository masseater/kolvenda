const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(!/GPU stall/.test(m.text()))console.log(m.type(),m.text())});
await p.goto('http://127.0.0.1:8123/index.html');await p.waitForFunction(()=>document.getElementById('go').textContent==='再生',null,{timeout:30000});await p.waitForTimeout(600);await p.screenshot({path:'/tmp/t0.png'});
await p.click('#go');await p.waitForFunction(()=>!document.getElementById('bar').hidden,null,{timeout:30000});await p.waitForTimeout(1500);
const st=()=>p.evaluate(async()=>{const m=await import('/js/main.js');const d=m.pl.debug();return {dur:d.dur,trim:d.trim,raw:d.raw,shown:d.shown,playing:m.pl.playing,...m.info()}});
console.log(await st());await p.mouse.move(300,300);await p.waitForTimeout(700);await p.screenshot({path:'/tmp/t1.png'});
await p.evaluate(async()=>{const m=await import('/js/main.js');m.pl.seek(218)});await p.waitForTimeout(4500);await p.screenshot({path:'/tmp/t2.png'});console.log(await st());
await p.click('#go');await p.waitForTimeout(800);console.log(await st());await p.keyboard.press('ArrowRight');await p.keyboard.press('Space');await p.waitForTimeout(500);console.log(await st());await p.screenshot({path:'/tmp/t3.png'});
const q=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});q.on('pageerror',e=>console.log('ERR',e.message));
await q.goto('http://127.0.0.1:8123/index.html');await q.waitForFunction(()=>document.getElementById('go').textContent==='再生',null,{timeout:60000});await q.waitForTimeout(600);await q.screenshot({path:'/tmp/t4.png'});
await q.tap('#go');await q.waitForFunction(()=>!document.getElementById('bar').hidden,null,{timeout:30000});await q.waitForTimeout(900);await q.tap('#v');await q.waitForTimeout(900);await q.screenshot({path:'/tmp/t5.png'});await q.evaluate(async()=>{const m=await import('/js/main.js');m.pl.seek(218.5)});await q.waitForTimeout(4500);await q.screenshot({path:'/tmp/t6.png'});
const n=await b.newPage({viewport:{width:960,height:540}});n.on('pageerror',e=>console.log('ERR',e.message));await n.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return /webgl/.test(k)?null:g.call(this,k,...a)}});
await n.goto('http://127.0.0.1:8123/index.html');await n.waitForTimeout(2500);await n.click('#go');await n.waitForTimeout(2500);console.log('nogl',await n.evaluate(async()=>{const m=await import('/js/main.js');return{playing:m.pl.playing,t:m.pl.debug().shown,note:!document.getElementById('note').hidden}}));await n.screenshot({path:'/tmp/t7.png'});
await b.close()})()
