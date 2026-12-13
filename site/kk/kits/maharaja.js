/* Royal Maharaja kit: velvet parda, royal farmaan, jharokha facade, the broken seal */
(()=>{
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const ini=n=>Array.from(String(n||'').trim())[0]||'';
let uid=0;

/* a wax seal; with pieces>0 it is cut into shards that can fall away */
function seal(ctx,pieces){const id='mhs'+(++uid),r=rnd(97+uid*31),N=30;let pts=[];
 for(let i=0;i<N;i++){const a=i/N*Math.PI*2,rr=92+(r()-.5)*9+(i%5===0?6:0);pts.push([Math.cos(a)*rr,Math.sin(a)*rr])}
 let d='';for(let i=0;i<N;i++){const p=pts[i],q=pts[(i+1)%N],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];d+=(i?'':`M${((pts[N-1][0]+p[0])/2).toFixed(1)} ${((pts[N-1][1]+p[1])/2).toFixed(1)}`)+`Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`}
 const I=`${ctx.esc(ini(ctx.b.first))}<tspan class="amp" font-size="34" dx="2" dy="-4">&amp;</tspan><tspan dx="2" dy="4">${ctx.esc(ini(ctx.g.first))}</tspan>`;
 const art=`<path d="${d}Z" fill="url(#${id}g)"/><path d="${d}Z" fill="none" stroke="#4a0414" stroke-opacity=".5" stroke-width="2"/>
<circle r="66" fill="url(#${id}h)"/><circle r="66" fill="none" stroke="#5a0618" stroke-width="5" stroke-opacity=".55"/><circle r="66" fill="none" stroke="#ff9fb0" stroke-opacity=".28" stroke-width="1.6" transform="translate(-1.2 -1.6)"/>
<circle r="57" fill="none" stroke="#5a0618" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="2 4.2"/>
${Array.from({length:12},(_,i)=>`<path d="M0 -84 l4 7 -4 4 -4 -4z" fill="#5a0618" fill-opacity=".35" transform="rotate(${i*30})"/>`).join('')}
<text y="17" text-anchor="middle" font-size="54" class="ini sh">${I}</text><text y="16" text-anchor="middle" font-size="54" class="ini">${I}</text>`;
 const defs=`<radialGradient id="${id}g" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#e04c66"/><stop offset=".45" stop-color="#a8163a"/><stop offset="1" stop-color="#55051a"/></radialGradient><radialGradient id="${id}h" cx="60%" cy="66%" r="70%"><stop offset="0" stop-color="#7a0a26"/><stop offset=".8" stop-color="#9c1435"/><stop offset="1" stop-color="#b8264a"/></radialGradient>`;
 if(!pieces)return`<svg class="mh-wax" viewBox="-110 -110 220 220" aria-hidden="true"><defs>${defs}</defs>${art}</svg>`;
 // crack lines from a point near the centre, jagged, shared between neighbouring shards
 const ox=(r()-.5)*24,oy=(r()-.5)*24,A=[];let a0=r()*6.28;for(let k=0;k<pieces;k++)A.push(a0+k/pieces*Math.PI*2+(r()-.5)*.5);
 const B=A.map(a=>{const L=[[ox,oy]];for(let s=1;s<=5;s++){const rr=s/5*125,j=(r()-.5)*.32;L.push([ox+Math.cos(a+j)*rr,oy+Math.sin(a+j)*rr])}return L});
 const f=p=>p.map(v=>v.toFixed(1)).join(' ');
 const clips=A.map((a,k)=>{const b1=B[k],b2=B[(k+1)%pieces];let a2=A[(k+1)%pieces];if(a2<a)a2+=Math.PI*2;const arc=[];for(let s=1;s<6;s++){const aa=a+(a2-a)*s/6;arc.push([ox+Math.cos(aa)*130,oy+Math.sin(aa)*130])}
  return`<clipPath id="${id}c${k}"><polygon points="${[...b1,...arc,...b2.slice().reverse()].map(f).join(',')}"/></clipPath>`}).join('');
 const shards=A.map((a,k)=>{let a2=A[(k+1)%pieces];if(a2<a)a2+=Math.PI*2;const m=(a+a2)/2,dx=Math.cos(m),dy=Math.sin(m);
  return`<g class="pc" style="--cx:${(dx*3.5).toFixed(1)}px;--cy:${(dy*3.5).toFixed(1)}px;--tx:${(dx*90+(r()-.5)*60).toFixed(0)}px;--ty:${(420+r()*240).toFixed(0)}px;--r:${((r()-.5)*160).toFixed(0)}deg;--d:${(k*55+r()*60).toFixed(0)}ms"><g clip-path="url(#${id}c${k})"><use href="#${id}a"/></g></g>`}).join('');
 const cracks=B.map(L=>`<polyline points="${L.map(f).join(',')}"/>`).join('');
 return`<svg class="mh-wax" viewBox="-110 -110 220 220" aria-hidden="true" overflow="visible"><defs>${defs}<clipPath id="${id}b"><path d="${d}Z"/></clipPath><g id="${id}a">${art}</g>${clips}</defs>${shards}<g class="cr" clip-path="url(#${id}b)">${cracks}</g></svg>`}

/* cusped jharokha arch as a polygon in % of a w:h box */
function arch(w,h,ys,cusps,amp,raw){const c=(w*w/4+ys*ys)/w,L=[],th0=Math.PI,th1=Math.atan2(-ys,w/2-c)+Math.PI*2,n=48;
 for(let i=0;i<=n;i++){const s=i/n,th=th0+(th1-th0)*s;let x=c+Math.cos(th)*c,y=ys+Math.sin(th)*c;
  if(cusps){const k=Math.pow(1-Math.abs(Math.sin(cusps*Math.PI*s)),3)*amp*(s>0&&s<1?1:0);const nx=-Math.cos(th),ny=-Math.sin(th);x+=nx*k;y+=ny*k}L.push([x,y])}
 const R=L.slice(0,-1).reverse().map(([x,y])=>[w-x,y]);const P=[[0,h],...L,...R,[w,h]];if(raw)return P.map(([x,y])=>`${x.toFixed(2)} ${y.toFixed(2)}`).join(' L');
 return'polygon('+P.map(([x,y])=>`${(x/w*100).toFixed(2)}% ${(y/h*100).toFixed(2)}%`).join(',')+')'}

function countdown(el,dt){const pad=n=>String(n).padStart(2,'0');let t=0;
 const tick=()=>{let s=Math.max(0,Math.floor((dt-Date.now())/1000));const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);s%=60;
  el.innerHTML=[[d,d===1?'day':'days'],[pad(h),'hrs'],[pad(m),'mins'],[pad(s),'secs']].map(([v,l])=>`<span><b>${v}</b><small>${l}</small></span>`).join('')};
 tick();const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){if(!t)t=setInterval(tick,1000)}else{clearInterval(t);t=0}});io.observe(el)}

