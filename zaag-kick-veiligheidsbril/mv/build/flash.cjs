const {chromium}=require('playwright'),path=require('path');const FPS=+(process.argv[2]||30),N=Math.floor(184.8*FPS),C=60;
(async()=>{const t0=Date.now(),all=new Array(N);let k=0;const errs=[];
await Promise.all(Array.from({length:4},async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text().slice(0,300)));await p.goto('file://'+path.resolve(__dirname,'../shots/probe.html'));await p.waitForFunction('window.ready');
while(k<N){const a=k;k=Math.min(N,k+C);const e=k;const r=await p.evaluate(([a,b,f])=>scan(a,b,f),[a,e,FPS]);r.forEach((x,i)=>all[a+i]=x)}await b.close()}));
const flashes=(ch,th)=>{const ev=Array.from({length:144},()=>[]);for(let c=0;c<144;c++){let ref=all[0][ch][c],dir=0;for(let i=1;i<N;i++){const v=all[i][ch][c];if(dir>=0&&v>ref)ref=v,dir=dir||0;if(dir<=0&&v<ref)ref=v;
if(dir!==-1&&ref-v>=th&&(ch||v<.8)){ev[c].push(i);dir=-1;ref=v}else if(dir!==1&&v-ref>=th&&(ch||ref<.8)){ev[c].push(i);dir=1;ref=v}}}
const bad=[];for(let i=0;i+FPS<=N;i+=5){let n=0;for(let c=0;c<144;c++){let m=0;for(const e of ev[c])if(e>=i&&e<i+FPS)m++;if(m>6)n++}if(n>36)bad.push([i/FPS,n])}return bad};
for(const [n,ch,th] of [['luminance',0,.1],['red',1,.2]]){const b=flashes(ch,th),g=[];for(const [t,c] of b){const l=g[g.length-1];if(l&&t-l[1]<.4)l[1]=t,l[2]=Math.max(l[2],c);else g.push([t,t,c])}console.log(n,'windows over 3 flashes/s on >25% area:',g.map(x=>`${x[0].toFixed(1)}-${(x[1]+1).toFixed(1)}s(beat ${(x[0]/.3).toFixed(0)}, ${(x[2]/1.44).toFixed(0)}%)`).join(' ')||'none')}
const dark=all.map((x,i)=>[i/FPS,x[0].reduce((a,b)=>a+b)/144]).filter(x=>x[1]<.01);console.log('near-black frames',dark.length,dark.slice(0,3).map(x=>x[0].toFixed(2)),dark.slice(-2).map(x=>x[0].toFixed(2)));
console.log('max triangles',Math.max(...all.map(x=>x[2])),'max calls',Math.max(...all.map(x=>x[3])),'errors',[...new Set(errs)]);
console.log(N,'frames',((Date.now()-t0)/1000).toFixed(0)+'s')})()
