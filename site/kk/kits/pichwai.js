/* Kankotri Studio kit: pichwai (Nathdwara painted shrine cloth)
   kraft envelope + jute twine + lotus wax seal, painted gallery that turns over,
   gold-leaf scratch card, polaroid story carousel, lotus pond and cow ornaments. */
(()=>{
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const P='../invite/';
const ART={haldi:'haldi',mehendi:'mehendi',sangeet:'sangeet',baraat:'baraat',pheras:'closing',wedding:'closing',vivah:'closing',reception:'reception',engagement:'couple',ganesh:'ganesh',puja:'ganesh'};
const art=(ctx,k)=>ART[k]?P+ART[k]+'.webp':(ctx.phEv(k)||P+'ganesh.webp');
const uri=s=>`url('data:image/svg+xml,${encodeURIComponent(s).replace(/'/g,'%27')}')`;
const rng=seed=>{let s=seed%2147483647||7;return()=>(s=(s*16807)%2147483647)/2147483647};

/* ---------- ornaments ---------- */
const LOTUS=`<svg class="pw-lotus" viewBox="0 0 64 44" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M32 40C26.5 30 26.5 16 32 4c5.5 12 5.5 26 0 36z"/><path d="M31 40.5C22 35 16.5 25 16.5 12.5c8 4 13.5 14 14.5 28"/><path d="M33 40.5c9-5.5 14.5-15.5 14.5-28-8 4-13.5 14-14.5 28"/><path d="M30 41C18.5 39.5 8.5 32 4.5 21.5c10 0 20 8 25.5 19.5"/><path d="M34 41c11.5-1.5 21.5-9 25.5-19.5-10 0-20 8-25.5 19.5"/><path d="M15 42.5c11 1.6 23 1.6 34 0"/></g></svg>`;
const COWP=`<path d="M24 36C23 28 30 23 42 22.5C54 22 64 22.5 71 20.5C75 16.5 79.5 16 82 20C84 23.5 86.5 25.5 90 26.5L97 24.2C100.5 25.5 102.6 31 103.6 37.4C104 40.5 101.6 42.2 98.6 41.2C96 39 92.6 37 89 38.6C87.5 43.5 84 47.5 79 49.6C71 52.2 60 50.6 50 50.8C41 51 33 51 28 47.6C25 45 24.2 40.5 24 36Z"/><path d="M74.5 50.6L75 69.5M80 49.4L81.5 69.5M29 48C30.5 54 31 61 30.5 69.5M37 50.8L38 69.5"/><path d="M73.5 69.5h3.4M80 69.5h3.4M29 69.5h3.4M36.5 69.5h3.4"/><path d="M24.5 33C17 36 15 47 16.5 60"/><path d="M16.5 60c-2.5 1.5-2.6 5 .3 6.4 1.6-2.4 1.6-4.6-.3-6.4z" fill="currentColor"/><path d="M97.6 24.6C96.6 19 98.8 14.6 104 13.4M94.6 25.6C92.8 20.4 94 16.4 98.4 14.2"/><path d="M92.5 28.5C88.6 27.6 86 29.4 86.6 31.8C89.6 32.2 91.8 31 93 29.6"/><circle cx="99.4" cy="30.6" r=".9" fill="currentColor"/><path d="M85 33.5C86.4 39.5 88.8 43.2 92.4 44.2" stroke-dasharray=".1 2.2" stroke-width="2"/><circle cx="92.6" cy="45.6" r="1.6"/><path d="M44 30c3-4 8-4 10 0-3 4-7 4-10 0zM58 36c2-3 6-3 8 0-2 3-6 3-8 0z" stroke-width=".7"/>`;
const cow=(flip)=>`<g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"${flip?' transform="translate(120 0) scale(-1 1)"':''}>${COWP}</g>`;
const COWS=`<svg class="pw-cows" viewBox="0 0 300 80" aria-hidden="true"><g transform="translate(0 4)">${cow(0)}</g><g transform="translate(180 4)">${cow(1)}</g><g transform="translate(118 26) scale(1)" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M32 40C26.5 30 26.5 16 32 4c5.5 12 5.5 26 0 36z"/><path d="M31 40.5C22 35 16.5 25 16.5 12.5c8 4 13.5 14 14.5 28"/><path d="M33 40.5c9-5.5 14.5-15.5 14.5-28-8 4-13.5 14-14.5 28"/><path d="M30 41C18.5 39.5 8.5 32 4.5 21.5c10 0 20 8 25.5 19.5"/><path d="M34 41c11.5-1.5 21.5-9 25.5-19.5-10 0-20 8-25.5 19.5"/></g><path d="M8 76C80 71 220 71 292 76" fill="none" stroke="currentColor" stroke-width=".8" stroke-linecap="round"/></svg>`;
/* a lotus pond band: water lines, pads, buds and open lotuses, drawn once with a seed */
const pond=(seed,n=9)=>{const r=rng(seed);let g='';const W=600;
 for(let i=0;i<n;i++){const x=20+i*(W-40)/(n-1)+(r()-.5)*24,y=58+r()*10;const t=i%3;
  if(t===0)g+=`<g transform="translate(${(x-22).toFixed(1)} ${(y-40).toFixed(1)}) scale(.7)" class="pl">${LOTUS.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`;
  else if(t===1)g+=`<path class="pp" d="M${x-18} ${y+4}c0-4 8-7 18-7s18 3 18 7-8 7-18 7c-3 0-6-.4-9-1l5-5-8 4c-4-1-6-3-6-5z"/>`;
  else g+=`<path class="pb" d="M${x} ${y+6}c-1-8 0-14 0-22 M${x} ${y-16}c-4 4-4 10 0 14 4-4 4-10 0-14z"/>`}
 for(let k=0;k<3;k++){let d=`M0 ${74+k*4}`;for(let x=0;x<W;x+=40)d+=` q10 ${k%2?-2:2} 20 0 t20 0`;g+=`<path class="pw-wt" d="${d}"/>`}
 return`<svg class="pw-pond" viewBox="0 0 600 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round">${g}</g></svg>`};

/* lotus border tile for the painted panels */
const TILE=uri(`<svg xmlns='http://www.w3.org/2000/svg' width='20' height='20'><rect width='20' height='20' fill='#7d1a26'/><path d='M10 4c-1.6 2-1.6 5 0 7 1.6-2 1.6-5 0-7z' fill='#f4b3c6'/><path d='M10 11c-2.4-.4-4-2-4.6-4.4 2.4.2 4 1.8 4.6 4.4zm0 0c2.4-.4 4-2 4.6-4.4-2.4.2-4 1.8-4.6 4.4z' fill='#e07a98'/><path d='M3 15.5c2-1.6 4.4-1.6 7 0-2.6 1.4-5 1.4-7 0zm7 0c2.6-1.6 5-1.6 7 0-2 1.4-4.4 1.4-7 0z' fill='#4f8a55'/><g fill='#e6b24d'><circle cx='0' cy='0' r='1.3'/><circle cx='20' cy='0' r='1.3'/><circle cx='0' cy='20' r='1.3'/><circle cx='20' cy='20' r='1.3'/></g></svg>`);
/* envelope lining: indigo with gold buti and pink dots */
const LINING=uri(`<svg xmlns='http://www.w3.org/2000/svg' width='30' height='30'><rect width='30' height='30' fill='#152f5c'/><g fill='#e6b24d'><path d='M15 7c-1.8 2.4-1.8 5.2 0 7.6 1.8-2.4 1.8-5.2 0-7.6z'/><path d='M15 14.6c-2.6-.4-4.4-2.2-5-4.8 2.6.2 4.4 2 5 4.8zm0 0c2.6-.4 4.4-2.2 5-4.8-2.6.2-4.4 2-5 4.8z' opacity='.8'/></g><g fill='#e58aa3'><circle cx='0' cy='0' r='1.4'/><circle cx='30' cy='0' r='1.4'/><circle cx='0' cy='30' r='1.4'/><circle cx='30' cy='30' r='1.4'/></g><circle cx='15' cy='23' r='.9' fill='#e6b24d'/></svg>`);
const NOISE=uri(`<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .3  0 0 0 0 .2  0 0 0 0 .1  0 0 0 .55 0'/></filter><rect width='180' height='180' filter='url(#n)'/></svg>`);
const FIBRE=uri(`<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='f'><feTurbulence type='fractalNoise' baseFrequency='.012 .35' numOctaves='2' seed='4'/><feColorMatrix values='0 0 0 0 .35  0 0 0 0 .24  0 0 0 0 .12  0 0 0 .5 -.12'/></filter><rect width='240' height='240' filter='url(#f)'/></svg>`);

/* the wax seal: a wobbly pool of lotus-pink wax with an embossed lotus and gold leaf */
const seal=()=>{const r=rng(23);const n=22,pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,rr=45*(1+(r()-.5)*.13);pts.push([50+Math.cos(a)*rr,50+Math.sin(a)*rr])}
 const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];let m0=mid(pts[n-1],pts[0]),d=`M${m0[0].toFixed(1)} ${m0[1].toFixed(1)}`;
 for(let i=0;i<n;i++){const p=pts[i],m=mid(p,pts[(i+1)%n]);d+=` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`}
 const L='M50 30C45 38 45 50 50 60C55 50 55 38 50 30ZM49 60C40 56 35 47 35 38C42 41 47 49 49 60ZM51 60C60 56 65 47 65 38C58 41 53 49 51 60ZM48 61C38 61 30 56 27 49C35 48 43 53 48 61ZM52 61C62 61 70 56 73 49C65 48 57 53 52 61Z';
 const flakes=[[24,30,5],[72,26,4],[70,72,6],[30,74,3.5],[60,18,2.6]].map(([x,y,s],i)=>`<path d="M${x} ${y}l${s} ${-s*.4}l${s*.5} ${s}l${-s*.9} ${s*.6}z" fill="url(#pwGl)" transform="rotate(${i*47} ${x} ${y})"/>`).join('');
 return`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="pwW" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#ee8aa6"/><stop offset=".5" stop-color="#c0406a"/><stop offset="1" stop-color="#7c173c"/></radialGradient><radialGradient id="pwW2" cx="58%" cy="62%" r="65%"><stop offset="0" stop-color="#b8325e"/><stop offset="1" stop-color="#d4567f"/></radialGradient><linearGradient id="pwGl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".5" stop-color="#e6b24d"/><stop offset="1" stop-color="#a8771f"/></linearGradient></defs>
 <path d="${d}" fill="#4a0c22" opacity=".35" transform="translate(1.5 2.5)"/><path d="${d}" fill="url(#pwW)"/>
 <circle cx="50" cy="50" r="31" fill="url(#pwW2)"/><circle cx="50" cy="50" r="31" fill="none" stroke="#7c173c" stroke-width="1.6"/><circle cx="50" cy="50" r="33.2" fill="none" stroke="#f6a9bf" stroke-opacity=".45" stroke-width="1"/>
 <circle cx="50" cy="50" r="27" fill="none" stroke="#7c173c" stroke-opacity=".5" stroke-width=".6" stroke-dasharray="1 2.2"/>
 <path d="${L}" fill="#f7b5c8" opacity=".55" transform="translate(-.7 -.7)"/><path d="${L}" fill="#6e1232" opacity=".7" transform="translate(.8 .9)"/><path d="${L}" fill="#c4466f"/>
 <path d="M37 66Q50 70 63 66" fill="none" stroke="#6e1232" stroke-width="1.4" stroke-linecap="round"/>
 ${flakes}<ellipse cx="36" cy="30" rx="10" ry="5" fill="#fff" opacity=".22" transform="rotate(-30 36 30)"/></svg>`};

