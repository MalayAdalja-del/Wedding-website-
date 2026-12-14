/* Vrindavan Dusk: a lotus that blooms on moonlit water, fireflies, floating diyas, a moonrise countdown */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const DPR=()=>Math.min(2,window.devicePixelRatio||1);
const ART='../vrindavan/';

/* ---------- drawing helpers ---------- */
const petal=(L,w)=>`M0 0C${(w*.95).toFixed(1)} ${(-L*.26).toFixed(1)} ${(w*.72).toFixed(1)} ${(-L*.78).toFixed(1)} 0 ${-L}C${(-w*.72).toFixed(1)} ${(-L*.78).toFixed(1)} ${(-w*.95).toFixed(1)} ${(-L*.26).toFixed(1)} 0 0Z`;
const vein=L=>`M0 -6Q2 ${(-L*.5).toFixed(1)} 0 ${(-L*.86).toFixed(1)}`;
// rings of the bloom: outer first (behind), inner last (in front); within a ring, wide angles first
const RINGS=[
 {c:'o',L:98,w:35,open:[-82,82,-56,56,-29,29,0],shut:[-15,15,-10,10,-5,5,0],dl:0},
 {c:'m',L:84,w:30,open:[-64,64,-39,39,-13,13],shut:[-8,8,-5,5,-2,2],dl:.38},
 {c:'i',L:66,w:24,open:[-36,36,-18,18,0],shut:[-4,4,-2,2,0],dl:.76}];
