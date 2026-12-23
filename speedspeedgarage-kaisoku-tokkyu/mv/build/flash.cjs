const {chromium}=require('playwright');const [,,a,z]=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:64,height:36}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8124/index.html');
const r=await p.evaluate(async([a,z])=>{const {ctl}=await import('/js/main.js');for(let i=0;i<250&&!ctl.ready;i++)await new Promise(r=>setTimeout(r,100));ctl.hold=true;const {barAt}=await import('/js/time.js');const v=ctl.view,gl=v.E.gl,W=64,H=36,cv=document.getElementById('v');cv.width=W;cv.height=H;v.E.size(W,H);
const px=new Uint8Array(W*H*4),lin=x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4},LUT=Array.from({length:256},(_,i)=>lin(i));
const ext=new Float32Array(W*H),dir=new Int8Array(W*H),rx=new Float32Array(W*H),rd=new Int8Array(W*H);let first=true;const ev=[],rev=[],lum=[];
for(let t=a;t<z;t+=1/30){v.draw(t,{sub:2});gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,px);let n=0,m=0,L=0;
for(let i=0;i<W*H;i++){const R=LUT[px[i*4]],G=LUT[px[i*4+1]],B=LUT[px[i*4+2]],l=.2126*R+.7152*G+.0722*B,red=Math.max(0,(R-G-B))*320;L+=l;
if(first){ext[i]=l;rx[i]=red;continue}
const d=l-ext[i];if(dir[i]>=0&&l>ext[i]||dir[i]<=0&&l<ext[i]&&dir[i]!==0)ext[i]=l;if(Math.abs(d)>=.1&&Math.min(l,l-d)<.8&&Math.sign(d)!==dir[i]){if(dir[i]!==0)n++;dir[i]=Math.sign(d);ext[i]=l}
const e=red-rx[i];if(rd[i]>=0&&red>rx[i]||rd[i]<0&&red<rx[i])rx[i]=red;if(Math.abs(e)>20&&Math.sign(e)!==rd[i]&&(R/(R+G+B+1e-6)>=.8||rx[i]>20)){if(rd[i]!==0)m++;rd[i]=Math.sign(e);rx[i]=red}}
first=false;ev.push(n/W/H);rev.push(m/W/H);lum.push(L/W/H)}
const win=(E,th)=>{const o=[];for(let i=0;i+30<=E.length;i+=5){const s=E.slice(i,i+30).reduce((x,y)=>x+y,0);o.push([a+i/30,s])}return o.sort((x,y)=>y[1]-x[1]).slice(0,6).map(([t,s])=>`${t.toFixed(1)}s(b${barAt(t).toFixed(1)}):${s.toFixed(2)}`).join(' ')};
return 'lum '+win(ev)+'\nred '+win(rev)+'\navg '+lum.filter((_,i)=>i%60==0).map(x=>x.toFixed(2)).join(',')},[+a,+z]);console.log(a,z,r);await b.close()})();
