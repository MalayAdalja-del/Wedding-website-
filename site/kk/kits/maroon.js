/* Kankotri Studio kit: maroon (Maroon & Gold Ganesh, the base design)
   Keeps the tied gatefold opening, the thread of tags and the ending.
   Adds two signature sections: the mehendi (a henna pattern that draws itself as you
   scroll, hiding the couple's initials and the date) and the families (two jharokha
   frames joined by a swinging marigold toran). */
(()=>{
const f=n=>(+n).toFixed(1);
const ini=s=>(String(s||'').trim()[0]||'').toUpperCase();
const pad=n=>String(n).padStart(2,'0');

// ---- the hand: palm towards us, thumb on the left, built from finger specs ----
// [base x, base y, tilt deg, length, base width, tip width]
const FING=[[150,336,-7,170,44,36],[205,328,-1,200,46,38],[259,334,5,182,44,36],[306,352,12,138,38,31]];
const THUMB=[118,476,-32,114,50,40];
const geo=([bx,by,a,len,wb,wt])=>{const r=a*Math.PI/180,d=[Math.sin(r),-Math.cos(r)],n=[Math.cos(r),Math.sin(r)];
 const P=(t,o)=>[bx+d[0]*len*t+n[0]*o,by+d[1]*len*t+n[1]*o];
 return{d,n,P,bl:P(0,-wb/2),br:P(0,wb/2),tl:P(1,-wt/2),tr:P(1,wt/2),wt,len,a,bx,by,wb}};
const pt=p=>`${f(p[0])} ${f(p[1])}`;
const side=(G,from,to,o0,o1,up)=>{const c1=G.P(up?.35:.65,(up?o0:o1)*1.04),c2=G.P(up?.7:.3,(up?o1:o0)*1.03);return`C${pt(c1)} ${pt(c2)} ${pt(to)}`};
function handPath(){
 const F=FING.map(geo),T=geo(THUMB);
 let d=`M150 622C147 585 122 522 ${pt(T.bl)}`;
 d+=side(T,T.bl,T.tl,-THUMB[4]/2,-THUMB[5]/2,1)+`A${f(T.wt/2)} ${f(T.wt/2)} 0 0 1 ${pt(T.tr)}`+side(T,T.tr,T.br,THUMB[5]/2,THUMB[4]/2,0);
 d+=`C134 432 128 380 ${pt(F[0].bl)}`;
 F.forEach((G,i)=>{const s=FING[i];d+=side(G,G.bl,G.tl,-s[4]/2,-s[5]/2,1)+`A${f(G.wt/2)} ${f(G.wt/2)} 0 0 1 ${pt(G.tr)}`+side(G,G.tr,G.br,s[5]/2,s[4]/2,0);
  if(i<3){const N=F[i+1];d+=`Q${f((G.br[0]+N.bl[0])/2)} ${f(Math.max(G.br[1],N.bl[1])+9)} ${pt(N.bl)}`}});
 d+=`C332 430 318 515 298 562C292 580 291 600 291 622`;
 return d}
const HAND=handPath();

function henna(ctx){
 const {esc,b,g,dt}=ctx;
 const P=[];// [d, cls, transform]
 const add=(d,c='',tr='')=>P.push([d,c,tr]);
 const circ=(cx,cy,r)=>`M${f(cx)} ${f(cy-r)}A${r} ${r} 0 1 1 ${f(cx-.01)} ${f(cy-r)}`;
 const petalRing=(cx,cy,r0,r1,n,w,off=0)=>{for(let i=0;i<n;i++){const a=(i+off)/n*Math.PI*2,a0=a-w,a1=a+w;
  add(`M${f(cx+Math.cos(a0)*r0)} ${f(cy+Math.sin(a0)*r0)}Q${f(cx+Math.cos(a0)*(r0+(r1-r0)*.8))} ${f(cy+Math.sin(a0)*(r0+(r1-r0)*.8))} ${f(cx+Math.cos(a)*r1)} ${f(cy+Math.sin(a)*r1)}Q${f(cx+Math.cos(a1)*(r0+(r1-r0)*.8))} ${f(cy+Math.sin(a1)*(r0+(r1-r0)*.8))} ${f(cx+Math.cos(a1)*r0)} ${f(cy+Math.sin(a1)*r0)}`)}};
 const C=[214,446];
 // 1. palm mandala, inside out
 add(circ(C[0],C[1],5),'');add(circ(C[0],C[1],11));
 petalRing(C[0],C[1],11,30,8,.36);
 add(circ(C[0],C[1],34));add(circ(C[0],C[1],38),'dot');
 petalRing(C[0],C[1],40,58,16,.17,.5);
 for(let i=0;i<16;i++){const a=(i+.5)/16*Math.PI*2;add(`M${f(C[0]+Math.cos(a)*43)} ${f(C[1]+Math.sin(a)*43)}L${f(C[0]+Math.cos(a)*52)} ${f(C[1]+Math.sin(a)*52)}`)}
 add(circ(C[0],C[1],62));
 {let s='';const n=28,r=62,R=74;for(let i=0;i<n;i++){const a0=i/n*Math.PI*2,a1=(i+1)/n*Math.PI*2,am=(a0+a1)/2;s+=`${i?'':`M${f(C[0]+Math.cos(a0)*r)} ${f(C[1]+Math.sin(a0)*r)}`}Q${f(C[0]+Math.cos(am)*R*1.06)} ${f(C[1]+Math.sin(am)*R*1.06)} ${f(C[0]+Math.cos(a1)*r)} ${f(C[1]+Math.sin(a1)*r)}`}add(s)}
 add(circ(C[0],C[1],80),'dot');
 petalRing(C[0],C[1],84,98,20,.11);
 // 2. arches across the finger bases
 let sc='M96 360';for(let x=96;x<346;x+=18)sc+=`Q${x+9} 380 ${x+18} 360`;add(sc);
 add('M96 354L346 354');add('M96 384L346 384','dot');
 // 3. fingers, in their own frame (base at 0, tip at -len)
 FING.forEach(([bx,by,a,len,wb,wt],k)=>{const tr=`translate(${bx} ${by}) rotate(${a})`,W=wb/2+6;
  add(`M${-W} ${-len+30}Q0 ${-len+44} ${W} ${-len+30}`,'tip',tr);
  add(`M${-W} ${-len+38}Q0 ${-len+52} ${W} ${-len+38}`,'dot',tr);
  const m=-len*.56;
  add(`M${-W} ${f(m)}L${W} ${f(m)}`,'',tr);add(`M${-W} ${f(m+6)}L${W} ${f(m+6)}`,'',tr);
  let z=`M${-W} ${f(m+11)}`;for(let x=-W,i=0;x<W;x+=6,i++)z+=`L${x+3} ${f(m+(i%2?11:18))}`;add(z,'',tr);
  add(`M${-W} ${f(m+23)}L${W} ${f(m+23)}`,'',tr);add(`M${-W} ${f(m+28)}L${W} ${f(m+28)}`,'dot',tr);
  add(`M0 ${f(-len+58)}L0 ${f(m-6)}`,'dot',tr);
  // lattice on the upper segment
  for(let y=m-14;y>-len+64;y-=13){add(`M${-W} ${f(y)}L${W} ${f(y-14)}`,'',tr)}
  if(k!==1){const bt=-len*.38,bb=-14;add(`M0 ${f(bb)}C-12 ${f(bb-12)} -9 ${f(bt+10)} 0 ${f(bt)}C9 ${f(bt+10)} 12 ${f(bb-12)} 0 ${f(bb)}`,'',tr);add(`M0 ${f(bb)}L0 ${f(bt+8)}`,'',tr);
   add(`M-5 ${f(bb-10)}q-8 -4 -10 -14M5 ${f(bb-10)}q8 -4 10 -14`,'',tr)}
  else{add(`M0 -18C-17 -26 -17 -70 0 -84C17 -70 17 -26 0 -18`,'hid-frame',tr);add(`M0 -10C-24 -22 -24 -76 0 -94C24 -76 24 -22 0 -10`,'',tr)}
 });
 // 4. thumb: cap, band and the paisley that hides the bride's initial
 {const [bx,by,a,len]=THUMB,tr=`translate(${bx} ${by}) rotate(${a})`,W=30;
  add(`M${-W} ${-len+28}Q0 ${-len+42} ${W} ${-len+28}`,'tip',tr);
  add(`M${-W} ${f(-len*.62)}L${W} ${f(-len*.62)}`,'',tr);add(`M${-W} ${f(-len*.62+6)}L${W} ${f(-len*.62+6)}`,'dot',tr);
  add('M4 -10C-26 -14 -28 -58 -4 -66C16 -72 26 -50 14 -38C6 -30 -4 -36 0 -44','hid-frame',tr);
  add('M8 -2C-34 -6 -40 -64 -6 -76','',tr)}
 // 5. paisleys and vines either side of the mandala
 add('M150 532C126 528 116 500 130 486C142 476 158 488 150 500C144 508 136 502 140 496');
 add('M280 532C304 528 314 500 300 486C288 476 272 488 280 500C286 508 294 502 290 496');
 // jaal band across the heel of the palm
 add('M110 548L330 548');add('M110 538L330 538','dot');
 // 6. wrist bracelet with the date written in it
 let w1='M120 560';for(let x=120;x<320;x+=14)w1+=`Q${x+7} 572 ${x+14} 560`;add(w1);
 add('M120 576L320 576');add('M120 604L320 604');
 let w2='M120 608';for(let x=120;x<320;x+=10)w2+=`Q${x+5} 616 ${x+10} 608`;add(w2);
 add('M120 618L320 618','dot');
 const N=P.length;
 const span=i=>{const a=.05+.68*(i/N);return`--a:${a.toFixed(3)};--b:${(a+.1).toFixed(3)}`};
 const paths=P.map(([d,c,tr],i)=>`<path class="hn ${c}" pathLength="1" d="${d}"${tr?` transform="${tr}"`:''} style="${span(i)}"/>`).join('');
 const bi=esc(ini(b.first)),gi=esc(ini(g.first));
 const date=`${pad(dt.getDate())} · ${pad(dt.getMonth()+1)} · ${dt.getFullYear()}`;
 const M=FING[1],Th=THUMB;
 const hidden=`<text class="hx" font-size="25" text-anchor="middle" transform="translate(${Th[0]} ${Th[1]}) rotate(${Th[2]})" x="-2" y="-40">${bi}</text><text class="hx" font-size="25" text-anchor="middle" transform="translate(${M[0]} ${M[1]}) rotate(${M[2]})" x="0" y="-42">${gi}</text><text class="hx hd" font-size="12.5" letter-spacing="2"><textPath href="#mhW" startOffset="50%" text-anchor="middle">${date}</textPath></text>`;
 const tips=[...FING,THUMB].map(([bx,by,a,len,wb])=>{const W=wb/2+8;return`<path class="tipf" transform="translate(${bx} ${by}) rotate(${a})" d="M${-W} ${-len-12}L${W} ${-len-12}L${W} ${-len+30}Q0 ${-len+44} ${-W} ${-len+30}Z"/>`}).join('');
 return `<svg class="mh-svg" viewBox="10 110 345 515" role="img" aria-label="A hand drawn with mehendi. Hidden in the pattern: the initials ${bi} and ${gi}, and the wedding date, ${date}.">
  <defs><clipPath id="mhC"><path d="${HAND}"/></clipPath><path id="mhW" d="M110 594L330 594"/>
   <radialGradient id="mhS" cx="50%" cy="62%" r="60%"><stop offset="0" stop-color="#f6d9b0" stop-opacity=".16"/><stop offset="1" stop-color="#f6d9b0" stop-opacity=".03"/></radialGradient></defs>
  <path class="mh-skin" d="${HAND}"/>
  <g clip-path="url(#mhC)"><g class="mh-pat">${tips}${paths}<g class="mh-hid">${hidden}</g></g><g class="mh-gold" aria-hidden="true">${hidden}</g></g>
  <path class="mh-out" pathLength="1" d="${HAND}"/>
 </svg>`;
}

// ---- jharokha frame: cusped arch, columns, sill and a small dome ----
function jharokha(){
 const W=200,H=330,L=18,R=182,spring=118,apex=34;
 // pointed arch from (L,spring) to apex to (R,spring), sampled
 const pts=[];const n=9;
 for(let i=0;i<=n;i++){const t=i/n,x=L+(R-L)*t,u=Math.abs(t-.5)*2;const y=apex+(spring-apex)*Math.pow(u,1.6)*(1-.25*(1-u));pts.push([x,y])}
 let cusp=`M${L} ${H-14}L${L} ${spring}`;
 for(let i=1;i<pts.length;i++)cusp+=`A12 12 0 0 1 ${f(pts[i][0])} ${f(pts[i][1])}`;
 cusp+=`L${R} ${H-14}Z`;
 let outer=`M6 ${H-4}L6 ${spring-6}`;
 outer+=`C6 ${f(apex+30)} 70 ${apex-6} 100 ${apex-20}C130 ${apex-6} 194 ${f(apex+30)} 194 ${spring-6}L194 ${H-4}Z`;
 return `<svg class="fm-j" viewBox="0 -12 ${W} ${H+16}" preserveAspectRatio="none" aria-hidden="true">
  <path class="fm-in" d="${cusp}"/>
  <path class="fm-o" d="${outer}"/><path class="fm-o2" d="${cusp}"/>
  <path class="fm-col" d="M${L-6} ${H-14}V${spring+6}M${R+6} ${H-14}V${spring+6}"/>
  <path class="fm-o" d="M0 ${H-6}H${W}M4 ${H+2}H${W-4}"/>
  <path class="fm-dome" d="M100 ${apex-20}C86 ${apex-26} 86 ${apex-40} 100 ${apex-50}C114 ${apex-40} 114 ${apex-26} 100 ${apex-20}ZM100 ${apex-50}V${apex-58}"/>
 </svg>`;
}
// ---- marigold toran between the two domes ----
function toran(){
 // swag from (100,8) to (300,8), sag to y 64; plus two short drops
 const pt=t=>{const x=100+200*t,y=8+56*4*t*(1-t);return[x,y]};
 let beads='',leaves='';const N=34;
 for(let i=0;i<=N;i++){const[x,y]=pt(i/N);beads+=`<circle cx="${f(x)}" cy="${f(y)}" r="${i%2?4.6:5.4}" class="${i%3?'mg':'mo2'}"/>`}
 for(let i=1;i<8;i++){const t=i/8,[x,y]=pt(t);leaves+=`<g class="lf" style="transform-origin:${f(x)}px ${f(y)}px;animation-delay:${(-i*.7).toFixed(1)}s"><path d="M${f(x)} ${f(y+3)}C${f(x-7)} ${f(y+12)} ${f(x-4)} ${f(y+22)} ${f(x)} ${f(y+28)}C${f(x+4)} ${f(y+22)} ${f(x+7)} ${f(y+12)} ${f(x)} ${f(y+3)}Z"/><path class="vn" d="M${f(x)} ${f(y+5)}V${f(y+26)}"/></g>`}
 const drop=(x,y,len,d)=>{let s=`<g class="dr" style="transform-origin:${x}px ${y}px;animation-delay:${d}s"><path class="st" d="M${x} ${y}V${y+len}"/>`;for(let k=0;k<5;k++)s+=`<circle cx="${x}" cy="${y+8+k*9}" r="${k%2?4:4.8}" class="${k%2?'mo2':'mg'}"/>`;return s+`<path class="bell" d="M${x-5} ${y+len+10}Q${x} ${y+len-4} ${x+5} ${y+len+10}Z"/><circle cx="${x}" cy="${y+len+12}" r="1.6" class="bell"/></g>`};
 return `<svg class="fm-t" viewBox="0 -6 400 120" aria-hidden="true"><g class="sw"><path class="st" d="M100 8Q200 120 300 8"/>${leaves}${beads}${drop(200,64,44,-1.2)}</g>${drop(100,8,40,-.4)}${drop(300,8,40,-2)}</svg>`;
}

KITS.maroon={
 sections(H,ctx){
  const {esc,b,g,C,famB,famG,par,it}=ctx;
  const find=m=>H.findIndex(s=>s.includes(m));
  // renumber the chapters after the invitation: २ mehendi, ३ celebrations, ४ day, ५ families, ६ reply
  const ren=(i,from,to)=>{if(i<0)return;H[i]=H[i].replace(`data-ch="${from}"`,`data-ch="${to}"`).split(`aria-hidden="true">${from}</span>`).join(`aria-hidden="true">${to}</span>`)};
  ren(find('id="reply"'),'४','६');ren(find('data-ch="३"'),'३','४');ren(find('id="s-cel"'),'२','३');
  // the mehendi, after the invitation
  const iI=find('data-ch="१"');
  const mh=`<section class="mh g-deep" id="s-mehendi" data-sc-act="pin" data-sc-span="3" data-ch="२" data-fol="the mehendi" aria-labelledby="mhh">
   <div data-sc-stage class="mh-st">
    <div class="mh-copy pad">
     <div class="it-t"><span class="n" aria-hidden="true">२</span><h2 id="mhh">the mehendi</h2></div>
     <div class="mh-lines">
      <p class="mh-l">There is an old custom of hiding the groom's name in the bride's mehendi, for him to find. Keep scrolling, and look closely.</p>
      <p class="mh-f">Found: <b>${esc(ini(b.first))}</b> for ${esc(b.first)}, <b>${esc(ini(g.first))}</b> for ${esc(g.first)}, and their day, written around the wrist.</p>
     </div>
    </div>
    <div class="mh-art">${henna(ctx)}</div>
   </div>
  </section>`;
  if(iI>-1)H.splice(iI+1,0,mh);
  // the families, before the reply
  const bp=C.brideParents||par[0]||'',gp=C.groomParents||(C.brideParents?par[1]:'')||'';
  const panel=(fam,first,parents,who)=>`<article class="fm-p">${jharokha()}<div class="fm-tx"><h3>${fam?`<span class="fm-nm">${esc(fam)}</span><span class="fm-fy">family</span>`:`<span class="fm-nm">${esc(first)}'s</span><span class="fm-fy">family</span>`}</h3>${parents?`<p class="fm-par">${esc(parents)}</p>`:''}<p class="fm-of">${who} ${esc(first)}</p></div></article>`;
  const fm=`<section class="fm ch g-paper pad" id="s-fam" data-sc-act="flow" data-ch="५" data-fol="the families" aria-labelledby="fmh">
   ${it('५','<span id="fmh">the families</span>')}
   <div class="fm-wrap">
    <div class="fm-pair">${toran()}${panel(famB,b.first,bp,'parents of the bride,')}${panel(famG,g.first,gp,'parents of the groom,')}</div>
    <p class="fm-bless">Two homes become one family. Come and bless them.</p>
   </div>
  </section>`;
  const iR=find('id="reply"');
  if(iR>-1)H.splice(iR,0,fm);else H.push(fm);
 },
 after(story){
  // the engine binds every [data-ch] (sections included) as an RSVP chip; release the sections
  setTimeout(()=>story.querySelectorAll('section[data-ch]').forEach(s=>{s.onclick=null;s.removeAttribute('aria-pressed')}),0);
 }
};
})();
