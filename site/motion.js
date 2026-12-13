/* Kankotri Studio home: motion layer. Runs after the page and scroll engine are set up. */
(()=>{
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FINE=matchMedia('(pointer:fine)').matches;
const NS='http://www.w3.org/2000/svg';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const DPR=Math.min(devicePixelRatio||1,2);
// run a draw loop only while its element is on screen
const whileVisible=(node,start,stop)=>new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?start():stop()),{rootMargin:'80px'}).observe(node);

/* 1. opening */
(()=>{
 if(RM||navigator.webdriver)return;
 let seen=false;try{seen=sessionStorage.getItem('mxIntro')==='1';sessionStorage.setItem('mxIntro','1')}catch(e){}
 if(seen)return;
 const o=document.createElement('div');o.className='mx-intro';o.setAttribute('aria-hidden','true');
 o.innerHTML='<div class="cur l"></div><div class="cur r"></div><div class="core"><svg viewBox="-110 -110 220 220"></svg><div class="flame"></div></div><div class="name">kankotri studio</div>';
 const s=$('svg',o);let d=0;
 const line=(path,delay)=>{const p=el('path',{d:path,class:'ln'},s);p.style.setProperty('--d',delay+'s');return p};
 // mandala: rings, sixteen petals, eight lotus leaves, a ring of dots
 const ring=r=>`M${r} 0A${r} ${r} 0 1 1 ${-r} 0A${r} ${r} 0 1 1 ${r} 0`;
 line(ring(22),.05);line(ring(96),.1);line(ring(102),.2);
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2,b=a+Math.PI/16,c=a-Math.PI/16;
  const P=(r,t)=>`${(r*Math.cos(t)).toFixed(1)} ${(r*Math.sin(t)).toFixed(1)}`;
  line(`M${P(40,c)}Q${P(70,a-.05)} ${P(88,a)}Q${P(70,a+.05)} ${P(40,b)}`,.25+i*.03);}
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2+Math.PI/8;const P=(r,t)=>`${(r*Math.cos(t)).toFixed(1)} ${(r*Math.sin(t)).toFixed(1)}`;
  line(`M${P(24,a-.3)}C${P(40,a-.5)} ${P(56,a-.2)} ${P(62,a)}C${P(56,a+.2)} ${P(40,a+.5)} ${P(24,a+.3)}`,.5+i*.05);}
 for(let i=0;i<32;i++){const a=i/32*Math.PI*2;const c=el('circle',{cx:(99*Math.cos(a)).toFixed(1),cy:(99*Math.sin(a)).toFixed(1),r:1.3,class:'dot'},s);c.style.setProperty('--d',(1+i*.015)+'s')}
 document.body.prepend(o);
 $$('.ln',o).forEach(p=>p.style.setProperty('--l',Math.ceil(p.getTotalLength())+1));
 document.documentElement.classList.add('mx-lock');
 let done=false;const go=()=>{if(done)return;done=true;o.classList.add('go');document.documentElement.classList.remove('mx-lock');setTimeout(()=>o.remove(),1700)};
 o.addEventListener('click',go);addEventListener('keydown',go,{once:true});addEventListener('wheel',go,{once:true,passive:true});
 setTimeout(go,2700);
})();