const orn=`<svg class="mh-orn" viewBox="0 0 240 24" aria-hidden="true"><path d="M4 12H92M148 12H236" stroke="currentColor" stroke-width="1"/><path d="M92 12c8-10 18-10 22 0-4 10-14 10-22 0zM148 12c-8-10-18-10-22 0 4 10 14 10 22 0z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M120 3l6 9-6 9-6-9z" fill="currentColor"/><circle cx="100" cy="12" r="1.6" fill="currentColor"/><circle cx="140" cy="12" r="1.6" fill="currentColor"/></svg>`;
const corner=`<svg viewBox="0 0 90 90" aria-hidden="true"><path d="M4 86V30C4 14 14 4 30 4h56" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 86V34c0-12 10-22 22-22h52" fill="none" stroke="currentColor" stroke-width=".9"/><path d="M12 12c10 0 18 6 20 16-10-2-18-8-20-16z" fill="currentColor"/><path d="M30 30c6-10 18-10 24-2-8 6-18 6-24 2zM30 30c-10 6-10 18-2 24 6-8 6-18 2-24z" fill="none" stroke="currentColor" stroke-width="1.1"/><circle cx="58" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="58" r="2" fill="currentColor"/><circle cx="70" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="70" r="1.2" fill="currentColor"/></svg>`;
const frame4=`<span class="mh-cn tl">${corner}</span><span class="mh-cn tr">${corner}</span><span class="mh-cn bl">${corner}</span><span class="mh-cn br">${corner}</span>`;

