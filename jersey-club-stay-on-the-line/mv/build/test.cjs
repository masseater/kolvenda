const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1600,height:900}});p.on('pageerror',e=>console.log('ERR',e.message.slice(0,600)));p.on('console',m=>{if(/error|warn/.test(m.type())&&!/GPU stall/.test(m.text()))console.log(m.text().slice(0,900))});
await p.goto('http://127.0.0.1:8123/b/test.html');await p.waitForFunction('window.ready');
for(const m of process.argv.slice(2)){console.log(m,await p.evaluate(m=>go(m),m));await p.screenshot({path:'/home/claude/mv/shots/'+m+'.png'})}await b.close()})()
