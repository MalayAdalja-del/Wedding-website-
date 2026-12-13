/* Kankotri Studio kit: minimal (Ivory & Sage)
   A fashion-house wedding: letterpress card in a linen sleeve, editorial type,
   an itinerary set like a magazine table, odometer date, an olive sprig drawn in line. */
(()=>{
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad=n=>String(n).padStart(2,'0');
const WORDS=['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
const word=n=>WORDS[n]||String(n);
const ini=s=>(String(s||'').trim()[0]||'').toUpperCase();

// ---- olive sprig: a cubic stem with alternate lanceolate leaves and two olives ----
function sprig(cls,flip){
 const P=[[100,292],[64,214],[146,128],[104,14]];
 const at=t=>{const u=1-t;return[u*u*u*P[0][0]+3*u*u*t*P[1][0]+3*u*t*t*P[2][0]+t*t*t*P[3][0],u*u*u*P[0][1]+3*u*u*t*P[1][1]+3*u*t*t*P[2][1]+t*t*t*P[3][1]]};
 const tan=t=>{const a=at(Math.max(0,t-.01)),c=at(Math.min(1,t+.01));return Math.atan2(c[1]-a[1],c[0]-a[0])};
 const f=n=>n.toFixed(1);
 let s=`<path class="sp-s" pathLength="1" d="M${P[0]} C${P[1]} ${P[2]} ${P[3]}" style="--dl:0s"/>`;
 const T=[.1,.17,.25,.33,.41,.49,.57,.64,.71,.78,.85,.91];let k=0;
 T.forEach((t,i)=>{const side=i%2?1:-1,[bx,by]=at(t),th=tan(t)+side*(.72+(i%3)*.08),L=58-t*24,w=L*.17;
  const dx=Math.cos(th),dy=Math.sin(th),nx=-dy,ny=dx,tx=bx+dx*L,ty=by+dy*L;
  const c1=[bx+dx*L*.45+nx*w,by+dy*L*.45+ny*w],c2=[bx+dx*L*.45-nx*w,by+dy*L*.45-ny*w];
  s+=`<path class="sp-l" pathLength="1" style="--dl:${(.9+k*.22).toFixed(2)}s" d="M${f(bx)} ${f(by)} Q${f(c1[0])} ${f(c1[1])} ${f(tx)} ${f(ty)} Q${f(c2[0])} ${f(c2[1])} ${f(bx)} ${f(by)}"/><path class="sp-r" pathLength="1" style="--dl:${(1.4+k*.22).toFixed(2)}s" d="M${f(bx)} ${f(by)} L${f(bx+dx*L*.78)} ${f(by+dy*L*.78)}"/>`;k++});
 // tip leaf
 const [ex,ey]=at(1);s+=`<path class="sp-l" pathLength="1" style="--dl:${(.9+k*.22).toFixed(2)}s" d="M${f(ex)} ${f(ey)} Q${f(ex-7)} ${f(ey-22)} ${f(ex+2)} ${f(ey-44)} Q${f(ex+9)} ${f(ey-20)} ${f(ex)} ${f(ey)}"/>`;
 // two olives on short stalks
 [[.36,1],[.6,-1]].forEach(([t,sd],j)=>{const[bx,by]=at(t),th=tan(t)+sd*1.9,ox=bx+Math.cos(th)*20,oy=by+Math.sin(th)*20;
  s+=`<path class="sp-r" pathLength="1" style="--dl:${(2.6+j*.4).toFixed(2)}s" d="M${f(bx)} ${f(by)} Q${f((bx+ox)/2+sd*4)} ${f((by+oy)/2)} ${f(ox)} ${f(oy)}"/><ellipse class="sp-o" pathLength="1" style="--dl:${(3+j*.4).toFixed(2)}s" cx="${f(ox+Math.cos(th)*8)}" cy="${f(oy+Math.sin(th)*8)}" rx="6" ry="8.5" transform="rotate(${f(th*57.3-90)} ${f(ox+Math.cos(th)*8)} ${f(oy+Math.sin(th)*8)})"/>`});
 return `<svg class="m-sprig ${cls||''}" viewBox="20 -40 170 340" aria-hidden="true"${flip?' style="transform:scaleX(-1)"':''}>${s}</svg>`;
}
// ---- thin-line monogram that draws itself ----
const mono=(a,b,cls)=>`<svg class="m-mono ${cls||''}" viewBox="0 0 120 120" aria-hidden="true"><path class="mm-c" pathLength="1" d="M60 3 A57 57 0 1 1 59.99 3"/><path class="mm-c2" pathLength="1" d="M60 9 A51 51 0 1 0 60.01 9"/><path class="mm-v" pathLength="1" d="M60 34 V86"/><text class="mm-t" x="40" y="74" text-anchor="middle">${a}</text><text class="mm-t g" x="80" y="74" text-anchor="middle">${b}</text></svg>`;
// ---- odometer numerals ----
const od=(str,base)=>`<span class="m-od" aria-hidden="true">${[...String(str)].map((ch,i)=>/\d/.test(ch)?`<span class="od-w"><span class="od-s" style="--d:${ch};--i:${base+i}">${'01234567890123456789'.split('').map(x=>`<i>${x}</i>`).join('')}</span></span>`:`<span class="od-x">${ch}</span>`).join('')}</span>`;
const arrow=`<svg viewBox="0 0 40 12" aria-hidden="true"><path d="M0 6H38M32 1l6 5-6 5" fill="none" stroke="currentColor" stroke-width="1"/></svg>`;

KITS.minimal={
 open(st,ctx,finish,op){
  const {esc,b,g,dt,MON,DAYS,V,city}=ctx;
  st.style.display='none';
  const hint=op.querySelector('.oph');if(hint)hint.textContent='Pull the ribbon to open your invitation';
  const el=document.createElement('div');el.className='mo';
  const nm=Math.max(b.first.length,g.first.length);
  el.innerHTML=`<div class="mo-sc" style="--nl:${nm}">
   <div class="mo-card">
    <button class="mo-tab" type="button" aria-label="Pull the ribbon to open your invitation"><span></span></button>
    <div class="mo-face" aria-hidden="true">
     ${mono(esc(ini(b.first)),esc(ini(g.first)),'mo-m')}
     <p class="mo-w">together with their families</p>
     <p class="mo-n">${esc(b.first)}<i>&amp;</i>${esc(g.first)}</p>
     <p class="mo-w">invite you to celebrate their wedding</p>
     <span class="mo-r"></span>
     <p class="mo-d">${pad(dt.getDate())} . ${pad(dt.getMonth()+1)} . ${dt.getFullYear()}</p>
     <p class="mo-v">${esc(V.name||'')}${city?`<br>${esc(city)}`:''}</p>
    </div>
   </div>
   <div class="mo-sl" aria-hidden="true"><div class="mo-slf"></div><div class="mo-band"><span class="mo-seal">${esc(ini(b.first))}<i></i>${esc(ini(g.first))}</span></div></div>
  </div>`;
  op.appendChild(el);
  const tab=el.querySelector('.mo-tab');let done=0;
  tab.addEventListener('click',()=>{if(done)return;done=1;
   if(RM()){finish(300);return}
   el.classList.add('pull');
   setTimeout(()=>el.classList.add('free'),1900);
   setTimeout(()=>el.classList.add('out'),1950);
   finish(3100)});
  requestAnimationFrame(()=>el.classList.add('in'));
 },
 sections(H,ctx){
  const {esc,b,g,dt,MON,DAYS,V,tm,city,list,evDate,evName,phEv,daysLeft,C,famB,famG,par,VENUE}=ctx;
  const find=m=>H.findIndex(s=>s.includes(m));
  const nl=Math.max(b.first.length,g.first.length,4);
  const dateLong=`${DAYS[dt.getDay()]}, ${dt.getDate()} ${MON[dt.getMonth()]} ${dt.getFullYear()}`;
  // I: the invitation as an editorial spread
  const iI=find('data-ch="१"');
  if(iI>-1)H[iI]=`<section class="m-inv g-paper pad" data-sc-act="flow" data-ch="01" data-fol="the invitation" aria-labelledby="mih" style="--nl:${nl}">
   <div class="m-top">${mono(esc(ini(b.first)),esc(ini(g.first)))}${sprig('m-sp1')}</div>
   <p class="m-with">together with their families</p>
   <span class="m-rule" aria-hidden="true"></span>
   <h2 class="m-names" id="mih"><span class="m-nb">${esc(b.first)}</span><span class="m-ng"><i>&amp;</i>${esc(g.first)}</span></h2>
   <span class="m-rule" aria-hidden="true"></span>
   <div class="m-grid">
    <p class="m-lede">With the blessings of our elders, ${par.length?par.map(p=>`<span>${esc(p)}</span>`).join(' and '):'our families'} invite you to the wedding of their children, ${esc(b.name)} and ${esc(g.name)}.</p>
    <dl class="m-meta">
     <div><dt>when</dt><dd>${dateLong}<br>${esc(tm)}</dd></div>
     <div><dt>where</dt><dd>${esc(V.name||'')}${city?`<br>${esc(city)}`:''}</dd></div>
     <div><dt>with</dt><dd>${famB&&famG&&famB!==famG?`the ${esc(famB)} and ${esc(famG)} families`:'our families'}</dd></div>
    </dl>
    <figure class="m-fig"><img src="../cards/minimal/bg00.jpg" alt="" loading="lazy"><figcaption>Your presence is the blessing we hope for most.</figcaption></figure>
   </div>
  </section>`;
  // II: the celebrations as an itinerary
  const iC=find('id="s-cel"');
  if(iC>-1){
   const days=new Set(list.map(e=>e.date||e.day||'')).size;
   const rows=list.map((e,i)=>{const q=evDate(e),ph=phEv(e.k);return`<li class="mr" style="--i:${i}"><button type="button" class="mrb" data-ev="${i}"${ph?` data-ph="${esc(ph)}"`:''} aria-label="${esc(evName(e))}, ${esc(q.w)}${q.n?` ${q.n} ${q.ml}`:''}, ${esc(e.time||'')}. Directions and calendar">
    <span class="mr-n">${pad(i+1)}</span>
    <span class="mr-d"><b>${q.n?`${q.n} ${q.m}`:esc(q.w)}</b>${q.n?`<i>${esc(q.w)}</i>`:''}</span>
    <span class="mr-t">${esc(e.time||'')}</span>
    <span class="mr-e">${esc(evName(e))}</span>
    <span class="mr-p">${esc(e.place||V.name||'')}</span>
    ${ph?`<span class="mr-th"><img src="${esc(ph)}" alt="" loading="lazy" onerror="this.parentNode.remove()"></span>`:''}
    <span class="mr-a">${arrow}</span>
   </button></li>`}).join('');
   H[iC]=`<section class="m-cel g-deep pad" id="m-cel" data-sc-act="flow" data-ch="02" data-fol="the celebrations" aria-labelledby="mch">
    <div class="m-hd"><span class="m-no" aria-hidden="true">02</span><h2 id="mch">the celebrations</h2></div>
    <p class="m-sub">${list.length>1?`${word(list.length)[0].toUpperCase()+word(list.length).slice(1)} celebrations${days>1?` over ${word(days)} days`:''}.`:'One celebration, and you are in it.'} Tap any one for directions, or to keep it in your calendar.</p>
    <div class="m-thead" aria-hidden="true"><span></span><span>date</span><span>time</span><span>celebration</span><span>place</span><span></span></div>
    <ol class="m-it">${rows}</ol>
   </section>`;
  }
  // III: the day and the place, with odometer numerals
  const iD=find('data-ch="३"');
  if(iD>-1){
   const t=String(tm||'').toLowerCase();
   H[iD]=`<section class="m-date g-paper pad" data-sc-act="flow" data-ch="03" data-fol="the day and the place" aria-labelledby="mdh">
    <div class="m-hd"><span class="m-no" aria-hidden="true">03</span><h2 id="mdh">the day and the place</h2></div>
    <div class="m-odo" role="img" aria-label="${esc(dateLong)}, ${esc(tm)}">
     <div class="m-row"><span class="m-big">${od(pad(dt.getDate()),0)}</span><span class="m-lab">${DAYS[dt.getDay()].toLowerCase()}</span></div>
     <div class="m-row"><span class="m-big">${od(pad(dt.getMonth()+1),2)}</span><span class="m-lab">${MON[dt.getMonth()].toLowerCase()}</span></div>
     <div class="m-row"><span class="m-big">${od(dt.getFullYear(),4)}</span><span class="m-lab">${esc(t)}</span></div>
    </div>
    <div class="m-after">
     ${daysLeft>0?`<p class="m-togo"><span class="m-smo">${od(daysLeft,1)}</span><span class="vh">${daysLeft}</span> ${daysLeft===1?'day':'days'} to go</p>`:''}
     <a class="m-btn" data-act="cal" href="#">Add it to your calendar</a>
    </div>
    <div class="m-place">
     <figure class="m-pf"><img src="${VENUE}" alt="" loading="lazy"></figure>
     <div class="m-pt"><p class="m-k">the place</p><h3>${esc(V.name||'')}</h3><p class="m-a">${esc(V.addr||'')}</p><a class="m-btn" data-act="map" href="#">Get directions</a></div>
    </div>
   </section>`;
  }
  // IV reply: our numbering, a quieter evening photograph
  const iR=find('id="reply"');
  if(iR>-1)H[iR]=H[iR].replace('data-ch="४"','data-ch="04"').replace('aria-hidden="true">४</span>','aria-hidden="true">04</span>').replace(/(<div class="bgw"[^>]*><img class="bgp" src=")[^"]*"/,'$1../cards/minimal/bg04.jpg"');
  // colophon: an olive sprig
  const iE=find('id="s-colo"');
  if(iE>-1)H[iE]=H[iE].replace('<div class="tie">',`${sprig('m-sp2')}<div class="tie">`);
 },
 after(story,ctx){
  const {esc,dt,city,b,g}=ctx;const rm=RM();
  document.body.style.setProperty('--nl',Math.max(b.first.length,g.first.length,4));
  // hero masthead
  const hs=story.querySelector('#s-title .h-stage');
  if(hs){const m=document.createElement('div');m.className='m-mast pad';m.setAttribute('aria-hidden','true');
   m.innerHTML=`<span>${pad(dt.getDate())}.${pad(dt.getMonth()+1)}.${dt.getFullYear()}</span><span class="mm">${esc(ini(b.first))} &amp; ${esc(ini(g.first))}</span><span>${esc(city||'')}</span>`;hs.appendChild(m)}
  // the engine binds every [data-ch] (sections included) as an RSVP chip; release the sections
  setTimeout(()=>story.querySelectorAll('section[data-ch]').forEach(s=>{s.onclick=null;s.removeAttribute('aria-pressed')}),0);
  // drawn things and odometers start when they arrive
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('m-on');io.unobserve(x.target)}}),{threshold:.35});
  story.querySelectorAll('.m-top,.m-sprig.m-sp2,.m-odo,.m-togo,.m-place,.m-names,.m-fig').forEach(e=>rm?e.classList.add('m-on'):io.observe(e));
  // itinerary rows reveal one by one
  const rows=[...story.querySelectorAll('.mr')];let q=[],qt=0;
  const rio=new IntersectionObserver(es=>{es.forEach(x=>{if(x.isIntersecting){q.push(x.target);rio.unobserve(x.target)}});clearTimeout(qt);qt=setTimeout(()=>{q.sort((a,c)=>rows.indexOf(a)-rows.indexOf(c)).forEach((r,k)=>{r.style.transitionDelay=(k*.16)+'s';r.classList.add('m-on')});q=[]},40)},{threshold:.25});
  rows.forEach(r=>rm?r.classList.add('m-on'):rio.observe(r));
  // cursor-following preview on desktop
  const list=story.querySelector('.m-it');
  if(list&&matchMedia('(hover:hover) and (pointer:fine)').matches){
   const pv=document.createElement('div');pv.className='m-prev';pv.setAttribute('aria-hidden','true');pv.innerHTML='<img alt=""><img alt="">';document.body.appendChild(pv);
   const im=[...pv.querySelectorAll('img')];let cur=0,src='';
   [...list.querySelectorAll('[data-ph]')].forEach(bn=>{const i=new Image();i.src=bn.dataset.ph});
   let tx=0,ty=0,x=0,y=0,vx=0,raf=0,shown=false;
   const loop=()=>{const nx=x+(tx-x)*(rm?1:.13),ny=y+(ty-y)*(rm?1:.13);vx=nx-x;x=nx;y=ny;
    pv.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${Math.max(-4,Math.min(4,vx*.25)).toFixed(2)}deg)`;
    raf=(shown||Math.abs(tx-x)>.5||Math.abs(ty-y)>.5)?requestAnimationFrame(loop):0};
   const go=()=>{if(!raf)raf=requestAnimationFrame(loop)};
   const show=(bn)=>{const u=bn&&bn.dataset.ph;if(!u){hide();return}
    if(u!==src){src=u;cur^=1;im[cur].src=u;im[cur].classList.add('a');im[cur^1].classList.remove('a')}
    if(!shown){shown=true;pv.classList.add('on')}go()};
   const hide=()=>{shown=false;pv.classList.remove('on')};
   list.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;tx=e.clientX+28;ty=e.clientY-pv.offsetHeight/2;if(!shown){x=tx;y=ty}const bn=e.target.closest('.mrb');if(bn)show(bn);go()});
   list.addEventListener('pointerleave',hide);
   list.addEventListener('focusin',e=>{const bn=e.target.closest('.mrb');if(!bn)return;const r=bn.getBoundingClientRect();tx=Math.min(innerWidth-pv.offsetWidth-20,r.left+r.width*.62);ty=r.top+r.height/2-pv.offsetHeight/2;if(!shown){x=tx;y=ty}show(bn)});
   list.addEventListener('focusout',e=>{if(!list.contains(e.relatedTarget))hide()});
   addEventListener('scroll',()=>{if(shown&&!list.matches(':hover')&&!list.contains(document.activeElement))hide()},{passive:true});
  }
 }
};
})();