KITS.maharaja={
/* ---------- opening: velvet parda drawn up by a tasselled rope ---------- */
open(st,ctx,finish,op){
 st.style.display='none';op.querySelector('.oph').textContent='Pull the tassel to draw the curtains';
 const W=innerWidth,K=8,wid=[14,12,15,11,14,12,13,12];let acc=0;const xs=wid.map(w=>{const x=acc;acc+=w;return x});
 const panel=side=>`<div class="mh-pan ${side}">${wid.map((w,k)=>`<div class="mh-st" style="--t:${(k/(K-1)).toFixed(3)};--lf:${Math.pow(k/(K-1),1.35).toFixed(3)};--x:${xs[k]};left:${xs[k]}%;width:${w+5}%;--sh:${k%2?.9:1.05}">${k===K-1?'<i class="zr"></i>':''}<i class="fr"></i></div>`).join('')}</div>`;
 // pelmet with festoon swags, zari band and fringe
 const H=W<700?128:158,hb=W<700?38:46,n=Math.max(3,Math.round(W/190)),sw=W/n;let sw_='';
 for(let i=0;i<n;i++){const x0=i*sw,x1=x0+sw,D=H-26;const cu=dd=>`M${x0} ${hb} C${x0+sw*.18} ${dd} ${x1-sw*.18} ${dd} ${x1} ${hb}`;
  sw_+=`<path d="${cu(D)}Z" fill="url(#mhv)"/>`+[.5,.68,.84].map(k=>`<path d="${cu(hb+(D-hb)*k)}" fill="none" stroke="#12031c" stroke-opacity=".5" stroke-width="2.2"/><path d="${cu(hb+(D-hb)*k+2.5)}" fill="none" stroke="#c58ad8" stroke-opacity=".16" stroke-width="1.4"/>`).join('')+
  `<path d="${cu(D-4)}" fill="none" stroke="url(#mhgd)" stroke-width="5"/><path d="${cu(D+5)}" fill="none" stroke="#e9b95a" stroke-width="15" stroke-dasharray="1.3 2.3"/>`}
 for(let i=0;i<=n;i++){const x=i*sw;sw_+=`<g transform="translate(${x} ${hb})"><path d="M0 0v10" stroke="#e9b95a" stroke-width="2"/><circle cy="14" r="6" fill="url(#mhgd)"/><path d="M-6 18h12l5 30h-22z" fill="#d8a64a"/><path d="M-5 20v28M-2 20v29M1 20v29M4 20v28" stroke="#8a5d16" stroke-width=".8"/><rect x="-7" y="18" width="14" height="4" fill="#9b1134"/></g>`}
 const pel=`<svg class="mh-pel" viewBox="0 0 ${W} ${H+30}" width="${W}" height="${H+30}" aria-hidden="true"><defs><linearGradient id="mhv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d0b40"/><stop offset=".55" stop-color="#4b1766"/><stop offset="1" stop-color="#21072f"/></linearGradient><linearGradient id="mhgd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".45" stop-color="#e9b95a"/><stop offset="1" stop-color="#8a5d16"/></linearGradient><pattern id="mhz" width="22" height="${hb}" patternUnits="userSpaceOnUse"><rect width="22" height="${hb}" fill="#2a0a3a"/><path d="M11 ${hb*.28}l6 ${hb*.22}-6 ${hb*.22}-6-${hb*.22}z" fill="none" stroke="#e9b95a" stroke-width="1.2"/><circle cx="0" cy="${hb/2}" r="1.6" fill="#e9b95a"/></pattern></defs>
<rect width="${W}" height="${hb}" fill="url(#mhz)"/><rect y="3" width="${W}" height="2" fill="#e9b95a"/><rect y="${hb-5}" width="${W}" height="2" fill="#e9b95a"/>${sw_}</svg>`;
 const tassel=`<svg class="mh-tas" viewBox="0 0 80 150" aria-hidden="true"><defs><radialGradient id="mhtb" cx="38%" cy="30%" r="70%"><stop offset="0" stop-color="#fff3c4"/><stop offset=".4" stop-color="#e9b95a"/><stop offset="1" stop-color="#6e4710"/></radialGradient><linearGradient id="mhts" x1="0" x2="1"><stop offset="0" stop-color="#7a5212"/><stop offset=".35" stop-color="#f2cd72"/><stop offset=".6" stop-color="#d9a547"/><stop offset="1" stop-color="#5e3e0c"/></linearGradient></defs>
<ellipse cx="40" cy="10" rx="7" ry="9" fill="none" stroke="#e9b95a" stroke-width="3"/><path d="M40 18c-14 4-18 18-14 28h28c4-10 0-24-14-28z" fill="url(#mhtb)"/><ellipse cx="40" cy="47" rx="16" ry="4.5" fill="#9b1134" stroke="#e9b95a" stroke-width="1.5"/>
${[30,35,40,45,50].map(x=>`<circle cx="${x}" cy="47" r="1.4" fill="#ffe7a3"/>`).join('')}<path d="M26 50h28l4 12H22z" fill="url(#mhtb)"/><path d="M22 62h36l9 78c-18 6-36 6-54 0z" fill="url(#mhts)"/>
${Array.from({length:15},(_,i)=>{const x=24+i*2.3;return`<path d="M${x} 63 L${13+i*3.85} 139" stroke="#6b470f" stroke-opacity=".55" stroke-width=".7"/>`}).join('')}<path d="M18 92c14 4 30 4 44 0" stroke="#9b1134" stroke-width="3" fill="none"/><path d="M18 92c14 4 30 4 44 0" stroke="#ffe7a3" stroke-width="1" stroke-dasharray="1 3" fill="none"/></svg>`;
 const R=document.createElement('div');R.className='mh-op';
 R.innerHTML=`<div class="mh-bloom"></div><div class="mh-back l"></div><div class="mh-back r"></div>${panel('l')}${panel('r')}${pel}<div class="mh-pull"><span class="cord"></span><button type="button" class="mh-tb" aria-label="Pull the tassel to open your invitation">${tassel}</button></div><canvas class="mh-dust"></canvas>`;
 op.appendChild(R);
 const btn=R.querySelector('.mh-tb');
 btn.addEventListener('click',()=>{if(R.classList.contains('pulled'))return;R.classList.add('pulled');btn.disabled=true;
  if(RM()){finish(300);return}
  setTimeout(()=>{R.classList.add('draw');dust(R.querySelector('.mh-dust'),H)},280);finish(2500)},{once:false});
},

sections(H,ctx){const {esc,b,g,dt,MON,DAYS,tm,city,V,list,evDate,evName,phEv,par,VENUE}=ctx;
 const ix=m=>H.findIndex(s=>s.includes(m));
 const yr=dt.getFullYear(),dd=dt.getDate(),ord=dd+(dd%10===1&&dd!==11?'st':dd%10===2&&dd!==12?'nd':dd%10===3&&dd!==13?'rd':'th');
 /* I. the royal farmaan */
 const farm=`<section class="mh-farm g-deep" id="s-farm" data-sc-act="pin" data-sc-span="2.2" data-ch="१" data-fol="the invitation" aria-labelledby="mhInv"><div data-sc-stage class="mh-fs">
<h2 id="mhInv" class="mh-kick">the invitation</h2>
<div class="mh-scroll"><div class="mh-rod t" aria-hidden="true"><i></i></div>
<div class="mh-sheet"><div class="mh-in">
<p class="shl" lang="sa">॥ श्री गणेशाय नमः ॥</p>
<p class="lead">With the blessings of our elders</p>
${par.length?`<p class="par">${par.map(p=>`<span>${esc(p)}</span>`).join('<i>and</i>')}</p>`:'<p class="par"><span>our families</span></p>'}
<p class="req">request the honour of your presence at the wedding of their children</p>
${orn}
<p class="nm"><span>${esc(b.first)}</span><i>and</i><span>${esc(g.first)}</span></p>
${orn}
<p class="on">on ${DAYS[dt.getDay()]}, the ${ord} of ${MON[dt.getMonth()]} ${yr}<br>${esc(tm)}${V.name?`, ${esc(V.name)}`:''}${city?`, ${esc(city)}`:''}</p>
<p class="bl">Your presence is the blessing we hope for most.</p>
<div class="mh-fseal">${seal(ctx,0)}</div>
</div></div>
<div class="mh-rod b" aria-hidden="true"><i></i></div></div>
<p class="mh-cue" aria-hidden="true">keep scrolling to unroll the farmaan</p>
</div></section>`;
 const i1=ix('data-ch="१"');if(i1>=0)H[i1]=farm;
 /* II. jharokha facade */
 const AR=arch(100,150,58,5,5.5),AO=arch(100,150,58,0,0);
 const cel=list.length?`<section class="mh-cel g-deep" data-sc-act="flow" data-ch="२" data-fol="the celebrations" aria-labelledby="mhCel" style="--arch:${AR};--archo:${AO}">
<div class="mh-sky" aria-hidden="true">${skyline()}</div>
<header class="mh-hd pad"><h2 id="mhCel">the celebrations</h2><p>${list.length>1?`${list.length} evenings in the palace. Each window lights as you reach it; tap one for directions.`:'One evening in the palace. Tap the window for directions.'}</p></header>
<div class="mh-fac pad" style="--n:${list.length<=5?list.length:Math.ceil(list.length/2)}">${list.map((e,i)=>{const q=evDate(e),ph=phEv(e.k);return`<div class="mh-w"><button type="button" class="mh-jh" data-ev="${i}">
<span class="mh-win"><span class="mh-roof" aria-hidden="true">${roof()}</span><span class="mh-ao"><span class="mh-ai">${ph?`<img src="${ph}" alt="" loading="lazy" onerror="this.remove()">`:''}<span class="mh-lamp"></span></span></span><span class="mh-sill" aria-hidden="true"><i></i></span></span>
<span class="mh-tx"><span class="dt">${q.n?`${q.n} ${q.m}`:''}${q.w?` <em>${esc(q.w)}</em>`:''}</span><span class="nm">${esc(evName(e))}</span><span class="tm">${esc(e.time||'')}${(e.place||V.name)?`<br><i>${esc(e.place||V.name)}</i>`:''}</span><u>Directions and calendar</u></span></button></div>`}).join('')}</div>
<div class="mh-plinth" aria-hidden="true"></div></section>`:'';
 const i2=ix('id="s-cel"');if(i2>=0){if(cel)H[i2]=cel;else H.splice(i2,1)}
 /* III. break the seal */
 const dLeft=ctx.daysLeft;
 const day=`<section class="mh-day ch g-photo pad" data-sc-act="flow" data-ch="३" data-fol="the day and the place" aria-labelledby="mhDay"><div class="bgw" data-sc-parallax="1.4" aria-hidden="true"><img class="bgp" src="${VENUE}" alt="" loading="lazy"></div>
<h2 id="mhDay" class="mh-h2">the day and the place</h2>
<div class="mh-letter${RM()?' broken open':''}"><div class="mh-paper">${frame4}
<div class="mh-rv" id="mhRv" tabindex="-1"><p class="k">the wedding is on</p><p class="dd">${dd}</p><p class="my">${MON[dt.getMonth()]} ${yr}</p><p class="wd">${DAYS[dt.getDay()]}, ${esc(tm)}</p>${dLeft>0?`<div class="mh-cd" role="timer" aria-label="Time until the wedding"></div>`:''}<a class="lnk" data-act="cal" href="#">Add it to your calendar</a></div></div>
<div class="mh-flap" aria-hidden="true"></div>
<button type="button" class="mh-sb" aria-label="Break the seal to reveal the date">${seal(ctx,7)}</button>
<p class="mh-tap" aria-hidden="true">tap the seal to break it</p></div>
<div class="place"><p class="k">At</p><h3>${esc(V.name||'')}</h3><p class="a">${esc(V.addr||'')}</p><a class="lnk" data-act="map" href="#">Get directions</a></div></section>`;
 const i3=ix('data-ch="३"');if(i3>=0)H[i3]=day;
},

after(story,ctx){
 // the engine binds chip toggles to every [data-ch]; keep sections out of it so the reply form works
 story.querySelectorAll('section[data-ch]').forEach(s=>{try{Object.defineProperty(s,'onclick',{configurable:true,get(){return null},set(){}})}catch(e){}});
 // hero: a gold arch frames the courtyard
 const hs=story.querySelector('#s-title .h-stage');if(hs){const a=document.createElement('div');a.className='mh-harch';a.setAttribute('aria-hidden','true');const pts=arch(100,150,58,7,4,1),po=arch(100,150,58,0,0,1);a.innerHTML=`<svg viewBox="-2 -2 104 154" preserveAspectRatio="none"><path d="M${po}" fill="none" stroke="url(#mhha)" stroke-width="1.2" vector-effect="non-scaling-stroke"/><path d="M${pts}" fill="none" stroke="url(#mhha)" stroke-width="1" vector-effect="non-scaling-stroke" transform="translate(4 5) scale(.92 .94)"/><defs><linearGradient id="mhha" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dc8e"/><stop offset=".55" stop-color="#e9b95a" stop-opacity=".5"/><stop offset="1" stop-color="#e9b95a" stop-opacity="0"/></linearGradient></defs></svg>`;hs.insertBefore(a,hs.querySelector('.h-copy'))}
 // windows light up as they arrive
 const ws=[...story.querySelectorAll('.mh-jh')];
 if(RM())ws.forEach(w=>w.classList.add('lit'));
 else{const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('lit');io.unobserve(x.target)}}),{threshold:.55});ws.forEach(w=>io.observe(w))}
 // the seal
 const L=story.querySelector('.mh-letter');
 if(L){const cd=L.querySelector('.mh-cd');if(cd)countdown(cd,ctx.dt);
  const sb=L.querySelector('.mh-sb');
  if(L.classList.contains('broken')){sb.disabled=true;sb.setAttribute('aria-hidden','true');sb.tabIndex=-1}
  sb.addEventListener('click',()=>{if(L.classList.contains('broken'))return;
   const done=()=>{L.classList.add('open');sb.disabled=true;sb.setAttribute('aria-hidden','true');L.querySelector('#mhRv').focus({preventScroll:true})};
   if(RM()){L.classList.add('broken');done();return}
   L.classList.add('crack');if(navigator.vibrate)navigator.vibrate(20);
   setTimeout(()=>L.classList.add('broken'),380);setTimeout(done,1000)})}
 // the farmaan text always fits its parchment, whatever the names
 const mi=story.querySelector('.mh-in');if(mi){const fit=()=>{let z=1;mi.style.setProperty('--fz',1);const bl=mi.querySelector('.bl'),over=()=>bl.offsetTop+bl.offsetHeight>mi.clientHeight*.85;for(let k=0;k<14&&over();k++){z-=.04;mi.style.setProperty('--fz',z.toFixed(2))}};fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit)}
 // reply: a gold filigree frame around the card
 const f=story.querySelector('#rf');if(f){const w=document.createElement('div');w.className='mh-fil';w.innerHTML=frame4+`<span class="mh-crest" aria-hidden="true">${roof()}</span>`;f.parentNode.insertBefore(w,f);w.appendChild(f)}
 // ending: framed like a palace window
 const cs=story.querySelector('#s-colo [data-sc-stage]');if(cs){const fr=document.createElement('div');fr.className='mh-cfr';fr.setAttribute('aria-hidden','true');fr.innerHTML=frame4;cs.insertBefore(fr,cs.firstChild)}
}};

