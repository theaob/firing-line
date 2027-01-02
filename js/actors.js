// Firing Line: the people in story scenes. Jointed arms, heads and eyes that turn to what they look at, and faces drawn anew as they blink, frown and speak.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- shapes ---------- */
// rings of [height, half width, half depth, shift back] joined into one smooth skin. gap: left open at the front, with an inside and a thickness th
function loft(rings,m,g,o={}){const n=o.n||20,gap=o.gap||0,A0=[],I=[],ring=(k,t,a0,a1,cnt)=>{const[y,rx,rz,dz=0]=rings[k];for(let i=0;i<cnt;i++){const a=a0+(a1-a0)*i/(gap?cnt-1:cnt);A0.push(Math.sin(a)*(rx-t),y,-Math.cos(a)*(rz-t)+dz)}},R=rings.length;
  const skin=(t,flip)=>{const s=A0.length/3,c=n+(gap?1:0);for(let k=0;k<R;k++){const q=typeof gap==='function'?gap(rings[k][0]):gap;ring(k,t,q,Math.PI*2-q,c)}for(let k=0;k<R-1;k++)for(let i=0;i<(gap?n:n);i++){const j=gap?i+1:(i+1)%n,a=s+k*c+i,b=s+k*c+j,d=a+c,e=b+c;flip?I.push(a,b,d,b,e,d):I.push(a,d,b,b,d,e)}return[s,c]};
  const[so,c]=skin(0,false);if(gap){const[si]=skin(o.th||.012,true),T=(a,b)=>I.push(a,a+si-so,b,b,a+si-so,b+si-so);for(let i=0;i<n;i++){T(so+i+1,so+i);T(so+(R-1)*c+i,so+(R-1)*c+i+1)}for(let k=0;k<R-1;k++){T(so+k*c,so+(k+1)*c);T(so+(k+1)*c+n,so+k*c+n)}}
  else for(const k of[0,R-1]){const[y,,,dz=0]=rings[k],v=A0.length/3;A0.push(0,y,dz);for(let i=0;i<n;i++){const a=so+k*c+i,b=so+k*c+(i+1)%n;k?I.push(b,a,v):I.push(a,b,v)}}
  const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(A0,3));q.setIndex(I);q.computeVertexNormals();const u=new THREE.Mesh(q,m);g.add(u);return u}
// the shape of a head in a given direction (x to the side, y up, -z to the front)
const skull=(x,y,z,j=.37,k=1)=>{const d=Math.max(0,-y);return[x*.0885*k*(1-j*Math.pow(d,1.75)),.1+y*(y<0?.117:.12)*k,(z<0?z*.099*(1-.1*d):z*.113*(1-.5*Math.pow(d,1.3)))*k-.05*Math.pow(d,2.3)-.004]};
function headG(j,k=1,cut){const g=new THREE.SphereGeometry(1,30,24),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=skull(x,y,z,j,cut?cut(x,y,z)*k:k);p.setXYZ(i,...q)}g.computeVertexNormals();return g}
// the front of the same head a hair's breadth further out: what the face is drawn on
function faceG(j){const g=new THREE.SphereGeometry(1,26,26,Math.PI*1.5-1.28,2.56,.5,2.42),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const[x,y,z]=skull(p.getX(i),p.getY(i),p.getZ(i),j,1.012);p.setXYZ(i,x,y,z-.0006);u.setXY(i,(x+.08)/.16,(y+.02)/.2)}g.computeVertexNormals();return g}
// a strand of hair: a flat tapering ribbon bent through a few points
function strand(pts,r,m,g,o={}){const c=new THREE.CatmullRomCurve3(pts.map(p=>new V3(...p))),N=o.n||7,S0=6,A0=[],I=[],H=new V3(0,o.h??.1,0),b=new V3(),n=new V3();
  for(let k=0;k<=N;k++){const t=k/N,p=c.getPoint(t),T0=c.getTangent(t);n.copy(p).sub(H);n.addScaledVector(T0,-n.dot(T0)).normalize();b.crossVectors(T0,n);const w=o.c?r:r*(t<.35?.62+.38*Math.sin(t/.35*1.57):Math.pow(Math.cos((t-.35)/.65*1.54),.75)),th=w*(o.f||.42);for(let i=0;i<S0;i++){const a=i/S0*6.283,x=Math.cos(a)*w,y=Math.sin(a)*th;A0.push(p.x+b.x*x+n.x*y,p.y+b.y*x+n.y*y,p.z+b.z*x+n.z*y)}}
  for(let k=0;k<N;k++)for(let i=0;i<S0;i++){const j=(i+1)%S0,a=k*S0+i,e=k*S0+j;I.push(a,a+S0,e,e,a+S0,e+S0)}I.push(0,1,2,0,2,3,0,3,4,0,4,5);
  const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(A0,3));q.setIndex(I);q.computeVertexNormals();const u=new THREE.Mesh(q,m);g.add(u);return u}
const torus=(R,r,m,x,y,z,g,rx=0,ry=0,arc=6.2832)=>{const q=new THREE.Mesh(new THREE.TorusGeometry(R,r,7,24,arc),m);q.position.set(x,y,z);q.rotation.set(rx,ry,0);g.add(q);return q};

