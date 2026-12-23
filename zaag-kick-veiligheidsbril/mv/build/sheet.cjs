const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,out,w,h,cols,...qs]=process.argv,W=+w,H=+h,N=+cols;
(async()=>{const t0=Date.now(),list=qs.flatMap(q=>{const m=/^([\d.]+)-([\d.]+):([\d.]+)$/.exec(q);if(!m)return[+q];const o=[];for(let x=+m[1];x<+m[2]-1e-6;x+=+m[3])o.push(+x.toFixed(4));return o});
const res=new Array(list.length);let k=0;const P=Math.min(3,list.length);
await Promise.all(Array.from({length:P},async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:W,height:H}});p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,500)));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,1500))});
await p.goto('file://'+path.resolve(__dirname,'../shots/probe.html'));await p.waitForFunction('window.ready',null,{timeout:20000});
while(k<list.length){const i=k++;try{res[i]=await p.evaluate(([t,w,h,idle])=>go(t,w,h,idle),[Math.max(0,list[i])*.3,W,H,process.env.IDLE==='1'])}catch(e){console.log('fail',list[i],e.message.slice(0,400))}}
await b.close()}));
const b=await chromium.launch(),p=await b.newPage({viewport:{width:W*N+4*(N+1),height:100}});
await p.setContent(`<body style="margin:4px;background:#222;display:grid;grid-template-columns:repeat(${N},${W}px);gap:4px;font:bold 15px sans-serif">`+list.map((q,i)=>`<div style="position:relative;height:${H}px"><img src="${res[i]||''}" width=${W}><b style="position:absolute;left:4px;top:4px;background:#000;color:#fff;padding:1px 5px">${q}</b></div>`).join(''));
await p.screenshot({path:out,fullPage:true});await b.close();console.log(list.length,'frames',((Date.now()-t0)/1000).toFixed(1)+'s')})()