/* 2. hero depth */
const hero=$('.xh [data-sc-stage]');
if(hero){
 // carved jharokha arch in front of the scene
 const wrap=document.createElement('div');wrap.className='mx-arch';wrap.setAttribute('aria-hidden','true');
 const back=$('.xh-cards',hero);hero.insertBefore(wrap,back.nextSibling);
 const drawArch=()=>{
  const w=hero.clientWidth,h=hero.clientHeight,phone=w<700;
  const a=phone?w*.055:w*.05,top=h*(phone?.085:.07),spring=h*(phone?.3:.34),bot=h;
  const L=a,R=w-a,cx=w/2;
  // ogee arch sampled into points, then joined with small outward lobes to read as a cusped Mughal arch
  const pts=[],N=phone?11:15;
  for(let i=0;i<=N;i++){const t=i/N;const u=t<.5?t*2:(1-t)*2;const x=t<.5?L+(cx-L)*u:R-(R-cx)*u;
   const k=u;const y=spring-(spring-top)*(k<.7?Math.sin(k/.7*Math.PI/2)*.78:.78+.22*((k-.7)/.3)**1.6);pts.push([x,y])}
  let inner=`M${L} ${bot}L${L} ${spring}`;
  for(let i=1;i<pts.length;i++){const [x,y]=pts[i],[px,py]=pts[i-1];const r=Math.hypot(x-px,y-py)*.62;inner+=`A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`}
  inner+=`L${R} ${bot}Z`;
  wrap.innerHTML='';const s=el('svg',{viewBox:`0 0 ${w} ${h}`,preserveAspectRatio:'none'},wrap);
  const df=el('defs',{},s);const g=el('linearGradient',{id:'mxAg',x1:0,y1:0,x2:1,y2:0},df);
  el('stop',{offset:0,'stop-color':'#2a0710'},g);el('stop',{offset:.5,'stop-color':'#4a0d1d'},g);el('stop',{offset:1,'stop-color':'#2a0710'},g);
  const pt=el('pattern',{id:'mxAp',width:28,height:28,patternUnits:'userSpaceOnUse'},df);
  el('path',{d:'M14 2L26 14L14 26L2 14Z',fill:'none',stroke:'rgba(236,189,94,.16)','stroke-width':1},pt);el('circle',{cx:14,cy:14,r:1.6,fill:'rgba(236,189,94,.28)'},pt);
  const sh=el('filter',{id:'mxAs',x:'-10%',y:'-10%',width:'120%',height:'120%'},df);el('feDropShadow',{dx:0,dy:0,stdDeviation:10,'flood-color':'#000','flood-opacity':.75},sh);
  const frame=`M0 0H${w}V${h}H0Z`+inner;
  el('path',{d:frame,fill:'url(#mxAg)','fill-rule':'evenodd',filter:'url(#mxAs)'},s);
  el('path',{d:frame,fill:'url(#mxAp)','fill-rule':'evenodd'},s);
  el('path',{d:inner,fill:'none',stroke:'#ecbd5e','stroke-width':2.2},s);
  const off=el('path',{d:inner,fill:'none',stroke:'rgba(236,189,94,.45)','stroke-width':1},s);
  off.setAttribute('transform',`translate(${cx} ${bot}) scale(${(R-L+22)/(R-L)} ${(bot-top+16)/(bot-top)}) translate(${-cx} ${-bot})`);
  // a hanging bell lamp from the apex
  const lx=cx,ly=top+4;el('line',{x1:lx,y1:ly,x2:lx,y2:ly+h*.06,stroke:'#ecbd5e','stroke-width':1},s);
  el('path',{d:`M${lx-9} ${ly+h*.06+12}Q${lx} ${ly+h*.06-8} ${lx+9} ${ly+h*.06+12}Z`,fill:'#ecbd5e'},s);
  el('circle',{cx:lx,cy:ly+h*.06+16,r:3.5,fill:'#ffcf6b',filter:'url(#mxAs)'},s);
 };
 drawArch();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(drawArch,150)});

 // sky lanterns rising behind the cards
 if(!RM){
  const cv=document.createElement('canvas');cv.className='mx-lant';cv.setAttribute('aria-hidden','true');cv.dataset.scParallax='-1';
  hero.insertBefore(cv,back);
  const g=cv.getContext('2d');let W,H,L=[],raf=0,last=0;
  const size=()=>{W=cv.width=cv.offsetWidth*DPR;H=cv.height=cv.offsetHeight*DPR};
  const make=(y)=>{const z=.35+Math.random()*.65;return{x:Math.random()*W,y:y??H+40*DPR,z,s:(6+z*11)*DPR,v:(9+z*15)*DPR,ph:Math.random()*6.3,f:Math.random()*6.3}};
  size();for(let i=0;i<12;i++)L.push(make(Math.random()*H));
  const tick=t=>{raf=requestAnimationFrame(tick);const dt=Math.min(50,t-(last||t))/1000;last=t;g.clearRect(0,0,W,H);
   L.sort((a,b)=>a.z-b.z);
   for(const p of L){p.y-=p.v*dt;p.ph+=dt*.7;p.f+=dt*9;const x=p.x+Math.sin(p.ph)*10*DPR*p.z,y=p.y,s=p.s,fl=.85+.15*Math.sin(p.f);
    // lanterns belong to the sky: they fade in only above the words
    const sky=Math.max(0,Math.min(1,(H*(W>1400?.48:.4)-y)/(H*.14)));if(sky<=0){if(y<-s*3)Object.assign(p,make());continue}g.globalAlpha=sky;
    if(y<-s*3)Object.assign(p,make());
    const halo=g.createRadialGradient(x,y,0,x,y,s*3.2);halo.addColorStop(0,`rgba(255,170,60,${.32*p.z*fl})`);halo.addColorStop(1,'rgba(255,120,30,0)');
    g.fillStyle=halo;g.beginPath();g.arc(x,y,s*3.2,0,7);g.fill();
    const body=g.createLinearGradient(x,y-s,x,y+s);body.addColorStop(0,`rgba(255,214,140,${.55+.4*p.z})`);body.addColorStop(1,`rgba(255,140,50,${.6+.4*p.z})`);
    g.fillStyle=body;g.beginPath();g.moveTo(x-s*.55,y-s);g.quadraticCurveTo(x,y-s*1.25,x+s*.55,y-s);g.lineTo(x+s*.42,y+s*.8);g.quadraticCurveTo(x,y+s*.95,x-s*.42,y+s*.8);g.closePath();g.fill();
    g.fillStyle=`rgba(255,250,220,${.8*fl})`;g.beginPath();g.ellipse(x,y+s*.55,s*.16,s*.22,0,0,7);g.fill();g.globalAlpha=1;}
  };
  whileVisible(hero,()=>{if(!raf){last=0;raf=requestAnimationFrame(tick)}},()=>{cancelAnimationFrame(raf);raf=0});
  addEventListener('resize',size);
  // cards lean toward the pointer, or the tilt of the phone
  const sec=$('.xh');
  if(FINE)sec.addEventListener('pointermove',e=>{sec.style.setProperty('--mx',(e.clientX/innerWidth-.5)*2);sec.style.setProperty('--my',(e.clientY/innerHeight-.5)*2)});
  else addEventListener('deviceorientation',e=>{if(e.gamma==null)return;sec.style.setProperty('--mx',Math.max(-1,Math.min(1,e.gamma/25)));sec.style.setProperty('--my',Math.max(-1,Math.min(1,(e.beta-40)/25)))});
 }
}