const lotusDefs=p=>`<defs>
<linearGradient id="${p}o" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#b77fc0"/><stop offset=".55" stop-color="#e7b4d8"/><stop offset="1" stop-color="#fff1f8"/></linearGradient>
<linearGradient id="${p}m" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#d79ac8"/><stop offset=".6" stop-color="#f6cde4"/><stop offset="1" stop-color="#fff6fb"/></linearGradient>
<linearGradient id="${p}i" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f3c27e"/><stop offset=".5" stop-color="#ffe1c2"/><stop offset="1" stop-color="#fffaf2"/></linearGradient>
<radialGradient id="${p}c"><stop offset="0" stop-color="#fffbe9"/><stop offset=".35" stop-color="#ffe7a6" stop-opacity=".95"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}pad" cx=".5" cy=".4"><stop offset="0" stop-color="#3f5f52"/><stop offset="1" stop-color="#1c2f2c"/></radialGradient></defs>`;
const lotusSVG=(p,cls)=>`<svg class="vr-lotus ${cls||''}" viewBox="-130 -118 260 136" aria-hidden="true">${lotusDefs(p)}
<ellipse cx="0" cy="4" rx="118" ry="13" fill="url(#${p}pad)" opacity=".9"/><path d="M0 4 L40 -1 L36 9Z" fill="#132320" opacity=".7"/>
${RINGS.map(r=>`<g class="vr-ring vr-r${r.c}">${r.open.map((a,k)=>`<g class="vr-pt" style="--o:${a}deg;--s:${r.shut[k]}deg;--dl:${(r.dl+k*.04).toFixed(2)}s"><path d="${petal(r.L,r.w)}" fill="url(#${p}${r.c})" stroke="#9c6aa8" stroke-opacity=".45" stroke-width=".8"/><path d="${vein(r.L)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".9"/></g>`).join('')}</g>`).join('')}
<circle class="vr-core" cx="0" cy="-22" r="34" fill="url(#${p}c)"/></svg>`;
// a small open lotus that carries a diya flame (celebration items, colophon)
const diyaSVG=p=>`<svg class="vr-dl" viewBox="-80 -84 160 96" aria-hidden="true">
<ellipse cx="0" cy="4" rx="74" ry="8" fill="url(#vrdPad)"/>
${[[-74,46,17],[74,46,17],[-48,54,20],[48,54,20],[-22,58,21],[22,58,21],[0,52,18]].map(([a,L,w])=>`<path d="${petal(L,w)}" transform="rotate(${a})" fill="url(#vrdP)" stroke="#b07cb0" stroke-opacity=".5" stroke-width=".7"/>`).join('')}
<path d="M-17 -12 Q0 -2 17 -12 L13 -4 Q0 4 -13 -4Z" fill="#a8643a"/><ellipse cx="0" cy="-12" rx="17" ry="3.4" fill="#d58a4e"/>
<g class="vr-fl"><ellipse cx="0" cy="-26" rx="22" ry="26" fill="url(#vrdG)"/><path d="M0 -44C7 -33 7 -21 0 -14C-7 -21 -7 -33 0 -44Z" fill="url(#vrdF)"/><path d="M0 -34C3 -28 3 -21 0 -17C-3 -21 -3 -28 0 -34Z" fill="#fffbe6"/></g></svg>`;
const diyaDefs=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="vrdP" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#c98bc4"/><stop offset=".6" stop-color="#f4c9e2"/><stop offset="1" stop-color="#fff4fa"/></linearGradient>
<radialGradient id="vrdPad" cx=".5" cy=".4"><stop offset="0" stop-color="#3c5a50"/><stop offset="1" stop-color="#16262a"/></radialGradient>
<radialGradient id="vrdG"><stop offset="0" stop-color="#ffe6a6" stop-opacity=".9"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<linearGradient id="vrdF" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff9a3c"/><stop offset=".6" stop-color="#ffd36b"/><stop offset="1" stop-color="#fff4c4"/></linearGradient></defs></svg>`;
// ornament: a bansuri with a peacock feather laid across it, drawn in one gold line
const orn=(cls='')=>`<svg class="vr-orn ${cls}" viewBox="0 0 260 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round">
<path class="d" pathLength="1" d="M14 40 L246 22"/><path class="d" pathLength="1" d="M15 44 L246 26"/><path class="d" pathLength="1" d="M14 40 Q11 42 15 44 M246 22 Q249 24 246 26"/>
${[150,166,182,198,214].map(x=>{const y=40-(x-14)*18/232+2;return`<ellipse class="d" pathLength="1" cx="${x}" cy="${y.toFixed(1)}" rx="2.6" ry="1.4" transform="rotate(-4.4 ${x} ${y.toFixed(1)})"/>`}).join('')}
<path class="d" pathLength="1" d="M58 37 q-3 10 -10 18 M58 37 q2 11 -2 20 M58 37 q5 9 5 19"/>
<path class="d" pathLength="1" d="M40 58 C80 40 120 22 196 6"/>
${Array.from({length:16},(_,i)=>{const t=i/15,x=60+t*120,y=51-t*40,l=4+t*9;return`<path class="d" pathLength="1" d="M${x.toFixed(1)} ${y.toFixed(1)} q${(l*.4).toFixed(1)} ${(-l*.9).toFixed(1)} ${(l*1.1).toFixed(1)} ${(-l*1.1).toFixed(1)} M${x.toFixed(1)} ${y.toFixed(1)} q${(l*.9).toFixed(1)} ${(l*.2).toFixed(1)} ${(l*1.2).toFixed(1)} ${(l*.7).toFixed(1)}"/>`}).join('')}
<ellipse class="d" pathLength="1" cx="203" cy="5" rx="13" ry="8" transform="rotate(-14 203 5)"/><ellipse class="d" pathLength="1" cx="204" cy="5" rx="7.5" ry="4.6" transform="rotate(-14 204 5)"/></g>
<ellipse cx="205" cy="5" rx="3.4" ry="2.4" fill="currentColor" transform="rotate(-14 205 5)"/></svg>`;
const treeline=(cls,seed)=>{let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647;let d='M0 60 L0 44';for(let x=0;x<=1200;x+=8){const h=r();const y=h>.93?10+r()*10:h>.75?26+r()*8:36+r()*8;d+=` Q${x+4} ${(y-4).toFixed(1)} ${x+8} ${(y+r()*4).toFixed(1)}`}
 d+=' L1200 60Z';const dome=(x,w,h)=>`M${x-w} 52 Q${x-w} ${52-h*.5} ${x} ${52-h} Q${x+w} ${52-h*.5} ${x+w} 52Z M${x-1.2} ${52-h} L${x} ${52-h-9} L${x+1.2} ${52-h}Z`;
 return`<svg class="${cls}" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/><path d="${dome(380,22,30)}${dome(420,12,18)}${dome(344,10,14)}${dome(890,14,20)}"/></svg>`};

