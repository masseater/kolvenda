const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:64,height:36}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8124/index.html');
console.log(await p.evaluate(async()=>{const {ctl}=await import('/js/main.js');for(let i=0;i<250&&!ctl.ready;i++)await new Promise(r=>setTimeout(r,100));ctl.hold=true;const {D,tOf}=await import('/js/time.js');
const o=new OfflineAudioContext(1,44100*20,44100),src=o.createBufferSource();src.buffer=await o.decodeAudioData(await(await fetch('kaisoku-tokkyu.mp3')).arrayBuffer());const dur=src.buffer.duration;
const f=o.createBiquadFilter();f.type='highpass';f.frequency.value=5000;src.connect(f).connect(o.destination);src.start(0,50);const y=(await o.startRendering()).getChannelData(0);
const H=44,n=Math.floor(y.length/H),e=new Float32Array(n);for(let i=0;i<n;i++){let s=0;for(let j=0;j<H;j++)s+=y[i*H+j]**2;e[i]=Math.log(1e-7+s/H)}
const on=e.map((v,i)=>i>3?Math.max(0,v-e[i-3]):0);const sn=[...D.snare,...D.ch.map(x=>Array.isArray(x)?x[0]:x)].filter(t=>t>50.2&&t<69.8);
let best=[];for(let l=-60;l<=60;l++){let s=0;for(const t of sn){const i=Math.round((t-50)*44100/H)+l;s+=on[i]||0}best.push([s,l*H/44.1])}best.sort((a,b)=>b[0]-a[0]);
const v=ctl.view,gl=v.E.gl,W=64,Hh=36,cv=document.getElementById('v');cv.width=W;cv.height=Hh;v.E.size(W,Hh);const px=new Uint8Array(W*6*4),L=[];const t0=tOf(36.9),t1=tOf(38.4);
for(let t=t0;t<t1;t+=1/240){v.draw(t,{sub:1});gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,Hh-6,W,6,gl.RGBA,gl.UNSIGNED_BYTE,px);let s=0;for(let i=0;i<px.length;i+=4)s+=px[i]+px[i+1];L.push(s)}
const pk=[];for(let i=2;i<L.length-2;i++)if(L[i]>L[i-1]&&L[i]>=L[i+1]&&L[i]>Math.max(...L)*.45)pk.push((t0+i/240).toFixed(3));
return JSON.stringify({dur,len:D.len,lagMs:best.slice(0,3),peaks:pk,kicks:D.kick.map(x=>Array.isArray(x)?x[0]:x).filter(t=>t>t0&&t<t1)})}));await b.close()})();
