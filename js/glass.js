// Firing Line: Glasshouse, the level (embassy garden, atrium, galleries) and the mission script.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
// Local coordinates: you come in from the south (+z) and head north (-z), east is +x. Ground floor y 0, gallery 4.2.
const GLASS_X=900,GY=4.2;
// a broad leaf as a bent strip, drawn from both sides
function leaf(len,w,up,droop,mat){const p=[],n=5,at=i=>{const t=i/n;return[w*Math.sin(Math.PI*Math.min(1,t*.92+.08))*.5,up*t-droop*t*t,-len*t]};
  for(let i=0;i<n;i++){const a=at(i),b=at(i+1),L0=[-a[0],a[1]-.03,a[2]],R0=[a[0],a[1]-.03,a[2]],C0=[0,a[1]+.02,a[2]],L1=[-b[0],b[1]-.03,b[2]],R1=[b[0],b[1]-.03,b[2]],C1=[0,b[1]+.02,b[2]];
    for(const[q,r,s]of[[L0,C0,C1],[L0,C1,L1],[C0,R0,R1],[C0,R1,C1]]){p.push(...q,...s,...r);p.push(...q,...r,...s)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.userData.noHit=true;m.userData.ss=1;return m} // leaves do not stop rounds
function buildGlass(){return buildLevel(GLASS_X,B=>{const{b,d,solid,model,sign,rail,door,shade,L,X}=B,tm=(t,x,y)=>tmat(t,x,y),tx=(w,h,f)=>ctex(w,h,f,1),panes=[];
const STONE=0xdfe3ee,TRIM=0xf3efe8,DK=0x2b3054,DK2=0x232a4c,IRON=0x39476f,OR=0xff7a2a,YE=0xffc23c,TE=0x1f6f73,RED=0x9c3a3f,WOOD=0x7a4a38,WOOD2=0x5e362c,G1=0x3f8f5a,G2c=0x2f7350,G3=0x63ad68;
const marT=tx(256,256,(g,w,h)=>{for(let y=0;y<2;y++)for(let x=0;x<2;x++){g.fillStyle=(x+y)%2?'#aeb8d2':'#c9d1e4';g.fillRect(x*128,y*128,128,128)}g.strokeStyle='rgba(110,122,165,.4)';g.lineWidth=2;for(let i=0;i<7;i++){let x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++)g.lineTo(x+=Math.random()*40-10,y+=Math.random()*40-10);g.stroke()}g.strokeStyle='rgba(50,60,110,.35)';g.lineWidth=3;g.strokeRect(0,0,128,128);g.strokeRect(128,128,128,128)}),
 panT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#d8dcec',120,.03);g.fillStyle='rgba(80,90,150,.22)';g.fillRect(0,0,3,h);g.fillStyle='#4a5a90';g.fillRect(0,h*.7,w,h*.3);g.fillStyle='#e8b24a';g.fillRect(0,h*.685,w,h*.02);g.strokeStyle='rgba(25,30,70,.45)';g.lineWidth=3;for(const x of[16,140])g.strokeRect(x,h*.75,100,h*.2)}),
 libT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#9a5f45',140,.04);g.fillStyle='rgba(60,25,25,.35)';for(let i=0;i<4;i++)g.fillRect(i*64,0,3,h);g.fillStyle='#6a3c2e';g.fillRect(0,h*.68,w,h*.32);g.fillStyle='#e8b24a';g.fillRect(0,h*.665,w,h*.02)}),
 facT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#c6cde0',240,.03);g.fillStyle='rgba(70,80,130,.32)';for(let r=0;r<4;r++){g.fillRect(0,r*64,w,3);for(let x=r%2?64:0;x<w;x+=128)g.fillRect(x,r*64,3,64)}}),
 lawnT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#3d7a56',300,.05);g.strokeStyle='#5a9a66';g.lineWidth=2.5;for(let i=0;i<70;i++){const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+3,y-8);g.moveTo(x+4,y);g.lineTo(x+9,y-6);g.stroke()}}),
 paveT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#8d99bd',300,.04);g.strokeStyle='rgba(40,50,100,.4)';g.lineWidth=3;g.strokeRect(0,0,128,128);g.strokeRect(128,64,128,128);g.strokeRect(0,128,128,128)}),
 hedT=tx(128,128,(g,w,h)=>{g.fillStyle='#2f6d4c';g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.fillStyle=i%3?'#3d8458':'#265a42';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,8,5,Math.random()*3,0,7);g.fill()}}),
 rugT=(a,c)=>surf(tx(256,256,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);g.strokeStyle=c;g.lineWidth=7;g.strokeRect(16,16,w-32,h-32);g.lineWidth=3;g.strokeRect(30,30,w-60,h-60);g.fillStyle=c;for(let y=0;y<3;y++)for(let x=0;x<3;x++){g.save();g.translate(64+x*64,64+y*64);g.rotate(.785);g.fillRect(-10,-10,20,20);g.restore()}}),{g:.04,n:.4}),
 bookT=tx(256,256,(g,w,h)=>{g.fillStyle='#2c1c22';g.fillRect(0,0,w,h);const cs=['#b5453c','#2f7d85','#e0a94a','#5a6fb0','#7a4a8a','#5f8f5a','#d8d2c4'];for(let r=0;r<4;r++){let x=3;while(x<w-8){const q=7+Math.random()*11,t=38+Math.random()*16;g.fillStyle=cs[Math.random()*7|0];g.fillRect(x,r*64+60-t,q,t);g.fillStyle='rgba(255,240,210,.45)';g.fillRect(x+1,r*64+68-t,q-2,3);x+=q+1.5}g.fillStyle='#7a4a38';g.fillRect(0,r*64+60,w,5)}});
surf(marT,{g:1.15,n:.5});surf(lawnT,{g:.05});surf(hedT,{g:.05,s:.45,n:1.3});surf(bookT,{g:.2});
L.lamps=[];L.beams=[];const glow=(x,z,st,r,c,s,sw)=>L.lamps.push([X(x),z,st,r,c,s,sw]),flood=(x,y,z,ax,az,c)=>L.beams.push([X(x),y,z,ax,az,c]);
const pane=(x,y,z,w,h,dp,o={})=>panes.push({p:[X(x),y,z],s:[w,h,dp],...o,col:o.col?{min:new V3(X(x-w/2),y-h/2,z-dp/2),max:new V3(X(x+w/2),y+h/2,z+dp/2),clear:true}:null});
/* ---- plants ---- */
const pot=(x,y,z,r,h,c=TE)=>{model(x,y,z,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.74,h,10),mt(c));q.position.y=h/2;g.add(q);const e=new THREE.Mesh(new THREE.CylinderGeometry(r*1.08,r*1.08,.08,10),mt(YE));e.position.y=h-.04;g.add(e);const s=new THREE.Mesh(new THREE.CylinderGeometry(r*.9,r*.9,.02,10),mt(0x3a2a30));s.position.y=h+.005;g.add(s)});shade(x,y+.012,z,r*3.2,r*3.2)};
const palm=(x,y,z,h,s=1,n=9)=>model(x,y,z,x*1.7,g=>{let px=0;for(let i=0;i<6;i++){const q=new THREE.Mesh(new THREE.CylinderGeometry(.085*s*(1.1-i*.07),.1*s*(1.1-i*.07),h/6+.02,8),mt(i%2?0x8a6248:0x9c7052));px+=.012*i*s;q.position.set(px,h/6*(i+.5),0);g.add(q)}
  for(let i=0;i<n;i++){const a=i/n*6.283+(i%2)*.2,q=leaf((1.55+(i%3)*.22)*s,.44*s,(.75-(i%2)*.5)*s,(1.15+(i%3)*.15)*s,mt([G1,G2c,G3][i%3]));q.position.set(px,h,0);q.rotation.y=a;g.add(q)}},'mat');