/* ---------- helpers for sections ---------- */
const head=(n,id,t,sub)=>`<header class="pw-h"><div class="pw-hr"><span class="pw-n" aria-hidden="true">${n}</span><h2 id="${id}">${t}</h2></div>${sub?`<p>${sub}</p>`:''}</header>`;
const corners=`<i class="pw-cn tl"></i><i class="pw-cn tr"></i><i class="pw-cn bl"></i><i class="pw-cn br"></i>`;

function storyItems(ctx){const esc=ctx.esc;const S=Array.isArray(ctx.C.story)&&ctx.C.story.length?ctx.C.story.slice(0,6):null;
 const dt=ctx.dt,dl=`${dt.getDate()} ${ctx.MON[dt.getMonth()]}`;
 const def=[{img:P+'sangeet.webp',title:'how we met',text:'A friend’s sangeet, a borrowed dupatta, and a conversation that kept going long after the music stopped.'},
  {img:P+'mehendi.webp',title:'the proposal',text:'A quiet evening under strings of lanterns. One question, asked a little nervously, and one very quick yes.'},
  {img:P+'haldi.webp',title:'the roka',text:'Two families in one living room, far too many sweets, and suddenly it was official.'},
  {img:P+'closing.webp',title:'and now, forever',text:`The next chapter begins on ${dl}. We would love you to be there for it.`}];
 return(S||def).map(s=>({img:String(s.img||s.photo||P+'couple.webp'),title:esc(s.title||''),text:esc(s.text||'')}))}

