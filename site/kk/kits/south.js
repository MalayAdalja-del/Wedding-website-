/* South Indian temple wedding kit: temple doors, a self-drawing kolam, kuthuvilakku lamps, the daily calendar */
(()=>{
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
let uid=0;

/* hanging jasmine strands (malli) with a few orange kanakambaram flowers */
function jas(n,seed,cls,edge){const r=rnd(seed);let h='';
 for(let i=0;i<n;i++){const x=edge?(i%2?97-(i>>1)*6:3+(i>>1)*6):n===1?50:4+i*(92/(n-1)),ed=Math.abs(x-50)/50,L=edge?Math.round(36+r()*44):Math.round(40+ed*70+r()*34),buds=Math.floor((L-10)/8);let b='';
  for(let k=0;k<buds;k++){const y=10+k*8,s=k%2?1:-1,orange=k>2&&r()<.12;
   b+=orange?`<circle cx="${10+s*2}" cy="${y}" r="3.6" fill="#f08a24"/><circle cx="${10+s*2}" cy="${y}" r="1.2" fill="#ffd27a"/>`
    :`<path d="M${10+s*1.5} ${y-5}c3.5 1 4 6 0 9.5-4-3.5-3.5-8.5 0-9.5z" fill="#fffdf6" stroke="#d9cfb6" stroke-width=".5"/><path d="M${10+s*1.5} ${y-5.5}l-1.4 2h2.8z" fill="#7da04a"/>`}
  h+=`<svg class="sj" style="left:${x}%;--d:${(-r()*6).toFixed(1)}s;--a:${(1.2+r()*1.6).toFixed(1)}deg" width="20" height="${L+8}" viewBox="0 0 20 ${L+8}"><path d="M10 0V${L}" stroke="#d9cfb6" stroke-width=".6"/>${b}</svg>`}
 return`<div class="sd-jas ${cls||''}" aria-hidden="true">${h}</div>`}

/* mango-leaf toranam */
function toran(W,seed){const r=rnd(seed),n=Math.max(9,Math.round(W/34));let s=`<path d="M0 6 Q${W/2} 16 ${W} 6" stroke="#c99a3c" stroke-width="2" fill="none"/>`;
 for(let i=0;i<n;i++){const x=(i+.5)*W/n,y=6+10*Math.sin(Math.PI*(i+.5)/n),rot=(r()-.5)*14,len=34+r()*10;
  s+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})"><path d="M0 0c-9 10-10 ${len*.6} 0 ${len}c10-${len*.4} 9-${len-10} 0-${len}z" fill="url(#sdleaf)"/><path d="M0 2V${len-3}" stroke="#2d4a14" stroke-width=".8" opacity=".6"/></g>`;
  if(i%3===1)s+=`<circle cx="${x.toFixed(1)}" cy="${(y+2).toFixed(1)}" r="4.5" fill="#f2a12e"/><circle cx="${x.toFixed(1)}" cy="${(y+2).toFixed(1)}" r="2" fill="#e0621e"/>`}
 return`<svg class="sd-tor" viewBox="0 0 ${W} 64" width="100%" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sdleaf" x1="0" x2="1"><stop offset="0" stop-color="#2f5d1a"/><stop offset=".5" stop-color="#6c9a2e"/><stop offset="1" stop-color="#3b6a1c"/></linearGradient></defs>${s}</svg>`}

/* brass kuthuvilakku */
function lamp(){const id='sdl'+(++uid);
 const fl=(x,y,k)=>`<g class="fl" style="--k:${k}" transform="translate(${x} ${y})"><ellipse class="halo" cx="0" cy="-10" rx="16" ry="20" fill="url(#${id}h)"/><path class="f" d="M0 0C-6-4-6.5-12 0-26 6.5-12 6-4 0 0z" fill="url(#${id}f)"/><path class="f2" d="M0-1C-2.4-3-2.6-6.5 0-12 2.6-6.5 2.4-3 0-1z" fill="#fffbe8"/></g>`;
 return`<svg viewBox="0 0 80 210" aria-hidden="true"><defs><linearGradient id="${id}b" x1="0" x2="1"><stop offset="0" stop-color="#5a3a0c"/><stop offset=".3" stop-color="#d8a543"/><stop offset=".45" stop-color="#fff0b0"/><stop offset=".62" stop-color="#c58f2e"/><stop offset="1" stop-color="#4a2f08"/></linearGradient>
<radialGradient id="${id}f" cx="50%" cy="80%" r="80%"><stop offset="0" stop-color="#fff8d0"/><stop offset=".35" stop-color="#ffd24a"/><stop offset=".75" stop-color="#ff8a1e"/><stop offset="1" stop-color="#e2461a" stop-opacity=".6"/></radialGradient>
<radialGradient id="${id}h"><stop offset="0" stop-color="#ffcf6a" stop-opacity=".75"/><stop offset=".5" stop-color="#ff9a30" stop-opacity=".22"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient></defs>
<path d="M40 4c-5 6-5 12 0 16 5-4 5-10 0-16z" fill="url(#${id}b)"/><path d="M33 24c2-4 12-4 14 0l-3 5h-8z" fill="url(#${id}b)"/>
<rect x="37.5" y="28" width="5" height="40" fill="url(#${id}b)"/><ellipse cx="40" cy="44" rx="6" ry="3" fill="url(#${id}b)"/>
<path d="M8 70c6 0 10 2 14 4h36c4-2 8-4 14-4-2 6-8 12-18 14H26C16 82 10 76 8 70z" fill="url(#${id}b)"/><path d="M22 74h36" stroke="#4a2f08" stroke-opacity=".5"/><path d="M8 70c-2-1-4-1-5 0 1 1 3 1 5 0zM72 70c2-1 4-1 5 0-1 1-3 1-5 0z" fill="#d8a543"/>
<rect x="36.5" y="84" width="7" height="80" fill="url(#${id}b)"/>${[96,118,140].map(y=>`<ellipse cx="40" cy="${y}" rx="7.5" ry="4" fill="url(#${id}b)"/><ellipse cx="40" cy="${y-1}" rx="7.5" ry="1.2" fill="#fff0b0" opacity=".5"/>`).join('')}
<path d="M40 162c-10 0-14 8-26 14-6 3-8 8-8 12h68c0-4-2-9-8-12-12-6-16-14-26-14z" fill="url(#${id}b)"/><ellipse cx="40" cy="190" rx="34" ry="6" fill="url(#${id}b)"/><ellipse cx="40" cy="196" rx="30" ry="4" fill="#000" opacity=".25"/>
<circle cx="4" cy="70" r="1.6" class="wick"/><circle cx="76" cy="70" r="1.6" class="wick"/><circle cx="40" cy="78" r="1.6" class="wick"/>
${fl(4,69,0)}${fl(76,69,2)}${fl(40,77,1)}</svg>`}

/* one continuous kolam line around a grid of dots: a billiard path that bounces off the frame (single loop when gcd(m,n)=1) */
function kolam(m,n){const U=10,W=2*m,H=2*n,ok=(x,y)=>x>0&&x<W&&y>0&&y<H;
 let x=1,y=0,dx=1,dy=1;const P=[];const k0=`${x},${y},${dx},${dy}`;
 for(let g=0;g<5000;g++){P.push([x,y]);x+=dx;y+=dy;const c=[[dx,dy],[-dx,dy],[dx,-dy],[-dx,-dy]].find(([u,v])=>ok(x+u/2,y+v/2));[dx,dy]=c;if(`${x},${y},${dx},${dy}`===k0)break}
 const mid=(a,b)=>[(a[0]+b[0])/2*U,(a[1]+b[1])/2*U],N=P.length;
 let d=`M${mid(P[N-1],P[0]).map(v=>v.toFixed(1)).join(' ')}`;
 for(let i=0;i<N;i++){const p=P[i],q=P[(i+1)%N],e=mid(p,q);d+=`Q${(p[0]*U).toFixed(1)} ${(p[1]*U).toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`}
 const cx=m*U,cy=n*U,maxd=Math.hypot(m,n)*U;let dots='';
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){const px=(2*i+1)*U,py=(2*j+1)*U,dk=Math.hypot(px-cx,py-cy)/maxd;dots+=`<circle cx="${px}" cy="${py}" r="1.9" style="--dk:${dk.toFixed(3)}"/>`}
 const e=Math.max(m,n)*U+6;
 return`<svg class="sd-kol" viewBox="${(cx-e).toFixed(1)} ${(cy-e).toFixed(1)} ${(2*e).toFixed(1)} ${(2*e).toFixed(1)}" aria-hidden="true"><g><g class="dots">${dots}</g><path class="ln" d="${d}" pathLength="1000"/><path class="ln in" d="${d}" pathLength="1000"/></g></svg>`}