/* ---------- heads ---------- */
const HAIR={
 // straight and shoulder long, with a fringe
 bob(g,h){for(let i=-3;i<=3;i++)strand([[i*.011,.222,-.02],[i*.02,.19,-.094],[i*.0225,.138+Math.abs(i)*.003,-.112+Math.abs(i)*.005]],.0205,h,g);
  for(const s of[-1,1]){strand([[s*.05,.215,-.02],[s*.087,.165,-.062],[s*.09,.08,-.066],[s*.083,-.015,-.058]],.024,h,g,{n:9});strand([[s*.05,.22,.02],[s*.1,.16,-.015],[s*.106,.06,-.018],[s*.099,-.055,-.018]],.034,h,g,{n:9})}
  for(let i=-3;i<=3;i++)strand([[i*.014,.225,.05],[i*.03,.16,.112],[i*.032,.05,.112-Math.abs(i)*.008],[i*.03,-.075,.088-Math.abs(i)*.008]],.03,h,g,{n:9})},
 curls(g,h,h2){const P0=[];for(let i=0;i<13;i++){const a=i/13*6.283;P0.push([Math.sin(a)*.088,.172+Math.cos(a*2)*.006-(Math.cos(a)>.2?-.006:.03),-Math.cos(a)*.085+.012,.038])}for(let i=0;i<9;i++){const a=i/9*6.283+.3;P0.push([Math.sin(a)*.056,.222,-Math.cos(a)*.056+.01,.039])}P0.push([0,.245,.01,.042]);
  for(let i=0;i<9;i++){const a=.95+i/8*4.38;P0.push([Math.sin(a)*.098,.1,-Math.cos(a)*.09+.014,.037])}for(let i=0;i<7;i++){const a=1.35+i/6*3.58;P0.push([Math.sin(a)*.094,.035,-Math.cos(a)*.085+.02,.034])}P0.forEach(([x,y,z,r],i)=>ell(r,r*.94,r,i%3?h:h2,x,y,z,g))},
 // combed back from the forehead and long behind
 swept(g,h,h2){for(let i=-4;i<=4;i++)strand([[i*.0165,.168+.016*Math.cos(i*.35),-.098+Math.abs(i)*.007],[i*.019,.232-Math.abs(i)*.003,-.045],[i*.022,.215,.065],[i*.022,.09,.112]],.021,i%2?h:h2,g,{n:9});
  for(const s of[-1,1]){strand([[s*.07,.17,-.075],[s*.1,.14,-.01],[s*.1,.05,.03],[s*.094,-.08,.03]],.029,h,g,{n:9});strand([[s*.05,.2,.05],[s*.085,.1,.085],[s*.08,-.02,.085],[s*.07,-.13,.07]],.034,h2,g,{n:9})}for(let i=-1;i<=1;i++)strand([[i*.03,.19,.09],[i*.04,.06,.118],[i*.04,-.06,.1],[i*.034,-.15,.08]],.036,h,g,{n:9})},
 short(g,h,h2){for(let i=-3;i<=3;i++)strand([[i*.014-.01,.222,-.01],[i*.02+.006,.212,-.088],[i*.0235+.012,.156+(i%2?.008:0),-.112+Math.abs(i)*.004]],.02,i%2?h:h2,g);for(const s of[-1,1]){strand([[s*.04,.225,0],[s*.092,.178,-.03],[s*.092,.095,-.045]],.022,h,g);strand([[s*.04,.225,.03],[s*.1,.165,.02],[s*.095,.07,.028]],.03,h,g)}for(let i=-2;i<=2;i++)strand([[i*.018,.226,.03],[i*.03,.17,.108],[i*.03,.06,.098]],.029,h,g);for(let i=0;i<5;i++)strand([[-.05+i*.022,.212,-.035],[-.05+i*.025,.236,.005+.01*(i%2)],[-.052+i*.028,.222,.065]],.024,i%2?h:h2,g)},
 tidy(g,h){for(const s of[-1,1])strand([[s*.05,.215,0],[s*.095,.15,-.02],[s*.091,.075,-.03]],.024,h,g);for(let i=-2;i<=2;i++)strand([[i*.018,.215,.05],[i*.032,.14,.11],[i*.03,.04,.094]],.028,h,g)},
 bun(g,h){for(let i=-3;i<=3;i++)strand([[i*.018,.17,-.1+Math.abs(i)*.008],[i*.02,.23,-.03],[i*.012,.205,.09]],.02,h,g);for(const s of[-1,1])strand([[s*.07,.17,-.07],[s*.1,.13,0],[s*.05,.13,.1]],.026,h,g);ell(.045,.045,.042,h,0,.19,.12,g)}};
const hairCap=c=>(x,y,z)=>{const front=z<-.12,lim=front?c:-.34-.2*Math.max(0,z);return y>lim?1.085:.9};
const faceM=c=>{const m=sm(c);m.userData.ss=.35;return m};
function headOf(o){const sk=faceM(o.skin),h=sm(o.hair),h2=sm(o.hair2||o.hair),dk=sm(0x1c1b2c),gold=sm(0xffc23c),ja=o.jaw??.37;
 return bakePart(g=>{const q=new THREE.Mesh(headG(ja),sk);g.add(q);seg(P3(0,-.075,-.012),P3(0,.03,-.008),.049,.044,sk,g);
  // nose and ears
  {const n=new THREE.Mesh(new THREE.ConeGeometry(.011,.032,4).rotateY(Math.PI/4).scale(1,1,1.15),sk);n.position.set(0,.073,-.103);n.rotation.x=-.2;n.userData.noInk=true;g.add(n)}for(const s of[-1,1]){ell(.011,.025,.017,sk,s*.089,.088,.002,g,0,0,s*-.12)}
  {const c=new THREE.Mesh(headG(ja,1,hairCap(o.line??.5)),h);g.add(c)}HAIR[o.style](g,h,h2);
  if(o.headset){torus(.108,.0068,dk,0,.118,.006,g,0,0,Math.PI);for(const s of[-1,1]){cz(.031,.031,.026,dk,0,0,g,0,16).rotation.y=Math.PI/2;g.children[g.children.length-1].position.set(s*.104,.1,.006);const r=cz(.019,.019,.006,gold,0,0,g,0,14);r.rotation.y=Math.PI/2;r.position.set(s*.12,.1,.006)}seg(P3(.108,.082,.01),P3(.083,.035,.088),.0042,.0042,dk,g);seg(P3(.083,.035,.088),P3(.042,.028,.118),.0042,.0042,dk,g);ell(.012,.009,.009,dk,.036,.028,-.12,g)}
  if(o.glasses){for(const s of[-1,1]){torus(.0235,.0024,gold,s*.036,.092,-.108,g,0,s*-.16).userData.noInk=true;const t=seg(P3(s*.059,.096,.1),P3(s*.092,.098,.01),.0022,.0022,gold,g);t.userData.noInk=true}seg(P3(-.013,.094,.11),P3(.013,.094,.11),.0024,.0024,gold,g).userData.noInk=true}
  if(o.monocle){torus(.0225,.0026,gold,.036,.092,-.108,g,0,-.16).userData.noInk=true;strand([[.05,.074,-.1],[.066,.03,-.088],[.064,-.05,-.08]],.0026,gold,g,{f:1}).userData.noInk=true}
  if(o.earrings)for(const s of[-1,1])ell(.008,.011,.008,gold,s*.092,.056,-.002,g);
  if(o.beard){const b=(x,y,z,r,q=.9)=>ell(r,r*q,r*.8,h,x,y,z,g);for(const s of[-1,1]){b(s*.07,.05,-.034,.026,1.3);b(s*.055,.016,-.055,.029);b(s*.027,-.012,-.071,.03)}b(0,-.024,-.074,.032)}
  if(o.beret){const b=sm(o.beret);loft([[.165,.101,.108],[.19,.115,.121,.004],[.222,.118,.122,.012],[.246,.088,.092,.016],[.252,.04,.045,.018]],b,g);loft([[.158,.1,.107,-.001],[.18,.103,.11,0]],sm(o.beret2||o.beret),g);cz(.019,.019,.008,sm(0x2fc4b2),.111,.196,g,0,16)}
  if(o.cap){const b=sm(o.cap);loft([[.165,.1,.108],[.21,.104,.112],[.24,.08,.088],[.25,.03,.035]],b,g);const v=new THREE.Mesh(new THREE.CylinderGeometry(.088,.088,.01,20,1,false,Math.PI*.62,Math.PI*.76),b);v.position.set(0,.171,-.05);v.scale.z=1.25;v.rotation.x=.12;g.add(v)}
  // a ship's captain: white top, dark band, shiny peak
  if(o.captain){const w=sm(0xf3efe8),n=sm(0x1e2856);loft([[.168,.101,.11],[.204,.104,.113]],n,g);loft([[.2,.106,.115],[.236,.136,.142,.004],[.25,.13,.136,.004],[.262,.07,.075,.004]],w,g);const v=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.01,20,1,false,Math.PI*.62,Math.PI*.76),dk);v.position.set(0,.174,-.05);v.scale.z=1.2;v.rotation.x=.2;g.add(v);ell(.017,.017,.008,gold,0,.2,-.114,g);strand([[-.09,.181,-.062],[0,.18,-.122],[.09,.181,-.062]],.006,gold,g,{c:1,f:.6})}
  // square glasses with a thick black frame
  if(o.specs){for(const s of[-1,1]){for(const[w,h,x,y]of[[.05,.0045,0,.0185],[.05,.0045,0,-.0165],[.0045,.039,.0245,.001],[.0045,.039,-.0245,.001]]){const q=bm(w,h,.006,dk,s*.036+x,.092+y,-.1115+Math.abs(s*.036+x)*.05,g,0,s*-.16);q.userData.noInk=true}seg(P3(s*.06,.1,.105),P3(s*.092,.1,.01),.003,.003,dk,g).userData.noInk=true}bm(.018,.0045,.006,dk,0,.1,-.113,g).userData.noInk=true}
  // a hood, with the face looking out of it
  if(o.hood){const b=sm(o.hood);loft([[-.045,.1,.092,.02],[.02,.114,.11,.016],[.1,.123,.122,.012],[.17,.118,.122,.01],[.222,.088,.1,.012],[.25,.03,.04,.02]],b,g,{gap:y=>y>.2?.25:.78-Math.max(0,y-.1)*1.6,th:.014,n:26});for(const s of[-1,1])strand([[0,.242,-.07],[s*.072,.19,-.1],[s*.099,.1,-.082],[s*.086,.01,-.07]],.013,b,g,{c:1,f:.9,n:10})}},.0052)}

