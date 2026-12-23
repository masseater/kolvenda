import fs from 'fs';
const [st,plan]=process.argv.slice(2);
const L=fs.readFileSync(st,'utf8').trim().split('\n');const Y=[],D=[];for(const l of L){const v=+l.split('=')[1];l.includes('YAVG')?Y.push(v):D.push(v)}
const p=JSON.parse(fs.readFileSync(plan));const B=240/174;
const hits=p.hits.filter(h=>h.lane==='K'||(h.lane==='S'&&h.vel>=.6)).map(h=>h.t).filter((x,i,a)=>a.indexOf(x)===i).sort((a,b)=>a-b);
const drop=hits.filter(t=>(t>24*B&&t<56*B)||(t>80*B&&t<120*B));
const near=(k)=>{let s=0,n=0;for(const t of drop){const f=Math.ceil(t*30-1e-3)+k;s+=D[f]||0;n++}return (s/n).toFixed(2)};
console.log('frames',Y.length,'diff around kick/snare in drops, offset frames -6..8:');console.log([-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8].map(k=>k+':'+near(k)).join('  '));
let run=0,worst=[];for(let i=0;i<Y.length;i++){if(Y[i]<19){run++}else{if(run>20)worst.push([(i-run)/30/B,(i)/30/B].map(x=>x.toFixed(2)).join('-'));run=0}}console.log('near-black runs (bars):',worst.join(' '));
const fl=[];for(let s=0;s+30<=Y.length;s+=5){let c=0,dir=0,ref=Y[s];for(let i=s+1;i<s+30;i++){const d=Y[i]-ref;if(Math.abs(d)>=25&&Math.sign(d)!==dir){c++;dir=Math.sign(d);ref=Y[i]}else if(dir&&Math.sign(d)===dir)ref=Y[i]}if(c>6)fl.push((s/30/B).toFixed(1)+'('+c+')')}console.log('>3 flash pairs/s windows at bars:',fl.join(' ')||'none');
const bars=[];for(let b=0;b<140;b+=4){let s=0,n=0;for(let i=Math.round(b*B*30);i<(b+4)*B*30&&i<Y.length;i++){s+=Y[i];n++}bars.push(b+':'+(s/n).toFixed(0))}console.log('mean luma',bars.join(' '));