function roof(){return`<svg viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M100 2c-3 6-3 10 0 14 3-4 3-8 0-14z" fill="#e9b95a"/><path d="M100 16C70 18 40 30 8 52h184C160 30 130 18 100 16z" fill="currentColor"/><path d="M8 52C40 30 70 18 100 16s60 14 92 36" fill="none" stroke="#e9b95a" stroke-width="2.4"/><path d="M2 52h196v8H2z" fill="#e9b95a"/><path d="M2 60h196v6H2z" fill="currentColor"/>${Array.from({length:13},(_,i)=>`<circle cx="${10+i*15}" cy="63" r="1.8" fill="#e9b95a"/>`).join('')}</svg>`}
function skyline(){const r=rnd(41);let s='',x=-20;while(x<1460){const w=60+r()*90,h=40+r()*60;s+=`<rect x="${x}" y="${200-h}" width="${w}" height="${h+2}"/>`;if(r()>.35){const cx=x+w/2,dw=w*.32;s+=`<path d="M${cx-dw} ${200-h} C${cx-dw} ${200-h-dw*1.1} ${cx} ${200-h-dw*1.3} ${cx} ${200-h-dw*1.7} C${cx} ${200-h-dw*1.3} ${cx+dw} ${200-h-dw*1.1} ${cx+dw} ${200-h}z"/><rect x="${cx-1}" y="${200-h-dw*1.7-9}" width="2" height="10"/>`}
 else{for(let k=0;k<2;k++){const cx=x+w*(k?.78:.22);s+=`<path d="M${cx-12} ${200-h} q12-22 24 0z"/><rect x="${cx-11}" y="${200-h-2}" width="22" height="3"/>`}}x+=w-2}
 return`<svg viewBox="0 0 1440 200" preserveAspectRatio="xMidYMax slice"><g fill="currentColor">${s}</g></svg>`}