/* ---------- bodies ---------- */
const TRUNK=[[-.1,.128,.1,.004],[-.02,.136,.1,.004],[.06,.127,.091],[.14,.12,.086],[.24,.134,.094],[.33,.152,.1],[.4,.148,.088],[.44,.1,.07],[.468,.058,.054]];
const wider=(d,y0,y1,f=q=>q)=>TRUNK.filter(q=>q[0]>=y0&&q[0]<=y1).map(f).map(([y,x,z,s=0])=>[y,x+d,z+d,s]);
function trunkOf(o){const c=sm(o.coat),c2=sm(o.coat2),sh=sm(o.shirt),tr=sm(o.trouser),sk=faceM(o.skin),dk=sm(0x1c1b2c),gold=sm(0xffc23c);
 return bakePart(g=>{loft([[-.13,.1,.088,.004],[-.06,.135,.103,.004],[.03,.131,.096]],tr,g);if(o.kit!=='knit')loft(wider(0,-.02,.5),sh,g);seg(P3(0,.44,-.004),P3(0,.53,-.006),.05,.045,sk,g);
  for(const s of[-1,1])ell(.052,.054,.06,o.kit==='shirt'?sh:c,s*.14,.402,0,g).userData.noInk=true;
  const hem=o.hem??-.12,top=.452,flare=o.flare??.02,coat=(gp,d=.014)=>{const r=[[hem,.136+d+flare,.1+d+flare,.006]];if(hem<-.14)r.push([-.1,.13+d+flare*.5,.1+d+flare*.5,.005]);r.push(...wider(d,-.05,.41),[.44,.108+d*.6,.077+d*.6,.002],[top+.012,.068,.062,.004]);loft(r,c,g,{gap:gp,th:.014,n:24})};
  const lapel=(w,m,y0,y1,x0,x1,z=-.112)=>{for(const s of[-1,1]){const a=new THREE.Shape(),e=y=>x0+(x1-x0)*(y-y0)/(y1-y0);a.moveTo(s*(e(y0)-x0),y0);a.lineTo(s*(e(y1)-x0),y1);a.lineTo(s*(e(y1)-x0+w*.75),y1-.006);a.lineTo(s*(e(y1-.075)-x0+w*1.15),y1-.075);a.lineTo(s*(e(y1-.088)-x0+w*.72),y1-.088);a.lineTo(s*(e(y1-.105)-x0+w*1.1),y1-.1);a.closePath();const q=new THREE.Mesh(new THREE.ExtrudeGeometry(a,{depth:.007,bevelEnabled:false}),m);q.position.set(s*x0,0,z);q.rotation.set(-.035,-s*.34,0);g.add(q)}};
  if(o.kit==='coat'){coat(y=>y>.3?.42:.3+Math.max(0,-y)*.5);lapel(.045,c2,.24,.455,.05,.056,-.116);for(const s of[-1,1]){bm(.07,.085,.012,c2,s*.105,-.02,-.118,g,0,s*-.5);bm(.012,.02,.01,gold,s*.055,.2,-.122,g);bm(.012,.02,.01,gold,s*.055,.11,-.116,g)}loft([[.435,.096,.084,.008],[.475,.088,.078,.012],[.49,.07,.066,.01]],c2,g,{gap:.75,th:.012})}
  if(o.kit==='suit'){coat(y=>y<.2?.02:.02+(y-.2)*1.9);lapel(.043,c2,.19,.458,.004,.058,-.121);for(const[s,y]of[[1,.16],[-1,.16],[1,.1],[-1,.1]])ell(.008,.008,.005,gold,s*.034,y,-.113,g);if(o.bow){for(const s of[-1,1]){const q=bm(.032,.03,.014,dk,s*.022,.438,-.082,g,0,0,s*.14);q.userData.noInk=true}ell(.01,.011,.01,dk,0,.438,-.088,g)}bm(.045,.02,.01,sh,-.085,.32,-.1,g,0,.4)}
  if(o.kit==='uniform'){coat(.03,.011);seg(P3(-.1,.02,.045),P3(.1,.02,.045),.05,.05,dk,g);loft([[.0,.15,.115,.004],[.035,.149,.114,.003]],dk,g);bm(.045,.036,.012,gold,0,.018,-.114,g);for(const s of[-1,1]){bm(.058,.06,.01,c2,s*.07,.3,-.113,g,-.05,s*-.25);bm(.07,.014,.055,sm(0x2fc4b2),s*.15,.452,0,g,0,0,s*-.34)}bm(.03,.15,.012,dk,0,.36,-.106,g,-.14);ell(.014,.011,.01,dk,0,.44,-.082,g);bm(.05,.016,.008,gold,-.07,.348,-.114,g,0,.25);for(const s of[-1,1])bm(.045,.05,.01,c,s*.035,.452,-.072,g,-.5,0,s*.5)}
  if(o.kit==='tac'){coat(.03,.01);loft(wider(.03,.1,.34),sm(o.vest||0x2b3050),g);for(const s of[-1,1])strand([[s*.088,.3,-.13],[s*.088,.4,-.112],[s*.085,.452,-.055],[s*.085,.462,0],[s*.085,.452,.055],[s*.088,.4,.112],[s*.088,.3,.13]],.021,sm(o.vest||0x2b3050),g,{c:1,h:.2,n:12,f:.45});for(const x of[-.08,0,.08])bm(.066,.1,.04,dk,x,.17,-.135,g);loft([[.0,.152,.117,.004],[.04,.15,.115,.003]],dk,g);bm(.06,.022,.012,sm(0x2f8f97),.07,.31,-.136,g);loft([[.435,.096,.084,.008],[.48,.085,.075,.01]],c2,g,{gap:.5,th:.012})}
  if(o.kit==='knit'){loft([[-.1,.15,.116,.004],[-.07,.153,.12,.004],...wider(.02,-.05,.41),[.44,.11,.078]],c,g);loft([[-.12,.147,.113,.004],[-.075,.149,.115,.004]],c2,g);loft([[.43,.082,.072],[.475,.068,.064],[.49,.06,.058]],c2,g)}
  if(o.gown){const q=[[-.865,.27,.25,.01],[-.6,.215,.2,.01],[-.3,.172,.14,.008],[-.1,.143,.11,.004],[.0,.14,.104,.002]];loft(q,c,g,{n:28});loft([[-.875,.276,.256,.01],[-.84,.272,.252,.01]],gold,g,{n:28});loft([[.02,.143,.107,.002],[.05,.142,.105,.002]],gold,g)}
  if(o.epa)for(const s of[-1,1]){bm(.088,.016,.062,gold,s*.155,.455,0,g,0,0,s*-.36);for(let i=0;i<5;i++)seg(P3(s*.196,.436,-.026+i*.013),P3(s*.204,.404,-.028+i*.014),.0055,.005,gold,g).userData.noInk=true;for(let i=0;i<3;i++)bm(.05,.012,.008,[gold,sm(0xc8503a),sm(0x8fd0e0)][i],-.075,.33-i*.017,-.118,g,-.05,.25)}
  if(o.scarf){const q=sm(o.scarf);torus(.072,.026,q,0,.462,-.004,g,Math.PI/2);strand([[.02,.462,-.088],[.03,.4,-.138],[.026,.25,-.15]],.022,q,g,{f:.3,c:1})}},.006)}
