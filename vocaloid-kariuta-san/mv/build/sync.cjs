const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:640,height:360}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8123/index.html');await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{const m=await import('/js/main.js');await m.pl.play(66);const d=m.pl.debug();const {ctx,master,buf}=d;const L=buf.getChannelData(0);
const enc=(a)=>{let s='';const u=new Uint8Array(new Float32Array(a).buffer);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
const corr=(A,ia,B,ib,n,R)=>{let best=[-9,0];for(let k=-R;k<=R;k++){let x=0,y=0,z=0;for(let i=0;i<n;i+=2){const a=A[ia+i],q=B[ib+k+i];x+=a*q;y+=a*a;z+=q*q}const c=x/Math.sqrt(y*z+1e-12);if(c>best[0])best=[c,k]}return best};
const seg=[[66,206.25],[126,213.25]].map(([t,o])=>{const n=48000;return corr(L,(t+.5)*48000|0,L,(o+.5)*48000|0,n,60)});
const sp=ctx.createScriptProcessor(4096,2,1);const rec=[];sp.onaudioprocess=e=>rec.push([e.playbackTime,new Float32Array(e.inputBuffer.getChannelData(0))]);master.connect(sp);sp.connect(ctx.destination);
await new Promise(r=>setTimeout(r,700));const er=m.pl.erase();await new Promise(r=>setTimeout(r,1200));
const flat=new Float32Array(rec.length*4096);rec.forEach((x,i)=>flat.set(x[1],i*4096));
const t0=66;const find=(a,n,base,span)=>{let best=[-9,0];for(let s=0;s<span;s+=1){let x=0,y=0,z=0;for(let i=0;i<n;i+=16){const u=flat[a+i],v=L[base+s+i];x+=u*v;y+=u*u;z+=v*v}const c=x/Math.sqrt(y*z+1e-9);if(c>best[0])best=[c,base+s]}return best};
const before=find(8192,8192,66*48000,48000);const pos=before[1]-8192;const A=flat.length-16384;
const mainAt=pos+A,instAt=mainAt-64.5*48000+204.75*48000;
const near=(c)=>{let best=[-9,0];for(let k=-30000;k<=30000;k++){let x=0,y=0,z=0;for(let i=0;i<8000;i+=16){const u=flat[A+i],v=L[c+k+i];x+=u*v;y+=u*u;z+=v*v}const q=x/Math.sqrt(y*z+1e-9);if(q>best[0])best=[q,k]}return best};const M1=near(mainAt),I1=near(instAt);return {seg,er,before,afterVsMain:M1,afterVsInst:I1,win:enc(L.slice(60*48000,61*48000))}});
fs.writeFileSync('../win.f32',Buffer.from(r.win,'base64'));delete r.win;console.log(JSON.stringify(r));await b.close()})()