function countdown(el,dt){const pad=n=>String(n).padStart(2,'0');let t=0;
 const tick=()=>{let s=Math.max(0,Math.floor((dt-Date.now())/1000));const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);s%=60;
  el.innerHTML=[[d,d===1?'day':'days'],[pad(h),'hrs'],[pad(m),'mins'],[pad(s),'secs']].map(([v,l])=>`<span><b>${v}</b><small>${l}</small></span>`).join('')};
 tick();const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){if(!t)t=setInterval(tick,1000)}else{clearInterval(t);t=0}});io.observe(el)}

KITS.south={
/* ---------- opening: the temple doors and the bell ---------- */
open(st,ctx,finish,op){
 st.style.display='none';op.querySelector('.oph').textContent='Ring the bell to open the doors';
 const door=s=>`<div class="sd-door ${s}"><i class="st s1"></i><i class="st s2"></i><i class="pn p1"></i><i class="pn p2"><span class="med"></span></i><i class="pn p3"></i><i class="ring"></i></div>`;
 const bell=(x,y,cls)=>`<g class="${cls}" style="transform-origin:${x}px 0px"><path d="M${x} 0V${y}" stroke="#a87b2a" stroke-width="2.4" stroke-dasharray="4 2"/><g transform="translate(${x} ${y})"><circle r="4" cy="2" fill="none" stroke="#d8a543" stroke-width="2"/><path d="M-4 6c-12 2-15 20-16 34-1 6-6 9-6 12h52c0-3-5-6-6-12-1-14-4-32-16-34z" fill="url(#sdbg)"/><ellipse cy="52" rx="26" ry="5" fill="url(#sdbg)"/><ellipse cy="52" rx="26" ry="5" fill="none" stroke="#5a3a0c" stroke-opacity=".5"/><path d="M-12 22c4-2 20-2 24 0" stroke="#5a3a0c" stroke-opacity=".5" fill="none"/><circle class="clap" cy="58" r="4.5" fill="#8a5d16"/></g></g>`;
 const R=document.createElement('div');R.className='sd-op';
 R.innerHTML=`<div class="sd-glow"></div><div class="sd-doors">${door('l')}${door('r')}</div><div class="sd-jamb l"></div><div class="sd-jamb r"></div>
<div class="sd-lin">${toran(Math.max(400,innerWidth),7)}</div>${jas(2,13,'sd-opj')}
<button type="button" class="sd-bell" aria-label="Ring the bell to open your invitation"><svg viewBox="0 0 140 230" aria-hidden="true"><defs><linearGradient id="sdbg" x1="0" x2="1"><stop offset="0" stop-color="#5a3a0c"/><stop offset=".3" stop-color="#d8a543"/><stop offset=".45" stop-color="#fff0b0"/><stop offset=".65" stop-color="#c58f2e"/><stop offset="1" stop-color="#4a2f08"/></linearGradient></defs>${bell(42,120,'b1')}${bell(98,150,'b2')}</svg></button>
<canvas class="sd-pet"></canvas>`;
 op.appendChild(R);
 const b=R.querySelector('.sd-bell');
 b.addEventListener('click',()=>{if(R.classList.contains('rung'))return;R.classList.add('rung');b.disabled=true;
  if(RM()){finish(300);return}
  if(navigator.vibrate)navigator.vibrate([12,60,12]);
  setTimeout(()=>R.classList.add('open'),520);setTimeout(()=>petals(R.querySelector('.sd-pet')),900);finish(2700)});
},

sections(H,ctx){const {esc,b,g,dt,MON,DAYS,tm,city,V,list,evDate,evName,par}=ctx;
 const ix=m=>H.findIndex(s=>s.includes(m));
 const longest=Math.max(String(b.first).length,String(g.first).length);
 /* opening: the paper temple comes alive (scroll film, frames in cards/south/flight and flightc) */
 const ti=ix('id="s-title"');
 if(ti>=0)H[ti]=`<section class="kf-sec sd-fl" id="s-title" data-sc-act="pin" data-sc-span="5" aria-label="${esc(b.first)} and ${esc(g.first)}"><div data-sc-stage>
<canvas class="kf-cv" aria-hidden="true"></canvas>
<img class="kf-still" src="../cards/south/flight/001.jpg" alt="A temple wedding made of folded paper: the gopuram, banana trees and a kolam on a round paper base">
<div class="kf-cap on" data-kf-at="0"><p class="sh" lang="sa">॥ शुभ विवाहम् ॥</p><h1><span>${esc(b.first)}</span><i aria-hidden="true">♥</i><span>${esc(g.first)}</span></h1><p>two families, one sacred fire</p><p class="go">scroll to walk in</p></div>
<div class="kf-cap" data-kf-at="1"><p class="sh" lang="sa">॥ शुभ मंगलम् ॥</p><p>${esc(b.first)} and ${esc(g.first)}, together for this life and the next</p></div>
</div></section>`;
 /* I. the kolam */
 const kol=`<section class="sd-kact g-deep" id="s-kolam" data-sc-act="pin" data-sc-span="2.4" data-ch="१" data-fol="the invitation" aria-labelledby="sdInv"><div data-sc-stage class="sd-ks">
<h2 id="sdInv" class="sd-k1">with the blessings of our elders</h2>
<div class="sd-kw">${kolam(8,9)}<div class="sd-med" style="--fs:${Math.min(1,6.5/Math.max(4,longest)).toFixed(3)}"><p><span>${esc(b.first)}</span><i>and</i><span>${esc(g.first)}</span></p></div></div>
<div class="sd-k2"><p>${par.length?par.map(p=>`<span>${esc(p)}</span>`).join(' and '):'our families'} invite you to the wedding of their children, ${esc(b.name)} and ${esc(g.name)}.</p><p class="dl">${DAYS[dt.getDay()]}, ${dt.getDate()} ${MON[dt.getMonth()]} ${dt.getFullYear()}${city?`, ${esc(city)}`:''}</p></div>
<p class="sd-cue" aria-hidden="true">keep scrolling, the kolam is being drawn</p>
</div></section>`;
 const i1=ix('data-ch="१"');if(i1>=0)H[i1]=kol;
 /* II. muhurtham: the lamps */
 const cel=list.length?`<section class="sd-cel g-deep" data-sc-act="flow" data-ch="२" data-fol="the celebrations" aria-labelledby="sdCel"><div class="sd-tb" aria-hidden="true"></div>${jas(7,29)}
<header class="sd-hd pad"><h2 id="sdCel">the celebrations</h2><p>${list.length>1?'A lamp is lit for each celebration. Tap one for directions or to add it to your calendar.':'A lamp is lit for the day. Tap it for directions or to add it to your calendar.'}</p></header>
<ol class="sd-ls pad">${list.map((e,i)=>{const q=evDate(e);return`<li><button type="button" class="sd-row" data-ev="${i}"><span class="sd-lamp">${lamp()}</span><span class="sd-tx"><span class="dt">${q.n?`<b>${q.n}</b> ${q.ml}`:''}${q.w?`<em>${esc(q.w)}</em>`:''}</span><span class="nm">${esc(evName(e))}</span><span class="tm">${esc(e.time||'')}${(e.place||V.name)?` &middot; ${esc(e.place||V.name)}`:''}</span><u>Directions and calendar</u></span></button></li>`}).join('')}</ol>
<div class="sd-tb b" aria-hidden="true"></div></section>`:'';
 const i2=ix('id="s-cel"');if(i2>=0){if(cel)H[i2]=cel;else H.splice(i2,1)}
 /* III. the daily calendar */
 const today=new Date();today.setHours(12,0,0,0);const wd=new Date(dt);wd.setHours(12,0,0,0);const gap=Math.round((wd-today)/86400000);
 const extra=gap>1?Math.min(2,gap-1):0;const pages=[];for(let k=extra;k>=0;k--){const x=new Date(today);x.setDate(x.getDate()+k);pages.push(x)}
 const sheet=(x,cls,inner)=>`<div class="sd-sh ${cls}${x.getDay()===0?' sun':''}"><p class="mo">${MON[x.getMonth()]} ${x.getFullYear()}</p><p class="n">${x.getDate()}</p><p class="w">${DAYS[x.getDay()]}</p>${inner||''}</div>`;
 const day=`<section class="sd-day ch g-paper pad" data-sc-act="flow" data-ch="३" data-fol="the day and the place" aria-labelledby="sdDay">${jas(6,53,'',1)}
<h2 id="sdDay" class="sd-h2">the day and the place</h2>
<div class="sd-cal${RM()?' torn':''}"><span class="nail" aria-hidden="true"></span><span class="cord" aria-hidden="true"></span>
<div class="sd-board" aria-hidden="true"><svg viewBox="0 0 120 60" class="gop"><path d="M30 60V48h60v12zM36 48V38h48v10zM42 38V29h36v9zM48 29v-8h24v8zM54 21v-7h12v7z" fill="#8e1a1d"/><path d="M56 14c0-6 8-6 8 0z" fill="#eab452"/><path d="M60 3v5" stroke="#eab452" stroke-width="2"/>${[48,38,29,21].map((y,k)=>`<path d="M${30+k*6} ${y}h${60-k*12}" stroke="#eab452" stroke-width="1.2"/>`).join('')}</svg><p>${esc(b.first)} &amp; ${esc(g.first)}</p></div>
<div class="sd-pad"><div class="sd-sh wed" id="sdWed" tabindex="-1"><p class="mo">${MON[dt.getMonth()]} ${dt.getFullYear()}</p><p class="n">${dt.getDate()}</p><p class="w">${DAYS[dt.getDay()]}</p><p class="mu">muhurtham, ${esc(tm)}</p><p class="our">our wedding day</p>${ctx.daysLeft>0?`<div class="sd-cd" role="timer" aria-label="Time until the wedding"></div>`:''}<a class="lnk" data-act="cal" href="#">Add it to your calendar</a></div>
${pages.map((x,k)=>sheet(x,'tear',k===pages.length-1?'<p class="hint">today</p>':'')).join('')}</div>
<button type="button" class="sd-tb2" aria-label="Tear off today's page to see the wedding date"></button>
<p class="sd-tap" aria-hidden="true">tap the calendar to tear off the page</p></div>
<div class="place"><p class="k">At</p><h3>${esc(V.name||'')}</h3><p class="a">${esc(V.addr||'')}</p><a class="lnk" data-act="map" href="#">Get directions</a></div></section>`;
 const i3=ix('data-ch="३"');if(i3>=0)H[i3]=day;
},

after(story,ctx){
 story.querySelectorAll('section[data-ch]').forEach(s=>{try{Object.defineProperty(s,'onclick',{configurable:true,get(){return null},set(){}})}catch(e){}});
 // opening scroll film
 const fl=story.querySelector('.sd-fl');if(fl&&window.kkFlight)window.kkFlight(fl,{base:'../cards/south/',main:'flight',finale:'flightc',crop:[960,620],cx:640,finCrop:860,finCx:640,split:.8,y:.4,bg:'#24120b'});
 // hero: mango leaves over the temple corridor
 const hs=story.querySelector('#s-title .h-stage');if(hs){const t=document.createElement('div');t.className='sd-htor';t.setAttribute('aria-hidden','true');t.innerHTML=toran(800,3);hs.insertBefore(t,hs.querySelector('.h-copy'))}
 // lamps light as their celebration arrives
 const rows=[...story.querySelectorAll('.sd-row')];
 if(RM())rows.forEach(r=>r.classList.add('lit'));
 else{const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('lit');io.unobserve(x.target)}}),{threshold:.6,rootMargin:'0px 0px -12% 0px'});rows.forEach(r=>io.observe(r))}
 // the calendar
 const C=story.querySelector('.sd-cal');
 if(C){const cd=C.querySelector('.sd-cd');if(cd)countdown(cd,ctx.dt);const bt=C.querySelector('.sd-tb2');
  if(C.classList.contains('torn')){bt.disabled=true;bt.hidden=true}
  bt.addEventListener('click',()=>{if(C.classList.contains('tearing'))return;C.classList.add('tearing');bt.disabled=true;
   const sh=[...C.querySelectorAll('.sd-sh.tear')].reverse();
   const end=()=>{C.classList.add('torn');bt.hidden=true;C.querySelector('#sdWed').focus({preventScroll:true})};
   if(RM()){end();return}
   sh.forEach((s,k)=>setTimeout(()=>s.classList.add('off'),k*420));setTimeout(end,sh.length*420+700)})}
 // reply and ending: temple border and jasmine
 const rep=story.querySelector('#reply');if(rep)rep.insertAdjacentHTML('afterbegin',jas(6,71,'',1));
 const cs=story.querySelector('#s-colo [data-sc-stage]');if(cs){cs.insertAdjacentHTML('afterbegin',`<div class="sd-cb" aria-hidden="true"><div class="sd-tb"></div>${jas(6,91,'',1)}</div>`)}
}};

