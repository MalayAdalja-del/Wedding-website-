import pw from 'playwright-core';const {chromium}=pw;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const e=[];
const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',x=>e.push(x.message));
await p.goto('http://localhost:8765/kk/?d=kagaz&to=Shah%20Family',{waitUntil:'networkidle'});await p.waitForTimeout(600);await p.screenshot({path:'/tmp/kg0.png'});
await p.click('.kg-go');await p.waitForTimeout(1300);await p.screenshot({path:'/tmp/kg1.png'});await p.waitForTimeout(2600);
const top=await p.evaluate(()=>document.querySelector('.kg-hero').getBoundingClientRect().top+scrollY);
const span=await p.evaluate(()=>document.querySelector('.kg-hero').offsetHeight-innerHeight);
let n=2;for(const f of [0,.2,.36,.6,.9]){await p.evaluate(y=>scrollTo(0,y),top+span*f);await p.waitForTimeout(900);await p.screenshot({path:`/tmp/kg${n++}.png`})}
await p.evaluate(()=>document.querySelector('.kg-cel').scrollIntoView());await p.waitForTimeout(1500);await p.screenshot({path:'/tmp/kg6.png'});
await p.evaluate(()=>document.querySelector('[data-ev="1"]').click());await p.waitForTimeout(400);
console.log('sheet',await p.evaluate(()=>document.querySelector('#sh').className),'ow',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),e);await b.close();
