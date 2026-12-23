const {chromium}=require('playwright');const fs=require('fs');
const [,,out,size,cols,...ps]=process.argv;const [w,h]=size.split('x').map(Number);
const list=ps.flatMap(a=>{const m=a.match(/^([\d.]+)-([\d.]+)\/([\d.]+)$/);if(!m)return[+a];const r=[];for(let x=+m[1];x<+m[2]-1e-6;x+=+m[3])r.push(+x.toFixed(4));return r});
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('ERR',(e.stack||e.message).slice(0,900)));p.on('console',m=>{if(/error|warn/.test(m.type())&&!/GPU stall/.test(m.text()))console.log(m.text().slice(0,1200))});
await p.goto('http://127.0.0.1:8123/b/view.html');await p.waitForFunction('window.ready',{timeout:25000});
const t0=Date.now();
await p.evaluate(async({list,w,h,cols})=>{show.size(w,h);const C=+cols,r=Math.ceil(list.length/C),s=document.createElement('canvas');s.width=C*w;s.height=r*h;const g=s.getContext('2d');list.forEach((b,i)=>{show.render(b*16);const x=(i%C)*w,y=Math.floor(i/C)*h;g.drawImage(document.getElementById('v'),x,y,w,h);g.fillStyle='#0f0';g.font='14px monospace';g.fillText(b,x+5,y+15)});document.body.innerHTML='';document.body.style.background='#000';s.id='s';document.body.append(s)},{list,w,h,cols});
const d=await p.evaluate(()=>document.getElementById('s').toDataURL('image/jpeg',.9));fs.writeFileSync('/home/claude/mv/shots/'+out+'.jpg',Buffer.from(d.split(',')[1],'base64'));console.log(out,list.length,((Date.now()-t0)/list.length)|0,'ms/frame');await b.close()})()