const armOf=(o,s)=>{const c=sm(o.kit==='shirt'?o.shirt:o.coat),c2=sm(o.coat2),sk=faceM(o.glove||o.skin),hand=(g,pt)=>{ell(.017,.041,.031,sk,-s*.002,-.272,-.002,g);for(let i=0;i<4;i++){const z=-.022+i*.0142,l=[.066,.074,.069,.055][i],r=[.0082,.0085,.0082,.0072][i],cu=pt?(i?1.9:.06):.34+i*.08,x0=-s*.002,y0=-.3;const a=P3(x0,y0,-z),b=P3(x0-s*Math.sin(cu*.5)*l*.55,y0-Math.cos(cu*.5)*l*.55,-z);seg(a,b,r,r*.95,sk,g);seg(b,P3(b.x-s*Math.sin(cu*1.3)*l*.5,b.y-Math.cos(cu*1.3)*l*.5,-z),r*.95,r*.8,sk,g)}seg(P3(-s*.004,-.252,.026),P3(-s*.014,-.288,.046),.0105,.009,sk,g);seg(P3(-s*.014,-.288,.046),P3(-s*.02,-.318,.04),.009,.0075,sk,g)};
 const fore=pt=>bakePart(g=>{seg(P3(0,0,0),P3(0,-.215,0),.0435,.034,c,g);loft([[-.243,.034,.036],[-.19,.0405,.0425]],o.kit==='suit'?sm(o.shirt2||0xf3efe8):c2,g,{n:14});if(o.kit==='suit')loft([[-.225,.0375,.0395],[-.17,.0405,.0425]],c,g,{n:14});hand(g,pt)},.0048);
 return{up:bakePart(g=>{seg(P3(0,0,0),P3(0,-.25,0),.053,.043,c,g);if(o.kit==='uniform')bm(.012,.05,.05,sm(0x2fc4b2),s*.05,-.08,0,g)},.0055),fore:fore(0),point:fore(1)}};
const legsOf=o=>{const t=sm(o.trouser),b=sm(o.boot||0x1d1b2b);return{thigh:bakePart(g=>{seg(P3(0,-.02,0),P3(0,-LEG+.02,0),.083,.058,t,g)},.0058),shin:bakePart(g=>{seg(P3(0,0,0),P3(0,-LEG+.07,0),.058,.046,t,g);if(o.boots){seg(P3(0,-LEG+.24,0),P3(0,-LEG+.06,0),.06,.056,b,g);loft([[-LEG+.19,.064,.066],[-LEG+.225,.065,.067]],b,g,{n:14})}ext([[-.072,-LEG],[.15,-LEG],[.155,-LEG+.03],[.125,-LEG+.055],[.05,-LEG+.095],[-.066,-LEG+.095]],.084,b,g,.012)},.0058)}};

/* ---------- who they are ---------- */
// eye: colour of the iris, lash: thickness of the upper lid line, brow: thickness and colour, old: lines in the face
const LOOK={
 wren:{kit:'coat',coat:0x2f4f9c,coat2:0x263f80,shirt:0xe2b04c,skin:0xf0c4a0,hair:0x2f8f97,hair2:0x37a0a6,trouser:0x262b46,style:'bob',headset:1,eye:'#c8542a',lash:1,hem:-.3,flare:.035,boots:1,boot:0x6a4636,scarf:0xd8763a},
 juno:{kit:'knit',coat:0x3a6cd0,coat2:0x2f58b0,shirt:0xf0dcae,skin:0xb98058,hair:0x2f1f2c,hair2:0x402a3a,trouser:0x4a3a4c,style:'curls',glasses:1,eye:'#a8502a',lash:1,boots:1,boot:0xd0a03a},
 sable:{kit:'suit',coat:0xe3ddd0,coat2:0x24202f,shirt:0x1b1926,shirt2:0xf3efe8,skin:0xb07a56,hair:0xe6e0d2,hair2:0xd2cabb,trouser:0xd2caba,style:'swept',monocle:1,bow:1,eye:'#7a6a3a',lash:.8,brow:'#e6e0d2',old:1,line:.62,hem:-.17},
 bell:{kit:'uniform',coat:0x34508c,coat2:0x2a4174,shirt:0xe9e4da,skin:0xcf9670,hair:0x1d1822,trouser:0x22283f,style:'tidy',beret:0x3a5a9c,beret2:0x2a4174,beard:1,eye:'#4a3426',lash:.5,old:1,jaw:.26,boots:1},
 kestrel:{kit:'tac',coat:0x2c3c66,coat2:0x25335a,shirt:0x2f8f97,skin:0xcf9672,hair:0x3a2622,hair2:0x4a322c,trouser:0x2a2e48,style:'short',eye:'#4a7a6a',lash:.7,vest:0x232840,glove:0x2b2f45,boots:1},
 staffA:{kit:'knit',coat:0x8a4a5a,coat2:0x743c4c,shirt:0xf0dcae,skin:0x8a5a40,hair:0x1d1822,trouser:0x2a3050,style:'bun',eye:'#4a3426',lash:1},
 staffB:{kit:'suit',coat:0x4a5674,coat2:0x3c4762,shirt:0xe9e4da,skin:0xe6b894,hair:0x8a5636,trouser:0x2b3050,style:'tidy',line:.55,eye:'#4a6a8a',lash:.5},
 marr:{kit:'coat',coat:0x27346b,coat2:0x1e2856,shirt:0xf3efe8,skin:0xdfa078,hair:0x7a3b2e,hair2:0x8f4a38,trouser:0x23243a,style:'tidy',captain:1,beard:1,eye:'#4a7a4a',lash:.5,old:1,jaw:.24,hem:-.2,boots:1,boot:0x2a2030},
 reyne:{kit:'suit',coat:0x1f6f73,coat2:0x195a5e,shirt:0xf3efe8,shirt2:0x1f6f73,skin:0xa9714f,hair:0xd5d8e4,hair2:0xbfc4d6,trouser:0x195a5e,style:'bob',gown:1,earrings:1,eye:'#5a3a2a',lash:1,brow:'#c4c8d8',old:1,hem:-.06,flare:.01},
 halden:{kit:'suit',coat:0x2b2f4a,coat2:0x1f2240,shirt:0xe9e4d8,shirt2:0xe9e4d8,skin:0xd69a76,hair:0x9aa3b8,hair2:0xb4bccc,trouser:0x23253e,style:'short',specs:1,epa:1,eye:'#5a7a8a',lash:.5,brow:'#8a93a8',old:1,jaw:.28,line:.6,hem:-.18},
 rook:{kit:'coat',coat:0x4f6a58,coat2:0x3b5246,shirt:0xe9e2d2,skin:0x8a5a40,hair:0x2a2030,trouser:0x2e3350,style:'tidy',hood:0x4f6a58,beard:1,scarf:0xc9d1e4,eye:'#6a4a2a',lash:.6,old:1,jaw:.28,hem:-.34,flare:.03,boots:1,boot:0x4a3a34},
 staffC:{kit:'coat',coat:0x5f7a5a,coat2:0x4c6448,shirt:0xe9e4da,skin:0xc98e66,hair:0x2a2030,trouser:0x2e2a3c,style:'short',eye:'#4a3426',lash:.6,hem:-.22}};

