const {chromium}=require('playwright');
(async()=>{const [,,out,w,h,...urls]=process.argv;const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
await Promise.all(urls.map(async(u,i)=>{const p=await b.newPage({viewport:{width:+w,height:+h}});p.on('pageerror',e=>{p.evaluate(()=>window.done='error').catch(()=>0);console.log('ERR',e.message.slice(0,900))});p.on('console',m=>{if(/error|warn/.test(m.type())&&!/GPU stall/.test(m.text()))console.log(m.text().slice(0,1500))});
await p.goto('http://127.0.0.1:8123'+u);await p.waitForFunction(()=>window.done,{timeout:60000}).catch(()=>console.log('timeout',u));console.log(u,await p.evaluate(()=>window.done));await p.screenshot({path:out.replace('.png',i+'.png')})}));
await b.close()})()