const fern=(x,y,z,s=1,n=8,ph=0)=>model(x,y,z,ph,g=>{for(let i=0;i<n;i++){const q=leaf((.62+(i%3)*.16)*s,.26*s,(.95-(i%3)*.22)*s,(.75+(i%2)*.2)*s,mt([G3,G1,G2c][i%3]));q.rotation.y=i/n*6.283;g.add(q)}},'mat');
// long planter you can crouch behind
const planter=(x1,z1,x2,z2,y=0,h=1.02)=>{b(x1,y,z1,x2,y+h,z2,STONE,{kind:'concrete'});d(x1-.05,y+h-.1,z1-.05,x2+.05,y+h+.02,z2+.05,TRIM);d(x1-.04,y,z1-.04,x2+.04,y+.14,z2+.04,IRON);const w=x2-x1,l=z2-z1,n=Math.max(2,Math.round(Math.max(w,l)/.75));for(let i=0;i<n;i++){const t=(i+.5)/n;fern(w>l?x1+w*t:(x1+x2)/2,y+h,w>l?(z1+z2)/2:z1+l*t,.72+(i%2)*.2,7,i*1.3)}shade((x1+x2)/2,y+.012,(z1+z2)/2,w*1.45,l*1.45)};
/* ---- garden ---- */
b(-16.4,-.4,20,16.4,0,40.4,tm(lawnT,12,8),{kind:'mat'});for(const[x1,z1,x2,z2]of[[-2.4,20,2.4,40],[-15,28.4,15,31.6],[9.6,20,14,40]])d(x1,0,z1,x2,.012+Math.abs(x1)*.0004,z2,tm(paveT,(x2-x1)/2.4,(z2-z1)/2.4),{kind:'concrete'});
const wallM=n=>tm(facT,n,1);b(-16.4,0,20,-16,3.2,40,wallM(8));b(16,0,20,16.4,3.2,40,wallM(8));b(-16.4,0,40,-2.4,3.2,40.4,wallM(6));b(2.4,0,40,10.8,3.2,40.4,wallM(4));b(12.8,0,40,16.4,3.2,40.4,wallM(1.5));for(const s of[-1,1])d(s*16.2-.3,3.2,20,s*16.2+.3,3.34,40.4,TRIM);d(-16.5,3.2,39.9,-2.4,3.34,40.5,TRIM);d(2.4,3.2,39.9,10.8,3.34,40.5,TRIM);d(12.8,3.2,39.9,16.5,3.34,40.5,TRIM);solid(-16.4,3.2,40,16.4,8,40.4,{clear:true});solid(-16.4,3.2,20,-16,8,40,{clear:true});solid(16,3.2,20,16.4,8,40,{clear:true});door('gs',10.8,0,40.12,12.8,2.95,40.32,[2.05,0],0x2b3054);
for(const x of[-2.7,2.7,10.5,13.1]){b(x-.3,0,39.8,x+.3,3.7,40.6,wallM(.4));d(x-.38,3.7,39.72,x+.38,3.85,40.68,TRIM);model(x,4.05,40.2,0,g=>{ell(.17,.17,.17,mb(0xffe9b0),0,0,0,g)})}for(const[x,z]of[[-2.7,39],[2.7,39],[11.8,38.6]])glow(x,z,0,4.2,0xffd9a0,.85);
d(10.8,2.95,40,12.8,3.2,40.4,TRIM);sign('SERVICE',11.8,3.45,40.44,0,1.2,.32,'#f3efe8','#1f6f73');
// the street outside: you start here, with the garden wall between you and everyone
for(const s of[-1,1]){b(s>0?16.4:-18,0,40,s>0?18:-16.4,3.2,40.4,wallM(1));b(s>0?17.6:-18,0,40.4,s>0?18:-17.6,3.2,50,wallM(3));solid(s>0?17.6:-18,3.2,40.4,s>0?18:-17.6,8,50,{clear:true})}solid(-18,0,49.5,18,8,50);
car(B,-14.6,45.4,false,0x47507c);car(B,-10.8,45.2,false,0x8d6bb8);car(B,15.9,45.4,false,0x5f8fd0);for(const x of[5.6,-6.4]){d(x-.06,0,40.6,x+.06,2.9,40.72,DK);d(x-.2,2.9,40.55,x+.2,3.25,40.95,mb(0xffe9b0));d(x-.26,3.25,40.5,x+.26,3.33,41,DK);glow(x,42.6,0,4.6,0xffcf90,.95)}glow(11.8,42,0,3.6,0xffd9a0,.9);
// tall clipped hedge just inside the service gate
b(10,0,35.2,13.4,2.5,36,tm(hedT,2.6,2),{kind:'mat'});shade(11.7,.02,35.6,4.4,1.8);
const HED=[[-9.6,33.4,-4.2,34.4],[4.2,33.4,8.6,34.4],[-9.6,25.2,-4.2,26.2],[4.2,25.2,8.6,26.2],[-14.6,29,-13.6,33]];for(const[x1,z1,x2,z2]of HED){b(x1,0,z1,x2,1.16,z2,tm(hedT,Math.max(1,(x2-x1)/1.3),1),{kind:'mat'});shade((x1+x2)/2,.02,(z1+z2)/2,(x2-x1)*1.25,(z2-z1)*1.5)}
for(const s of[-1,1])b(s>0?14.6:-16,0,32.6,s>0?16:-14.6,2.5,39.9,tm(hedT,2,2),{kind:'mat'});
const cone=(x,y,z,s)=>model(x,y,z,0,g=>{for(let i=0;i<3;i++){const q=new THREE.Mesh(new THREE.ConeGeometry((.62-i*.13)*s,.95*s,9),mt([G2c,G1,G3][i]));q.userData.ss=.5;q.position.y=(.5+i*.55)*s;g.add(q)}},'mat');
for(const[x,z]of[[-3.4,38],[3.4,38],[-3.4,22],[3.4,22],[-14.7,22],[8.9,22]]){pot(x,0,z,.42,.6);cone(x,.55,z,.9);solid(x-.4,0,z-.4,x+.4,2.2,z+.4)}
// fountain: cover in the middle of the garden
model(0,0,30,0,g=>{const c=(r1,r2,h,y,m,s=16)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,s),m);q.position.y=y;g.add(q);return q};c(1.75,1.85,.66,.33,mt(STONE));c(1.85,1.85,.1,.66,mt(TRIM));c(1.6,1.6,.02,.72,mb(0x3a6cc0));c(.28,.4,1.1,1.2,mt(STONE),10);c(.95,.4,.25,1.8,mt(TRIM));c(.86,.86,.02,1.93,mb(0x4a84d8));c(.12,.2,.6,2.2,mt(STONE),8);ell(.22,.22,.22,mt(YE),0,2.6,0,g)},'concrete');pool(L.root,X(0),.745,30,1.58,1.58);pool(L.root,X(0),1.945,30,.85,.85);L.leaks=makeLeaks(L.root,X(0),30);solid(-1.6,0,28.4,1.6,.74,31.6);solid(-.45,.7,29.55,.45,2.7,30.45);shade(0,.02,30,5.4,5.4);
for(const[x,z]of[[-6.8,29.6],[7.4,30.6],[-12.4,36.6],[14.9,31]]){d(x-.06,0,z-.06,x+.06,2.7,z+.06,DK);d(x-.22,2.7,z-.22,x+.22,3.1,z+.22,mb(0xffe9b0));d(x-.28,3.1,z-.28,x+.28,3.18,z+.28,DK);solid(x-.12,0,z-.12,x+.12,2.7,z+.12);glow(x,z,0,4.8,0xffcf90,1)}
// their van, left on the lawn
van(B,-11.6,24.6,true,0x3a4060);
// facade
const fz=(x1,y1,x2,y2,n)=>b(x1,y1,20,x2,y2,20.4,tm(facT,n||(x2-x1)/2.6,(y2-y1)/2.6),{kind:'concrete'});fz(-16.4,0,-1.4,8.6);fz(1.4,0,11,8.6);fz(12.4,0,16.4,8.6);fz(-1.4,2.8,1.4,8.6);fz(11,2.4,12.4,8.6);
d(-16.6,4.0,20.3,16.6,4.22,20.6,TRIM);d(-16.6,8.5,20,16.6,8.8,20.7,TRIM);d(-16.5,0,20.38,-1.8,.5,20.5,IRON);d(1.8,0,20.38,10.9,.5,20.5,IRON);
for(const x of[-13,-9.6,-6.2,6.2,9.2,14.4]){for(const y of[1.2,5.2]){if(y<2&&x>8.8&&x<15)continue;d(x-.72,y,20.38,x+.72,y+2.1,20.44,mb(y>4?0xe8b872:0x33447e));for(const s of[-1,1])d(x+s*.72-.07,y-.06,20.36,x+s*.72+.07,y+2.2,20.52,TRIM);d(x-.8,y+2.1,20.36,x+.8,y+2.28,20.56,TRIM);d(x-.85,y-.14,20.36,x+.85,y,20.6,TRIM);d(x-.03,y,20.36,x+.03,y+2.1,20.48,TRIM);d(x-.72,y+1.05,20.36,x+.72,y+1.11,20.48,TRIM)}}
for(const s of[-1,1]){model(s*2.1,0,21,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.24,.28,3.9,12),mt(TRIM));q.position.y=1.95;g.add(q);const e=new THREE.Mesh(new THREE.BoxGeometry(.7,.2,.7),mt(STONE));e.position.y=.1;g.add(e)},'concrete');solid(s*2.1-.28,0,20.7,s*2.1+.28,3.9,21.3)}d(-2.7,3.9,20.3,2.7,4.24,21.6,TRIM);sign('EMBASSY OF CORVANE',0,4.6,20.42,0,4.2,.5,'#f7e6bd','#27346b');
sign('SERVICE',11.7,2.72,20.42,0,1.3,.34,'#f3efe8','#1f6f73');glow(11.7,21.4,0,3.8,0xffb870,1);flood(11.7,3.6,20.6,.3,0,0xffd9a0);d(11.4,3.6,20.4,12,3.75,20.75,DK);glow(0,22.6,0,4,0xffd9a0,.8);
door('front',-1.4,0,20,1.4,2.8,20.4,[2.75,0],WOOD);door('side',11,0,20,12.4,2.4,20.4,[1.4,0],0x3f6f8f);
// response van that pulls up outside the gate for the way out
{const keep=L.root.children.length;L.rescue=new THREE.Group();L.live.add(L.rescue);const g=L.rescue;g.position.set(X(0),0,44.4);g.rotation.y=Math.PI/2;ext([[-2.48,.38],[2.4,.38],[2.48,.66],[2.4,1.02],[1.66,1.14],[1.16,1.98],[-2.42,2.03],[-2.48,1.86]],2.0,mt(0x27346b),g,.05);ext([[1.72,1.14],[1.24,1.9],[1.14,1.9],[1.6,1.12]],1.7,mt(GLASS),g,.01);for(const k of[-1,1]){bm(.03,.34,4.2,mt(0xff7a2a),k*1.005,.92,.1,g);bm(.36,.14,.05,mb(0xfff0c0),k*.68,.72,-2.47,g);bm(.5,.12,.22,mb(k>0?0x5aa0ff:0xff5a3a),k*.4,2.13,-.7,g);
  // cab window and mirror, sliding side door, grille over the rear glass, bumpers and the unit's name
  bm(.03,.46,.78,mt(GLASS),k*1.005,1.5,-.82,g);bm(.16,.24,.08,mt(0x3a4170),k*1.1,1.36,-1.3,g);for(const z of[-.32,.98])bm(.03,1.36,.03,mt(0x1c2450),k*1.012,1.22,z,g);bm(.04,.05,.2,mt(0xe9edf7),k*1.02,1.2,-.16,g);bm(.05,.06,1.5,mt(0x3a4170),k*1.02,1.86,.4,g);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(2.3,.42),new THREE.MeshStandardMaterial({map:label('UNIT 7 · RESPONSE',640,116,'#f3efe8','#27346b',86)}));p.position.set(k*1.03,1.45,1.12);p.rotation.y=k*Math.PI/2;p.userData.noInk=true;g.add(p);bm(.16,.36,.05,mb(0xe0483a),k*.86,.9,2.48,g)}
  bm(1.94,.18,.14,mt(0x3a4170),0,.42,-2.48,g);bm(1.94,.18,.14,mt(0x3a4170),0,.42,2.5,g);bm(1.3,.2,.04,mt(0x1c2450),0,.7,-2.5,g);bm(.03,1.4,.03,mt(0x1c2450),0,1.24,2.5,g);bm(1.6,.1,.5,mt(0x3a4170),0,2.07,-.7,g);wheels(g,[1.55,-1.55],.94,.35);g.traverse(o=>{if(o.isMesh&&!o.userData.noInk&&!o.material.isMeshBasicMaterial)o.add(new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry,30),lineMat))});toonify(g);casts(g)}
