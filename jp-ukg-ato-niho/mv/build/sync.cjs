const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:480,height:270}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8123/index.html');await p.waitForFunction(()=>document.getElementById('go').textContent==='再生',null,{timeout:60000});
const r=await p.evaluate(async()=>{const m=await import('/js/main.js');m.ctl.hold=true;const D=await (await fetch('data.json')).json();
await m.pl.play(60);const {ctx,master,buf}=m.pl.debug();const L=buf.getChannelData(0),sr=buf.sampleRate;
const sp=ctx.createScriptProcessor(4096,2,1),rec=[];sp.onaudioprocess=e=>rec.push([e.playbackTime,new Float32Array(e.inputBuffer.getChannelData(0))]);master.connect(sp);sp.connect(ctx.destination);
const shown=[];const t0=performance.now();while(performance.now()-t0<2500){await new Promise(r=>setTimeout(r,16));shown.push([ctx.currentTime,m.pl.time(),m.pl.debug().lat])}
const X=rec[12],nx=rec[13],A=new Float32Array(8192);A.set(X[1]);A.set(nx[1],4096);
let best=[-9,0];const base=Math.round(59*sr);for(let s=0;s<sr*4;s++){let x=0,y=0,z=0;for(let i=0;i<8192;i+=32){const u=A[i],v=L[base+s+i];x+=u*v;y+=u*u;z+=v*v}const c=x/Math.sqrt(y*z+1e-9);if(c>best[0])best=[c,(base+s)/sr]}
const off=best[1]-X[0];const err=shown.slice(30).map(([c,t,l])=>(t+l-(c+off))*1000);err.sort((a,b)=>a-b);
const a=Math.exp(-2*Math.PI*150/sr);
const band=(at,to)=>{let y=0,e=0;for(let i=Math.round((at-0.03)*sr);i<(at+to)*sr;i++){y=y*a+(L[i]||0)*(1-a);if(i>=at*sr)e+=y*y}return e};
const lags=[];for(const [t] of D.drums.kick){if(t<20)continue;const env=[];for(let k=-60;k<=60;k++)env.push(band(t+k*0.001,0.004));const mx=Math.max(...env);lags.push(env.findIndex(v=>v>mx*0.25)-60)}
lags.sort((a,b)=>a-b);
return{corr:best[0],n:err.length,median:err[err.length>>1],min:err[0],max:err[err.length-1],scriptBufferMs:4096/ctx.sampleRate*1000,kicks:lags.length,kickLagMedianMs:lags[lags.length>>1],k10:lags[lags.length*0.1|0],k90:lags[lags.length*0.9|0],dur:buf.duration}});
console.log('SYNC',JSON.stringify(r));await b.close()})()
