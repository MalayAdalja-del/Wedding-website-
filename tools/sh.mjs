import pw from 'playwright-core';const {chromium}=pw;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const e=[];
const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',x=>e.push(x.message));p.on('console',m=>{if(m.type()==='error')e.push(m.text().slice(0,160))});
await p.goto('http://localhost:8765/kk/?d=kagaz&open=1',{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
const top=await p.evaluate(()=>{const s=document.querySelector('.kg-shr');return [s.getBoundingClientRect().top+scrollY,s.offsetHeight-innerHeight]});
let n=0;for(const f of [0,.3,.5,.75,1]){await p.evaluate(y=>scrollTo(0,y),top[0]+top[1]*f);await p.waitForTimeout(f===0?5000:2200);await p.screenshot({path:`/tmp/s${n++}.png`})}
const ft=await p.evaluate(()=>{const s=document.querySelector('.kg-fin');return s.getBoundingClientRect().top+scrollY+(s.offsetHeight-innerHeight)*.6});
await p.evaluate(y=>scrollTo(0,y),ft);await b.close();process.exit()
console.log('url',p.url(),e.filter(x=>!x.includes('TUNNEL')&&!x.includes('net::')));await b.close();
