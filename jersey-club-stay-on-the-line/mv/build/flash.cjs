const {chromium}=require('playwright');const [,,a,b2,fps='30']=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:320,height:180}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8123/b/view.html');await p.waitForFunction('window.ready',{timeout:25000});
const r=await p.evaluate(async({a,b,fps})=>{show.size(128,72);const c=document.createElement('canvas');c.width=16;c.height=9;const g=c.getContext('2d',{willReadFrequently:true});const N=144,ref=new Float64Array(N),dir=new Int8Array(N),ev=[...Array(N)].map(()=>[]),spb=16*0.10714285714;const lin=Float64Array.from({length:256},(_,i)=>(i/255)**2.2);
const n=Math.floor((b-a)*spb*fps);let cut=0,prev=null,worst=[];
for(let f=0;f<n;f++){const bar=a+f/fps/spb;show.render(bar*16);g.drawImage(document.getElementById('v'),0,0,16,9);const d=g.getImageData(0,0,16,9).data;for(let i=0;i<N;i++){const L=.2126*lin[d[i*4]]+.7152*lin[d[i*4+1]]+.0722*lin[d[i*4+2]];if(!f){ref[i]=L;continue}const e=L-ref[i];if(dir[i]>=0&&e<=-.1&&Math.min(L,ref[i])<.8){if(dir[i])ev[i].push(f);dir[i]=-1;ref[i]=L}else if(dir[i]<=0&&e>=.1&&Math.min(L,ref[i])<.8){if(dir[i])ev[i].push(f);dir[i]=1;ref[i]=L}else if(dir[i]>0?e>0:dir[i]<0?e<0:0)ref[i]=L}}
for(let w=0;w<n;w+=5){let k=0;for(const x of ev){let q=0;for(const t of x)if(t>=w&&t<w+fps)q++;if(q>6)k++}worst.push([+(a+w/fps/spb).toFixed(2),+(k/N).toFixed(2)])}
return worst.filter(x=>x[1]>=.1).slice(0,40)},{a:+a,b:+b2,fps:+fps});
console.log(a,b2,JSON.stringify(r));await b.close()})()
