/* Kankotri Studio kit: vintage (a misty garden at dawn)
   misted greenhouse window you wipe clear, polaroids pegged on twine, postage stamps
   that get postmarked as they arrive, and a letter that a rubber stamp thumps the date onto. */
(()=>{
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const rng=seed=>{let s=seed%2147483647||7;return()=>(s=(s*16807)%2147483647)/2147483647};
const f1=n=>n.toFixed(1);

/* ---------- pressed botanicals ---------- */
function fern(len=200,bend=.25,n=15,seed=3,cls='vg-fern'){const r=rng(seed);
 const P=t=>[Math.sin(t*bend*3)*len*.12*t,-t*len];let d='M0 0';for(let i=1;i<=40;i++){const p=P(i/40);d+=`L${f1(p[0])} ${f1(p[1])}`}
 for(let i=1;i<=n;i++){const t=i/(n+1),p=P(t),q=P(t+.01),a=Math.atan2(q[1]-p[1],q[0]-p[0]),L=len*.22*(1-t*.82)*(.9+r()*.2);
  for(const sd of[-1,1]){const b=a+sd*(Math.PI/2.9),tx=p[0]+Math.cos(b)*L,ty=p[1]+Math.sin(b)*L-L*.22,w=L*.2,nx=Math.cos(b+Math.PI/2)*w,ny=Math.sin(b+Math.PI/2)*w,mx=(p[0]+tx)/2,my=(p[1]+ty)/2;
   d+=`M${f1(p[0])} ${f1(p[1])}Q${f1(mx+nx)} ${f1(my+ny)} ${f1(tx)} ${f1(ty)}Q${f1(mx-nx)} ${f1(my-ny)} ${f1(p[0])} ${f1(p[1])}`}}
 return`<svg class="${cls}" viewBox="${f1(-len*.36)} ${f1(-len*1.05)} ${f1(len*.72)} ${f1(len*1.1)}" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="${(len/200).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`}
const ROSE=`<svg class="vg-rose" viewBox="10 14 64 106" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"><path d="M41 27c-3-3-8-1-8 3s5 6 9 4 4-8 0-10c-6-3-13 1-13 8s8 12 15 9 9-12 3-17"/><path d="M30 29c-6 5-7 15-1 21 6 6 17 6 23 0 5-5 5-13 1-19"/><path d="M29 46c3 7 10 11 16 11s12-4 14-11"/><path d="M38 57l-6 5M52 57l6 5M45 58v4"/><path d="M45 61c0 14-2 32-7 55"/><path d="M44 76c-8-6-18-6-24-1 8 5 17 6 24 1zM20 75q12 1 24 1"/><path d="M42 92c8-5 17-4 22 1-7 4-15 4-22-1zM42 92q11 0 22 1"/><path d="M44.5 69l3-2M41 103l-3-1M43 84l3-1"/></g></svg>`;
const uri=s=>`url('data:image/svg+xml,${encodeURIComponent(s).replace(/'/g,'%27')}')`;
const GRAIN=uri(`<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .35  0 0 0 0 .3  0 0 0 0 .2  0 0 0 .32 0'/></filter><rect width='200' height='200' filter='url(#n)'/></svg>`);

/* ---------- postmark ---------- */
let pmN=0;
function postmark(top,bottom,c1,c2,waves=true){const id='vgPm'+(pmN++);
 const wv=waves?[0,1,2,3,4].map(i=>`<path d="M110 ${44+i*9}c8-5 16 5 24 0s16 5 24 0 16 5 24 0" stroke-width="2.6"/>`).join(''):'';
 return`<svg viewBox="0 0 ${waves?200:124} 124" aria-hidden="true"><defs><path id="${id}t" d="M22 62a40 40 0 0 1 80 0"/><path id="${id}b" d="M14 62a48 48 0 0 0 96 0"/></defs><g filter="url(#vgInk)" fill="none" stroke="currentColor"><circle cx="62" cy="62" r="52" stroke-width="3.4"/><circle cx="62" cy="62" r="34" stroke-width="1.8"/>${wv}
 <g fill="currentColor" stroke="none" font-family="Cinzel,serif" font-weight="700" letter-spacing="1.6"><text font-size="12"><textPath href="#${id}t" startOffset="50%" text-anchor="middle">${top}</textPath></text><text font-size="11"><textPath href="#${id}b" startOffset="50%" text-anchor="middle">${bottom}</textPath></text>
 <text x="62" y="62" font-size="26" text-anchor="middle" font-family="Spectral,Georgia,serif" font-weight="500" letter-spacing="0">${c1}</text><text x="62" y="78" font-size="9.5" text-anchor="middle">${c2}</text></g></g></svg>`}
const INKDEF=`<svg class="vg-defs" aria-hidden="true" width="0" height="0" style="position:absolute"><filter id="vgInk" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" result="d"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3 2.1" result="m"/><feComposite in="d" in2="m" operator="in"/></filter></svg>`;

const head=(no,id,t,sub,orn)=>`<header class="vg-h"><p class="vg-no" aria-hidden="true">no. ${no}</p><h2 id="${id}">${t}</h2>${sub?`<p class="vg-sub">${sub}</p>`:''}${orn||''}</header>`;

function moments(ctx){const esc=ctx.esc,S=Array.isArray(ctx.C.story)&&ctx.C.story.length?ctx.C.story.slice(0,6):null;
 const def=[{img:'../cards/kw/vintage/a01.jpg',title:'how we met',text:'a garden party, a spilled lemonade'},
  {img:ctx.PLATE,title:'the proposal',text:'one long table, one quiet question'},
  {img:ctx.HANDS,title:'the roka',text:'two families, one promise'},
  {img:ctx.phEv('pheras')||ctx.PLATE,title:'and now',text:`see you on ${ctx.dt.getDate()} ${ctx.SM[ctx.dt.getMonth()].toLowerCase()}`}];
 return(S||def).map(s=>({img:String(s.img||s.photo||ctx.PLATE),title:esc(s.title||''),text:esc(s.text||'')}))}

const KIT={
/* ======================= opening: the misted greenhouse window ======================= */
open(st,ctx,finish,op){
 st.style.display='none';const esc=ctx.esc;
 const hint=op.querySelector('.oph');if(hint)hint.textContent='Wipe the misted glass to look into the garden';
 const r=rng(5);let beads='';for(let i=0;i<14;i++)beads+=`<i style="left:${(4+r()*92).toFixed(1)}%;top:${(6+r()*88).toFixed(1)}%;--s:${(3+r()*6).toFixed(1)}px"></i>`;
 const w=document.createElement('div');w.className='vg-op';
 w.innerHTML=`<div class="vg-house" aria-hidden="true"><span class="fl">${fern(220,.3,16,9)}</span><span class="fr">${fern(200,-.28,15,4)}</span><span class="fb">${fern(160,.2,13,12)}</span></div>
 <div class="vg-scene"><div class="vg-win">
  <div class="vg-view"><img src="${ctx.PLATE}" alt=""></div>
  <div class="vg-case l"><canvas aria-hidden="true"></canvas><span class="vg-bd">${beads}</span></div>
  <div class="vg-case r"><canvas aria-hidden="true"></canvas><span class="vg-bd">${beads}</span></div>
  <div class="vg-glass"><canvas class="vg-fog" aria-hidden="true"></canvas></div>
  <div class="vg-latch" aria-hidden="true"></div>
 </div></div>
 <button class="vg-wipe" type="button" aria-label="Wipe the glass and open the window">Wipe the glass</button>`;
 op.appendChild(w);
 const win=w.querySelector('.vg-win'),fog=w.querySelector('.vg-fog'),g=fog.getContext('2d',{willReadFrequently:true}),btn=w.querySelector('.vg-wipe');
 let W=0,H=0,dpr=1,ready=false,done=false,img=null,auto=false;
 const cover=(c,im,w,h)=>{const k=Math.max(w/im.naturalWidth,h/im.naturalHeight),iw=im.naturalWidth*k,ih=im.naturalHeight*k;c.drawImage(im,(w-iw)/2,(h-ih)/2,iw,ih)};
 const paint=()=>{const b=fog.getBoundingClientRect();if(!b.width)return;dpr=Math.min(2,devicePixelRatio||1);W=fog.width=Math.round(b.width*dpr);H=fog.height=Math.round(b.height*dpr);
  g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);
  if(img&&img.naturalWidth){const s1=document.createElement('canvas');s1.width=Math.max(6,W/28|0);s1.height=Math.max(8,H/28|0);cover(s1.getContext('2d'),img,s1.width,s1.height);
   const s2=document.createElement('canvas');s2.width=Math.max(12,W/7|0);s2.height=Math.max(16,H/7|0);const c2=s2.getContext('2d');c2.imageSmoothingQuality='high';c2.drawImage(s1,0,0,s2.width,s2.height);
   g.imageSmoothingQuality='high';g.drawImage(s2,0,0,W,H)}else{g.fillStyle='#9aa58c';g.fillRect(0,0,W,H)}
  const hz=g.createLinearGradient(0,0,0,H);hz.addColorStop(0,'rgba(238,241,232,.78)');hz.addColorStop(.6,'rgba(228,233,222,.66)');hz.addColorStop(1,'rgba(214,222,206,.72)');g.fillStyle=hz;g.fillRect(0,0,W,H);
  const q=rng(3);for(let i=0;i<W*H/(70*dpr*dpr);i++){g.fillStyle=`rgba(255,255,255,${(q()*.22).toFixed(2)})`;const s=(q()*1.6+.4)*dpr;g.fillRect(q()*W,q()*H,s,s)}
  // condensation beads
  for(let i=0;i<W*H/(900*dpr*dpr);i++){const x=q()*W,y=q()*H,rr=(.8+q()*q()*3.4)*dpr;const rg=g.createRadialGradient(x-rr*.3,y-rr*.35,rr*.1,x,y,rr);rg.addColorStop(0,'rgba(255,255,255,.75)');rg.addColorStop(.55,'rgba(205,214,198,.35)');rg.addColorStop(1,'rgba(90,104,82,.35)');g.fillStyle=rg;g.beginPath();g.arc(x,y,rr,0,7);g.fill()}
  // a few drips running down
  g.globalCompositeOperation='destination-out';for(let i=0;i<7;i++){const x=W*(.08+q()*.84),y0=H*(.05+q()*.5),L=(50+q()*150)*dpr;const lg=g.createLinearGradient(0,y0,0,y0+L);lg.addColorStop(0,'rgba(0,0,0,0)');lg.addColorStop(1,'rgba(0,0,0,.85)');g.strokeStyle=lg;g.lineWidth=(1.6+q()*1.6)*dpr;g.lineCap='round';g.beginPath();g.moveTo(x,y0);g.bezierCurveTo(x+3*dpr,y0+L*.4,x-3*dpr,y0+L*.7,x+q()*2*dpr,y0+L);g.stroke();g.beginPath();g.arc(x,y0+L,(2.2+q()*1.6)*dpr,0,7);g.fillStyle='rgba(0,0,0,.9)';g.fill()}
  g.globalCompositeOperation='source-over';ready=true};
 const names=()=>{if(!ready||done)return;g.save();g.globalCompositeOperation='destination-out';g.globalAlpha=.82;g.textAlign='center';g.textBaseline='middle';
  const t=`${ctx.b.first} & ${ctx.g.first}`;let fs=44*dpr;g.font=`${fs}px 'Great Vibes','Pinyon Script',cursive`;const m=g.measureText(t).width;if(m>W*.84){fs*=W*.84/m;g.font=`${fs}px 'Great Vibes','Pinyon Script',cursive`}
  g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=3*dpr;g.fillText(t,W/2,H*.4);g.restore()};
 const im=new Image();im.onload=()=>{img=im;paint();namesLater()};im.onerror=()=>{paint();namesLater()};im.src=ctx.PLATE;
 const namesLater=()=>{const f=document.fonts;Promise.race([f&&f.load?f.load("44px 'Great Vibes'").catch(()=>0):0,new Promise(r=>setTimeout(r,900))]).then(names)};
 paint();
 // wiping
 const brush=(x,y,rad)=>{const rg=g.createRadialGradient(x,y,0,x,y,rad);rg.addColorStop(0,'rgba(0,0,0,1)');rg.addColorStop(.55,'rgba(0,0,0,.85)');rg.addColorStop(1,'rgba(0,0,0,0)');g.globalCompositeOperation='destination-out';g.fillStyle=rg;g.beginPath();g.arc(x,y,rad,0,7);g.fill();g.globalCompositeOperation='source-over'};
 const seg=(a,b,rad)=>{const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/(rad*.3)));for(let i=1;i<=n;i++)brush(a[0]+dx*i/n,a[1]+dy*i/n,rad)};
 const clearFrac=()=>{const d=g.getImageData(0,0,W,H).data;let c=0,n=0;const st=4*Math.max(1,Math.round(W/90));for(let y=0;y<H;y+=Math.max(1,Math.round(H/130))){for(let x=0;x<W*4;x+=st){n++;if(d[y*W*4+x+3]<70)c++}}return c/n};
 let last=null,moves=0;const pt=e=>{const b=fog.getBoundingClientRect();return[(e.clientX-b.left)*dpr,(e.clientY-b.top)*dpr]};
 win.addEventListener('pointerdown',e=>{if(done||auto)return;win.setPointerCapture(e.pointerId);last=pt(e);brush(last[0],last[1],30*dpr);w.classList.add('touched')});
 win.addEventListener('pointermove',e=>{if(!last||done)return;const p=pt(e);seg(last,p,30*dpr);last=p;if(++moves%10===0&&clearFrac()>.42)openWin()});
 const up=()=>{if(!last)return;last=null;if(clearFrac()>.42)openWin()};win.addEventListener('pointerup',up);win.addEventListener('pointercancel',up);
 // the window swings open and we step through it into the garden
 const openWin=()=>{if(done)return;done=true;btn.disabled=true;
  if(RM()){w.classList.add('vg-rm');finish(300);return}
  const hw=W/2;w.querySelectorAll('.vg-case canvas').forEach((c,i)=>{c.width=hw;c.height=H;c.getContext('2d').drawImage(fog,i?hw:0,0,hw,H,0,0,hw,H)});
  const b=win.getBoundingClientRect();w.style.setProperty('--zs',(Math.max(innerWidth/b.width,innerHeight/b.height)*1.25).toFixed(2));
  w.classList.add('swing');setTimeout(()=>w.classList.add('through'),850);finish(2300)};
 // the button wipes it for you
 btn.addEventListener('click',()=>{if(done||auto)return;
  if(RM()){openWin();return}
  auto=true;w.classList.add('touched');if(!W)paint();const rad=46*dpr,rows=6,t0=performance.now(),dur=1250;let prev=null;
  const path=t=>{const row=Math.min(rows-1,Math.floor(t*rows)),f=t*rows-row,y=H*(.08+row*.84/(rows-1))+Math.sin(f*Math.PI)*H*.03,x=row%2?W*(1.05-f*1.1):W*(-.05+f*1.1);return[x,y]};
  const step=now=>{const t=Math.min(1,(now-t0)/dur),p=path(t);if(prev)seg(prev,p,rad);prev=p;if(t<1)requestAnimationFrame(step);else setTimeout(openWin,180)};requestAnimationFrame(step)});
 addEventListener('resize',()=>{if(!done&&!w.classList.contains('touched'))paint()});
},

