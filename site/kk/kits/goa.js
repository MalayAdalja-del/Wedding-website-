/* Saath Samundar: a message in a bottle, boarding passes, a sinking sun, footprints in the sand */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const G='../cards/goa/';

// one wave layer: a sine strip twice the screen wide, so it can slide forever
const wave=(cls,amp,len,top)=>{let d=`M0 ${top}`;for(let x=0;x<2880;x+=len)d+=` q${len/4} ${-amp} ${len/2} 0 t${len/2} 0`;
 return`<div class="ga-w ${cls}" aria-hidden="true"><svg viewBox="0 0 2880 120" preserveAspectRatio="none"><path class="f" d="${d} V121 H0Z"/><path class="l" d="${d}" fill="none"/></svg></div>`};
const bottle=`<svg class="ga-bsvg" viewBox="-10 -20 340 150" aria-hidden="true"><defs>
<linearGradient id="gaGl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9fbf6" stop-opacity=".75"/><stop offset=".35" stop-color="#9fd8cf" stop-opacity=".34"/><stop offset="1" stop-color="#2d7f80" stop-opacity=".55"/></linearGradient>
<linearGradient id="gaPp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8ea"/><stop offset=".5" stop-color="#f1e0c2"/><stop offset="1" stop-color="#d9c09a"/></linearGradient>
<linearGradient id="gaCk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a774"/><stop offset="1" stop-color="#9c6a3e"/></linearGradient>
<clipPath id="gaIn"><path d="M24 20 Q20 20 20 30 V92 Q20 102 30 102 H196 Q214 102 230 82 Q238 74 252 73 H286 V49 H252 Q238 48 230 40 Q214 20 196 20Z"/></clipPath></defs>
<ellipse cx="150" cy="114" rx="120" ry="6" fill="#0d3f49" opacity=".14"/>
<g class="ga-clp" clip-path="url(#gaIn)"><g class="ga-pp"><rect x="40" y="44" width="200" height="34" rx="17" fill="url(#gaPp)"/><path d="M58 50 V72 M80 47 V75" stroke="#c9ad85" stroke-width="1.2"/><path d="M146 44 V78 M152 44 V78" stroke="#e0705a" stroke-width="2.4"/><path d="M149 78 q-6 10 -14 12 M149 78 q6 9 14 11" stroke="#e0705a" stroke-width="2" fill="none" stroke-linecap="round"/></g></g>
<path d="M24 20 Q20 20 20 30 V92 Q20 102 30 102 H196 Q214 102 230 82 Q238 74 252 73 H286 V49 H252 Q238 48 230 40 Q214 20 196 20Z" fill="url(#gaGl)" stroke="#eafcf7" stroke-opacity=".8" stroke-width="2"/>
<path d="M34 30 H190 Q206 30 218 42" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3.5" stroke-linecap="round"/><path d="M36 92 H120" stroke="#fff" stroke-opacity=".25" stroke-width="2" stroke-linecap="round"/>
<rect x="280" y="45" width="10" height="32" rx="3" fill="#bfeee6" opacity=".7"/>
<g class="ga-ck"><path d="M288 47 H312 Q316 47 316 52 V70 Q316 75 312 75 H288Z" fill="url(#gaCk)"/>${[[296,53],[304,60],[298,67],[309,52],[310,68]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2" fill="#7d5230" opacity=".7"/>`).join('')}</g></svg>`;
const shell=`<svg class="ga-shell" viewBox="0 0 60 50" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M30 46 C10 44 2 26 8 16 C16 4 44 4 52 16 C58 26 50 44 30 46Z"/><path d="M30 46 L14 12 M30 46 L22 7 M30 46 L30 6 M30 46 L38 7 M30 46 L46 12"/><path d="M24 46 L26 50 H34 L36 46"/></g></svg>`;
const plane=`<svg class="ga-plane" viewBox="0 0 64 24" aria-hidden="true"><path d="M2 12 H24" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 3"/><path d="M40 12 H62" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 3"/><path transform="translate(64 0) scale(-1 1)" d="M27 12 l4 -1.4 l3 -6 h2.2 l-1.6 6 l5.4 -.2 l2 -2.4 h1.6 l-1 3.4 l1 3.4 h-1.6 l-2 -2.4 l-5.4 -.2 l1.6 6 h-2.2 l-3 -6Z" fill="currentColor"/></svg>`;
const CODE={haldi:'HLD',mehendi:'MHD',sangeet:'SGT',baraat:'BRT',pheras:'PHR',wedding:'WED',reception:'RCP',engagement:'ENG',ganesh:'GNS'};
const code=(e,name)=>CODE[e.k]||(String(name).toUpperCase().replace(/[^A-Z]/g,'').replace(/(?!^)[AEIOU]/g,'')+'XXX').slice(0,3);
// footprints along a gentle winding line, revealed as the reader walks down the page
const steps=(n,side)=>Array.from({length:n},(_,i)=>{const t=i/(n-1);const x=(side==='r'?84:6)+Math.sin(t*5.2)*5+(i%2?3.2:0);return`<i class="ga-fp${i%2?' r':''}" style="left:${x.toFixed(1)}%;top:${(4+t*90).toFixed(1)}%;--r:${(Math.cos(t*5.2)*12+(side==='r'?-6:6)).toFixed(1)}deg;--d:${i%2?'.15s':'0s'}"></i>`}).join('');
const icon={
 feet:`<svg viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M22 64 C14 62 12 50 14 40 C16 30 28 28 30 38 C32 48 30 58 28 63 C27 65 24 65 22 64Z"/><path pathLength="1" d="M15 30.5 a2.6 3 0 1 1 .2 0 M20 26 a2.6 3 0 1 1 .2 0 M26 25.4 a2.4 2.8 0 1 1 .2 0 M31 28 a2 2.4 0 1 1 .2 0"/><path pathLength="1" d="M54 52 C46 50 44 38 46 28 C48 18 60 16 62 26 C64 36 62 46 60 51 C59 53 56 53 54 52Z"/><path pathLength="1" d="M47 18.5 a2.6 3 0 1 1 .2 0 M52 14 a2.6 3 0 1 1 .2 0 M58 13.4 a2.4 2.8 0 1 1 .2 0 M63 16 a2 2.4 0 1 1 .2 0"/><path pathLength="1" d="M6 74 Q24 70 40 74 T76 73"/></g></svg>`,
 sun:`<svg viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M20 50 C20 34 31 26 40 26 C51 26 60 35 60 50"/><path pathLength="1" d="M40 14 V20 M18 22 L22 27 M62 22 L58 27 M8 38 L14 40 M72 38 L66 40"/><path pathLength="1" d="M6 50 H74"/><path pathLength="1" d="M12 58 Q18 55 24 58 T36 58 M44 58 Q50 55 56 58 T68 58 M22 66 Q28 63 34 66 T46 66 T58 66"/></g></svg>`,
 shade:`<svg viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M18 22 H30 V27 C36 30 37 34 37 40 V68 C37 72 34 74 31 74 H17 C14 74 11 72 11 68 V40 C11 34 13 30 18 27Z"/><path pathLength="1" d="M18 16 H30 V22 H18Z M12 48 H36"/><path pathLength="1" d="M42 38 C42 32 46 31 52 31 C57 31 58 34 58 38 C58 44 55 46 50 46 C45 46 42 44 42 38Z M62 38 C62 32 66 31 72 31 C77 31 78 34 78 38 C78 44 75 46 70 46 C65 46 62 44 62 38Z"/><path pathLength="1" d="M58 35 Q60 33 62 35 M42 34 L38 31"/></g></svg>`};