/* 3. kalava thread */
if(!RM){
 const s=el('svg',{class:'mx-thread',viewBox:'0 0 16 1000',preserveAspectRatio:'none','aria-hidden':'true'});
 let d='M8 0';for(let y=0;y<1000;y+=50)d+=`C${y%100?2:14} ${y+16} ${y%100?2:14} ${y+34} 8 ${y+50}`;
 el('path',{d,class:'bg','vector-effect':'non-scaling-stroke'},s);const fg=el('path',{d,class:'fg','vector-effect':'non-scaling-stroke'},s);
 const bead=el('ellipse',{rx:4,ry:4,class:'bead'},s);document.body.appendChild(s);
 const len=fg.getTotalLength();fg.style.strokeDasharray=len;
 let q=0;const upd=()=>{q=0;const max=document.documentElement.scrollHeight-innerHeight,k=max>0?scrollY/max:0;
  fg.style.strokeDashoffset=len*(1-k);const p=fg.getPointAtLength(len*k);bead.setAttribute('cx',p.x);bead.setAttribute('cy',p.y);
  bead.setAttribute('ry',(4*1000/(s.clientHeight||800)).toFixed(2));
  s.classList.toggle('on',scrollY>innerHeight*.5)};
 addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(upd)},{passive:true});addEventListener('resize',upd);upd();
}