/* ---------- light on water: fireflies, moon reflections, ripples ---------- */
const PT={x:-1,y:-1,t:-1e9};
addEventListener('pointermove',e=>{PT.x=e.clientX;PT.y=e.clientY;PT.t=performance.now()},{passive:true});
addEventListener('pointerdown',e=>{PT.x=e.clientX;PT.y=e.clientY;PT.t=performance.now()},{passive:true});
let SPR=null;const sprite=()=>{if(SPR)return SPR;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const gr=g.createRadialGradient(32,32,0,32,32,32);
 gr.addColorStop(0,'rgba(255,250,215,1)');gr.addColorStop(.12,'rgba(255,232,150,.95)');gr.addColorStop(.35,'rgba(240,214,120,.32)');gr.addColorStop(1,'rgba(220,190,110,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return SPR=c};
function swarm(n,y0,y1){return Array.from({length:n},()=>({x:Math.random(),y:y0+Math.random()*(y1-y0),a:Math.random()*6.28,s:.018+Math.random()*.03,ph:Math.random()*6.28,bf:.5+Math.random()*1.1,r:.7+Math.random()*.7,y0,y1}))}
function stepFlies(F,g,W,H,d,rect,t,dt){const near=performance.now()-PT.t<2600&&PT.x>=rect.left&&PT.x<=rect.right&&PT.y>=rect.top&&PT.y<=rect.bottom;
 const px=(PT.x-rect.left)/W,py=(PT.y-rect.top)/H;const sp=sprite();g.globalCompositeOperation='lighter';
 for(const f of F){f.a+=(Math.random()-.5)*.5*dt*3;if(near){const da=Math.atan2((py-f.y)*H,(px-f.x)*W);let df=da-f.a;df=Math.atan2(Math.sin(df),Math.cos(df));f.a+=df*Math.min(1,dt*1.4)}
  const v=f.s*(near?1.7:1);f.x+=Math.cos(f.a)*v*dt;f.y+=Math.sin(f.a)*v*dt*W/H;
  if(f.x<-.03)f.x=1.03;if(f.x>1.03)f.x=-.03;if(f.y<f.y0){f.y=f.y0;f.a=Math.abs(f.a)}if(f.y>f.y1){f.y=f.y1;f.a=-Math.abs(f.a)}
  const bl=RM?.8:Math.pow(Math.max(0,Math.sin(t/1000*f.bf+f.ph)),2)*.9+.1;const R=(14+f.r*10)*d;g.globalAlpha=bl;g.drawImage(sp,f.x*W*d-R,f.y*H*d-R,R*2,R*2)}
 g.globalAlpha=1;g.globalCompositeOperation='source-over'}
function reflect(g,mx,y0,y1,d,t,k,spread){g.globalCompositeOperation='lighter';const step=2.6*d;let j=0;
 for(let y=y0;y<y1;y+=step,j++){const q=(y-y0)/Math.max(1,y1-y0);const n=(Math.sin(j*.91+t*.0042)+Math.sin(j*.37-t*.0027)+Math.sin(j*1.73+t*.0061))/3;
  const w=(8+q*spread)*d*(.5+.5*Math.abs(n));const a=k*Math.pow(1-q,1.3)*(.18+.6*Math.max(0,n+.2));if(a<.012)continue;const ox=(Math.sin(j*.21+t*.0013)*q*16+Math.sin(j*1.3-t*.003)*3)*d;
  g.fillStyle=`rgba(255,238,204,${Math.min(1,a).toFixed(3)})`;const s1=.3+.25*Math.sin(j*2.3+t*.002);g.fillRect(mx+ox-w/2,y,w*s1,1.4*d);g.fillRect(mx+ox-w/2+w*(s1+.12),y,w*(.88-s1),1.4*d)}
 g.globalCompositeOperation='source-over'}
function fit(cv){const r=cv.getBoundingClientRect(),d=DPR();const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}return{W:r.width,H:r.height,d,rect:r}}
function run(el,draw){let vis=false,raf=0,last=0;const tick=t=>{raf=0;if(!vis||!el.isConnected)return;const dt=Math.min(.05,last?(t-last)/1000:.016);last=t;draw(t,dt);raf=requestAnimationFrame(tick)};
 if(RM){const once=()=>draw(1200,0);requestAnimationFrame(once);addEventListener('resize',once);return}
 new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;if(vis&&!raf){last=0;raf=requestAnimationFrame(tick)}}).observe(el)}

