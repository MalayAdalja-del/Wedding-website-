import pw from 'playwright-core';const {chromium}=pw;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const e=[];
const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',x=>e.push(x.message));
await p.goto('http://localhost:8765/kk/?d=kagaz',{waitUntil:'domcontentloaded'});await p.waitForTimeout(500);await p.screenshot({path:'/tmp/kx0.png'});
await p.waitForTimeout(2200);await p.screenshot({path:'/tmp/kx1.png'});
await p.click('.kg-go');await p.waitForTimeout(3200);
const shot=async(sel,f,y=0)=>{await p.evaluate(([s,y])=>{const el=document.querySelector(s);scrollTo(0,el.getBoundingClientRect().top+scrollY+y)},[sel,y]);await p.waitForTimeout(1300);await p.screenshot({path:f})};
console.log('order',await p.evaluate(()=>[...document.querySelectorAll('#story > section')].map(s=>s.dataset.fol||s.id||s.className.split(' ')[0]).join(' | ')));
await shot('.kg-cd','/tmp/kx2.png',-40);await shot('.kg-film','/tmp/kx3.png',-40);await shot('.kg-map','/tmp/kx4.png',-40);
await shot('.kg-bless','/tmp/kx5.png',-40);
const bx=await p.evaluate(()=>{const r=document.querySelector('.kg-scr').getBoundingClientRect();return [r.left,r.top,r.width,r.height]});
await p.mouse.move(bx[0]+20,bx[1]+20);await p.mouse.down();for(let y=20;y<bx[3]-10;y+=18){await p.mouse.move(bx[0]+bx[2]-20,bx[1]+y,{steps:4});await p.mouse.move(bx[0]+20,bx[1]+y+9,{steps:4})}await p.mouse.up();await p.waitForTimeout(900);
console.log('scratch clear',await p.evaluate(()=>document.querySelector('.kg-scr').classList.contains('clear')));await p.screenshot({path:'/tmp/kx6.png'});

const ft=await p.evaluate(()=>{const s=document.querySelector('.kg-fin');return s.getBoundingClientRect().top+scrollY+(s.offsetHeight-innerHeight)*.6});
await p.evaluate(y=>scrollTo(0,y),ft);await p.waitForTimeout(1300);await p.screenshot({path:'/tmp/kx9.png'});

console.log('reply',await p.evaluate(()=>!!document.querySelector('#reply form, #reply')),'ow',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),e);
// other designs still fine
for(const d of ['maroon','pinkgold']){const q=await b.newPage({viewport:{width:390,height:844}});const er=[];q.on('pageerror',x=>er.push(x.message));await q.goto('http://localhost:8765/kk/?d='+d,{waitUntil:'domcontentloaded'});await q.waitForTimeout(1500);console.log(d,await q.evaluate(()=>document.querySelectorAll('.kg-cd,.kg-fin').length),er)}
await b.close();