b(-18,-.4,40.4,18,0,50,tm(paveT,14,4),{kind:'concrete'});d(-18,0,49.6,18,2.4,50,0x27304f);glow(0,42,0,4.4,0xffd9a0,.8);
// iron gate: two leaves that slide away
for(const s of[-1,1])door(s<0?'gl':'gr',s<0?-2.4:0,0,40.1,s<0?0:2.4,2.9,40.3,[s*2.35,0],0x2b3054);
/* ---- shell of the building ---- */
const fl=tm(marT,10,14);b(-8,-.4,-14,8,0,20,fl,{kind:'concrete'});b(8,-.4,-6,16.4,0,20,tm(T.wood,3.4,6),{kind:'wood'});
const wl=(x1,y1,z1,x2,y2,z2,m=panT)=>b(x1,y1,z1,x2,y2,z2,tm(m,Math.max(x2-x1,z2-z1)/3,1),{kind:'concrete'});
// ground: west wall, north wall beside the stairs, east wall with the library door
wl(-8.4,0,-14,-8,3.9,20);wl(-8,0,-14.4,-2.5,3.9,-14);wl(2.5,0,-14.4,8,3.9,-14);wl(8,0,-14,8.4,3.9,.5);wl(8,0,1.9,8.4,3.9,20);wl(8,2.4,.5,8.4,3.9,1.9);
door('atr',8,0,.5,8.4,2.4,1.9,[0,1.45],WOOD);
for(const z of[-9,-2,6,13]){d(-8,0,z-.8,-7.94,2.5,z+.8,WOOD);d(-8,0,z-.92,-7.9,2.62,z-.8,TRIM);d(-8,0,z+.8,-7.9,2.62,z+.92,TRIM);d(-8,2.5,z-.92,-7.9,2.64,z+.92,TRIM);d(-7.93,1,z+.5,-7.86,1.2,z+.62,YE)}
// slabs: galleries, landing, vestibule roof, wings
const sl=(x1,z1,x2,z2,m=0xc6cde0)=>{b(x1,3.9,z1,x2,GY,z2,m,{kind:'concrete'})},rg=rugT('#8c3444','#e8b24a');sl(-8,-14,-5.2,14);sl(5.2,-14,8,14);sl(-8,14,8,20);sl(-8,-22,8,-14);sl(-16.4,-8,-8,10);sl(8,-6,16.4,20);sl(-7,-32,7,-22);
for(const[x1,z1,x2,z2,u,v]of[[-8,-22,8,-14,5,3],[-8,-14,-5.2,14,1,9],[5.2,-14,8,14,1,9],[-8,14,8,20,5,2]])d(x1,GY,z1,x2,GY+.008,z2,tm(marT,u,v),{kind:'concrete'});
d(-5.24,3.86,-14,-5.16,GY+.03,14,YE);d(5.16,3.86,-14,5.24,GY+.03,14,YE);d(-5.2,3.86,13.96,5.2,GY+.03,14.04,YE);for(const[a,c]of[[-5.2,-2.5],[2.5,5.2]])d(a,3.86,-14.04,c,GY+.03,-13.96,YE);
// upper walls
wl(-8.4,GY,-22,-8,8.6,-6);wl(-8.4,6.7,-6,-8,8.6,-4.6);wl(-8.4,GY,-4.6,-8,8.6,-2);wl(-8.4,7.4,-2,-8,8.6,8);wl(-8.4,GY,8,-8,8.6,20);
wl(8,GY,-22,8.4,8.6,2);wl(8,6.7,2,8.4,8.6,3.4);wl(8,GY,3.4,8.4,8.6,20);wl(-8,GY,19.8,8,8.6,20);wl(-8.4,GY,-22.4,-.8,8.6,-22);wl(.8,GY,-22.4,8.4,8.6,-22);wl(-.8,6.7,-22.4,.8,8.6,-22);
door('sal',-8.4,GY,-6,-8,6.7,-4.6,[0,-1.45],WOOD);door('stu',-.8,GY,-22.4,.8,6.7,-22,[1.65,0],WOOD);door('ea',8,GY,2,8.4,6.7,3.4,[0,1.45],WOOD);
for(const z of[-17,-10,9,15]){d(7.94,GY,z-.7,8,GY+2.4,z+.7,WOOD);d(7.9,GY,z-.82,8,GY+2.5,z-.7,TRIM);d(7.9,GY,z+.7,8,GY+2.5,z+.82,TRIM);d(7.9,GY+2.4,z-.82,8,GY+2.54,z+.82,TRIM)}
// closet behind the east gallery door
wl(8.4,GY,-.4,12.4,7.6,0);wl(8.4,GY,5.4,12.4,7.6,5.8);wl(12,GY,0,12.4,7.6,5.4);b(8,7.4,-.4,12.4,7.7,5.8,DK);glow(10,2.7,1,3,0xffb870,.7);
/* ---- grand stair ---- */
for(let i=0;i<14;i++){const z=-8.1-i*.42;b(-2.5,0,i===13?-14:z-.42,2.5,.3*(i+1),z,i%2?0xbcc5dc:0xc9d1e4,{kind:'concrete'});d(-1.5,.3*(i+1),z-.42,1.5,.3*(i+1)+.012,z+.012,0x8c3444,{kind:'mat'});d(-1.5,.3*i,z-.002,1.5,.3*(i+1),z+.012,0x7a2c3c)}
for(const s of[-1,1]){solid(s*2.62-.14,0,-14,s*2.62+.14,3.4,-8,{clear:true,rail:true});for(let i=0;i<14;i+=2){const z=-8.3-i*.42;d(s*2.6-.04,.3*i,z-.04,s*2.6+.04,.3*i+1.25,z+.04,IRON)}model(s*2.6,0,0,0,g=>ext([[8,1.02],[14.1,5.32],[14.1,5.42],[8,1.12]],.11,mt(YE),g,.01));model(s*2.62,0,-7.9,0,g=>{bm(.42,1.3,.42,mt(STONE),0,.65,0,g);ell(.24,.24,.24,mb(0xffe9b0),0,1.5,0,g)},'concrete');solid(s*2.62-.21,0,-8.1,s*2.62+.21,1.3,-7.7)}glow(-2.6,-7.6,0,4,0xffd9a0,.9,1);glow(2.6,-7.6,0,4,0xffd9a0,.9,1);
/* ---- balustrades with glass, columns ---- */
const bal=(x1,z1,x2,z2)=>{const ax=x1===x2,len=ax?z2-z1:x2-x1,n=Math.round(len/2),q=len/n;rail(x1,z1,x2,z2,GY,{block:false,c:IRON,see:true});solid(Math.min(x1,x2)-.05,GY,Math.min(z1,z2)-.05,Math.max(x1,x2)+.05,GY+3.4,Math.max(z1,z2)+.05,{clear:true,rail:true})};
// slim rails, with a pane between each pair of posts
const balG=(x1,z1,x2,z2)=>{const ax=x1===x2,len=ax?z2-z1:x2-x1,n=Math.max(1,Math.round(len/2)),q=len/n,t=.035;for(let i=0;i<=n;i++){const x=ax?x1:x1+q*i,z=ax?z1+q*i:z1;d(x-t,GY,z-t,x+t,GY+1.08,z+t,IRON,{hit:false});if(i<n)pane(ax?x1:x+q/2,GY+.56,ax?z+q/2:z1,ax?.025:q-.14,.86,ax?q-.14:.025,{tag:'rail'})}
  d(Math.min(x1,x2)-t,GY+1.04,Math.min(z1,z2)-t,Math.max(x1,x2)+t,GY+1.11,Math.max(z1,z2)+t,YE);solid(Math.min(x1,x2)-.05,GY,Math.min(z1,z2)-.05,Math.max(x1,x2)+.05,GY+3.4,Math.max(z1,z2)+.05,{clear:true,rail:true})};
