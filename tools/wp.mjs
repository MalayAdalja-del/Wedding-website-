import pw from 'playwright-core';const {chromium}=pw;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const [w,h,f,u,v] of [[1280,800,'wide',.42,'follow'],[720,900,'tall',.42,'follow'],[1280,800,'sky',.5,'sky']]){
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1.5});await p.goto('http://localhost:8765/world/?d=kagaz',{waitUntil:'load'});
await p.waitForFunction(()=>document.querySelector('#ld').classList.contains('out'),null,{timeout:60000});await p.click('#join');
await p.evaluate(u=>window.__world.headU=u,u);if(v!=='follow')await p.click(`[data-v="${v}"]`);await p.waitForTimeout(4500);
await p.addStyleTag({content:'#hud,#in,#ar{display:none!important}'});await p.waitForTimeout(600);await p.screenshot({path:`/tmp/prev-${f}.jpg`,type:'jpeg',quality:84});await p.close()}
await b.close();