function dust(cv,top){const dpr=Math.min(2,devicePixelRatio||1),w=cv.width=innerWidth*dpr,h=cv.height=innerHeight*dpr,g=cv.getContext('2d');const P=[];const t0=performance.now();
 const C=['#fff1c1','#f2cd72','#e9b95a','#ffd98a'];
 const step=t=>{const el=t-t0;if(el<1900)for(let i=0;i<7;i++)P.push({x:Math.random()*w,y:(top*.8+Math.random()*40)*dpr,vy:(.6+Math.random()*1.6)*dpr,vx:(Math.random()-.5)*.6*dpr,r:(.6+Math.random()*1.8)*dpr,p:Math.random()*6,c:C[i%4]});
  g.clearRect(0,0,w,h);for(let i=P.length-1;i>=0;i--){const p=P[i];p.y+=p.vy;p.x+=p.vx+Math.sin((p.y+p.p*40)/50)*.3*dpr;p.vy*=1.004;p.p+=.18;if(p.y>h+10){P.splice(i,1);continue}
   g.globalAlpha=.45+.55*Math.abs(Math.sin(p.p));g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fill();if(p.r>1.6*dpr){g.globalAlpha*=.35;g.fillRect(p.x-p.r*3,p.y-.3*dpr,p.r*6,.6*dpr);g.fillRect(p.x-.3*dpr,p.y-p.r*3,.6*dpr,p.r*6)}}
  if(P.length&&document.body.contains(cv))requestAnimationFrame(step)};requestAnimationFrame(step)}
})();
