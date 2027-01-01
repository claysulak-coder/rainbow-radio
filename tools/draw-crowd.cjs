// Draws the Rainbow Radio crowd. Every scene hides Sunny (sun mane, green star glasses, purple star coat) once.
const RB=['#ff3b3b','#ff8a1f','#ffd92e','#3ed16b','#2fa8ff','#8a5cff','#ff5fc0'];
const SKIN=['#f6cfa8','#e9b184','#c98a5a','#a2653c','#7a4729','#5a3320'];
const HAIR=['#2a1710','#5b2f16','#a3541f','#e0a63a','#f4e3b0','#d9d9d9','#ff5fc0','#2fd0c0','#8a5cff','#ff6a2b'];
function make(W,H,seed,o={}){
 let s=seed*7919+13;const R=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296},r=(a,b)=>a+R()*(b-a),p=a=>a[Math.floor(R()*a.length)];
 const f=n=>+n.toFixed(1),INK='#1b1033',out=[];let uid=0;
 const sx=W*.5,sy=H*(o.sunY||.36),U=Math.min(W,H)/1080;
 const star=(x,y,a,b,n,rot=0)=>{let d='';for(let i=0;i<n*2;i++){const q=i%2?b:a,t=rot+Math.PI*i/n-Math.PI/2;d+=(i?'L':'M')+f(x+q*Math.cos(t))+' '+f(y+q*Math.sin(t))}return d+'Z'};
 // sky: twisting rays cut by rings that shift the colours
 const sky=[],N=42,far=Math.hypot(W,H)*.75;
 const K=14;
 for(let k=0;k<K;k++)for(let i=0;i<N;i++){const a=far*1.15*Math.pow(k/K,.9),b=far*1.15*Math.pow((k+1)/K,.9),tw=1.5,A=(i/N)*6.2832+a/far*tw,B=A+6.2832/N,C=(i/N)*6.2832+b/far*tw,D=C+6.2832/N,P=(q,t)=>f(sx+q*Math.cos(t))+' '+f(sy+q*Math.sin(t));
  sky.push(`<path fill="${RB[(i+Math.round(2.4*Math.sin(k*.9))+14)%7]}" d="M${P(a,A)}L${P(b,C)}A${f(b)} ${f(b)} 0 0 1 ${P(b,D)}L${P(a,B)}Z"/>`)}
 if(o.part!=='front')out.push(`<g id="sky">${sky.join('')}</g>`);
 if(o.part!=='front')out.push(`<rect width="${W}" height="${H}" fill="url(#veil)"/>`);
 if(o.part==='sky')return{svg:wrap()};
 // clouds
 const cloud=(x,y,z)=>{let g='';['#fff','#ffe3f4','#c9f1ff','#fff7c2'].forEach((c,i)=>{const q=1-i*.2;g+=`<path fill="${c}" stroke="${i?'none':INK}" stroke-width="5" transform="translate(${f(x)} ${f(y)}) scale(${f(z*q)} ${f(z*q)})" d="M-120 30q-50-8-34-46t62-22q14-54 70-46t54 48q56-20 76 18t-24 48z"/>`});return g};
 [[.1,.13],[.27,.06],[.9,.12],[.74,.06],[.04,.34],[.95,.35]].forEach(([x,y])=>out.push(cloud(W*x,H*y+r(-8,8),U*r(.7,1.05))));
 // rainbow and sun
 const top=H*.56,ro=Math.min(W*.47,H*.34*1.02+W*.06);
 RB.slice(0,6).forEach((c,i)=>{const q=ro-i*ro*.092;out.push(`<circle cx="${sx}" cy="${f(sy+ro*.42)}" r="${f(q)}" fill="none" stroke="${c}" stroke-width="${f(ro*.094)}"/>`)});
 out.push(`<circle cx="${sx}" cy="${f(sy+ro*.42)}" r="${f(ro+ro*.047)}" fill="none" stroke="${INK}" stroke-width="${f(6*U)}"/><circle cx="${sx}" cy="${f(sy+ro*.42)}" r="${f(ro*.493)}" fill="#1f1147" stroke="${INK}" stroke-width="${f(6*U)}"/>`);
 const S=ro*.27,cy=sy+ro*.17;
 out.push(`<g stroke="${INK}" stroke-width="${f(5*U)}" stroke-linejoin="round"><path fill="#ff8a1f" d="${star(sx,cy,S*1.55,S*1.05,18)}"/><path fill="#ffd92e" d="${star(sx,cy,S*1.32,S,18,.17)}"/><circle cx="${sx}" cy="${f(cy)}" r="${f(S)}" fill="#ffe566"/><path fill="${INK}" d="M${f(sx-S*.32)} ${f(cy-S*.52)}l${f(S*.92)} ${f(S*.52)}l${f(-S*.92)} ${f(S*.52)}z"/></g>`);
 // striped hills
 function wrap(){return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs><radialGradient id="veil" cx=".5" cy="${o.sunY||.36}" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".6" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#3a0a6b" stop-opacity=".35"/></radialGradient></defs>${out.join('\n')}</svg>`}
 const hill=(y,amp,cols,ph)=>{cols.forEach((c,i)=>{let d=`M0 ${H}`;for(let x=0;x<=W+40;x+=40)d+=`L${x} ${f(y+i*13*U+amp*Math.sin(x/W*7+ph)+amp*.5*Math.sin(x/W*17+ph*2))}`;out.push(`<path fill="${c}" ${i?'':`stroke="${INK}" stroke-width="5"`} d="${d}L${W+40} ${H}Z"/>`)})};
 hill(top-34*U,26*U,['#8a5cff','#ff5fc0','#ff8a1f','#ffd92e','#3ed16b','#1fae9a'],seed);
 // people
 const ln=(c,w,d)=>`<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
 const limb=(c,w,d)=>ln(INK,w+4,d)+ln(c,w,d);
 function shirt(c1,c2,kind){const id='c'+seed+'_'+uid++,d='M-17-62q17-9 34 0l5 36h-44z';let g=`<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${c1}"/><g clip-path="url(#${id})">`;
  if(kind==='tie')[26,20,14,8,3].forEach((q,i)=>g+=`<circle cx="0" cy="-44" r="${q}" fill="${RB[(i+uid)%7]}"/>`);
  if(kind==='stripe')for(let y=-62;y<-26;y+=10)g+=`<path fill="${c2}" d="M-26 ${y}h52v5h-52z"/>`;
  if(kind==='zig')for(let y=-58;y<-26;y+=11)g+=ln(c2,4,`M-26 ${y}l8 6 8-6 8 6 8-6 8 6 8-6`);
  if(kind==='dots')for(let y=-58;y<-26;y+=10)for(let x=-20;x<24;x+=11)g+=`<circle cx="${x+(y%20?4:0)}" cy="${y}" r="3" fill="${c2}"/>`;
  return g+`</g><path d="${d}" fill="none" stroke="${INK}" stroke-width="3.5"/>`}
 function person(x,y,z,sunny){
  const sk=p(SKIN),h=p(HAIR),c1=p(RB),c2=p(['#fff',INK,...RB]),c3=p(RB),flip=R()<.5?-1:1;let g=`<g transform="translate(${f(x)} ${f(y)}) scale(${f(z*flip*100)/100} ${f(z*100)/100}) rotate(${f(r(-6,6))})">`;
  const pose=sunny?'wave':p(['up','up','wave','hips','guitar','drum','hoop','flag','balloon','bubbles']);
  const skirt=!sunny&&R()<.35;
  g+=limb(skirt?sk:c3,8,'M-8-28L-10-2')+limb(skirt?sk:c3,8,'M8-28L11-2')+`<path fill="${INK}" d="M-18 2q2-8 12-6v6zM18 2q-2-8-12-6v6z"/>`;
  if(skirt)g+=`<path fill="${c3}" stroke="${INK}" stroke-width="3.5" d="M-18-30h36l9 22h-54z"/>${ln(c2,3,'M-23-15l8 4 8-4 8 4 8-4 8 4 7-4')}`;
  const ar=sunny?'#7b2ff2':R()<.5?c1:sk;
  // hair behind
  const hs=sunny?'mane':p(['long','afro','dread','bun','short','mohawk','short','long','bald']);
  if(hs==='long')g+=`<path fill="${h}" stroke="${INK}" stroke-width="3" d="M-16-84q0-22 16-22t16 22l4 34q-20 8-40 0z"/>`;
  if(hs==='afro')g+=`<circle cy="-88" r="23" fill="${h}" stroke="${INK}" stroke-width="3"/>`;
  if(hs==='dread')for(let i=-3;i<4;i++)g+=limb(h,5,`M${i*4}-98q${i*5} 12 ${i*4} 44`);
  if(hs==='mane')g+=`<path fill="#ff8a1f" stroke="${INK}" stroke-width="3" d="${star(0,-82,33,21,13)}"/><path fill="#ffe02e" d="${star(0,-82,27,19,13,.2)}"/>`;
  if(pose==='balloon'){g+=ln(INK,2,'M24-66Q30-110 26-130')+`<ellipse cx="26" cy="-146" rx="15" ry="19" fill="${c3}" stroke="${INK}" stroke-width="3"/><ellipse cx="21" cy="-152" rx="4" ry="6" fill="#fff" opacity=".7"/>`}
  if(pose==='flag')g+=ln(INK,5,'M26-20V-140')+`<path fill="${c1}" stroke="${INK}" stroke-width="3" d="M27-139q16-9 28 0t26 0v32q-14 8-26 0t-28 0z"/><path fill="${c2}" d="${star(53,-123,10,4,5)}"/>`;
  g+=sunny?shirt('#7b2ff2','#ffe02e','none')+`<path fill="#ffe02e" stroke="${INK}" stroke-width="2" d="${star(0,-43,11,5,5)}"/>`:shirt(c1,c2,p(['tie','tie','stripe','zig','dots','plain']));
  const A={up:['M-15-58L-30-76L-24-98','M15-58L30-76L26-100'],wave:['M-15-58L-28-44L-22-30','M15-58L32-72L30-98'],hips:['M-15-58L-29-46L-17-34','M15-58L29-46L17-34'],balloon:['M-15-58L-27-44L-22-30','M15-58L27-56L24-68'],flag:['M-15-58L-27-44L-22-30','M15-58L22-48L26-62'],bubbles:['M-15-58L-26-44L-20-32','M15-58L26-62L22-76']}[pose];
  if(A)A.forEach(d=>g+=limb(ar,7,d));
  // head
  g+=`<circle cy="-82" r="16" fill="${sunny?'#e9b184':sk}" stroke="${INK}" stroke-width="3.5"/>`;
  if(hs==='short'||hs==='bun')g+=`<path fill="${h}" stroke="${INK}" stroke-width="3" d="M-17-82q-2-19 17-19t17 19q-8-12-17-10t-17 10z"/>`;
  if(hs==='bun')g+=`<circle cy="-105" r="8" fill="${h}" stroke="${INK}" stroke-width="3"/>`;
  if(hs==='long'||hs==='dread')g+=`<path fill="${h}" d="M-15-84q2-15 15-15t15 15q-7-9-15-8t-15 8z"/>`;
  if(hs==='mohawk')g+=`<path fill="${h}" stroke="${INK}" stroke-width="3" d="M-9-96l-3-18 7 7 5-13 5 13 7-7-3 18q-9-5-18 0z"/>`;
  if(!sunny&&R()<.28)g+=`<path fill="${h}" stroke="${INK}" stroke-width="2.5" d="M-15-80q3 30 15 32t15-32q-7 9-15 7t-15-7z"/>`;
  if(sunny)g+=`<path fill="#19e07a" stroke="${INK}" stroke-width="2" d="${star(-7,-84,8.5,4,5)}${star(7,-84,8.5,4,5)}"/>${ln(INK,2.5,'M-6-74q6 6 12 0')}`;
  else{const k=R(),gl=p(['#ff5fc0','#2fa8ff','#ff8a1f','#3ed16b']);if(k<.3)g+=`<circle cx="-6" cy="-84" r="5.5" fill="${gl}" stroke="${INK}" stroke-width="2"/><circle cx="6" cy="-84" r="5.5" fill="${gl}" stroke="${INK}" stroke-width="2"/>`;else g+=`<circle cx="-5.5" cy="-84" r="2.3" fill="${INK}"/><circle cx="5.5" cy="-84" r="2.3" fill="${INK}"/>`;
   g+=R()<.5?`<path fill="#fff" stroke="${INK}" stroke-width="2" d="M-6-76h12q-2 7-6 7t-6-7z"/>`:ln(INK,2.5,'M-6-75q6 6 12 0');
   const hat=R();
   if(hat<.14)for(let i=-2;i<3;i++)g+=`<circle cx="${i*7}" cy="${-96+Math.abs(i)*2.5}" r="5" fill="${RB[(i+9+uid)%7]}" stroke="${INK}" stroke-width="2"/><circle cx="${i*7}" cy="${-96+Math.abs(i)*2.5}" r="1.8" fill="#fff"/>`;
   else if(hat<.24)g+=`<path fill="${c3}" stroke="${INK}" stroke-width="3" d="M-24-93h48M-14-94l-3-28h34l-3 28z"/><path fill="${c1}" d="M-14-101h28v6h-28z"/>`;
   else if(hat<.32)g+=`<path fill="${c3}" stroke="${INK}" stroke-width="3" d="M-21-92q21 8 42 0l-15-16-2-26-14 28z"/><path fill="#ffd92e" d="${star(1,-106,5,2,5)}"/>`;
   else if(hat<.42)g+=`<path fill="none" stroke="${c1}" stroke-width="5" d="M-16-90q16-5 32 0"/>`;
   else if(hat<.48)g+=`<path fill="#ffe02e" stroke="${INK}" stroke-width="2.5" d="M-24-92q24-8 48 0-6-4-10-5-2-14-14-14t-14 14q-5 1-10 5z"/>`}
  // things in front
  if(pose==='guitar')g+=`<g transform="rotate(-24 0 -40)"><path fill="#7a3d12" stroke="${INK}" stroke-width="2.5" d="M12-44h40v7H12z"/><path fill="${p(['#d9822b','#ff5fc0','#2fa8ff'])}" stroke="${INK}" stroke-width="3" d="M-24-40q0-15 14-13t12 5 14 0 0 18-14 1-12 5-14-16z"/><circle cx="-4" cy="-40" r="4.5" fill="${INK}"/></g>`+limb(ar,6,'M-15-58L-26-44L-8-38')+limb(ar,6,'M15-58L32-54L30-60');
  if(pose==='drum')g+=`<path fill="${c3}" stroke="${INK}" stroke-width="3" d="M-15-38h30l-5 34h-20z"/>${ln('#fff',2.5,'M-13-30l6 16 7-16 7 16 6-16')}<ellipse cy="-38" rx="16" ry="5.5" fill="#fff3d6" stroke="${INK}" stroke-width="3"/>`+limb(ar,6,'M-15-58L-27-50L-9-41')+limb(ar,6,'M15-58L29-58L16-48');
  if(pose==='hoop')g+=limb(ar,6,'M-15-58L-32-70L-38-88')+limb(ar,6,'M15-58L32-70L38-88')+`<ellipse cy="-32" rx="34" ry="9" fill="none" stroke="${INK}" stroke-width="7"/><ellipse cy="-32" rx="34" ry="9" fill="none" stroke="${c2===INK?'#fff':c2}" stroke-width="3.5"/>`;
  if(pose==='bubbles')for(let i=0;i<5;i++)g+=`<circle cx="${f(26+r(0,24))}" cy="${f(-88-i*11)}" r="${f(r(3,7))}" fill="#d9f6ff" fill-opacity=".55" stroke="#fff" stroke-width="2"/>`;
  return g+'</g>'}
 const P={
  tent:()=>{const c=p(RB),d=p(RB);return `<path fill="${c}" stroke="${INK}" stroke-width="5" d="M-95 0L0-120 95 0z"/><path fill="${d}" d="M-62 0L0-120-30 0zM62 0L0-120 30 0z"/><path fill="${INK}" d="M-22 0L0-84 22 0z"/>${ln(INK,5,'M0-120v-22')}<path fill="${d}" stroke="${INK}" stroke-width="3" d="M0-142l26 9-26 9z"/>`},
  tipi:()=>`${ln(INK,6,'M-20-190L14-150M20-190L-14-150')}<path fill="#fff3d6" stroke="${INK}" stroke-width="5" d="M-85 0L0-170 85 0z"/>${RB.slice(0,5).map((c,i)=>ln(c,7,`M${-77+i*9} ${-16-i*18}l${(77-i*9)*2} 0`)).join('')}<path fill="#5a2a6e" stroke="${INK}" stroke-width="4" d="M-20 0Q0-90 20 0z"/>`,
  bus:()=>`<path fill="#2fd0c0" stroke="${INK}" stroke-width="6" d="M-170-18v-78q0-34 36-34h250q44 0 54 50l6 62z"/><path fill="#ff8a1f" d="M-167-60h339l4 26h-343z"/>${RB.map((c,i)=>`<path fill="${c}" stroke="${INK}" stroke-width="2" d="${star(-140+i*46,-46,15,8,7)}"/><circle cx="${-140+i*46}" cy="-46" r="4.5" fill="#fff"/>`).join('')}${[-150,-92,-34,24,82].map((x,i)=>`<rect x="${x}" y="-116" width="46" height="40" rx="7" fill="#fff7c2" stroke="${INK}" stroke-width="4"/><circle cx="${x+23}" cy="-88" r="12" fill="${SKIN[i]}" stroke="${INK}" stroke-width="3"/><path fill="${HAIR[i*2%9]}" d="M${x+10}-90q13-20 26 0z"/><circle cx="${x+19}" cy="-88" r="2"/><circle cx="${x+27}" cy="-88" r="2"/>`).join('')}${[-110,110].map(x=>`<circle cx="${x}" cy="-14" r="24" fill="${INK}"/><circle cx="${x}" cy="-14" r="11" fill="#ffd92e"/>`).join('')}`,
  mush:()=>{const c=p(['#ff3b3b','#ff5fc0','#8a5cff','#ff8a1f']);return `<path fill="#fff3d6" stroke="${INK}" stroke-width="5" d="M-16 0q8-40 2-70h28q-6 30 2 70z"/><path fill="${c}" stroke="${INK}" stroke-width="5" d="M-62-62q6-62 62-62t62 62q-62 18-124 0z"/>${[[-34,-84,10],[0,-100,12],[32,-82,9],[-6,-70,7]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="#fff"/>`).join('')}`},
  tree:()=>{const c=RB[uid++%7];return `${limb('#7a3d12',16,'M0 0q-6-50 0-100')}${[[0,-150,58],[-44,-112,38],[44,-112,38]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="#1fae5a" stroke="${INK}" stroke-width="5"/><circle cx="${a[0]}" cy="${a[1]}" r="${a[2]*.68}" fill="#7be04a"/><circle cx="${a[0]}" cy="${a[1]}" r="${a[2]*.38}" fill="${c}"/>`).join('')}`},
  fire:()=>`${limb('#7a3d12',12,'M-38-4L34-16')}${limb('#a3541f',12,'M38-4L-34-16')}<path fill="#ff3b3b" stroke="${INK}" stroke-width="4" d="M-34-14q-10-40 14-58 0 20 10 22 2-44 22-58-4 34 14 48 14 24-2 46z"/><path fill="#ffd92e" d="M-18-14q-4-24 10-34 4 14 10 4 14 10 8 30z"/>`,
  pinball:()=>`${ln(INK,7,'M-24-4v-44M28-4v-34')}<path fill="#ff3b3b" stroke="${INK}" stroke-width="5" d="M-36-50L40-36v-20L-36-76z"/><path fill="#2fa8ff" stroke="${INK}" stroke-width="5" d="M-42-74v-58h34v66z"/><path fill="#ffd92e" d="${star(-25,-104,13,6,7)}"/><circle cx="4" cy="-62" r="5" fill="#fff"/><circle cx="20" cy="-56" r="4" fill="#ffd92e"/>`,
  smoker:()=>`${ln(INK,7,'M-34 0v-30M34 0v-30')}<path fill="#3b3b52" stroke="${INK}" stroke-width="5" d="M-56-34q0-40 56-40t56 40q0 16-56 16t-56-16z"/>${ln('#9aa',4,'M-54-40h108')}<path fill="#3b3b52" stroke="${INK}" stroke-width="4" d="M26-72v-38h14v42z"/>${['#fff','#ffd1ec','#c9f1ff'].map((c,i)=>`<circle cx="${34+i*12}" cy="${-124-i*20}" r="${11+i*4}" fill="${c}" opacity=".9"/>`).join('')}`,
  dog:()=>{const c=p(['#a3541f','#f4e3b0','#3b2a20']);return `${limb(c,8,'M-20-4v-18M16-4v-18')}<ellipse cy="-28" rx="28" ry="13" fill="${c}" stroke="${INK}" stroke-width="4"/>${limb(c,6,'M26-34q14-8 12-22')}<circle cx="-28" cy="-42" r="13" fill="${c}" stroke="${INK}" stroke-width="4"/><path fill="${INK}" d="M-22-54l10 4-6 12zM-42-42l-5 4 7 2z"/><circle cx="-31" cy="-45" r="2.4"/><path fill="${RB[uid++%7]}" stroke="${INK}" stroke-width="2" d="M-24-32l12-8 4 16z"/>`},
  dragon:()=>`<path fill="#3ed16b" stroke="${INK}" stroke-width="5" d="M-130 0q0-52 34-52t34 52zM-52 0q0-66 40-66t40 66zM38 0q-4-70 30-96 4-34 42-30t34 34l-26 10q-34 8-34 82z"/>${[[-96,-52],[-12,-66],[64,-92]].map(a=>`<path fill="#ff5fc0" stroke="${INK}" stroke-width="3" d="M${a[0]-16} ${a[1]+4}l10-20 8 16 12-16 4 22z"/>`).join('')}<circle cx="106" cy="-106" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="108" cy="-106" r="3"/>${ln('#ff3b3b',5,'M142-90q14-2 18 8')}`};
 // rows, back to front
 const rows=o.rows||8,G=['#ffd92e','#ff8a1f','#3ed16b','#ff5fc0','#2fd0c0','#8a5cff','#7be04a','#2fa8ff'];
 const sr=o.sunnyRow??Math.floor(r(rows*.35,rows*.72)),sunX=W*(o.sunnyX??(R()<.5?r(.07,.36):r(.64,.93)));
 const special=['bus','dragon','pinball','smoker','tipi','fire'];let box=null,was=[];const HW={bus:185,dragon:150,tipi:85,tent:95,tree:62,mush:60,smoker:68,pinball:50,fire:48,dog:45};
 for(let k=0;k<rows;k++){
  const t=k/(rows-1),y=top+(H*1.0-top)*(.06+.98*Math.pow(t,1.25)),z=U*(o.zoom||1)*(.42+.72*t);
  let d=`M0 ${H}`;for(let x=0;x<=W+40;x+=40)d+=`L${x} ${f(y-34*z+9*z*Math.sin(x/90/z+k*2))}`;
  out.push(`<path fill="${G[(k+seed)%8]}" stroke="${INK}" stroke-width="${f(4*z)}" d="${d}L${W+40} ${H}Z"/>`);
  const items=[];
  if(k<rows-1){const n=k<3?3:1;for(let i=0;i<n;i++){const kind=(k+i)%2===0&&special.length?special.splice(Math.floor(R()*special.length),1)[0]:p(['tent','tree','mush','tent','dog']);let x=W*((i+r(.15,.85))/n);if(k>=sr-1&&k<=sr+1&&Math.abs(x-sunX)<230*z)x=(x+W*.5)%W;items.push([x,HW[kind]*z*.95,`<g transform="translate(${f(x)} ${f(y-14*z)}) scale(${f(z*.95*100)/100})">${P[kind]()}</g>`])}}
  out.push(...items.map(i=>i[2]));
  const gap=54*z;let ppl='';
  for(let x=r(0,gap);x<W+gap;x+=gap*r(.82,1.3)){
   const yy=y+r(-7,7)*z;
   if(items.some(i=>Math.abs(x-i[0])<i[1]+8*z)||was.some(i=>Math.abs(x-i[0])<i[1]*.72))continue;
   if(k===sr&&Math.abs(x-sunX)<gap*.95)continue;
   if(k===sr+1&&Math.abs(x-sunX)<gap*.75)continue;
   ppl+=person(x,yy,z*r(.9,1.08),false)}
  out.push(ppl);was=items;
  if(k===sr){out.push(person(sunX,y,z,true));box=[sunX,y-82*z,z]}
 }
 const face=(x,y,z)=>{return `<g transform="translate(${x} ${y}) scale(${z}) translate(0 82)"><path fill="#ff8a1f" stroke="${INK}" stroke-width="3" d="${star(0,-82,33,21,13)}"/><path fill="#ffe02e" d="${star(0,-82,27,19,13,.2)}"/><circle cy="-82" r="16" fill="#e9b184" stroke="${INK}" stroke-width="3.5"/><path fill="#19e07a" stroke="${INK}" stroke-width="2" d="${star(-7,-84,8.5,4,5)}${star(7,-84,8.5,4,5)}"/>${ln(INK,2.5,'M-6-74q6 6 12 0')}</g>`};
 return{svg:wrap(),box,face}
}
module.exports={make};