KITS.goa={
open(st,ctx,finish,op){
 const {b,g,esc,guest,dt,MON,city}=ctx;op.classList.add('ga-opk');
 const hint=op.querySelector('.oph');if(hint)hint.textContent='Tap the cork to open the message';
 const w=document.createElement('div');w.className='ga-op';
 w.innerHTML=`<div class="ga-sky"></div><div class="ga-sun"></div>
<svg class="ga-gull" viewBox="0 0 120 40" aria-hidden="true"><path d="M4 22 q10 -12 20 0 q10 -12 20 0" /><path d="M70 12 q7 -8 14 0 q7 -8 14 0"/></svg>
<div class="ga-sea">${wave('w1',10,240,40)}${wave('w2',14,360,46)}<div class="ga-bob"><div class="ga-btl">${bottle}<button class="ga-cork" type="button" aria-label="Pull the cork and open your invitation"></button></div></div>${wave('w3',16,480,52)}${wave('w4',12,320,60)}</div>
<div class="ga-letter" aria-hidden="true"><div class="ga-card"><p class="ga-for">${guest?`for ${esc(guest)}`:'a message, for you'}</p>${shell}<p class="ga-lead">the tide brought you this</p><h2>${esc(b.first)}<i>and</i>${esc(g.first)}</h2><p class="ga-are">are getting married by the sea</p><p class="ga-when">${dt.getDate()} ${MON[dt.getMonth()]} ${dt.getFullYear()}${city?` · ${esc(city)}`:''}</p></div><span class="ga-roll"></span></div>`;
 op.insertBefore(w,op.firstChild);
 const btn=w.querySelector('.ga-cork');let done=false;
 btn.addEventListener('click',()=>{if(done)return;done=true;btn.disabled=true;
  if(RM){op.classList.add('ga-pop','ga-out','ga-fly','ga-unroll');finish(300);return}
  op.classList.add('ga-pop');setTimeout(()=>op.classList.add('ga-out'),1050);setTimeout(()=>op.classList.add('ga-fly'),1150);setTimeout(()=>op.classList.add('ga-unroll'),1900);
  finish(4300)});
},
sections(H,ctx){
 const {b,g,esc,list,evDate,evName,V,dt,MON,DAYS,tm,daysLeft,guest,phEv}=ctx;
 const find=m=>H.findIndex(s=>s.includes(m));
 const iT=find('id="s-title"'),iI=find('data-ch="१"'),iC=find('id="s-cel"'),iD=find('data-ch="३"'),iR=find('id="reply"'),iO=find('id="s-colo"');
 if(iI>=0)H[iI]=H[iI].replace('<div class="inv-grid">',`<div class="ga-steps" aria-hidden="true">${steps(12,'r')}</div><div class="inv-grid">`);
 if(iO>=0)H[iO]=H[iO].replace('<div class="tie">',`<div class="ga-steps ga-st2" aria-hidden="true">${steps(6,'l')}</div><div class="tie">`);
 if(iR>=0)H[iR]=H[iR].replace('<form class="reply"','<form class="reply ga-post"').replace('<h3>Will you join us?</h3>','<span class="ga-stamp" aria-hidden="true">'+shell+'<small>saath samundar</small></span><h3>Will you join us?</h3>');
 // celebrations: a rail of boarding passes
 if(iC>=0){const pas=guest?esc(guest):'our favourite guest',from=guest?`${esc(guest)}’s heart`:'your heart';
  H[iC]=`<section class="ga-cel g-deep" id="s-cel" data-sc-act="flow" data-ch="२" data-fol="the celebrations" aria-labelledby="gaC"><div class="ga-chd pad"><h2 id="gaC">the celebrations</h2><p>Your boarding passes, one for every celebration. Swipe through, then check in for directions and the calendar.</p></div>
<div class="ga-rail" tabindex="0" aria-label="Boarding passes, swipe sideways">${list.map((e,i)=>{const q=evDate(e),nm=evName(e),c=code(e,nm),ph=phEv(e.k);
  return`<article class="ga-bp" style="--i:${i}" aria-label="${esc(nm)}"><div class="ga-top">${ph?`<img src="${ph}" alt="" loading="lazy" onerror="this.remove()">`:''}<span class="ga-air">${shell}saath samundar</span><span class="ga-no">SS ${String(q.n).padStart(2,'0')}${String(i+1).padStart(2,'0')}</span></div>
<div class="ga-main"><div class="ga-route"><div><small>from</small><b>HRT</b><span>${from}</span></div>${plane}<div class="to"><small>to</small><b>${c}</b><span>${esc(nm)}</span></div></div>
<div class="ga-f ga-px"><small>passenger</small><span>${pas}</span></div>
<div class="ga-grid"><div class="ga-f"><small>date</small><span>${esc(q.n)} ${esc(q.m)}</span></div><div class="ga-f"><small>boarding</small><span>${esc(e.time||'')}</span></div><div class="ga-f"><small>gate</small><span>${String(i+1).padStart(2,'0')}</span></div><div class="ga-f"><small>seat</small><span>next to us</span></div></div>
<div class="ga-f"><small>place</small><span class="ga-plc">${esc(e.place||V.name||'')}</span></div><span class="ga-ok" aria-hidden="true">checked in</span><i class="ga-holo" aria-hidden="true"></i></div>
<div class="ga-stub"><span class="ga-bar" aria-hidden="true">${Array.from({length:34},(_,k)=>`<i style="width:${1+((k*7+i*3+c.charCodeAt(k%3))%4)}px"></i>`).join('')}</span><button type="button" class="ga-ci" data-ev="${i}">check in<span aria-hidden="true"> →</span></button></div><span class="ga-sheen" aria-hidden="true"></span></article>`}).join('')}<span class="ga-tail" aria-hidden="true"></span></div>
<div class="ga-nav pad"><button type="button" class="ga-ar" data-d="-1" aria-label="Previous pass">←</button><span class="ga-dots" aria-hidden="true">${list.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</span><button type="button" class="ga-ar" data-d="1" aria-label="Next pass">→</button></div></section>`}
 // the date: a sun that sinks as you scroll
 if(iD>=0){H[iD]=`<section class="ga-date g-deep" data-sc-act="pin" data-sc-span="1.8" data-ch="३" data-fol="the day and the place" aria-labelledby="h3d"><div data-sc-stage class="ga-dst">
<div class="ga-k ga-k1" aria-hidden="true"></div><div class="ga-k ga-k2" aria-hidden="true"></div><div class="ga-k ga-k3" aria-hidden="true"></div>
<div class="ga-dclip" aria-hidden="true"><div class="ga-dsun"></div></div><div class="ga-dsea" aria-hidden="true"><span class="ga-glit"></span>${wave('w5',6,300,60)}${wave('w6',8,420,70)}</div>
<div class="ga-dcopy"><h2 id="h3d">save the sunset</h2><div class="ga-big"><b>${dt.getDate()}</b><span>${MON[dt.getMonth()]} ${dt.getFullYear()}<i>${DAYS[dt.getDay()]}, ${esc(tm)}</i></span></div>
${daysLeft>0?`<p class="ga-togo"><b>${daysLeft}</b> ${daysLeft===1?'sunset':'sunsets'} to go</p>`:`<p class="ga-togo">the day is here</p>`}
<div class="ga-pl"><p class="k">at</p><h3>${esc(V.name||'')}</h3><p class="a">${esc(V.addr||'')}</p><div class="ga-bt"><a class="ga-b" data-act="map" href="#">Get directions</a><a class="ga-b o" data-act="cal" href="#">Add to calendar</a></div></div></div></div></section>`;
  // know before you go, right after the date
  H.splice(iD+1,0,`<section class="ga-know g-paper pad" data-sc-act="flow" data-ch="३" data-fol="before you go" aria-labelledby="gaK"><div class="ga-steps" aria-hidden="true">${steps(10,'l')}</div><h2 id="gaK">know before you go</h2><p class="ga-kl">A few friendly notes from us, for a happy day by the sea.</p>
<div class="ga-notes"><div class="ga-note" style="--r:-1.6deg"><span class="ga-ic">${icon.feet}</span><h3>barefoot friendly</h3><p>Sand underfoot, so comfort wins. Flats, sandals or bare feet, whatever lets you dance.</p></div>
<div class="ga-note" style="--r:1.2deg"><span class="ga-ic">${icon.sun}</span><h3>sunset at the ceremony</h3><p>Come a little early and watch the sky change colour with us.</p></div>
<div class="ga-note" style="--r:-.8deg"><span class="ga-ic">${icon.shade}</span><h3>stay hydrated, carry sunglasses</h3><p>The sun is generous by the sea. Keep water close and your sunglasses closer.</p></div></div></section>`)}
},
after(story,ctx){
 setTimeout(()=>story.querySelectorAll('section[data-ch]').forEach(s=>{s.onclick=null;s.removeAttribute('aria-pressed')}),0);
 document.addEventListener('submit',()=>story.querySelectorAll('section[aria-pressed]').forEach(s=>s.removeAttribute('aria-pressed')),true);
 // footprints and hand-drawn icons appear as they come into view
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ga-in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -22% 0px'});
 story.querySelectorAll('.ga-fp,.ga-note,.ga-bp').forEach(e=>io.observe(e));
 // boarding pass rail: arrows, dots, tear the stub on check in
 const rail=story.querySelector('.ga-rail');
 if(rail){const bps=[...rail.querySelectorAll('.ga-bp')],dots=[...story.querySelectorAll('.ga-dots i')];
  const cur=()=>{const m=rail.getBoundingClientRect().left+rail.clientWidth/2;let k=0,best=1e9;bps.forEach((p,i)=>{const r=p.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-m);if(d<best){best=d;k=i}});return k};
  let rq=0;rail.addEventListener('scroll',()=>{if(rq)return;rq=requestAnimationFrame(()=>{rq=0;const k=cur();dots.forEach((d,i)=>d.classList.toggle('on',i===k))})},{passive:true});
  story.querySelectorAll('.ga-ar').forEach(a=>a.addEventListener('click',()=>{const k=Math.max(0,Math.min(bps.length-1,cur()+ +a.dataset.d));const r=bps[k].getBoundingClientRect(),rr=rail.getBoundingClientRect();rail.scrollBy({left:r.left+r.width/2-(rr.left+rr.width/2),behavior:RM?'auto':'smooth'})}));
  rail.addEventListener('click',e=>{const c=e.target.closest('.ga-ci');if(c)c.closest('.ga-bp').classList.add('torn')})}
}};
})();