/* ---------- the drawn face ---------- */
function paintFace(g,o,f){const X=x=>(x+.08)*1600,Y=y=>(.18-y)*1600,k=1600,ink='#1d1830',C=c=>'#'+new THREE.Color(c).getHexString(),skin=new THREE.Color(o.skin),shade='#'+skin.clone().lerp(new THREE.Color(0x5a2436),.38).getHexString(),hair=o.brow||C(o.hair);g.clearRect(0,0,256,320);g.lineCap='round';g.lineJoin='round';
  const pen=(c,w,fn)=>{g.strokeStyle=c;g.lineWidth=w*k;g.beginPath();fn();g.stroke()},fill=(c,fn)=>{g.fillStyle=c;g.beginPath();fn();g.fill()};
  // cheeks
  g.globalAlpha=.16;for(const s of[-1,1])fill('#d8424a',()=>g.ellipse(X(s*.05),Y(.064),.016*k,.008*k,0,0,7));g.globalAlpha=1;
  if(o.old)for(const s of[-1,1]){pen(shade,.0013,()=>{g.moveTo(X(s*.022),Y(.068));g.quadraticCurveTo(X(s*.033),Y(.058),X(s*.034),Y(.044))});pen(shade,.0012,()=>{g.moveTo(X(s*.024),Y(.072));g.quadraticCurveTo(X(s*.036),Y(.068),X(s*.05),Y(.073))})}
  // a beard covers the jaw and leaves the mouth free
  if(o.beard)fill(hair,()=>{g.moveTo(X(-.0835),Y(.088));g.quadraticCurveTo(X(-.066),Y(.06),X(-.034),Y(.062));g.quadraticCurveTo(X(-.014),Y(.0655),X(0),Y(.0585));g.quadraticCurveTo(X(.014),Y(.0655),X(.034),Y(.062));g.quadraticCurveTo(X(.066),Y(.06),X(.0835),Y(.088));g.lineTo(X(.08),Y(-.02));g.lineTo(X(-.08),Y(-.02))});
  for(const s of[-1,1]){const ex=s*.036,ey=.092,w=.0198,h=.0212*(1+f.wide*.16),L=Math.max(0,Math.min(1,f.lid)),top=ey+h*(1-L*1.5),bot=ey-h*(.72-.12*f.smile),inX=ex-s*w,outX=ex+s*w*1.02,yi=ey-.0035-L*.005,yo=ey+.003-L*.0085,c1=[ex-s*w*.55,top+.0045*(1-L)],c2=[ex+s*w*.6,top+.0045*(1-L)];
    const lids=()=>{g.moveTo(X(inX),Y(yi));g.bezierCurveTo(X(c1[0]),Y(c1[1]),X(c2[0]),Y(c2[1]),X(outX),Y(yo))};
    if(L<.93){g.save();g.beginPath();lids();g.bezierCurveTo(X(ex+s*w*.62),Y(bot-.001),X(ex-s*w*.5),Y(bot-.001),X(inX),Y(yi));g.closePath();g.fillStyle='#f4f0f2';g.fill();g.clip();
      const gx=ex+f.gx*.0066,gy=ey-.0005+f.gy*.0052;fill(o.eye,()=>g.ellipse(X(gx),Y(gy),.0116*k,.0152*k,0,0,7));g.globalAlpha=.42;fill('#140c1c',()=>g.ellipse(X(gx),Y(gy+.0085),.0116*k,.0092*k,0,0,7));g.globalAlpha=.6;fill('#ffdca8',()=>g.ellipse(X(gx),Y(gy-.0092),.0066*k,.0036*k,0,0,7));g.globalAlpha=1;fill('#120c1a',()=>g.ellipse(X(gx),Y(gy),.0046*k,.0066*k,0,0,7));pen('#2a1828',.0015,()=>g.ellipse(X(gx),Y(gy),.0116*k,.0152*k,0,0,7));
      fill('#fff',()=>g.ellipse(X(gx+.0042),Y(gy+.0062),.0036*k,.0043*k,0,0,7));fill('#fff',()=>g.ellipse(X(gx-.0044),Y(gy-.0062),.0016*k,.002*k,0,0,7));g.globalAlpha=.3;fill('#3a2444',()=>{lids();g.lineTo(X(outX),Y(yo-.005));g.bezierCurveTo(X(c2[0]),Y(c2[1]-.0055),X(c1[0]),Y(c1[1]-.0055),X(inX),Y(yi-.003))});g.globalAlpha=1;g.restore();
      pen(shade,.0013,()=>{g.moveTo(X(ex-s*w*.5),Y(bot+.0012));g.quadraticCurveTo(X(ex+s*w*.3),Y(bot-.0018),X(ex+s*w*.85),Y(yo-.006))})}
    pen(ink,.0026+.0022*o.lash,()=>{lids();if(o.lash>.6)g.lineTo(X(outX+s*.0035),Y(yo+.0035))});if(L<.6)pen(shade,.0012,()=>{g.moveTo(X(ex-s*w*.6),Y(ey+h+.0055));g.quadraticCurveTo(X(ex+s*w*.3),Y(ey+h+.009),X(ex+s*w),Y(ey+h*.55+.0035))});
    // brow: lifted by surprise, pulled in and down by anger, up in the middle by worry
    const by=ey+.0335+f.brow*.007-(f.lid>.5?.001:0),tl=f.frown*.0085;pen(hair,o.lash>.8?.0042:.0058,()=>{g.moveTo(X(ex-s*.0155),Y(by-tl-.0005));g.quadraticCurveTo(X(ex+s*.003),Y(by+.0045-tl*.25),X(ex+s*.0195),Y(by-.001+tl*.35))})}
  // nose
  pen(shade,.0016,()=>{g.moveTo(X(.0065),Y(.064));g.quadraticCurveTo(X(.001),Y(.0592),X(-.006),Y(.0628))});
  // mouth
  const my=.0385,mw=.0165+f.mw*.0065-f.open*.002,mo=f.open*.0185,cu=f.smile*.0062;
  if(mo<.0022){pen(o.beard?'#a85a56':'#5a2430',o.beard?.0044:.0022,()=>{g.moveTo(X(-mw),Y(my+cu));g.quadraticCurveTo(X(0),Y(my-cu*1.1),X(mw),Y(my+cu))});if(!o.beard)pen(shade,.0014,()=>{g.moveTo(X(-.006),Y(my-.0095));g.quadraticCurveTo(X(0),Y(my-.0115),X(.006),Y(my-.0095))})}
  else{g.save();g.beginPath();g.moveTo(X(-mw),Y(my+cu*.7));g.quadraticCurveTo(X(0),Y(my+.003-cu*.2),X(mw),Y(my+cu*.7));g.bezierCurveTo(X(mw*.85),Y(my-mo*1.25),X(-mw*.85),Y(my-mo*1.25),X(-mw),Y(my+cu*.7));g.closePath();g.fillStyle='#571a28';g.fill();g.clip();if(mo>.005){fill('#f2ecec',()=>g.rect(X(-mw),Y(my+.0045),mw*2*k,.0062*k));fill('#c4505e',()=>g.ellipse(X(0),Y(my-mo*.95),mw*.62*k,mo*.4*k,0,0,7))}g.restore();
   pen(o.beard?'#a85a56':'#4a1a28',o.beard?.0032:.0018,()=>{g.moveTo(X(-mw),Y(my+cu*.7));g.quadraticCurveTo(X(0),Y(my+.003-cu*.2),X(mw),Y(my+cu*.7));g.bezierCurveTo(X(mw*.85),Y(my-mo*1.25),X(-mw*.85),Y(my-mo*1.25),X(-mw),Y(my+cu*.7))})}
  if(f.dirt){g.globalAlpha=.34*f.dirt;for(const[x,y,a,b,r]of[[.05,.06,.02,.008,.5],[-.03,.145,.022,.007,-.3],[-.058,.05,.013,.018,.2],[.02,.012,.02,.007,.1]])fill('#4a3c44',()=>g.ellipse(X(x),Y(y),a*k,b*k,r,0,7));g.globalAlpha=1}}