/* 4. ribbon of design names */
const rail=$('#designs');
if(rail){
 const names=['maroon and gold','royal maharaja','pichwai','vrindavan dusk','pink rose','south indian temple','mangalyam','shaadi ka safar','saath samundar','ivory and sage','vintage garden'];
 const mq=document.createElement('div');mq.className='mx-mq';mq.setAttribute('aria-hidden','true');
 const one=names.map(n=>`<span>${n}</span><i>✦</i>`).join('');mq.innerHTML=`<div class="tr">${one}${one}</div>`;
 rail.after(mq);
 if(!RM){const tr=$('.tr',mq);let x=0,lastY=scrollY,vel=0,raf=0,last=0;
  const tick=t=>{raf=requestAnimationFrame(tick);const dt=Math.min(50,t-(last||t))/1000;last=t;const dy=scrollY-lastY;lastY=scrollY;vel+=(dy-vel)*.1;
   x-=(40+Math.abs(vel)*18)*dt*(vel<-.5?-1:1);const half=tr.scrollWidth/2;if(x<-half)x+=half;if(x>0)x-=half;tr.style.transform=`translateX(${x}px) skewX(${Math.max(-10,Math.min(10,-vel*.6))}deg)`};
  whileVisible(mq,()=>{if(!raf){last=0;lastY=scrollY;raf=requestAnimationFrame(tick)}},()=>{cancelAnimationFrame(raf);raf=0})}
}

/* 5. toran garlands */
$$('.xg,.xf').forEach((sec,si)=>{
 const t=document.createElement('div');t.className='mx-toran';t.setAttribute('aria-hidden','true');
 const s=el('svg',{viewBox:'0 0 1000 120',preserveAspectRatio:'xMidYMin slice'},t);
 const C=['#f2a541','#e8801f','#f6c34a','#d9541c'];
 // a swag of marigolds across the top
 const sw=el('g',{},s);for(let i=0;i<=60;i++){const x=i/60*1000,y=8+Math.sin(i/60*Math.PI*4)**2*26;el('circle',{cx:x,cy:y,r:7.5,fill:C[(i+si)%4]},sw);el('circle',{cx:x,cy:y,r:2.4,fill:'#a5361a',opacity:.5},sw)}
 // hanging strings with mango leaves
 for(let j=0;j<9;j++){const x=55+j*111,n=4+(j%3);const g=el('g',{class:'str'},s);g.style.setProperty('--d',(-j*.7)+'s');g.style.setProperty('--t',(4+j%3)+'s');g.style.transformOrigin=`${x}px 10px`;
  for(let k=0;k<n;k++)el('circle',{cx:x,cy:22+k*15,r:7,fill:C[(k+j)%4]},g);
  el('path',{d:`M${x} ${22+n*15-4}q-9 12 0 26q9-14 0-26z`,fill:'#3f7a2a'},g)}
 sec.prepend(t);
});