const KIT={
/* ======================= opening ======================= */
open(st,ctx,finish,op){
 st.style.display='none';const esc=ctx.esc,dt=ctx.dt;
 const hint=op.querySelector('.oph');if(hint)hint.textContent='Tap the lotus seal to open your invitation';
 const w=document.createElement('div');w.className='pw-op';
 const r=rng(11);let stars='';for(let i=0;i<34;i++)stars+=`<i style="left:${(r()*100).toFixed(1)}%;top:${(r()*34).toFixed(1)}%;--s:${(1+r()*2).toFixed(1)}px;--d:${(r()*4).toFixed(2)}s"></i>`;
 w.innerHTML=`<div class="pw-sky" aria-hidden="true">${stars}<svg class="pw-moon" viewBox="0 0 40 40"><path d="M26 6a15 15 0 1 0 8 26A13 13 0 1 1 26 6z" fill="none" stroke="currentColor" stroke-width="1"/></svg></div>
 ${pond(5,11)}
 <div class="pw-sc"><div class="pw-env" style="--lin:${LINING};--nz:${NOISE};--fb:${FIBRE}">
  <div class="pw-pc pw-back"><div class="pw-lin"></div></div>
  <div class="pw-card" aria-hidden="true"><div class="pw-ci">${corners}
   <div class="pw-arch"><img src="${P}ganesh.webp" alt=""></div>
   <p class="pw-shl" lang="sa">॥ श्री गणेशाय नमः ॥</p>
   <p class="pw-cn1">${esc(ctx.b.first)}<i>and</i>${esc(ctx.g.first)}</p>
   <p class="pw-cd">${dt.getDate()} ${ctx.MON[dt.getMonth()]} ${dt.getFullYear()}${ctx.city?' · '+esc(ctx.city):''}</p></div></div>
  <div class="pw-pc pw-pocket"><svg viewBox="0 0 100 130" preserveAspectRatio="none"><path d="M0 0L50 72L0 130Z" fill="#fff" opacity=".07"/><path d="M100 0L50 72L100 130Z" fill="#000" opacity=".05"/><path d="M0 130L50 64L100 130Z" fill="#000" opacity=".1"/><path d="M0 130L50 64L100 130M0 0L50 72M100 0L50 72" fill="none" stroke="#5a3a17" stroke-opacity=".35" stroke-width=".5" vector-effect="non-scaling-stroke"/></svg></div>
  <div class="pw-pc pw-flap"><div class="o"></div><div class="i"></div></div>
  <div class="pw-pc pw-twine" aria-hidden="true"><span class="h"></span><span class="v"></span><span class="t1"></span><span class="t2"></span></div>
  <button class="pw-pc pw-seal" type="button" aria-label="Break the lotus seal and open your invitation">${seal()}</button>
 </div></div>`;
 op.appendChild(w);
 const btn=w.querySelector('.pw-seal');let done=0;
 btn.addEventListener('click',()=>{if(done)return;done=1;
  if(RM()){w.classList.add('pw-rm');finish(300);return}
  w.classList.add('go');if(navigator.vibrate)navigator.vibrate(12);
  const env=w.querySelector('.pw-env');for(let i=0;i<10;i++){const f=document.createElement('i');f.className='pw-flk';const a=(i/10)*Math.PI*2+r();f.style.cssText=`--x:${(Math.cos(a)*(60+r()*70)).toFixed(0)}px;--y:${(Math.sin(a)*(50+r()*60)-30).toFixed(0)}px;--r:${(r()*720-360).toFixed(0)}deg;animation-delay:${(r()*.12).toFixed(2)}s`;env.appendChild(f)}
  finish(2600)});
 setTimeout(()=>{if(!done)btn.focus({preventScroll:true})},400);
},

/* ======================= sections ======================= */
sections(H,ctx){const esc=ctx.esc,list=ctx.list,dt=ctx.dt,V=ctx.V;
 const find=m=>H.findIndex(s=>s.includes(m));
 const O={cel:H[find('id="s-cel"')],day:H[find('data-ch="३"')]};const at=s=>s?H.indexOf(s):-1;
 // ---- our story: polaroid carousel ----
 const items=storyItems(ctx);const tr=rng(41);
 const story=`<section class="pw-story g-deep pad" data-sc-act="flow" data-ch="२" data-fol="our story" aria-labelledby="pwStH">
  ${head('२','pwStH','our story','A few moments that brought us here. Swipe through them.')}
  <div class="pw-car"><div class="pw-track" tabindex="0" role="region" aria-label="Our story, a row of photographs">${items.map((s,i)=>`<figure class="pw-pol" style="--t:${((tr()-.5)*7).toFixed(2)}deg"><div class="pw-ph"><img src="${esc(s.img)}" alt="" loading="lazy" draggable="false"></div><figcaption><b>${s.title}</b><span>${s.text}</span></figcaption></figure>`).join('')}</div>
  <div class="pw-nav"><button type="button" class="pw-ar" data-d="-1" aria-label="Previous moment">‹</button><span class="pw-dots" aria-hidden="true">${items.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</span><button type="button" class="pw-ar" data-d="1" aria-label="Next moment">›</button></div></div>
  ${pond(17,9)}</section>`;
 const inv=find('data-ch="१"');H.splice(inv+1,0,story);

 // ---- celebrations: painted gallery that turns over ----
 const ci=at(O.cel);
 if(ci>=0){const gal=`<section class="pw-cel g-paper pad" id="pw-cel" data-sc-act="flow" data-ch="३" data-fol="the celebrations" aria-labelledby="pwCH">
  ${head('३','pwCH','the celebrations',list.length>1?`${list.length} paintings, one for each celebration. Tap a painting to turn it over.`:'One painting, one celebration. Tap it to turn it over.')}
  <div class="pw-gal">${list.map((e,i)=>{const q=ctx.evDate(e),nm=esc(ctx.evName(e));return`<div class="pw-p" style="--i:${i}"><div class="pw-pi">
   <button type="button" class="pw-f" aria-expanded="false" aria-controls="pwB${i}" aria-label="${nm}, ${esc(q.n)} ${esc(q.ml)}. Turn the painting over for details">
    <span class="pw-fr" style="--tile:${TILE}"><span class="pw-im"><img src="${art(ctx,e.k)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${P}ganesh.webp'"></span></span>
    <span class="pw-lb"><b>${nm}</b><i>${esc(q.n)} ${esc(q.m)}</i></span></button>
   <div class="pw-b" id="pwB${i}" aria-hidden="true">${corners}
    <span class="pw-bd">${esc(q.n)}</span><span class="pw-bm">${esc(q.ml)}<br>${esc(q.w)}</span>
    <h3>${nm}</h3><p>${esc(e.time||'')}<br><i>${esc(e.place||V.name||'')}</i></p>
    <button type="button" class="pw-go" data-ev="${i}" tabindex="-1">Directions and calendar</button>
    <button type="button" class="pw-tb" tabindex="-1" aria-label="Turn the painting back">turn back</button></div>
   </div></div>`}).join('')}</div></section>`;H[ci]=gal}

 // ---- the date: gold leaf scratch card ----
 const di=at(O.day);
 if(di>=0){const togo=ctx.daysLeft>0?`<p class="pw-togo"><b>${ctx.daysLeft}</b> ${ctx.daysLeft===1?'day':'days'} to go</p>`:'';
  H[di]=`<section class="pw-date g-deep pad" data-sc-act="flow" data-ch="४" data-fol="the day and the place" aria-labelledby="pwDH">
  ${head('४','pwDH','the day and the place','The date is under the gold leaf. Scratch it away with your finger.')}
  <div class="pw-dg"><div class="pw-sw">
   <div class="pw-scr">${corners}<div class="pw-un"><p class="k">save the date</p><b class="d">${dt.getDate()}</b><p class="m">${ctx.MON[dt.getMonth()]} ${dt.getFullYear()}</p><p class="w">${ctx.DAYS[dt.getDay()]}, ${esc(ctx.tm)}</p></div>
    <canvas class="pw-foil" aria-hidden="true"></canvas></div>
   <button type="button" class="pw-rv">Reveal it</button></div>
   <div class="pw-dt">${togo}<a class="pw-lk" data-act="cal" href="#">Add it to your calendar</a>
    <div class="pw-pl">${LOTUS}<p class="k">at</p><h3>${esc(V.name||'')}</h3><p class="a">${esc(V.addr||'')}</p><a class="pw-lk" data-act="map" href="#">Get directions</a></div></div></div>
  ${COWS}</section>`}

 // ---- reply: renumber ----
 const ri=find('id="reply"');if(ri>=0)H[ri]=H[ri].replace('data-ch="४"','data-ch="५"').replace('<span class="n" aria-hidden="true">४</span>','<span class="n" aria-hidden="true">५</span>');
 // ---- colophon: cows and a lotus in place of the photo ----
 const co=find('id="s-colo"');if(co>=0)H[co]=H[co].replace(/<figure class="hands">[\s\S]*?<\/figure>/,`<div class="pw-colo-orn">${COWS}</div>`);
 // ---- hero: a painted shrine arch frame ----
 H[0]=H[0].replace('<div class="h-scrim" aria-hidden="true"></div>','<div class="h-scrim" aria-hidden="true"></div><svg class="pw-harch" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M4 99V30C4 14 26 4 50 2.5C74 4 96 14 96 30V99" vector-effect="non-scaling-stroke"/><path d="M6 99V31C6 16 27 6.5 50 5C73 6.5 94 16 94 31V99" vector-effect="non-scaling-stroke"/></svg><span class="pw-hfin" aria-hidden="true">'+LOTUS+'</span>');
},

/* ======================= behaviour ======================= */
after(story,ctx){
 // engine quirk: its reply chips handler also binds every [data-ch] section; unbind sections so the reply sends cleanly
 setTimeout(()=>story.querySelectorAll('section[data-ch]').forEach(s=>{s.onclick=null;s.removeAttribute('aria-pressed')}),0);
 const reduce=RM();
 const seen=(els,fn,th=.25)=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){fn(e.target);io.unobserve(e.target)}}),{threshold:th});els.forEach(e=>io.observe(e))};

 // ---- gallery flips ----
 const gal=story.querySelector('.pw-gal');
 if(gal){const ps=[...gal.querySelectorAll('.pw-p')];
  const flip=(p,on)=>{p.classList.remove('peek');p.classList.toggle('fl',on);p.querySelector('.pw-f').setAttribute('aria-expanded',on);const b=p.querySelector('.pw-b');b.setAttribute('aria-hidden',!on);b.querySelectorAll('button').forEach(x=>x.tabIndex=on?0:-1);p.querySelector('.pw-f').tabIndex=on?-1:0};
  ps.forEach(p=>{p.querySelector('.pw-f').addEventListener('click',()=>{flip(p,true);setTimeout(()=>p.querySelector('.pw-go').focus({preventScroll:true}),reduce?0:420)});
   p.querySelector('.pw-tb').addEventListener('click',e=>{e.stopPropagation();flip(p,false);p.querySelector('.pw-f').focus({preventScroll:true})});
   p.querySelector('.pw-b').addEventListener('click',e=>{if(!e.target.closest('button'))flip(p,false)})});
  seen(ps,p=>p.classList.add('in'),.15);
  if(!reduce&&ps[0])seen([ps[0]],p=>setTimeout(()=>{if(!p.classList.contains('fl')){p.classList.add('peek');setTimeout(()=>p.classList.remove('peek'),1400)}},1300),.6)}

 // ---- story carousel ----
 const tk=story.querySelector('.pw-track');
 if(tk){const pols=[...tk.querySelectorAll('.pw-pol')],dots=[...story.querySelectorAll('.pw-dots i')];let cur=0;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cur=pols.indexOf(e.target);pols.forEach((p,i)=>p.classList.toggle('on',i===cur));dots.forEach((d,i)=>d.classList.toggle('on',i===cur))}}),{root:tk,threshold:.6});pols.forEach(p=>io.observe(p));
  const go=i=>{i=Math.max(0,Math.min(pols.length-1,i));const p=pols[i];tk.scrollTo({left:p.offsetLeft-(tk.clientWidth-p.offsetWidth)/2,behavior:reduce?'auto':'smooth'})};
  story.querySelectorAll('.pw-ar').forEach(b=>b.addEventListener('click',()=>go(cur+ +b.dataset.d)));
  tk.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}});
  // drag with a mouse on desktop
  let dn=null;tk.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;dn={x:e.clientX,s:tk.scrollLeft,m:0};tk.classList.add('drag')});
  addEventListener('pointermove',e=>{if(!dn)return;const dx=e.clientX-dn.x;if(Math.abs(dx)>3)dn.m=1;tk.scrollLeft=dn.s-dx});
  addEventListener('pointerup',e=>{if(!dn)return;const dx=e.clientX-dn.x,m=dn.m;dn=null;tk.classList.remove('drag');if(m){const n=Math.abs(dx)>40?cur+(dx<0?1:-1):cur;go(n)}});
  setTimeout(()=>{tk.scrollLeft=0},0)}

 // ---- gold leaf scratch card ----
 const scr=story.querySelector('.pw-scr');
 if(scr){const cv=scr.querySelector('.pw-foil'),rv=story.querySelector('.pw-rv'),g=cv.getContext('2d');
  const foil=document.createElement('canvas'),mask=document.createElement('canvas'),mg=mask.getContext('2d');
  let W=0,Hh=0,dpr=1,cleared=0,gone=false,t0=0,vis=false,raf=0,strokes=0;
  const paintFoil=()=>{const f=foil.getContext('2d');foil.width=W;foil.height=Hh;const s=dpr;
   const lg=f.createLinearGradient(0,0,W,Hh);[['#a8771f',0],['#f0cf78',.22],['#c4943a',.4],['#fbe6a2',.55],['#b8862b',.75],['#e8bd5a',1]].forEach(([c,o])=>lg.addColorStop(o,c));f.fillStyle=lg;f.fillRect(0,0,W,Hh);
   const r=rng(99),sq=38*s;for(let y=-sq/2;y<Hh;y+=sq*.86)for(let x=-sq/2+((y/sq)%2?sq/3:0);x<W;x+=sq*.9){f.save();f.translate(x+sq/2,y+sq/2);f.rotate((r()-.5)*.08);f.globalAlpha=.16+r()*.14;f.fillStyle=r()>.5?'#fff3c4':'#8a5f14';f.fillRect(-sq/2,-sq/2,sq,sq);f.globalAlpha=.35;f.strokeStyle='#8a5f14';f.lineWidth=.6*s;f.strokeRect(-sq/2,-sq/2,sq,sq);f.restore()}
   f.globalAlpha=1;for(let i=0;i<W*Hh/(90*s*s);i++){f.fillStyle=r()>.5?'rgba(255,248,210,.5)':'rgba(110,70,10,.35)';f.fillRect(r()*W,r()*Hh,s*(.6+r()),s*(.6+r()))}
   // embossed lotus and the instruction, engraved
   const L=new Path2D('M32 40C26.5 30 26.5 16 32 4c5.5 12 5.5 26 0 36zM31 40.5C22 35 16.5 25 16.5 12.5c8 4 13.5 14 14.5 28M33 40.5c9-5.5 14.5-15.5 14.5-28-8 4-13.5 14-14.5 28M30 41C18.5 39.5 8.5 32 4.5 21.5c10 0 20 8 25.5 19.5M34 41c11.5-1.5 21.5-9 25.5-19.5-10 0-20 8-25.5 19.5');
   const k=Math.min(W,Hh)/64*.42;f.save();f.translate(W/2-32*k,Hh*.4-26*k);f.scale(k,k);f.lineWidth=1.4/k*s;f.lineJoin='round';
   f.strokeStyle='rgba(255,246,205,.75)';f.translate(-.6,-.6);f.stroke(L);f.strokeStyle='rgba(110,70,10,.6)';f.translate(1.2,1.2);f.stroke(L);f.restore();
   f.font=`italic 400 ${Math.round(17*s)}px 'Cormorant Garamond',Georgia,serif`;f.textAlign='center';f.fillStyle='rgba(255,246,205,.8)';f.fillText('scratch the gold leaf',W/2-.6*s,Hh*.74-.6*s);f.fillStyle='rgba(100,62,8,.8)';f.fillText('scratch the gold leaf',W/2,Hh*.74)};
  const fit=()=>{const b=cv.getBoundingClientRect();if(!b.width)return;dpr=Math.min(2,devicePixelRatio||1);const nW=Math.round(b.width*dpr),nH=Math.round(b.height*dpr);if(nW===W&&nH===Hh)return;
   let old=null;if(W&&strokes){old=document.createElement('canvas');old.width=mask.width;old.height=mask.height;old.getContext('2d').drawImage(mask,0,0)}
   W=cv.width=nW;Hh=cv.height=nH;mask.width=Math.round(b.width/2);mask.height=Math.round(b.height/2);if(old)mg.drawImage(old,0,0,mask.width,mask.height);paintFoil();draw(performance.now())};
  const draw=t=>{if(gone||!W)return;g.globalCompositeOperation='source-over';g.clearRect(0,0,W,Hh);g.drawImage(foil,0,0);
   if(!reduce){const ph=((t-t0)%4200)/4200,x=-W*.6+ph*W*2.2;const sg=g.createLinearGradient(x,0,x+W*.45,Hh*.6);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,252,230,.55)');sg.addColorStop(1,'rgba(255,255,255,0)');g.globalCompositeOperation='source-atop';g.fillStyle=sg;g.fillRect(0,0,W,Hh)}
   g.globalCompositeOperation='destination-out';g.drawImage(mask,0,0,W,Hh);g.globalCompositeOperation='source-over'};
  const loop=t=>{raf=0;if(!vis||gone||reduce)return;draw(t);raf=requestAnimationFrame(loop)};
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis){fit();if(!raf&&!reduce)raf=requestAnimationFrame(loop)}}).observe(cv);
  addEventListener('resize',()=>{if(!gone)fit()});
  const count=()=>{const d=mg.getImageData(0,0,mask.width,mask.height).data;let c=0,n=0;for(let i=3;i<d.length;i+=16){n++;if(d[i]>100)c++}cleared=c/n;if(cleared>=.55)dissolve()};
  const dissolve=()=>{if(gone)return;gone=true;scr.classList.add('shown');rv.hidden=true;
   if(reduce){cv.remove();return}
   for(let i=0;i<14;i++){const f=document.createElement('i');f.className='pw-flk';f.style.cssText=`left:${10+Math.random()*80}%;top:${20+Math.random()*50}%;--x:${(Math.random()-.5)*160}px;--y:${-40-Math.random()*120}px;--r:${Math.random()*720}deg;animation-delay:${(Math.random()*.25).toFixed(2)}s`;scr.appendChild(f)}
   cv.classList.add('gone');setTimeout(()=>cv.remove(),1100)};
  let last=null;const pt=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)/2,(e.clientY-b.top)/2]};
  const line=(a,b)=>{mg.strokeStyle='#000';mg.lineCap='round';mg.lineJoin='round';mg.lineWidth=17;mg.beginPath();mg.moveTo(a[0],a[1]);mg.lineTo(b[0]+.01,b[1]);mg.stroke();strokes++;if(reduce||!raf)draw(performance.now())};
  cv.addEventListener('pointerdown',e=>{if(gone)return;fit();cv.setPointerCapture(e.pointerId);last=pt(e);line(last,last);e.preventDefault()});
  cv.addEventListener('pointermove',e=>{if(!last||gone)return;const p=pt(e);line(last,p);last=p;if(strokes%8===0)count()});
  const up=()=>{if(last){last=null;count()}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  rv.addEventListener('click',dissolve);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(W&&!gone){paintFoil();draw(performance.now())}});
 }
 // reveal pond and headings softly once
 seen([...story.querySelectorAll('.pw-h,.pw-pond,.pw-cows')],e=>e.classList.add('in'),.2);
}};
window.KITS.pichwai=KIT;
})();