/* ---------- gestures ---------- */
// each arm: forward, out to the side, turned inwards, elbow. t: seconds into it, e: how loud they are speaking
const GEST={
 idle:t=>({r:[.06+Math.sin(t*.9)*.02,.1,.12,.24],l:[.04+Math.sin(t*.9+1)*.02,.1,.12,.22]}),
 talk:(t,e)=>({r:[.42+Math.sin(t*2.3)*.1+e*.12,.16+Math.sin(t*1.3)*.06,.18+Math.sin(t*1.9)*.16,1.28+Math.sin(t*2.9)*.16-e*.2],l:[.08,.1,.15,.3],head:[e*.05,Math.sin(t*1.1)*.05]}),
 both:(t,e)=>({r:[.42+e*.1,.3,-.25+Math.sin(t*2)*.1,1.32-e*.12],l:[.42+e*.1,.3,-.25+Math.sin(t*2+.6)*.1,1.32-e*.12],head:[e*.05,0]}),
 shrug:t=>{const k=Math.min(1,t*4)*(t>1.3?Math.max(0,1-(t-1.3)*2.5):1);return{r:[.06+.3*k,.1+.38*k,.12-.9*k,.24+1.4*k],l:[.06+.3*k,.1+.38*k,.12-.9*k,.22+1.4*k],lift:.03*k,head:[-.03*k,.13*k]}},
 point:()=>({r:[1.5,.02,0,.07],l:[.04,.1,.12,.22],pt:1}),
 hips:()=>({r:[-.34,.62,.55,1.5],l:[-.34,.62,.55,1.5]}),
 cross:t=>({r:[.62,-.02,1.08,1.62],l:[.52,.0,1.12,1.5],sp:[-.02,0]}),
 ear:()=>({r:[.78,.42,.55,2.26],l:[.04,.1,.12,.22],head:[.05,-.05]}),
 wave:t=>({r:[2.5,.45,-.3,.5+Math.sin(t*9)*.34],l:[.04,.1,.12,.22],head:[-.05,.04]}),
 cover:()=>({r:[2.25,.3,.95,2.0],l:[2.25,.3,.95,2.0],head:[.5,0],sp:[.45,0]}),
 wheel:t=>({r:[.98+Math.sin(t*.8)*.06,.04,.2,.42],l:[.98-Math.sin(t*.8)*.06,.04,.2,.42]}),
 hug:()=>({r:[.5,-.02,1.1,1.9],l:[.5,-.02,1.1,1.8],sp:[.1,0]}),
 knees:()=>({r:[.5,.06,.12,.5],l:[.5,.06,.12,.5],sp:[.12,0]}),
 chin:()=>({r:[.72,.02,.7,2.08],l:[.5,-.02,1.1,1.62],head:[.06,.05]}),
 book:()=>({r:[.5,.02,.5,1.5],l:[.5,.02,.5,1.5],head:[.32,0]}),
 run:()=>({r:[.1,.12,.25,1.45],l:[.1,.12,.25,1.45]}),
 pull:t=>({r:[.9+Math.sin(t*5)*.05,.05,.15,.5],l:[.9+Math.sin(t*5)*.05,.05,.15,.5],sp:[.55,0]}),
 mouth:()=>({r:[.95,.05,.75,2.15],l:[.95,.05,.75,2.15],head:[.02,0]}),
 tap:t=>({r:[.55,.02,.5,1.35+(Math.sin(Math.min(5.5,t%6.2)*6.28)>.6?.16:0)],l:[.04,.1,.12,.22]}),
 back:()=>({r:[-.62,.16,1.15,1.0],l:[-.55,.16,1.15,.95],sp:[-.03,0]}),
 phone:t=>({r:[1.0,.3,.62,2.32],l:[.08,.12,.2,.4+Math.sin(t*1.1)*.05],head:[.03,-.08]}),
 cuffs:()=>({r:[.34,-.05,.62,.62],l:[.34,-.05,.62,.62],sp:[.06,0],head:[.05,0]}),
 give:()=>({r:[1.02,.02,.12,.34],l:[.06,.1,.12,.25],sp:[.05,0]}),
 rifle:()=>({r:[1.12,.12,.35,1.5],l:[1.35,-.05,.42,.62],sp:[.1,-.12],head:[.08,-.1]}),
 lie:()=>({r:[.2,.7,0,.5],l:[.35,.5,.3,.8],head:[-.1,.2]})};