balG(-5.2,-14,-5.2,14);balG(5.2,-14,5.2,14);balG(-5.2,14,5.2,14);balG(-5.2,-14,-2.6,-14);balG(2.6,-14,5.2,-14);
const COL=[];for(const s of[-1,1])for(const z of[-9.5,-2.5,4.5,11.5]){const x=s*5.45;b(x-.22,0,z-.22,x+.22,3.9,z+.22,STONE,{kind:'concrete'});d(x-.3,0,z-.3,x+.3,.35,z+.3,IRON);d(x-.3,3.6,z-.3,x+.3,3.9,z+.3,TRIM);b(x-.13,GY,z-.13,x+.13,8.5,z+.13,IRON);COL.push([x-.22,z-.22,x+.22,z+.22])}
/* ---- glass roof ---- */
const RA=Math.atan2(2.4,8),RL=8/Math.cos(RA);for(const z of[-14,-6.8,.2,7.2,13.8])for(const s of[-1,1])model(s*4,9.8,z,0,g=>bm(RL,.16,.13,mt(IRON),0,-.06,0,g,0,0,-s*RA));
for(const s of[-1,1]){d(s*8-.2,8.5,-22.2,s*8+.2,8.75,20.2,IRON);model(s*4,9.8,-1,0,g=>bm(.1,.1,42,mt(IRON),0,-.04,0,g,0,0,-s*RA))}d(-.12,10.95,-22.2,.12,11.12,20.2,IRON);for(let i=0;i<=12;i++)for(const s of[-1,1]){const z=-22+i*3.5;model(s*4,9.82,z,0,g=>bm(RL,.05,.05,mt(IRON),0,0,0,g,0,0,-s*RA))}
for(let i=0;i<12;i++)for(const s of[-1,1])for(const k of[.25,.75])pane(s*8*k,8.6+2.4*(1-k)+.05,-22+3.5*(i+.5),RL/2-.08,.03,3.42,{rz:-s*RA,tag:'roof'});
for(const z of[20.1,-22.1])model(0,8.6,z,Math.PI/2,g=>ext([[-8.2,0],[8.2,0],[0,2.5]],.3,mt(0xaab4d2),g,.02));
/* ---- atrium floor ---- */
// centre bed with the big palm
model(0,0,2,0,g=>{const c=(r,h,y,m)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,8),m);q.position.y=y;q.rotation.y=.3927;g.add(q)};c(2.0,.8,.4,mt(STONE));c(2.12,.12,.8,mt(TRIM));c(2.08,.14,.07,mt(IRON));c(1.8,.03,.86,mt(0x3a2a30))},'concrete');solid(-1.85,0,.15,1.85,.86,3.85);palm(0,.8,2,5.2,1.65,11);palm(-.95,.8,1.2,2.5,1,7);palm(.9,.8,2.9,3.1,1.05,7);for(let i=0;i<9;i++){const a=i*.698;fern(Math.cos(a)*1.45,.84,2+Math.sin(a)*1.45,.85+(i%3)*.15,6,a)}solid(-.25,.8,1.75,.25,5.5,2.25);shade(0,.014,2,6.4,6.4);
const PLA=[[-4.4,-3.6,-1.6,-2.8],[1.6,-3.6,4.4,-2.8],[-4.6,7.4,-3.8,10.4],[3.8,7.4,4.6,10.4],[-7.4,.6,-6.6,3.6],[6.5,-5.2,7.3,-2.2]];for(const q of PLA)planter(...q);
// reception desk facing the doors
b(-2.6,0,11.2,2.6,1.1,12,tm(T.wood,2,.6),{kind:'wood'});d(-2.7,1.1,11.1,2.7,1.17,12.1,TRIM);d(-2.6,.9,11.98,2.6,1.0,12.04,YE);sign('CORVANE',0,.55,12.03,0,1.5,.34,'#f7e6bd','#27346b');d(.8,1.17,11.4,1.4,1.55,11.46,DK);d(.84,1.21,11.37,1.36,1.51,11.4,mb(0x9fc4ff));
// grand piano left mid-reception
model(-5.9,0,-6.6,.5,g=>{ext([[-1.1,.72],[1.0,.72],[1.0,1.04],[-1.1,1.04]],1.5,mt(DK2),g,.05);bm(1.4,.05,.3,mt(TRIM),0,.8,1.2,g);bm(1.5,.16,.42,mt(DK2),0,.68,1.18,g);bm(1.4,.04,1.6,mt(DK),.25,1.5,-.1,g,0,0,.55);for(const[x,z]of[[-.6,.9],[.6,.9],[0,-.85]])bm(.1,.7,.1,mt(YE),x,.35,z,g);bm(.7,.1,.36,mt(RED),0,.48,1.75,g);bm(.6,.42,.05,mt(DK),0,.22,1.75,g)},'wood');solid(-6.9,0,-7.8,-5,1.1,-5.5);shade(-5.9,.014,-6.6,3.4,3.6);
for(const[x,z]of[[-3.4,16.2],[3.4,16.2]]){model(x,0,z,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.04,16),mt(TRIM));q.position.y=1.06;g.add(q);const c=new THREE.Mesh(new THREE.CylinderGeometry(.44,.5,.5,16),mt(TRIM));c.position.y=.82;g.add(c);bm(.07,1,.07,mt(DK),0,.5,0,g);for(let i=0;i<4;i++){const e=new THREE.Mesh(new THREE.CylinderGeometry(.03,.012,.12,8),mb(0xffe2a0));e.position.set(Math.cos(i*1.6)*.22,1.15,Math.sin(i*1.6)*.22);g.add(e)}});solid(x-.3,0,z-.3,x+.3,1.08,z+.3)}
for(const s of[-1,1]){pot(s*6.9,0,-12.4,.5,.75);palm(s*6.9,.7,-12.4,1.7,.6,8);pot(s*7.1,0,15,.5,.75,RED);palm(s*7.1,.7,15,1.5,.5,8);solid(s*7-.5,0,s*0-12.9,s*7+.5,2,-11.9);solid(s*7.1-.5,0,14.5,s*7.1+.5,2,15.5)}
d(-1.5,.004,12.6,1.5,.016,20,0x8c3444,{kind:'mat'});d(-1.5,.004,-8.1,1.5,.016,-4.2,0x8c3444,{kind:'mat'});
// chandeliers: switched off when the power goes
L.lampM=new THREE.MeshBasicMaterial({color:new THREE.Color(0xffe6b4).convertSRGBToLinear()});
const chand=(x,y,z,r,st,gr,s=1.35)=>{const q=(geo,m,px,py,pz)=>{const e=new THREE.Mesh(geo,m);e.position.set(X(x+px),y+py,z+pz);L.live.add(e)};const ring=new THREE.TorusGeometry(r,.035,6,20);ring.rotateX(Math.PI/2);q(ring,toonLit({color:new THREE.Color(YE).convertSRGBToLinear()}),0,0,0);const top=st?7.7:3.85;q(new THREE.CylinderGeometry(.02,.02,Math.max(.1,(r>1?10.9:top)-y),6),toonLit({color:new THREE.Color(DK).convertSRGBToLinear()}),0,((r>1?10.9:top)-y)/2,0);const n=r>1?10:6,sp=new THREE.SphereGeometry(r>1?.13:.1,8,6);for(let i=0;i<n;i++){const a=i/n*6.283;q(sp,L.lampM,Math.cos(a)*r,.1,Math.sin(a)*r)}glow(x,z,st,gr,0xffdca4,s,1)};
chand(0,7.2,-5.6,1.25,0,6.2);chand(0,7.2,9,1.25,0,6.2);chand(0,3.3,16.9,.5,0,4);chand(0,7,-17.8,.7,1,5.4,1.2);chand(0,7,17,.6,1,4.6,1.1);
for(const s of[-1,1]){for(const z of[-6,1,8]){d(s*6.7-.25,3.82,z-.25,s*6.7+.25,3.9,z+.25,DK);const e=new THREE.Mesh(new THREE.BoxGeometry(.4,.05,.4),L.lampM);e.position.set(X(s*6.7),3.82,z);L.live.add(e);glow(s*6.7,z,0,2.9,0xffd49a,.85,1)}for(const z of[-10.5,-.5,7.5]){glow(s*6.7,z,1,3.2,0xffcf96,.95,1);const e=new THREE.Mesh(new THREE.BoxGeometry(.12,.34,.2),L.lampM);e.position.set(X(s*7.9),6.3,z);L.live.add(e)}}
// red emergency lights
L.redM=new THREE.MeshBasicMaterial({color:0x3a1010});for(const[x,y,z]of[[-7.9,7.6,-14],[7.9,7.6,-14],[-7.9,7.6,14],[7.9,7.6,14],[0,8.1,-21.9]]){const e=new THREE.Mesh(new THREE.BoxGeometry(.3,.16,.3),L.redM);e.position.set(X(x),y,z);L.live.add(e)}
/* ---- service hall ---- */
wl(8.4,0,9.8,11,3.9,10.2);wl(12.4,0,9.8,16,3.9,10.2);wl(11,2.4,9.8,12.4,3.9,10.2);door('lib',11,0,9.8,12.4,2.4,10.2,[1.45,0],WOOD);b(16,0,-6,16.4,8.6,20,tm(libT,9,2),{kind:'wood'});b(8.4,0,-6.4,16.4,3.9,-6,tm(libT,3,1),{kind:'wood'});
sign('LIBRARY',11.7,2.72,10.23,0,1.3,.34,'#f7e6bd','#27346b');b(14.4,0,14,15.9,1.0,16.4,tm(T.wood,1,.5),{kind:'wood'});d(14.3,1,13.9,15.95,1.06,16.5,TRIM);b(8.5,0,12.4,9.2,2.2,15.4,0x4f6a8f);for(const y of[.75,1.5])d(9.2,y-.02,12.4,9.24,y+.02,15.4,DK);b(8.6,0,17.2,9.7,1.1,18.3,crateM,{kind:'wood'});
model(14.6,0,18.6,0,g=>{bm(1.6,.05,.05,mt(YE),0,1.75,0,g);for(const s of[-1,1])bm(.05,1.75,.05,mt(YE),s*.78,.87,0,g);for(let i=0;i<5;i++)bm(.1,.95,.42,mt([0x27346b,RED,0x3f3a5a,TE,0x5a4a6a][i]),-.55+i*.27,1.2,0,g)},'mat');
const strip2=(x,y,z,w,l,c)=>{d(x-w/2-.05,y,z-l/2-.05,x+w/2+.05,y+.08,z+l/2+.05,DK);d(x-w/2,y-.03,z-l/2,x+w/2,y,z+l/2,mb(c))};strip2(11.8,3.8,15,.3,1.8,0xe6efff);glow(11.8,15,0,5.2,0xdce8ff,1.15);
/* ---- library ---- */
const shelf=(x1,z1,x2,z2,h=3.2,y=0)=>{b(x1,y,z1,x2,y+h,z2,tm(bookT,Math.max(x2-x1,z2-z1)/1.6,h/1.6),{kind:'wood'});d(x1-.05,y+h,z1-.05,x2+.05,y+h+.12,z2+.05,WOOD2);d(x1-.04,y,z1-.04,x2+.04,y+.12,z2+.04,WOOD2)};
shelf(15.55,-5.6,16,8.8);shelf(8.8,-6,14.6,-5.55);shelf(8.4,3.1,8.85,9.2);shelf(8.4,-5.5,8.85,-.6);const LSH=[[11.2,4.2,14.2,4.75]];for(const q of LSH)shelf(...q,2.5);
d(9.4,.003,-4.4,14.8,.015,2.6,tm(rugT('#27477a','#e8b24a'),1.5,2),{kind:'mat'});
const sofa=(x,y,z,ry,w=2,c=RED)=>{model(x,y,z,ry,g=>{bm(w,.32,.85,mt(c),0,.32,0,g);bm(w,.62,.24,mt(c),0,.72,.36,g);for(const s of[-1,1])bm(.24,.56,.9,mt(c),s*(w/2-.02),.45,0,g);bm(w-.3,.12,.6,mt(0xb5545c),0,.52,-.08,g);for(const s of[-1,1])bm(.08,.16,.7,mt(DK),s*(w/2-.15),.08,0,g)},'mat');const a=Math.abs(Math.sin(ry))>.5,hx=a?.48:w/2+.1,hz=a?w/2+.1:.48;solid(x-hx,y,z-hz,x+hx,y+1.02,z+hz);shade(x,y+.018,z,hx*2.8,hz*2.8);return[x-hx,z-hz,x+hx,z+hz]};
const table=(x1,z1,x2,z2,y=0,c=WOOD)=>{b(x1,y,z1,x2,y+.94,z2,c,{kind:'wood'});d(x1-.08,y+.94,z1-.08,x2+.08,y+1.02,z2+.08,WOOD2);shade((x1+x2)/2,y+.016,(z1+z2)/2,(x2-x1)*1.4,(z2-z1)*1.5);return[x1,z1,x2,z2]};
const LIB=[table(10.4,.8,13.2,2),sofa(12.2,0,-2.2,Math.PI,2.2)];for(const[x,z]of[[10.8,1.2],[12.6,1.5]]){d(x-.17,1.02,z-.12,x+.17,1.12,z+.12,[RED,TE][x>12|0]);d(x-.14,1.12,z-.1,x+.16,1.2,z+.13,0xe0a94a)}model(11.7,1.02,1.3,0,g=>{bm(.2,.03,.14,mt(YE),0,.015,0,g);bm(.03,.34,.03,mt(YE),0,.18,0,g);bm(.36,.1,.16,mb(0x7fd8a0),0,.38,0,g)});
glow(11.8,1.2,0,4.6,0xffd090,1.2);glow(12.2,-3.8,0,3.4,0xffb870,.8);glow(12,7.4,0,3.4,0xffd090,.9);for(const z of[7.4,1.2,-3.6])strip2(12,3.8,z,.8,.8,0xffe6b4);
/* ---- salon, west gallery: glass wall ---- */
wl(-16.4,GY,-8.4,-8,7.8,-8,libT);wl(-16.4,GY,10,-8,7.8,10.4,libT);wl(-16.4,GY,-8,-16,7.8,10,libT);b(-16.4,7.7,-8.4,-8,8,10.4,DK);d(-16,GY,-8,-8.4,GY+.01,10,tm(T.wood,3,6),{kind:'wood'});
d(-14.8,GY+.01,-5.4,-9.2,GY+.02,7.4,tm(rg,1.5,3),{kind:'mat'});
for(let i=0;i<=4;i++)d(-8.3,GY,-2+i*2.5-.06,-8.1,7.4,-2+i*2.5+.06,IRON,{hit:false});b(-8.35,GY,-2,-8.05,GY+.3,8,IRON);d(-8.3,7.3,-2,-8.1,7.42,8,IRON);for(let i=0;i<4;i++)pane(-8.2,GY+1.7,-.75+i*2.5,.05,2.76,2.36,{tag:'wall',col:true});
const SAL=[sofa(-12.6,GY,-2.6,Math.PI,2.2,TE),table(-11.6,1.2,-10.4,3.8,GY),sofa(-14.2,GY,5.4,Math.PI/2,2.2,TE),table(-12.6,7,-10.2,8,GY)];for(const z of[-5.4,1.6,7.4])for(const x of[-15.96])d(x-.02,GY+1.1,z-.9,x+.06,GY+2.5,z+.9,mb(z===1.6?0xc98a4a:0x4a7a9a));for(const z of[-5.4,1.6,7.4])for(const[y1,y2,z1,z2]of[[1.02,1.12,-1,1],[2.48,2.58,-1,1],[1.02,2.58,-1,-.9],[1.02,2.58,.9,1]])d(-15.98,GY+y1,z+z1,-15.88,GY+y2,z+z2,YE);
strip2(-12,7.62,-3.4,.9,.9,0xffe6b4);strip2(-12,7.62,4.6,.9,.9,0xffe6b4);glow(-12,-3.4,1,4.6,0xffd090,1.15);glow(-12,4.6,1,5,0xffd090,1.15);pot(-15.2,GY,-7.1,.42,.6);fern(-15.2,GY+.6,-7.1,1.2,9);pot(-15.2,GY,9.2,.42,.6);fern(-15.2,GY+.6,9.2,1.2,9);sign('SALON',-7.97,7.05,-5.3,Math.PI/2,1.1,.3,'#f7e6bd','#27346b');
/* ---- ambassador's study ---- */
wl(-7.4,GY,-32,-7,7.8,-22.4,libT);wl(7,GY,-32,7.4,7.8,-22.4,libT);wl(-7.4,GY,-32.4,7.4,7.8,-32,libT);b(-7.4,7.7,-32.4,7.4,8,-22.4,DK);d(-7,GY,-32,7,GY+.01,-22.4,tm(T.wood,4,3),{kind:'wood'});d(-3.6,GY+.01,-30.4,3.6,GY+.02,-24,tm(rugT('#1f5a5e','#e8b24a'),2,2),{kind:'mat'});
shelf(-7,-31.6,-6.55,-23,2.9,GY);shelf(6.55,-31.6,7,-23,2.9,GY);const STU=[table(-1.5,-29.4,1.5,-28.2,GY,WOOD),sofa(-4.3,GY,-25.8,Math.PI/2,1.8),table(3.4,-26.6,4.6,-24.8,GY)];
for(const x of[-3.6,3.6,0]){d(x-1.1,GY+.9,-32.02,x+1.1,GY+2.9,-31.96,mb(0x33447e));for(const s of[-1,0,1])d(x+s*1.1-.05,GY+.84,-32,x+s*1.1+.05,GY+2.96,-31.9,TRIM);d(x-1.2,GY+2.9,-32,x+1.2,GY+3.04,-31.86,TRIM);d(x-1.2,GY+.76,-32,x+1.2,GY+.9,-31.8,TRIM);for(const s of[-1,1])d(x+s*1.24-.16,GY+.1,-31.98,x+s*1.24+.16,GY+3.1,-31.84,RED)}
d(-.5,GY+1.02,-28.96,.0,GY+1.032,-28.6,mt(0xf3efe8));d(-.42,GY+1.032,-29,.12,GY+1.044,-28.66,mt(0xbfd0ff));d(.5,GY+1.02,-28.9,1.1,GY+1.1,-28.6,RED);model(1.1,GY+1.02,-29.1,0,g=>{bm(.2,.03,.14,mt(YE),0,.015,0,g);bm(.03,.34,.03,mt(YE),0,.18,0,g);bm(.36,.1,.16,mb(0x7fd8a0),0,.38,0,g)});
strip2(0,7.62,-26.6,1.2,1.2,0xffe6b4);glow(0,-26.6,1,5.6,0xffd090,1.2);glow(0,-30,1,3.4,0xffc080,.8);sign('PRIVATE',0,GY+2.75,-21.97,0,1.2,.32,'#f7e6bd','#27346b');
for(const s of[-1,1]){pot(s*2,GY,-21.3,.4,.6);fern(s*2,GY+.6,-21.3,1.1,8);solid(s*2-.4,GY,-21.7,s*2+.4,GY+1.3,-20.9)}
// landing furniture: cover for the fight under the broken roof
const LAN=[[-7.2,-16.2,-4.4,-15.4],[4.4,-16.2,7.2,-15.4]];for(const q of LAN)planter(...q,GY);const GAL=[[-7.9,-1.4,-7,.6],[7,8,7.9,10],[-1.6,16.4,1.6,17.2]];planter(...GAL[2],GY);b(-7.95,GY,-1.4,-7.2,GY+1.05,.6,WOOD,{kind:'wood'});d(-7.96,GY+1.05,-1.45,-7.15,GY+1.12,.65,TRIM);b(7.2,GY,8,7.95,GY+1.05,10,WOOD,{kind:'wood'});d(7.15,GY+1.05,7.95,7.96,GY+1.12,10.05,TRIM);
/* ---- pickups ---- */
for(const[t,x,y,z,s]of[['ammo',-8.4,0,36.8,0],['flash',13.6,0,15.2,1],['ammo',9.4,0,19,1],['ammo',9.6,0,-4.8,2],['ammo',7.1,0,8.6,2],['flash',6.9,GY,-20.8,3],['ammo',-6.9,GY,-20.8,3],['flash',-5.6,GY,-31,4],['ammo',5.4,GY,-31,4],['ammo',3.2,GY,-21.2,5],['ammo',2.2,0,18.8,6],['ammo',-7,0,13.2,6],['ammo',1.5,GY,-18.4,6],['ammo',2.9,0,23.2,6],])pickup(B,t,x,y,z,s);
L.covers={HED,COL,PLA,LIB,LSH,SAL,STU,LAN,GAL};L.beamM=beams(L.beams);L.root.add(L.beamM);L.glass=makeGlass(L,panes);
// lamps and chandeliers never move on their own, so they share draw calls
{const list=L.live.children.filter(o=>o.isMesh);for(const o of list)o.updateMatrixWorld(true);const g=new THREE.Group();L.live.add(g);for(const o of list)g.add(o);mergeInto(g,list)}
})}
function glassZones(L){const o=L.ox,c=L.cols,Z={garden:mkZone(o-16,20,o+16,40,0,c),lib:mkZone(o+8,-6,o+16,10,0,c),atrium:mkZone(o-8,-14,o+8,20,0,c),up:mkZone(o-8,-22,o+8,20,GY,c,[[o-5.2,-14,o+5.2,14]]),salon:mkZone(o-16,-8,o-8,10,GY,c),study:mkZone(o-7,-32,o+7,-22,GY,c),closet:mkZone(o+8,0,o+12,5,GY,c)},
   cv=(z,list,low)=>{for(const[a,b,d,e]of list)addCover(z,o+a,b,o+d,e,low)},V=L.covers;
  cv(Z.garden,V.HED,true);cv(Z.garden,[[10,35.2,13.4,36]],false);cv(Z.garden,[[-1.8,28.2,1.8,31.8]],true);cv(Z.garden,[[-12.6,22.1,-10.6,27.1]],false);cv(Z.lib,V.LIB,true);cv(Z.lib,V.LSH,false);cv(Z.atrium,V.PLA,true);cv(Z.atrium,[[-2.6,11.2,2.6,12],[-1.9,.1,1.9,3.9]],true);cv(Z.atrium,V.COL,false);
  cv(Z.up,V.LAN,true);cv(Z.up,V.GAL,true);cv(Z.salon,V.SAL,true);cv(Z.study,V.STU,true);return Z}

