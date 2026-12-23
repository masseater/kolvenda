const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1560,height:620}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8124/data.json');await p.setContent('<base href="http://127.0.0.1:8124/"><body style="margin:0;background:#d9cfb6;display:flex">');
await p.evaluate(async()=>{const h=await import('/js/her.js');const P=[{open:.07,look:[.1,.8],smile:0,mouth:0,nod:1,hand:null},{open:1,look:[0,0],smile:0,mouth:0,nod:0,hand:null},{open:.6,look:[.1,.85],smile:0,mouth:0,nod:.55,hand:[470,860]},{open:1,look:[0,0],smile:1,mouth:0,nod:0,hand:null}];for(const o of P){const c=h.drawHer(o);const i=new Image();i.src=c.toDataURL();i.style.cssText='width:390px;height:520px;object-fit:cover;object-position:50% 45%';document.body.append(i);await i.decode()}});
await p.screenshot({path:'her.png'});await b.close()})();
