import pw from 'playwright-core';const {chromium}=pw;const d=process.argv[2]||'goa';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const e=[];
const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',x=>e.push(x.message));
await p.goto(`http://localhost:8765/kk/?d=${d}&open=1`,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
const t=await p.evaluate(()=>{const s=document.querySelector('#c3d');return s?[s.getBoundingClientRect().top+scrollY,s.offsetHeight-innerHeight]:null});
if(!t){console.log('no section',e);process.exit()}
let n=0;for(const f of [0,.35,.65,1]){await p.evaluate(y=>scrollTo(0,y),t[0]+t[1]*f);await p.waitForTimeout(f===0?6000:3000);await p.screenshot({path:`/tmp/c3-${n++}.png`})}
console.log('ow',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),e);await b.close();
