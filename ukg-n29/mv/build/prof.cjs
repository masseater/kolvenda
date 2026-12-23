const {chromium}=require('playwright');const http=require('http'),fs=require('fs');
(async()=>{const dir=process.argv[2];
const s=http.createServer((q,r)=>{const f=dir+q.url.split('?')[0];if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':{html:'text/html',js:'text/javascript',json:'application/json'}[f.split('.').pop()]||'application/octet-stream'});r.end(fs.readFileSync(f))}).listen(0);
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage();await p.goto(`http://localhost:${s.address().port}/sheet.html?w=480`);await p.waitForFunction('window.ready');
const r=await p.evaluate(async(K)=>{const {show}=await import('./js/show.js');const o=document.createElement('canvas');o.width=480;o.height=270;const c=o.getContext('2d',{willReadFrequently:true});const out=[];
for(let b=K;b<111.4;b+=2){c.setTransform(.25,0,0,.25,0,0);const n0=performance.now();for(let k=0;k<4;k++)show(c,(b+k*.12)*BAR);c.getImageData(0,0,1,1);out.push([b,(performance.now()-n0)/4])}return out},+process.argv[3]);
r.sort((a,b)=>b[1]-a[1]);console.log(r.slice(0,24).map(x=>x[0]+':'+x[1].toFixed(1)).join(' '),'median',r[r.length>>1][1].toFixed(1));
await b.close();s.close()})()
