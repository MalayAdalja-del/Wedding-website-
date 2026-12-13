import pw from 'playwright-core';const {chromium}=pw;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const e=[];
const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',x=>e.push(x.message));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')e.push(m.text().slice(0,200))});
const t0=Date.now();await p.goto('http://localhost:8765/world/?d=kagaz',{waitUntil:'load'});
await p.waitForFunction(()=>document.querySelector('#ld').classList.contains('out'),null,{timeout:60000});console.log('ready ms',Date.now()-t0);
await p.waitForTimeout(1500);await p.screenshot({path:'/tmp/w0.png'});
await p.click('#join');await p.waitForTimeout(2500);await p.screenshot({path:'/tmp/w1.png'});
for(const [u,f] of [[.3,'w2'],[.5,'w3'],[.72,'w4']]){await p.evaluate(u=>{const L=window.__world;L.headU=u},u);await p.waitForTimeout(3000);await p.screenshot({path:`/tmp/${f}.png`})}
await p.click('[data-v="sky"]');await p.waitForTimeout(3000);await p.screenshot({path:'/tmp/w5.png'});
await p.click('[data-v="follow"]');await p.evaluate(()=>window.__world.headU=.995);await p.waitForTimeout(7000);await p.addStyleTag({content:'#ar{display:none!important}'});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/w6.png'});
console.log('arrived',await p.evaluate(()=>window.__world.arrived),e.slice(0,8));await b.close();