/* 6. headings rise word by word */
const split=h=>{if(h.dataset.mx)return;h.dataset.mx=1;const words=h.textContent.trim().split(/\s+/);h.setAttribute('aria-label',h.textContent.trim());
 h.innerHTML=words.map((w,i)=>`<span class="mx-w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ')};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('mx-in');io.unobserve(e.target)}}),{threshold:.35});
$$('main h2').forEach(h=>{if(h.closest('.xh'))return;split(h);io.observe(h)});

/* 7. the design rail as a fanned deck */
if(!RM&&rail){let raf=0;const figs=()=>$$('.xd-fig',rail);
 const tick=()=>{raf=requestAnimationFrame(tick);const c=innerWidth/2;for(const f of figs()){const r=f.getBoundingClientRect();const k=Math.max(-1,Math.min(1,(r.left+r.width/2-c)/(innerWidth*.6)));f.style.setProperty('--ry',(k*-22).toFixed(2)+'deg');f.style.setProperty('--sc',(1-Math.abs(k)*.08).toFixed(3))}};
 whileVisible(rail,()=>{if(!raf)raf=requestAnimationFrame(tick)},()=>{cancelAnimationFrame(raf);raf=0})}

/* 8. ordering steps */
const ol=$('.xw ol');
if(ol){const bar=document.createElement('div');bar.className='mx-steps';bar.innerHTML='<i></i>';ol.prepend(bar);const lis=$$('li',ol);
 const upd=()=>{const r=ol.getBoundingClientRect();const k=Math.max(0,Math.min(1,(innerHeight*.62-r.top)/r.height));bar.style.setProperty('--k',k.toFixed(3));
  lis.forEach(li=>{const lr=li.getBoundingClientRect();li.classList.toggle('lit',lr.top<innerHeight*.62)})};
 addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});upd();}

/* 9. fireworks over the closing scene */
const close=$('.xc');
if(close&&!RM){const cv=document.createElement('canvas');cv.className='mx-fw';cv.setAttribute('aria-hidden','true');close.prepend(cv);
 const g=cv.getContext('2d');let W,H,P=[],raf=0,last=0,next=0;
 const size=()=>{W=cv.width=cv.offsetWidth*DPR;H=cv.height=cv.offsetHeight*DPR};size();addEventListener('resize',size);
 const COL=[[255,206,107],[255,150,60],[236,189,94],[230,60,70],[255,240,200]];
 const burst=()=>{const x=W*(.15+Math.random()*.7),y=H*(.12+Math.random()*.35),c=COL[Math.random()*COL.length|0],n=70;
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,sp=(1.6+Math.random()*1.6)*DPR*60;P.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:1,c,d:.5+Math.random()*.5})}};
 const tick=t=>{raf=requestAnimationFrame(tick);const dt=Math.min(50,t-(last||t))/1000;last=t;
  g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';
  if(t>next){burst();next=t+700+Math.random()*900}
  P=P.filter(p=>(p.l-=dt*.55*p.d)>0);
  for(const p of P){p.vx*=.985;p.vy=p.vy*.985+40*DPR*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g.fillStyle=`rgba(${p.c},${p.l})`;g.beginPath();g.arc(p.x,p.y,1.6*DPR,0,7);g.fill()}};
 whileVisible(close,()=>{if(!raf){last=0;raf=requestAnimationFrame(tick)}},()=>{cancelAnimationFrame(raf);raf=0;g.clearRect(0,0,W,H);P=[]})}

/* 10. pointer: buttons lean toward it, a trail of gold sparks follows it */
if(FINE&&!RM){
 $$('.xb').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
 const cv=document.createElement('canvas');cv.className='mx-spark';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
 const g=cv.getContext('2d');let S=[],raf=0,last=0;const size=()=>{cv.width=innerWidth*DPR;cv.height=innerHeight*DPR};size();addEventListener('resize',size);
 const tick=t=>{const dt=Math.min(50,t-(last||t))/1000;last=t;g.clearRect(0,0,cv.width,cv.height);S=S.filter(s=>(s.l-=dt*1.6)>0);
  for(const s of S){s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=30*dt;g.fillStyle=`rgba(255,${190+s.h},${90+s.h},${s.l})`;g.beginPath();g.arc(s.x*DPR,s.y*DPR,s.r*DPR*s.l,0,7);g.fill()}
  raf=S.length?requestAnimationFrame(tick):0};
 addEventListener('pointermove',e=>{for(let i=0;i<2;i++)S.push({x:e.clientX,y:e.clientY,vx:(Math.random()-.5)*40,vy:(Math.random()-.5)*40-10,l:1,r:1.2+Math.random()*1.6,h:Math.random()*50|0});if(S.length>120)S.splice(0,S.length-120);if(!raf){last=0;raf=requestAnimationFrame(tick)}},{passive:true});
}
})();