const MOODS={calm:{},smile:{smile:.9,brow:.15},grin:{smile:1,brow:.5,lid:.12},worry:{frown:-.9,brow:.55,smile:-.35},stern:{frown:.9,brow:-.45,smile:-.2,lid:.1},shock:{wide:1,brow:1.3,frown:-.5,smile:-.2,jaw:.28},sad:{frown:-1,brow:.1,smile:-.75,lid:.3},tired:{lid:.34,brow:-.1,smile:-.1},wry:{smile:.6,lid:.24,brow:.3,frown:.2},hurt:{frown:-.5,lid:.62,smile:-.6,brow:-.1}};

/* ---------- an actor ---------- */
const ACTP={},ACTL=[];
function actorParts(id){if(ACTP[id])return ACTP[id];const o=LOOK[id];return ACTP[id]={o,head:headOf(o),trunk:trunkOf(o),arm:{1:armOf(o,1),'-1':armOf(o,-1)},leg:legsOf(o),face:faceG(o.jaw??.37)}}
class Actor{
 constructor(id,o={}){const Q=actorParts(id),L=this.o=Q.o;Object.assign(this,{id,voice:o.voice||id,name:o.name||id,pos:new V3(),yaw:0,ty:0,spd:0,ph:rnd(0,6),way:null,vmax:1.5,mode:'stand',seat:.45,gest:'idle',gt:rnd(0,9),look:null,lk:new V3(),hy:0,hp:0,gx:0,gy:0,bl:rnd(1,4),bt:0,mood:{},cur:{lid:0,brow:0,frown:0,smile:0,wide:0,jaw:0},J:{r:[0,.1,.1,.2],l:[0,.1,.1,.2],head:[0,0],sp:[0,0],lift:0},key:'',dirt:0,lean:0,c:0,crouch:0});
  const root=this.root=new THREE.Group(),mat=this.mat=toonLit({vertexColors:true,defines:{RIM:2}});mat.emissive.setHex(FOE_EM);root.rotation.order='YXZ';(o.on||scene).add(root);
  const part=(G,par)=>{const g=new THREE.Group(),q=new THREE.Mesh(G[0],mat);q.castShadow=q.receiveShadow=true;g.add(q,new THREE.Mesh(G[1],inkMat));par.add(g);return g};
  this.hips=new THREE.Group();root.add(this.hips);this.up=part(Q.trunk,this.hips);this.neck=new THREE.Group();this.neck.position.y=.5;this.up.add(this.neck);this.neck.rotation.order='YXZ';this.head=part(Q.head,this.neck);this.head.position.y=.02;
  this.arms=[1,-1].map(s=>{const A0=Q.arm[s],sh=new THREE.Group();sh.rotation.order='XZY';sh.position.set(s*.158,.402,0);this.up.add(sh);part(A0.up,sh);const el=new THREE.Group();el.position.y=-.25;sh.add(el);const a=part(A0.fore,el),b=part(A0.point,el);b.visible=false;return{s,sh,el,a,b}});
  this.legs=[-1,1].map(sd=>{const th=part(Q.leg.thigh,this.hips);th.position.x=sd*.078;const q=part(Q.leg.shin,th);q.position.y=-LEG;return{th,sh:q,sd}});
  const c=document.createElement('canvas');c.width=256;c.height=320;this.cv=c.getContext('2d');const t=this.tex=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;
  this.fm=toonLit({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,defines:{RIM:2}});this.fm.emissive.setHex(0x0a0a10);const fq=new THREE.Mesh(Q.face,this.fm);fq.receiveShadow=true;fq.userData.noInk=true;fq.renderOrder=1;this.head.add(fq);
  this.shadow=shadowBlob(0,.012,0,.62,.62);root.add(this.shadow);root.visible=false;ACTL.push(this);this.face()}
 put(x,y,z,yaw=0){this.pos.set(x,y,z);this.yaw=this.ty=yaw;this.way=null;this.spd=0;this.root.visible=true;this.root.scale.setScalar(1);this.step(0);return this}
 hide(){this.root.visible=false;this.way=null;return this}
 set(o){for(const k in o)if(k==='gest')this.gesture(o[k]);else if(k==='mood')this.mood=MOODS[o[k]]||{};else this[k]=o[k];return this}
 gesture(g){if(this.gest!==g){this.gest=g;this.gt=0}return this}
 // walk along points [x,z] or [x,y,z]; what it returns can be waited for
 go(pts,v=1.5,end){this.way=pts.map(p=>p.length>2?new V3(...p):new V3(p[0],NaN,p[1]));this.vmax=v;this.endYaw=end;const me=this;return{until:()=>!me.way,ff(){const w=me.way;if(!w)return;const q=w[w.length-1];me.pos.set(q.x,isNaN(q.y)?me.pos.y:q.y,q.z);if(end!=null)me.yaw=me.ty=end;me.way=null;me.spd=0;me.step(0)}}}
 // where the eyes are, in the world
 eyes(v=new V3()){this.head.updateWorldMatrix(true,false);return v.set(0,.095,-.1).applyMatrix4(this.head.matrixWorld)}
 face(){const c=this.cur,sp=VOICE.who===this.voice&&this.root.visible,q=v=>Math.round(v*12)/12,f={lid:q(Math.max(c.lid,this.bk||0)),brow:q(c.brow),frown:q(c.frown),smile:q(c.smile),wide:q(c.wide),gx:q(this.gx),gy:q(this.gy),open:q(sp?VOICE.open:c.jaw),mw:q(sp?VOICE.wide:0),dirt:this.dirt},k=Object.values(f).join();if(k===this.key)return;this.key=k;paintFace(this.cv,this.o,f);this.tex.needsUpdate=true}
 step(dt){if(!this.root.visible)return;const e=Math.min(1,dt*8),J0=this.J,sp=VOICE.who===this.voice?VOICE.open:0;this.gt+=dt;this.talkE=(this.talkE||0)+(sp-(this.talkE||0))*Math.min(1,dt*7);
  // walking
  let want=0;if(this.way&&this.way.length){const q=this.way[0],dx=q.x-this.pos.x,dz=q.z-this.pos.z,d=Math.hypot(dx,dz);want=this.vmax;if(d<Math.max(.06,this.spd*dt)){if(!isNaN(q.y))this.pos.y=q.y;this.pos.x=q.x;this.pos.z=q.z;this.way.shift();if(!this.way.length){this.way=null;if(this.endYaw!=null)this.ty=this.endYaw}}else{this.ty=Math.atan2(-dx,-dz);const s=Math.min(d,Math.max(.3,this.spd)*dt);this.pos.x+=dx/d*s;this.pos.z+=dz/d*s;if(!isNaN(q.y))this.pos.y+=(q.y-this.pos.y)*Math.min(1,s/d)}}
  this.spd+=(want-this.spd)*Math.min(1,dt*7);this.ph+=this.spd*dt*(this.spd>3?2.5:3.5);this.yaw+=angD(this.ty,this.yaw)*Math.min(1,dt*(this.spd>.3?8:4.5));
  const R0=this.root;R0.position.copy(this.pos);R0.rotation.y=this.yaw;
  const sit=this.mode==='sit',gr=this.mode==='ground',ly=this.mode==='lie',kn=this.mode==='kneel',mv=Math.min(1,this.spd/3.4),br=Math.sin(clock*1.5+this.ph*.01+this.bl)*.5;
  this.c+=(this.crouch-this.c)*e;const H=sit?this.seat+.085:gr?.13:ly?.14:kn?.5:.9-.34*this.c,S0=dt?Math.min(1,dt*9):1;this.hh=this.hh==null||!dt?H:this.hh+(H-this.hh)*S0;this.hips.position.y=this.hh+Math.abs(Math.sin(this.ph))*.035*mv-(sit||gr||ly||kn?0:.004);R0.rotation.x=0;
  for(const L of this.legs){let tx,sx,tz=L.sd*.045;if(sit){tx=1.46;sx=-1.5;tz=L.sd*.1}else if(gr){tx=L.sd>0?1.5:1.95;sx=L.sd>0?-.18:-1.15;tz=L.sd*.16}else if(ly){tx=L.sd>0?.1:.35;sx=L.sd>0?-.1:-.7;tz=L.sd*.12}else if(kn){tx=L.sd>0?1.5:.1;sx=L.sd>0?-1.55:-1.62}
    else{const a=this.ph+(L.sd>0?Math.PI:0),f=Math.sin(a)*(.2+.16*mv)*Math.min(1,this.spd*1.2)+(1-Math.min(1,this.spd*1.2))*L.sd*-.035,lift=Math.max(0,Math.cos(a))*(.07+.1*mv)*Math.min(1,this.spd*1.2),dy=this.hips.position.y-lift,D=Math.min(LEG*2-.003,Math.hypot(f,dy)),th=Math.atan2(f,dy),k=Math.acos(Math.min(1,D/(2*LEG)));tx=th+k;sx=-2*k}
    const q=sit||gr||ly||kn||!dt?S0:1;L.th.rotation.x+=(tx-L.th.rotation.x)*q;L.sh.rotation.x+=(sx-L.sh.rotation.x)*q;L.th.rotation.z=tz}
  // arms and back follow the gesture; walking swings them
  const gname=this.spd>2.6&&this.gest==='idle'?'run':this.gest,G=(GEST[gname]||GEST.idle)(this.gt,this.talkE);for(const a of this.arms){const k=a.s>0?'r':'l',t=G[k],j=J0[k],sw=Math.sin(this.ph+(a.s>0?0:Math.PI))*(.22+.5*mv)*Math.min(1,this.spd)*(gname==='idle'||gname==='run'?1:.25);for(let i=0;i<4;i++)j[i]+=(t[i]-j[i])*(dt?e:1);a.sh.rotation.set(j[0]+sw,j[2]*a.s,(j[1]+br*.006)*a.s);a.el.rotation.x=j[3]+Math.abs(sw)*.3;a.sh.position.y=.402+J0.lift;a.b.visible=a.s>0&&!!G.pt;a.a.visible=!a.b.visible}
  for(const k of['head','sp']){const t=G[k]||[0,0];for(let i=0;i<2;i++)J0[k][i]+=(t[i]-J0[k][i])*(dt?e:1)}J0.lift+=((G.lift||0)-J0.lift)*(dt?e:1);
  this.up.rotation.x=-(J0.sp[0]+(.03+.17*mv)*Math.min(1,this.spd)+this.lean+this.c*.25+(gr?-.28:ly?-1.25:0))+br*.006;this.up.rotation.y=Math.sin(this.ph)*.07*Math.min(1,this.spd)+J0.sp[1];this.up.scale.set(1,1+br*.0025,1+br*.008);
  // eyes first, then the head, and if it is far round the body too
  let hy=Math.sin(this.gt*.37+this.bl)*.07,hp=0,gx=0,gy=0;const T0=typeof this.look==='function'?this.look():this.look==='you'?this.lk.copy(cam.position):this.look instanceof Actor?this.look.eyes(this.lk):Array.isArray(this.look)?this.lk.set(MS.L.ox+this.look[0],this.look[1],this.look[2]):this.look;if(T0){this.up.updateWorldMatrix(true,false);const v=_lkv.copy(T0);this.up.worldToLocal(v);v.y-=.6;const a=Math.atan2(-v.x,-v.z),p=Math.atan2(v.y,Math.hypot(v.x,v.z));hy=Math.max(-1.15,Math.min(1.15,a));hp=Math.max(-.6,Math.min(.55,p));gx=-(a-this.hy)*1.6;gy=(p-this.hp)*1.6;if(Math.abs(a)>.95&&this.turn!==false&&!this.way&&this.mode==='stand')this.ty=this.yaw+Math.max(-1.4,Math.min(1.4,a*.8))}
  else{this.sc=(this.sc||0)-dt;if(this.sc<0){this.sc=rnd(.8,2.6);this.sg=[rnd(-.5,.5),rnd(-.2,.25)]}gx=this.sg?this.sg[0]:0;gy=this.sg?this.sg[1]:0}
  const he=dt?Math.min(1,dt*5.5):1;this.hy+=(hy-this.hy)*he;this.hp+=(hp-this.hp)*he;const lim=v=>Math.max(-1,Math.min(1,v));this.gx+=(lim(gx)-this.gx)*(dt?Math.min(1,dt*22):1);this.gy+=(lim(gy)-this.gy)*(dt?Math.min(1,dt*22):1);
  this.neck.rotation.set(this.hp-J0.head[0]-this.talkE*.05+Math.sin(clock*3.1+this.bl)*this.talkE*.05,this.hy,J0.head[1]+Math.sin(clock*1.7)*this.talkE*.05);
  // blinking
  this.bl-=dt;if(this.bl<0){this.bl=Math.random()<.18?.22:rnd(1.8,5);this.bt=.16}this.bt=Math.max(0,this.bt-dt);this.bk=this.bt>0?Math.sin(Math.min(1,(.16-this.bt)/.16)*3.1416)*1.15:0;
  for(const k in this.cur)this.cur[k]+=((this.mood[k]||0)-this.cur[k])*(dt?Math.min(1,dt*7):1);
  this.shadow.visible=this.mode!=='sit'||!this.noSh;if(!dt||R0.getWorldPosition(_lkv).distanceToSquared(cam.position)<400)this.face()}
}
const _lkv=new V3();
const stepActors=dt=>{for(const a of ACTL){a.step(dt);if(a.root.visible&&a.way&&a.spd>.5&&(a.sd=(a.sd||0)-a.spd*dt)<0){a.sd=.74;at(a.root.getWorldPosition(_lkv),()=>sfx.step(),a.loud||2.2)}}},clearActors=()=>{for(const a of ACTL)a.hide()};