const CIVS=[{id:'a',name:'Tomas',coat:0x8c3444,coat2:0x8c3444,shirt:0xf3efe8,skin:0xe0a884,hair:0x2f2430,trouser:0x23243a,style:'short',apron:1},
 {id:'b',name:'Ines',coat:0x2f7d85,coat2:0x2f7d85,shirt:0xffd98a,skin:0x9a6248,hair:0x2a1f2c,trouser:0x23243a,style:'curly',gown:1},
 {id:'c',name:'Chef Bruno',coat:0xf0ece4,coat2:0xe2ddd6,shirt:0xf7f4ee,skin:0xd99a72,hair:0x7a4a30,trouser:0x4a5068,style:'cap'},
 {id:'d',name:'the ambassador',coat:0x1f6f73,coat2:0x195a5e,shirt:0xf3efe8,skin:0xa9714f,hair:0xd5d8e4,trouser:0x2b3054,style:'bun'}];

/* ---------- the script (see ferry.js for how stages work) ---------- */
const GLASSH={id:'glass',key:'glass',title:'Glasshouse',par:'Gold: no deaths, 50% accuracy, under 7 minutes. Silver: two deaths at most.',goldT:420,quiet:1,red:.5,powerAt:i=>i<5,friend:'You hit a hostage',
 brief:{text:'Black Tide walked into a reception at the Corvane embassy and shut the doors behind them. Four people are still inside. Kestrel goes in through the garden, and nobody leaves without them.',steps:['Cross the garden and slip in by the service door','Flash the library and free the first hostage','Take the atrium and the salon above it','Find the ambassador, then bring all four to the van'],go:'Enter the garden'},
 make(){const L=buildGlass(),w={L,Z:glassZones(L)},o=L.ox,E=new THREE.Group();E.position.set(o,0,4);L.root.add(E);const n=nightSky(E);n.moon.position.set(60,95,-105);n.moon.lookAt(E.position);const gd=new THREE.Mesh(new THREE.PlaneGeometry(400,400).rotateX(-Math.PI/2),mb(0x16213f));gd.position.y=-.45;E.add(gd);
  w.people=CIVS.map(c=>mkCiv(L,c));for(const c of w.people){scene.remove(c.root);scene.add(c.root)}
  w.light={lamps:bakeLamps(L.lamps,L.cols.filter(c=>!c.clear),o-17,-33,o+17,50,3.98,[1.9,6]),dir:new V3(.36,1,-.46).normalize(),casters:[casterFrom(L.shapes,b=>b.min.y<3.4&&b.max.y>.05),casterFrom(L.shapes,b=>b.max.y>4.3&&b.min.y<6.6&&b.max.y<8.7)]};L.root.traverse(q=>{if(q.isMesh)q.updateMatrixWorld()});return w},
 look(m){const x=m.lx,y=m.ly,z=m.lz;if(z>20.2)return'garden';if((y<3&&x>8.2)||(y>3.5&&(x<-8.2||z<-22.2)))return'hall';return m.power?'atrium':'blackout'},
 scenery(m,dt,w){m.L.rescue.visible=m.i>=6;m.L.leaks.step(dt)},
 canFree:m=>!foes.some(e=>e.state!=='dead'&&e.z===(m.i<2?m.Z.lib:m.i<4?m.Z.salon:m.Z.study)),
 // who is where when a stage starts: tied up, following, or still to come
 seat(m,i,retry){const[a,b,c,d]=m.people,cp=this.stages[i].cp;
  if(retry){const p=cp&&cp.pos||[0,0,0],q=(e,n)=>putCiv(e,'follow',p[0]+(cp.gx||0)+(n%2?.55:-.55),p[1],p[2]+(cp.gz??1.1)+(n>>1)*.8,cp.yaw);i>1?q(a,0):putCiv(a,'tied',13.4,0,-3.9,Math.PI);i>3?(q(b,1),q(c,2)):(putCiv(b,'tied',-14.4,GY,1.4,-Math.PI/2),putCiv(c,'tied',-14.6,GY,2.9,-Math.PI/2));i>4?q(d,3):putCiv(d,'tied',0,GY,-30.5,Math.PI)}},
 stages:[
 {name:'Garden',obj:'Go in by the service gate',goal:[11.8,1.4,40.4],cp:{pos:[3.6,0,46.4],yaw:-.95},
  enter(m,r){GLASSH.seat(m,0,true);m.foe('garden',6.2,28.6,{yaw:Math.PI/2,look:Math.PI/2,route:[[7,28.4],[-5,31],[7,31.2]]});m.foe('garden',12.2,23,{t:'runner',yaw:1.2,look:1.2,route:[[12.6,22.4],[9.6,23.6]]});m.foe('garden',-6.4,23.4,{yaw:0,look:0,route:[[-6,23.4],[0,24],[7.6,23.4]]});
   m.say('wren','Kestrel, that is the Corvane embassy. Black Tide has four people inside and three of their own in the garden.');m.say('wren','Silencers are on. Slip in by the service gate, and go when you are ready.');m.use(11.8,40.8,0,'Open the service gate',0,()=>{m.open('gs');sfx.doorS();m.f.gate=1;m.goal=[11.7,1.4,20.4];m.obj('Reach the service door');m.tip(IS_TOUCH?'Stay behind the hedges and push the stick gently':'Stay behind the hedges · Shift to walk quietly');m.say('wren','The service door is straight ahead, on the right-hand side of the building.');m.use(11.7,20.7,0,'Open the service door',0,()=>{m.open('side');sfx.doorS();m.f.go=1})})},
  tick(m){return m.f.go&&m.lz<19.4&&m.lx>8}},
 {name:'Library',obj:'Take the flashbangs',goal:[13.6,1,15.2],cp:{pos:[11.8,0,18.4],yaw:0},open:['side'],
  enter(m,r){if(r)GLASSH.seat(m,1,true);m.foe('lib',10.2,-1.4,{yaw:-.9,off:1});m.foe('lib',14.6,2.2,{yaw:.3,off:1,t:'runner'});m.foe('lib',11.4,-4.2,{yaw:-1.7,off:1,t:'heavy'});m.say('wren','One hostage in the library with three guards. There are flashbangs on the stores bench.');if(r&&nades)m.f.t=1},
  tick(m){if(!m.f.d&&(nades>0||m.f.t)){m.f.d=1;m.goal=[11.7,1.4,10];m.obj('Breach the library');m.tip(IS_TOUCH?'Open the door, tap Flash, then look away':'Open the door, press G to throw a flashbang, then look away');m.use(11.7,10.4,0,'Open the library',0,()=>{m.open('lib');sfx.doorS();m.f.o=1;m.goal=null;for(const e of foes)if(e.z===m.Z.lib)e.off=false})}
   if(!m.f.o)return false;const n=foes.filter(e=>e.state!=='dead'&&e.z===m.Z.lib).length;m.count=n||null;if(!n&&!m.f.c){m.f.c=1;m.obj('Free the hostage');m.goal=[13.4,1,-3.9]}return!!m.f.free_a}},
 {name:'Atrium',obj:'Clear the atrium',goal:[8.2,1.4,1.2],cp:{pos:[10.2,0,-.9],yaw:1.3,gx:2.2,gz:-.4},open:['side','lib'],
  enter(m,r){if(r)GLASSH.seat(m,2,true);for(const e of foes.slice())if(e.z===m.Z.lib)e.keep=1;m.foe('atrium',-3,8.6,{look:Math.PI/2,route:[[-3,6.4],[-6.4,8.6],[2.6,14.4]]});m.foe('atrium',3.2,-5.6,{yaw:.4,look:.4,route:[[3.2,-5.6],[-3,-5.2]],t:'raider'});m.foe('atrium',-6.4,-1.8,{yaw:.6,look:.6,route:[[-6.4,-1.8],[-5.8,5]],t:'heavy'});m.foe('atrium',6.2,9,{look:Math.PI/2,route:[[6.2,12.6],[6.2,7.6]],yaw:Math.PI,t:'runner'});m.foe('up',.4,15.2,{yaw:0,look:0,route:[[-3,14.9],[3,14.9]],t:'marksman'});
   m.say('wren','Tomas will stay close and get down when it gets loud. He says two more are in the salon upstairs, behind the glass.');m.use(8.8,1.2,0,'Open the atrium door',0,()=>{m.open('atr');sfx.doorS();m.f.o=1;m.goal=null;m.say('wren','Five in the atrium, and one of them is a marksman on the south gallery.')});m.tip(IS_TOUCH?'Hold the yellow button to make a hostage wait':'Hold E next to a hostage to make them wait')},
  tick(m){if(!m.f.o)return false;const n=foes.filter(e=>e.state!=='dead'&&(e.z===m.Z.atrium||e.z===m.Z.up)).length;m.count=n||null;if(!n&&!m.f.c){m.f.c=1;m.obj('Go up the stairs');m.goal=[0,5.4,-15]}return m.f.c&&m.ly>4&&m.lz<-13.9}},
 {name:'Salon',obj:'Take the salon',goal:[-8.2,5.6,-5.3],cp:{pos:[-1,4.2,-17.5],yaw:.6,nades:1,gz:-1.2},open:['side','lib','atr'],
  enter(m,r){if(r)GLASSH.seat(m,3,true);m.foe('salon',-10.4,-.6,{yaw:Math.PI/2,look:Math.PI/2,route:[[-10.4,-.6],[-12.8,-1]]});m.foe('salon',-13.2,.4,{yaw:2.2,t:'runner'});m.foe('salon',-11.2,5.6,{yaw:1.1,t:'heavy'});m.say('wren','Salon is on the west gallery. They are watching the hostages, not you. That wall is plain glass: shoot it out and throw a flashbang through, or use the door.');
   m.use(-7.7,-5.3,GY,'Open the salon',0,()=>{m.open('sal');sfx.doorS()})},
  tick(m){const n=foes.filter(e=>e.state!=='dead'&&e.z===m.Z.salon).length;m.count=n||null;if(!n&&!m.f.c){m.f.c=1;m.obj('Free both hostages');m.open('sal');m.useAt=null;m.goal=[-14.5,5.2,2.2]}return m.f.free_b&&m.f.free_c}},
 {name:'Study',obj:'Find the ambassador',goal:[0,5.6,-22.2],cp:{pos:[-6.6,4.2,-11],yaw:0,nades:1,gz:1.2},open:['side','lib','atr','sal'],
  enter(m,r){if(r)GLASSH.seat(m,4,true);m.foe('study',-3.2,-29.4,{yaw:-1.2,off:1});m.foe('study',2.8,-29.7,{yaw:1.3,off:1,t:'runner'});m.foe('study',4.9,-28,{yaw:.9,off:1,t:'raider'});m.say('wren','Three out of four. The ambassador is in the private study at the north end.');
   m.use(0,-21.5,GY,'Open the study',0,()=>{m.open('stu');sfx.doorS();m.goal=null;m.f.o=1;for(const e of foes)if(e.z===m.Z.study)e.off=false})},
  tick(m){if(!m.f.o)return false;const n=foes.filter(e=>e.state!=='dead'&&e.z===m.Z.study).length;m.count=n||null;if(!n&&!m.f.c){m.f.c=1;m.obj('Free the ambassador');m.goal=[0,5.2,-30.4]}
   if(m.f.free_d&&!m.f.p){m.f.p=1;m.goal=[-.2,5.4,-28.8];m.obj('Take the papers from the desk');m.say('reyne','They knew you were coming. Look on my desk. They were reading from it when you came through the door.');m.use(-.2,-27.9,GY,'Take the papers',.8,()=>{m.f.go=1;sfx.draw()})}return m.f.go}},
 {name:'Broken roof',obj:'Get back to the landing',goal:[0,5.4,-16.5],cp:{pos:[0,4.2,-25.6],yaw:Math.PI,nades:1,gz:-1.2},open:['side','lib','atr','sal','stu'],
  enter(m,r){if(r)GLASSH.seat(m,5,true);m.say('wren','Those are our entry plans, Kestrel. Tonight\'s. Printed at noon, before we had them ourselves.');m.say('wren','Somebody in this city handed them over. We talk about it later. Bring them out.')},
  tick(m,dt){if(!m.f.s){if(m.lz>-20.6){m.f.s=1;m.f.t=0;m.goal=null;m.power=false;sfx.powerDown();m.obj('Hold the landing');m.say('wren','They cut the power. Movement on the roof! Get behind something.')}return false}
   m.f.t+=dt;if(!m.f.a&&m.f.t>3.8){m.f.a=1;for(const[x,z,t]of[[-3,-5],[3.2,-4.6,'runner'],[-3,5.4],[3,8.6]])m.rope(x,z,'atrium',t)}
   if(m.f.a&&!m.f.b&&(m.alive()<=1||m.f.t>20)){m.f.b=1;m.open('ea');m.foe('closet',10,2.7,{awake:1}).z=m.Z.up;m.rope(3.4,5.6,'atrium','runner');m.rope(-3.2,-5.2,'atrium');m.say('wren','East gallery door as well!')}
   m.count=m.f.a?m.alive()||null:null;return m.f.b&&m.alive()===0}},
 {name:'Way out',obj:'Bring everyone to the front doors',goal:[0,1.4,19.8],cp:{pos:[0,4.2,-17],yaw:Math.PI,nades:1,gz:-1.1},open:['side','lib','atr','sal','stu','ea'],
  enter(m,r){if(r)GLASSH.seat(m,6,true);m.power=false;m.say('wren','Roof is clear. The response van is two minutes out, at the main gate. Front doors, all five of you.');
   m.use(0,19.2,0,'Unbar the front doors',1.1,()=>{m.open('front');sfx.doorS();m.f.o=1;m.goal=[0,1.4,38.6];m.obj('Lead everyone to the van');m.foe('garden',-5,31.4,{yaw:2.7,t:'heavy'});m.foe('garden',5.4,30.4,{yaw:-2.6,look:-2.6,route:[[5.4,30.4],[9,31]]});m.foe('garden',6.4,36.4,{yaw:Math.PI,t:'runner'});m.foe('garden',-2.4,36.4,{yaw:Math.PI,look:Math.PI,route:[[-2.4,36.4],[2.2,36.4]],t:'marksman'});m.say('wren','Four left in the garden, watching the main gate with their backs to you. Clear a path before you bring everyone out.')})},
  tick(m){if(!m.f.o)return false;const n=foes.filter(e=>e.state!=='dead'&&e.z===m.Z.garden).length;m.count=n||null;if(!n&&!m.f.c){m.f.c=1;m.open('gl');m.open('gr');sfx.doorS();m.goal=[0,1.4,41.8];m.say('wren','Garden is clear and the van is at the gate. Walk them out.')}
   if(m.f.c){for(const c of m.people)if(c.mode==='follow'&&c.pos.z>38.4){c.mode='safe';c.root.visible=false;m.f.safe=(m.f.safe||0)+1;pop(`${m.f.safe} of 4 at the van`,true)}
    const far=m.people.filter(c=>c.mode==='follow'||c.mode==='wait').sort((a,b)=>b.pos.distanceTo(P.pos)-a.pos.distanceTo(P.pos))[0];if(!far){m.say('reyne','I will not forget this. And I will find out who printed those plans.');m.win();return false}
    m.goal=far.mode==='wait'||far.pos.distanceTo(P.pos)>16?[far.pos.x-m.L.ox,far.pos.y+1.2,far.pos.z]:[0,1.4,41.8]}
   return false}}]};