/* ---------- kit ---------- */
KITS.vrindavan={
open(st,ctx,finish,op){
 const {b,g,esc}=ctx;op.classList.add('vr-opk');
 const hint=op.querySelector('.oph');if(hint)hint.textContent='Touch the lotus and let it bloom';
 const w=document.createElement('div');w.className='vr-op';
 w.innerHTML=`<div class="vr-world"><div class="vr-sky"></div><div class="vr-moon"><i></i></div>${treeline('vr-trees',11)}<div class="vr-water"></div><canvas class="vr-cv" aria-hidden="true"></canvas>
<div class="vr-bud"><span class="vr-halo" aria-hidden="true"></span><div class="vr-bob">${lotusSVG('vrl','')}${lotusSVG('vrl','vr-refl')}</div>
<button class="vr-tap" type="button" aria-label="Touch the lotus to open your invitation"></button></div></div>
<div class="vr-wash" aria-hidden="true"></div><p class="vr-nm" aria-hidden="true">${esc(b.first)}<i>and</i>${esc(g.first)}</p>`;
 op.insertBefore(w,op.firstChild);
 const cv=w.querySelector('.vr-cv'),cx=cv.getContext('2d');const F=swarm(16,.46,.96);const rings=[];let bloomAt=0,lastR=0,alive=true;
 const HZ=.44,WY=.66;
 const draw=(t,dt)=>{if(!alive)return;const {W,H,d,rect}=fit(cv);cx.clearRect(0,0,cv.width,cv.height);
  // stars
  cx.fillStyle='#fff';for(let i=0;i<46;i++){const x=(i*97.3%100)/100*W,y=(i*53.7%100)/100*H*HZ*.92;const tw=.35+.35*Math.sin(t/900+i*1.7);cx.globalAlpha=Math.max(.08,tw)*(i%3?.6:1);cx.fillRect(x*d,y*d,(i%5?1:1.6)*d,(i%5?1:1.6)*d)}cx.globalAlpha=1;
  // moon path on the water
  reflect(cx,W*.76*d,H*HZ*d,H*d,d,t,.8,90);
  // gentle surface lines
  cx.strokeStyle='rgba(200,180,255,.07)';cx.lineWidth=d;for(let i=0;i<14;i++){const y=(HZ+.02+i*i*.0029)*H*d;cx.beginPath();for(let x=0;x<=W;x+=24){const yy=y+Math.sin(x*.02+t*.0009+i)*1.6*d*(1+i*.15);x?cx.lineTo(x*d,yy):cx.moveTo(0,yy)}cx.stroke()}
  // ripples around the bud
  const now=performance.now();if(!bloomAt&&now-lastR>2300){rings.push({b:now,max:.62,sp:.11});lastR=now}
  const bx=W*.5*d,by=H*WY*d;for(let i=rings.length-1;i>=0;i--){const r=rings[i];const q=(now-r.b)/1000*r.sp;if(q>r.max){rings.splice(i,1);continue}const R=q*Math.min(W,620)*d;
   cx.strokeStyle=`rgba(230,214,255,${(.42*(1-q/r.max)).toFixed(3)})`;cx.lineWidth=1.2*d;cx.beginPath();cx.ellipse(bx,by,R,R*.2,0,0,6.29);cx.stroke()}
  // the bloom light
  if(bloomAt){const q=Math.min(1,(now-bloomAt)/1800);const R=(40+q*q*Math.max(W,H)*.9)*d;const gr=cx.createRadialGradient(bx,by-40*d,0,bx,by-40*d,R);gr.addColorStop(0,`rgba(255,246,214,${(.9*q).toFixed(3)})`);gr.addColorStop(.4,`rgba(255,214,150,${(.35*q).toFixed(3)})`);gr.addColorStop(1,'rgba(255,200,150,0)');cx.globalCompositeOperation='lighter';cx.fillStyle=gr;cx.fillRect(0,0,cv.width,cv.height);cx.globalCompositeOperation='source-over'}
  stepFlies(F,cx,W,H,d,rect,t,dt)};
 run(cv,draw);
 const btn=w.querySelector('.vr-tap');let done=false;
 btn.addEventListener('click',()=>{if(done)return;done=true;btn.disabled=true;
  if(RM){op.classList.add('vr-bloom','vr-rise');finish(300);return}
  const now=performance.now();bloomAt=now;[0,260,620,1000].forEach((ms,i)=>setTimeout(()=>rings.push({b:performance.now(),max:.9+i*.1,sp:.34}),ms));
  op.classList.add('vr-bloom');setTimeout(()=>op.classList.add('vr-rise'),1200);setTimeout(()=>op.classList.add('vr-out'),2750);
  finish(3200);setTimeout(()=>{alive=false},4200)});
},
sections(H,ctx){
 const {b,g,esc,list,evDate,evName,V,dt,MON,DAYS,tm,daysLeft,it}=ctx;
 const find=m=>H.findIndex(s=>s.includes(m));
 /* a couple's own scroll film (frames in cards/films/<slug>/flight + flightc), only when their invite names one */
 const film=String((ctx.C&&ctx.C.film)||'');const iT=find('id="s-title"');
 if(/^[a-z0-9-]{1,40}$/.test(film)&&iT>=0)H[iT]=`<section class="kf-sec vr-film" id="s-title" data-sc-act="pin" data-sc-span="5" data-film="${film}" aria-label="${esc(b.first)} and ${esc(g.first)}"><div data-sc-stage>
<canvas class="kf-cv" aria-hidden="true"></canvas>
<img class="kf-still" src="../cards/films/${film}/flight/001.jpg" alt="Vrindavan at dusk in folded paper: the moon over the Yamuna, lotuses and floating diyas">
<div class="kf-cap on" data-kf-at="0"><p class="sh" lang="hi">॥ शुभ विवाह ॥</p><h1><span>${esc(b.first)}</span><i aria-hidden="true">♥</i><span>${esc(g.first)}</span></h1><p>under the kadamba, by the Yamuna</p><p class="go">scroll to walk in</p></div>
<div class="kf-cap" data-kf-at="1"><p class="sh" lang="hi">॥ शुभ मंगल ॥</p><p>${esc(b.first)} and ${esc(g.first)}, together for this life and the next</p></div>
</div></section>`;
 const iI=find('data-ch="१"'),iC=find('id="s-cel"'),iD=find('data-ch="३"'),iR=find('id="reply"'),iO=find('id="s-colo"');
 // invitation: a feather and flute line under the heading
 if(iI>=0)H[iI]=H[iI].replace('<div class="inv-grid">',`${orn('vr-o1')}<div class="inv-grid">`);
 if(iR>=0)H[iR]=H[iR].replace('<div class="rep-grid">',`${orn('vr-o1')}<div class="rep-grid">`);
 if(iO>=0)H[iO]=H[iO].replace(/<figure class="hands">[\s\S]*?<\/figure>/,`<div class="vr-cl">${lotusSVG('vrc','vr-open')}</div>`).replace('<p class="fine">',`${orn('vr-o2')}<p class="fine">`);
 // celebrations: diyas set afloat on the yamuna
 if(iC>=0){const n=list.length;
  H[iC]=`<section class="vr-cel g-deep" id="s-cel" data-sc-act="pan" data-sc-span="${n+1.6}" data-ch="२" data-fol="the celebrations" aria-labelledby="vrC"><div data-sc-stage class="vr-cst">${diyaDefs}
<div class="vr-csky" aria-hidden="true"></div><div class="vr-cmoon" aria-hidden="true"><i></i></div><div class="vr-cfar" aria-hidden="true">${treeline('vr-ctrees',29)}</div><div class="vr-cwater" aria-hidden="true"></div><canvas class="vr-ccv" aria-hidden="true"></canvas>
<div class="vr-lamps" aria-hidden="true">${Array.from({length:14},(_,i)=>`<i style="--x:${(i*37%100)}%;--y:${(8+i*53%70)}%;--k:${(.5+(i%4)*.18).toFixed(2)};--dl:${(-i*1.3).toFixed(1)}s"></i>`).join('')}</div>
<div class="vr-rl" data-sc-pan="0.02"><div class="vr-lead"><h2 id="vrC">the celebrations</h2>${orn('vr-o3')}<p>${n>1?`${n} evenings, each set afloat like a diya on the Yamuna.`:'One evening, set afloat like a diya on the Yamuna.'}</p><p class="s">Tap a diya for directions, or to keep it in your calendar.</p></div>
${list.map((e,i)=>{const q=evDate(e);return`<div class="vr-fd" style="--i:${i};--lift:${[0,-22,10,-14,6,-26][i%6]}px"><div class="vr-fb"><button type="button" class="vr-ev" data-ev="${i}"><span class="vr-pet"><span class="vr-dn">${esc(q.n)}</span><span class="vr-dm">${esc(q.ml)}${q.w?`, ${esc(q.w)}`:''}</span><span class="vr-en">${esc(evName(e))}</span><span class="vr-et">${esc(e.time||'')}</span><span class="vr-ep">${esc(e.place||V.name||'')}</span><span class="vr-go">directions and calendar</span></span>${diyaSVG()}</button><div class="vr-rf" aria-hidden="true">${diyaSVG()}<span class="vr-str"></span></div></div></div>`}).join('')}
<p class="vr-end">May every one of them<br>find you by the water.</p></div></div></section>`}
 // the date: a moonrise countdown
 if(iD>=0){const passed=dt-Date.now()<=0;
  H[iD]=`<section class="vr-date g-deep" data-sc-act="pin" data-sc-span="1.8" data-ch="३" data-fol="the day and the place" aria-labelledby="h3d"><div data-sc-stage class="vr-dst">
<div class="vr-dsky" aria-hidden="true"></div><div class="vr-dclip" aria-hidden="true"><div class="vr-dmoon"><i></i></div></div>${treeline('vr-dtrees',47)}<div class="vr-dwater" aria-hidden="true"></div><canvas class="vr-dcv" aria-hidden="true"></canvas>
<div class="vr-dcopy"><h2 id="h3d">the night we have waited for</h2><p class="vr-dline">${DAYS[dt.getDay()]}, ${dt.getDate()} ${MON[dt.getMonth()]} ${dt.getFullYear()}<span>${esc(tm)}</span></p>
${passed?`<p class="vr-now">the moon is up, and so are we</p>`:`<div class="vr-cd" role="timer" aria-label="Time until the wedding"><div><b data-u="d">${daysLeft}</b><small>days</small></div><div><b data-u="h">00</b><small>hours</small></div><div><b data-u="m">00</b><small>minutes</small></div><div><b data-u="s">00</b><small>seconds</small></div></div>`}
<div class="vr-pl"><p class="k">at</p><h3>${esc(V.name||'')}</h3><p class="a">${esc(V.addr||'')}</p><div class="vr-bt"><a class="vr-b" data-act="map" href="#">Get directions</a><a class="vr-b o" data-act="cal" href="#">Add to calendar</a></div></div></div></div></section>`}
 // a love story under the moon, after the invitation
 // the couple's own photos (cards/films/<slug>/bride.jpg + groom.jpg) when their invite asks for them
 const pics=/^[a-z0-9-]{1,40}$/.test(film)&&ctx.C.pics?`<div class="vr-pics" data-sc-cue="0.72 1.4 0.2 0.1"><figure><img src="../cards/films/${film}/bride.jpg" alt="${esc(b.first)}" loading="lazy"><figcaption>${esc(b.first)}</figcaption></figure><figure><img src="../cards/films/${film}/groom.jpg" alt="${esc(g.first)}" loading="lazy"><figcaption>${esc(g.first)}</figcaption></figure></div>`:'';
 if(iI>=0)H.splice(iI+1,0,`<section class="vr-tale g-deep" id="vr-tale" data-sc-act="pin" data-sc-span="2.2" data-ch="१" data-fol="a love story" aria-labelledby="vrT"><div data-sc-stage class="vr-tst">
<div class="vr-tb" aria-hidden="true"><img src="${ART}diya.webp" alt="" loading="lazy"></div><div class="vr-tsc" aria-hidden="true"></div><div class="vr-tmoon" aria-hidden="true"><i></i></div><canvas class="vr-tcv" aria-hidden="true"></canvas>
<svg class="vr-reeds" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 200 C10 150 6 90 18 40 C22 100 24 150 30 200Z M26 200 C40 140 50 110 70 70 C58 120 50 160 52 200Z M370 200 C376 140 380 100 396 50 C394 110 392 150 392 200Z M340 200 C350 160 344 120 352 90 C360 130 362 170 360 200Z M6 200 C0 170 -10 150 -20 140 C0 150 10 170 14 200Z"/></svg>
<div class="vr-tcopy pad"><h2 id="vrT" class="vr-vh">a love story</h2>
<p data-sc-cue="0.02 0.36 0.25 0.3">On the banks of the Yamuna, a flute once called a heart home.</p>
<p data-sc-cue="0.34 0.68 0.25 0.3">Every love since has borrowed a little of that music.</p>
<p class="vr-ours" data-sc-cue="0.66 1.4 0.2 0.1">This one is called<b>${esc(b.first)} <i>and</i> ${esc(g.first)}</b></p>${pics}</div></div></section>`);
},
after(story,ctx){
 // engine quirk: section-level [data-ch] gets the chip toggle; keep sections out of the reply's list
 setTimeout(()=>story.querySelectorAll('section[data-ch]').forEach(s=>{s.onclick=null;s.removeAttribute('aria-pressed')}),0);
 document.addEventListener('submit',()=>story.querySelectorAll('section[aria-pressed]').forEach(s=>s.removeAttribute('aria-pressed')),true);
 // the couple's scroll film
 const fl=story.querySelector('.vr-film');if(fl&&window.kkFlight)window.kkFlight(fl,{base:`../cards/films/${fl.dataset.film}/`,main:'flight',finale:'flightc',crop:[600,600],cx:640,finCrop:860,finCx:680,split:.8,y:.4,bg:'#100b1f'});
 // hero: fireflies over the dusk plate
 const hs=story.querySelector('#s-title .h-stage');
 if(hs){const c=document.createElement('canvas');c.className='vr-hff';c.setAttribute('aria-hidden','true');const sc=hs.querySelector('.h-scrim');sc.after(c);const cx=c.getContext('2d');const F=swarm(22,.3,.95);
  run(c,(t,dt)=>{const f=fit(c);cx.clearRect(0,0,c.width,c.height);stepFlies(F,cx,f.W,f.H,f.d,f.rect,t,dt)})}
 // the love story: moon, its trembling reflection, fireflies
 const tale=story.querySelector('#vr-tale');
 if(tale){const c=tale.querySelector('.vr-tcv'),cx=c.getContext('2d'),mo=tale.querySelector('.vr-tmoon i');const F=swarm(18,.35,.98);
  run(c,(t,dt)=>{const f=fit(c);cx.clearRect(0,0,c.width,c.height);const m=mo.getBoundingClientRect();const mx=(m.left+m.width/2-f.rect.left)*f.d;
   reflect(cx,mx,f.H*.6*f.d,f.H*f.d,f.d,t,.5,110);stepFlies(F,cx,f.W,f.H,f.d,f.rect,t,dt)})}
 // moonrise: reflection follows the rising moon, a few fireflies over the water
 const ds=story.querySelector('.vr-date');
 if(ds){const c=ds.querySelector('.vr-dcv'),cx=c.getContext('2d'),mo=ds.querySelector('.vr-dmoon i'),clip=ds.querySelector('.vr-dclip');const F=swarm(10,.62,.98);
  run(c,(t,dt)=>{const f=fit(c);cx.clearRect(0,0,c.width,c.height);const m=mo.getBoundingClientRect(),hz=clip.getBoundingClientRect().bottom;const up=Math.max(0,Math.min(1,(hz-m.top)/(m.height*1.2)));
   const mx=(m.left+m.width/2-f.rect.left)*f.d,y0=(hz-f.rect.top)*f.d;
   cx.fillStyle='#fff';for(let i=0;i<60;i++){const x=(i*61.7%100)/100*f.W,y=(i*29.3%100)/100*(hz-f.rect.top)*.9;cx.globalAlpha=Math.max(.05,.3+.3*Math.sin(t/1100+i*2.1))*(i%4?.55:1);cx.fillRect(x*f.d,y*f.d,f.d*(i%6?1:1.6),f.d*(i%6?1:1.6))}cx.globalAlpha=1;
   if(up>0)reflect(cx,mx,y0,f.H*f.d,f.d,t,.8*up,120);stepFlies(F,cx,f.W,f.H,f.d,f.rect,t,dt)});
  }
 const cs=story.querySelector('#s-cel .vr-cst');
 if(cs){const c=cs.querySelector('.vr-ccv'),cx=c.getContext('2d'),mo=cs.querySelector('.vr-cmoon i');const F=swarm(12,.5,.98);
  run(c,(t,dt)=>{const f=fit(c);cx.clearRect(0,0,c.width,c.height);const m=mo.getBoundingClientRect();reflect(cx,(m.left+m.width/2-f.rect.left)*f.d,f.H*.62*f.d,f.H*f.d,f.d,t,.6,90);stepFlies(F,cx,f.W,f.H,f.d,f.rect,t,dt)})}
 if(ds){const cd=ds.querySelector('.vr-cd');if(cd){const u={};cd.querySelectorAll('b').forEach(x=>u[x.dataset.u]=x);const pad=n=>String(n).padStart(2,'0');
   const tick=()=>{let s=Math.max(0,Math.floor((ctx.dt-Date.now())/1000));const D=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;u.d.textContent=D;u.h.textContent=pad(h);u.m.textContent=pad(Math.floor(s/60));u.s.textContent=pad(s%60)};tick();setInterval(tick,1000)}}
 // ornaments draw themselves in when their section arrives
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('vr-in');io.unobserve(x.target)}}),{threshold:.4});
 story.querySelectorAll('.vr-orn,.vr-cl').forEach(o=>io.observe(o));
}};
})();
