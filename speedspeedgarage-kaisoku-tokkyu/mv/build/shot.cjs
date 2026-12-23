const {chromium}=require('playwright');
const [,,out,w,h,cols,sub,...bars]=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:+w,height:+h}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log('CON',m.text()));
await p.goto('http://127.0.0.1:8124/index.html');
await p.evaluate(async()=>{const {ctl}=await import('/js/main.js');for(let i=0;i<250&&!ctl.ready;i++)await new Promise(r=>setTimeout(r,100));if(!ctl.ready)throw new Error('not ready')});
const r=await p.evaluate(async([bars,W,H,cols,sub])=>{const {ctl}=await import('/js/main.js');const {tOf}=await import('/js/time.js');ctl.hold=true;const v=ctl.view;const cv=document.getElementById('v');cv.width=W;cv.height=H;v.E.size(W,H);
const n=bars.length,k=document.createElement('canvas');k.width=W*cols;k.height=H*Math.ceil(n/cols);const c=k.getContext('2d');const ms=[];
for(let i=0;i<n;i++){const s=performance.now();v.draw(tOf(bars[i]),{sub});v.E.gl.finish();const x=i%cols*W,y=Math.floor(i/cols)*H;c.drawImage(cv,x,y);ms.push(Math.round(performance.now()-s));c.font='bold 15px sans-serif';c.fillStyle='#000';c.fillRect(x,y,52,19);c.fillStyle='#fff';c.fillText(bars[i],x+4,y+15)}
return [ms.join(),k.toDataURL('image/jpeg',.88),v.E.gl.getError()]},[bars.map(Number),+w,+h,+cols,+sub]);
require('fs').writeFileSync(out,Buffer.from(r[1].split(',')[1],'base64'));console.log(r[0],'glerr',r[2]);await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)});