/* ======================= sections ======================= */
sections(H,ctx){const esc=ctx.esc,list=ctx.list,dt=ctx.dt,V=ctx.V;
 const find=m=>H.findIndex(s=>s.includes(m));
 const O={cel:H[find('id="s-cel"')],day:H[find('data-ch="३"')]};const at=s=>s?H.indexOf(s):-1;
 // ---- our moments: polaroids pegged on twine ----
 const ms=moments(ctx),half=Math.ceil(ms.length/2),rows=[ms.slice(0,half),ms.slice(half)].filter(x=>x.length);const r=rng(19);
 const pol=(m)=>`<figure class="vg-pol" style="--r:${((r()-.5)*7).toFixed(1)}deg;--d:${(4.6+r()*2.4).toFixed(1)}s;--dl:${(-r()*4).toFixed(1)}s"><span class="vg-peg" aria-hidden="true"></span><div class="vg-ph"><img src="${esc(m.img)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${esc(ctx.PLATE)}'"></div><figcaption><b>${m.title}</b><span>${m.text}</span></figcaption></figure>`;
 const line=(row,k)=>`<div class="vg-line" data-sc-parallax="${k?'0.35':'-0.25'}" style="--n:${row.length}"><svg class="vg-twine" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M-2 6Q50 ${row.length>1?50:40} 102 6" vector-effect="non-scaling-stroke"/><path class="hi" d="M-2 6Q50 ${row.length>1?50:40} 102 6" vector-effect="non-scaling-stroke"/></svg><div class="vg-pols">${row.map(pol).join('')}</div></div>`;
 const pegs=`<section class="vg-pegs g-deep pad" data-sc-act="flow" data-ch="२" data-fol="our moments" aria-labelledby="vgMH">${head('ii','vgMH','a few of our moments','Pegged up to dry, like the morning’s prints.',`<span class="vg-hf">${fern(180,.25,14,21)}</span>`)}
  <div class="vg-lines">${rows.map(line).join('')}</div></section>`;
 H.splice(find('data-ch="१"')+1,0,pegs);

 // ---- celebrations: postage stamps that get postmarked ----
 const INK=['#5b6b4a','#a0626b','#8a6a3a','#4f6475','#7a5470','#6d7a5a'];
 const ci=at(O.cel);
 if(ci>=0){const yr=dt.getFullYear(),city=(ctx.city||'').toUpperCase();
  H[ci]=`<section class="vg-cel g-paper pad" id="vg-cel" data-sc-act="flow" data-ch="३" data-fol="the celebrations" aria-labelledby="vgCH">${head('iii','vgCH','the celebrations',list.length>1?`${list.length} stamps, one for each day we celebrate. Tap one for directions or to add it to your calendar.`:'One stamp, one celebration. Tap it for directions or to add it to your calendar.')}
  <div class="vg-stamps">${list.map((e,i)=>{const q=ctx.evDate(e),nm=esc(ctx.evName(e)),ph=ctx.phEv(e.k)||ctx.PLATE;return`<button type="button" class="vg-st" data-ev="${i}" style="--ink:${INK[i%INK.length]};--r:${[-2.4,1.8,-1.2,2.2,-1.8,1.2][i%6]}deg;--pr:${[-12,9,-6,14,-9,6][i%6]}deg;--i:${i}" aria-label="${nm}, ${esc(q.w)} ${esc(q.n)} ${esc(q.ml)}. Directions and calendar">
   <span class="vg-sp"><span class="vg-si"><span class="vg-img"><img src="${esc(ph)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${esc(ctx.PLATE)}'"></span>
    <span class="vg-den">${esc(q.n)}<small>${esc(q.m).toLowerCase()}</small></span><span class="vg-nm">${nm}</span><span class="vg-cap">${esc(e.time||'')}</span></span></span>
   <span class="vg-pm">${postmark(city||'WITH LOVE',`${esc(q.m).toUpperCase()} ${yr}`,esc(q.n),esc((q.w||'').slice(0,3).toUpperCase()))}</span></button>`}).join('')}</div>
  <span class="vg-cf">${ROSE}</span></section>`}

 // ---- the day: a letter that gets postmarked ----
 const di=at(O.day);
 if(di>=0){const guest=ctx.guest?esc(ctx.guest):'friend',dL=`${ctx.DAYS[dt.getDay()]} ${dt.getDate()} ${ctx.MON[dt.getMonth()]} ${dt.getFullYear()}`;
  H[di]=`<section class="vg-date g-deep pad" data-sc-act="flow" data-ch="४" data-fol="the day and the place" aria-labelledby="vgDH">${head('iv','vgDH','the day and the place','')}
  <div class="vg-dg"><article class="vg-letter" style="--gr:${GRAIN}"><span class="vg-lr">${ROSE}</span>
   <p class="vg-sal">Dear ${guest},</p><p class="vg-body">We are getting married, and we would love you to be there. Please keep this day for us.</p>
   <div class="vg-mark" role="img" aria-label="${esc(dL)}, ${esc(ctx.tm)}"><span class="vg-tool" aria-hidden="true"><i class="k"></i><i class="n"></i><i class="b"></i></span><span class="vg-imp">${postmark(esc((ctx.city||'with love').toUpperCase()),`${ctx.MON[dt.getMonth()].toUpperCase()} ${dt.getFullYear()}`,dt.getDate(),ctx.DAYS[dt.getDay()].toUpperCase(),false)}</span><span class="vg-ring" aria-hidden="true"></span></div>
   <p class="vg-when">${esc(ctx.DAYS[dt.getDay()])}, ${esc(ctx.tm)}</p>
   ${ctx.daysLeft>0?`<p class="vg-togo"><b>${ctx.daysLeft}</b> ${ctx.daysLeft===1?'day':'days'} to go</p>`:''}
   <p class="vg-sig">with love,<span>${esc(ctx.b.first)} &amp; ${esc(ctx.g.first)}</span></p></article>
   <div class="vg-place"><p class="k">the garden is at</p><h3>${esc(V.name||'')}</h3><p class="a">${esc(V.addr||'')}</p><div class="vg-btns"><a class="vg-b" data-act="map" href="#">Get directions</a><a class="vg-b o" data-act="cal" href="#">Add to calendar</a></div>${fern(150,-.2,12,33)}</div></div></section>`}

 const ri=find('id="reply"');if(ri>=0)H[ri]=H[ri].replace('data-ch="४"','data-ch="५"').replace('<span class="n" aria-hidden="true">४</span>','<span class="n" aria-hidden="true">५</span>');
 const co=find('id="s-colo"');if(co>=0)H[co]=H[co].replace('<div class="tie">',`<span class="vg-cl">${fern(160,.25,13,44)}</span><span class="vg-cr">${ROSE}</span><div class="tie">`);
 H[0]=H[0].replace('<div class="h-scrim" aria-hidden="true"></div>','<div class="h-scrim" aria-hidden="true"></div><div class="vg-mist" aria-hidden="true"><i></i><i></i><i></i></div>'+INKDEF);
},

/* ======================= behaviour ======================= */
after(story,ctx){
 // engine quirk: its reply chips handler also binds every [data-ch] section; unbind sections so the reply sends cleanly
 setTimeout(()=>story.querySelectorAll('section[data-ch]').forEach(s=>{s.onclick=null;s.removeAttribute('aria-pressed')}),0);
 const reduce=RM();
 const seen=(els,fn,th=.3,rm='0px')=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){fn(e.target);io.unobserve(e.target)}}),{threshold:th,rootMargin:rm});els.forEach(e=>io.observe(e))};
 const all=s=>[...story.querySelectorAll(s)];
 if(reduce){all('.vg-st,.vg-letter,.vg-h,.vg-line').forEach(e=>e.classList.add('in'));return}
 seen(all('.vg-h,.vg-line'),e=>e.classList.add('in'),.2);
 seen(all('.vg-st'),e=>e.classList.add('in'),.55);
 seen(all('.vg-letter'),e=>setTimeout(()=>e.classList.add('in'),250),.45);
}};
window.KITS.vintage=KIT;
})();