function petals(cv){const dpr=Math.min(2,devicePixelRatio||1),w=cv.width=innerWidth*dpr,h=cv.height=innerHeight*dpr,g=cv.getContext('2d');const P=[];
 for(let i=0;i<38;i++)P.push({x:Math.random()*w,y:-Math.random()*h*.7-20,s:(5+Math.random()*5)*dpr,vy:(.7+Math.random()*1.1)*dpr,a:Math.random()*6,va:(Math.random()-.5)*.03,ph:Math.random()*6,bud:Math.random()<.35});
 const fl=p=>{g.save();g.translate(p.x,p.y);g.rotate(p.a);if(p.bud){g.fillStyle='#fffdf4';g.beginPath();g.ellipse(0,0,p.s*.45,p.s*.95,0,0,6.283);g.fill();g.fillStyle='#8fb05a';g.beginPath();g.ellipse(0,-p.s*.9,p.s*.2,p.s*.25,0,0,6.283);g.fill()}
  else{g.fillStyle='#fffdf4';for(let k=0;k<5;k++){g.rotate(1.2566);g.beginPath();g.ellipse(0,-p.s*.55,p.s*.28,p.s*.55,0,0,6.283);g.fill()}g.fillStyle='#f3d98a';g.beginPath();g.arc(0,0,p.s*.16,0,6.283);g.fill()}g.restore()};
 const step=()=>{g.clearRect(0,0,w,h);let alive=0;P.forEach(p=>{p.y+=p.vy;p.ph+=.02;p.x+=Math.sin(p.ph)*.5*dpr;p.a+=p.va;if(p.y<h+30){alive++;g.globalAlpha=.95;fl(p)}});if(alive&&document.body.contains(cv))requestAnimationFrame(step)};requestAnimationFrame(step)}
})();
