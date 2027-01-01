// Firing Line: Low Tide, the level (foreshore, container yard, warehouse, office) and the mission script.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
// Local coordinates: you come in from the sea (+z) and head inland (-z), east is +x. Mud y 0, quay and warehouse floor 2.4, office 6.
const TIDE_X=1300,QY=2.4,OY=6;
function buildTide(){return buildLevel(TIDE_X,B=>{const{b,d,solid,model,sign,rail,door,shade,L,X}=B,tm=(t,x,y)=>tmat(t,x,y),tx=(w,h,f)=>ctex(w,h,f,1),panes=[];
const DK=0x2b3054,DK2=0x232a4c,OR=0xff7a2a,YE=0xffc23c,TE=0x1f6f73,W1=0xdfe3ee,WOOD=0x7a4a38,ST=0x8f98ba,RED=0xb5453c;
const Q={...B,model:(x,y,z,...a)=>B.model(x,y+QY,z,...a),solid:(x1,y1,z1,x2,y2,z2,o)=>B.solid(x1,y1+QY,z1,x2,y2+QY,z2,o),shade:(x,y,...a)=>B.shade(x,y+QY,...a)}; // the same tools, standing on the quay
const mudT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#5d5a78',420,.07);for(let i=0;i<26;i++){g.strokeStyle=i%3?'rgba(40,38,70,.35)':'rgba(140,140,180,.22)';g.lineWidth=2+Math.random()*3;const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x-22,y);g.quadraticCurveTo(x,y-7,x+24,y+2);g.stroke()}}),
 tarT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#5b6488',600,.06);g.strokeStyle='rgba(20,24,60,.4)';g.lineWidth=3;g.strokeRect(0,0,w,h);g.lineWidth=2;for(let i=0;i<5;i++){let x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++)g.lineTo(x+=Math.random()*36-14,y+=Math.random()*36-14);g.stroke()}}),
 quayT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#7c86ac',260,.05);g.fillStyle='rgba(30,34,80,.45)';for(let r=0;r<4;r++){g.fillRect(0,r*64,w,4);for(let x=r%2?64:0;x<w;x+=128)g.fillRect(x,r*64,4,64)}g.fillStyle='rgba(38,82,72,.75)';g.fillRect(0,h*.62,w,h*.38);g.fillStyle='rgba(60,120,96,.6)';for(let i=0;i<34;i++)g.fillRect(Math.random()*w,h*.6,3+Math.random()*7,12+Math.random()*60)}),
 corT=c=>tx(256,128,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle='rgba(12,14,50,.3)';g.fillRect(i*32,0,10,h);g.fillStyle='rgba(255,255,255,.13)';g.fillRect(i*32+18,0,5,h)}g.fillStyle='rgba(12,14,50,.35)';g.fillRect(0,0,w,5);g.fillRect(0,h-6,w,6);for(let i=0;i<14;i++){g.fillStyle='rgba(90,40,30,.28)';g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*5,8+Math.random()*24)}}),
 wallT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#aab2ce',200,.03);g.fillStyle='rgba(30,36,90,.24)';for(let i=0;i<16;i++)g.fillRect(i*16,0,5,h);g.fillStyle='#3a4a80';g.fillRect(0,h*.74,w,h*.26);g.fillStyle='#ff7a2a';g.fillRect(0,h*.72,w,h*.02)}),
 crateT=tx(128,128,(g,w,h)=>{speckle(g,w,h,'#a9744e',90,.05);g.strokeStyle='#6a4030';g.lineWidth=11;g.strokeRect(5,5,w-10,h-10);g.lineWidth=5;for(const y of[42,84]){g.beginPath();g.moveTo(8,y);g.lineTo(w-8,y);g.stroke()}g.lineWidth=9;g.beginPath();g.moveTo(10,h-10);g.lineTo(w-10,10);g.stroke()}),
 offT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#c9c3b8',120,.03);g.fillStyle='#4a5a90';g.fillRect(0,h*.66,w,h*.34);g.fillStyle='rgba(40,40,80,.3)';for(let i=0;i<4;i++)g.fillRect(i*64,0,3,h)});
surf(mudT,{g:.75,n:.8});
const crateM=tm(crateT,1,1);
L.lamps=[];L.beams=[];const glow=(x,z,st,r,c,s,sw)=>L.lamps.push([X(x),z,st,r,c,s,sw]),flood=(x,y,z,ax,az,c)=>L.beams.push([X(x),y,z,ax,az,c]);
const lampB=(x1,y1,z1,x2,y2,z2,c=0xffe2b0)=>{d(x1-.06,y1-.02,z1-.06,x2+.06,y2+.05,z2+.06,DK,{hit:false});d(x1,y1-.05,z1,x2,y1,z2,mb(c),{hit:false})};
const pane=(x,y,z,w,h,dp)=>panes.push({p:[X(x),y,z],s:[w,h,dp],col:{min:new V3(X(x-w/2),y-h/2,z-dp/2),max:new V3(X(x+w/2),y+h/2,z+dp/2),clear:true}});
// a lamp on a pole; it goes out with the power
const mast=(x,z,ax,az,r=5,s=1.05,c=0xffc27a)=>{b(x-.09,QY,z-.09,x+.09,QY+4.3,z+.09,DK);d(x-.3,QY,z-.3,x+.3,QY+.16,z+.3,DK2);const lx=x+ax*.7,lz=z+az*.7;d(Math.min(x,lx)-.05,QY+4.2,Math.min(z,lz)-.05,Math.max(x,lx)+.05,QY+4.32,Math.max(z,lz)+.05,DK);lampB(lx-.26,QY+4.06,lz-.26,lx+.26,QY+4.16,lz+.26);flood(lx,QY+4.05,lz,0,0,0xffd29a);glow(lx,lz,0,r,c,s,1)};
/* ---- containers: 6.1 x 2.44 x 2.6 ---- */
const CC={or:['#c9632f',0x8e3f20],bl:['#3f6aa8',0x27477a],te:['#2f7d7a',0x1c5250],rd:['#a8433f',0x6e2628],gr:['#7d86a4',0x4d5678],ye:['#c99a3a',0x8a6620],kt:['#e0702a',0x9a4418]},CM={};for(const k in CC){const t=corT(CC[k][0]);CM[k]={x:tm(t,3,1),z:tm(t,3,1)}}
L.covers={CON:[],LOW:[],RACK:[]};
const cont=(x,z,ax,k,lab,y=QY,cover=true)=>{const hx=ax==='x'?3.05:1.22,hz=ax==='x'?1.22:3.05,c=CC[k][1];d(x-hx,y,z-hz,x+hx,y+2.6,z+hz,CM[k][ax]);solid(x-hx-.09,y,z-hz-.09,x+hx+.09,y+2.63,z+hz+.09);for(const sx of[-1,1])for(const sz of[-1,1])d(x+sx*hx-.09,y,z+sz*hz-.09,x+sx*hx+.09,y+2.63,z+sz*hz+.09,c);
  for(const yy of[y,y+2.5]){for(const s of[-1,1]){d(x-hx,yy,z+s*hz-.05,x+hx,yy+.12,z+s*hz+.05,c);d(x+s*hx-.05,yy,z-hz,x+s*hx+.05,yy+.12,z+hz,c)}}
  for(const s of[-.75,-.3,.3,.75])ax==='x'?d(x+hx,y+.15,z+s*.95-.03,x+hx+.07,y+2.45,z+s*.95+.03,ST):d(x+s*.95-.03,y+.15,z+hz,x+s*.95+.03,y+2.45,z+hz+.07,ST);
  if(lab)for(const s of[-1,1])ax==='x'?sign(lab,x,y+1.75,z+s*(hz+.03),s>0?0:Math.PI,3.2,.6,'#f3efe8',CC[k][0]):sign(lab,x+s*(hx+.03),y+1.75,z,s*Math.PI/2,3.2,.6,'#f3efe8',CC[k][0]);
  if(y===QY){shade(x,y+.012,z,hx*2.7,hz*2.7);if(cover)L.covers.CON.push([x-hx,z-hz,x+hx,z+hz])}};
const crate=(x1,z1,x2,z2,h=1.15,y=QY,cov=true)=>{b(x1,y,z1,x2,y+h,z2,crateM,{kind:'wood'});shade((x1+x2)/2,y+.012,(z1+z2)/2,(x2-x1)*1.6,(z2-z1)*1.6);if(cov)L.covers.LOW.push([x1,z1,x2,z2])};
/* ---- the foreshore: mud at low tide ---- */
b(-16.4,-.4,44,16.4,0,66,tm(mudT,8,6),{kind:'mat'});solid(-16.4,0,65.7,16.4,8,66);
for(const[x,z,r]of[[-6,60,1.7],[2,62.6,2.2],[11.6,58,1.9],[-13,54.6,1.3],[1.2,48.4,1.6],[13,48.6,1.4],[-7.4,50.4,1.2]]){pool(L.root,X(x),.02,z,r*1.32,r*.64,z);model(x,.006,z,z,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.01,18),mb(0x2b3f80));q.scale.set(1.3,1,.62);q.userData.noInk=true;g.add(q);const e=new THREE.Mesh(new THREE.CylinderGeometry(r*.7,r*.7,.012,16),mb(0x3d58a4));e.scale.set(1.2,1,.4);e.position.x=r*.2;e.userData.noInk=true;g.add(e)},'mat')}
for(const s of[-1,1]){b(s>0?16.4:-16.8,0,44,s>0?16.8:-16.4,4.6,66,tm(quayT,8,1.6),{kind:'concrete'});solid(s>0?16.4:-16.8,4.6,10,s>0?16.8:-16.4,14,66,{clear:true})}
const rock=(x,z,s,h=1)=>{model(x,0,z,x*3,g=>{ell(.95*s,.8*s*h,.75*s,mt(0x5a5f86),0,.3*s,0,g);ell(.6*s,.55*s*h,.6*s,mt(0x474c74),.6*s,.2*s,.25*s,g);ell(.5*s,.4*s,.55*s,mt(0x3b6a5c),-.55*s,.18*s,-.2*s,g)},'concrete');solid(x-.8*s,0,z-.62*s,x+.8*s,1.02*s*h,z+.62*s);shade(x,.012,z,3*s,2.4*s)};
rock(-12.6,59,1.2);rock(11.5,62.5,1.4);cont(-1.7,59.8,'z','rd','',0,false);shade(-1.7,.012,59.8,3.6,8);rock(12.6,53,1.3);rock(-14.6,50.6,1.1);rock(.9,52,1.1);
// a barge left lying on the mud: the big screen between you and the steps
model(-5.8,0,54.6,0,g=>{const h=ext([[-3.6,.05],[3.2,.05],[4.3,1.75],[4.1,2.0],[-3.9,2.0],[-4,.6]],2.7,mt(0x7a3f3a),g,.08);h.rotation.set(0,0,0);g.rotation.set(0,Math.PI/2,0);bm(2.9,.16,8,mt(0x4a2a30),0,2.03,0,g);bm(2.1,1.0,1.9,mt(W1),0,2.55,2.4,g);bm(2.14,.4,1.4,mt(0x27346b),0,2.75,2.4,g);bm(2.3,.1,2.1,mt(OR),0,3.1,2.4,g);bm(.1,2.4,.1,mt(DK),0,3.2,-1.4,g)});solid(-9.9,0,53.2,-1.8,2.1,56);solid(-4.56,2.1,53.44,-2.24,3.16,55.76);shade(-5.8,.012,54.6,10,4.6);L.covers.BAR=[-9.9,53.2,-1.8,56];
// the boat that dropped you
model(-10.6,0,63.4,.5,g=>{ext([[-1.5,.05],[1.3,.05],[1.9,.5],[-1.5,.42]],1.1,mt(DK),g,.08);for(const s of[-1,1]){const t=cz(.2,.2,3,mt(0x3f4a86),-1.6,.48,g,s*.62,12);t.userData.noInk=true}bm(.4,.4,.3,mt(OR),0,.7,1.6,g)});solid(-11.9,0,61.9,-9.3,.6,64.9);
// steps up the quay wall
for(let i=0;i<8;i++){b(-13,0,44,-10.5,.3*(i+1),48-i*.5,i%2?0x8d99bd:0x98a4c6,{kind:'concrete'});d(-13,.3*(i+1)-.02,47.9-i*.5,-10.5,.3*(i+1)+.012,48.01-i*.5,i<5?0x3b6a5c:0xb8c0da)}
for(const x of[-13.25,-10.5])b(x,0,44,x+.25,1.1,48.2,ST,{kind:'concrete'});for(const x of[-13.12,-10.38])rail(x,44,x,47.9,QY-1.2,{see:true,top:2.6});glow(-11.7,45,0,3,0x9fc0ff,.45);
/* ---- the jetty, on its piles ---- */
b(4,2.1,44,9,QY,62,tm(T.wood,3,12),{kind:'wood'});for(const s of[4,8.8])d(s,1.95,44,s+.2,2.12,62,WOOD);for(let z=46.5;z<62;z+=5)for(const x of[4.5,8.5]){model(x,0,z,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.2,.23,2.1,10),mt(0x5e4a4a));q.position.y=1.05;g.add(q);const w=new THREE.Mesh(new THREE.CylinderGeometry(.235,.25,.9,10),mt(0x3b6a5c));w.position.y=.45;g.add(w)},'wood');solid(x-.22,0,z-.22,x+.22,2.1,z+.22);shade(x,.012,z,1,1)}
rail(4.08,44.2,4.08,61.9,QY,{see:true});rail(8.92,44.2,8.92,61.9,QY,{see:true});rail(4.1,61.9,8.9,61.9,QY,{see:true});
for(const z of[48.5,58.5]){d(4.02,QY,z-.05,4.12,QY+3,z+.05,DK,{hit:false});d(4.02,QY+2.9,z-.05,5,QY+3,z+.05,DK);lampB(4.7,QY+2.78,z-.2,5.1,QY+2.9,z+.2);flood(4.9,QY+2.76,z,0,0,0xffd29a);glow(5.4,z,0,4,0xffc27a,1)}
/* ---- the quay and the container yard ---- */
b(-16.4,0,10.4,16.4,QY,44,tm(tarT,12,12),{kind:'concrete'});d(-16.4,0,44,16.4,QY-.02,44.05,tm(quayT,8,1));d(-16.4,QY,43.3,16.4,QY+.02,43.55,YE);d(-16.4,QY-.25,43.95,16.4,QY+.04,44.12,ST);
for(const[a,c]of[[-16.3,-13.3],[-10.2,4],[9,16.3]])rail(a,43.85,c,43.85,QY,{see:true});for(const x of[-15,-8,-2,2.6,11,15])model(x,QY,43,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.15,.2,.42,12),mt(DK2));q.position.y=.21;g.add(q);const e=new THREE.Mesh(new THREE.CylinderGeometry(.24,.2,.1,12),mt(DK));e.position.y=.45;g.add(e)});
const fw=(x1,z1,x2,z2,y1=QY,y2=QY+3.6)=>{b(x1,y1,z1,x2,y2,z2,tm(corT('#59648f'),Math.max(x2-x1,z2-z1)/2.6,1));d(x1-.04,y2,z1-.04,x2+.04,y2+.1,z2+.04,ST)};
fw(-16.4,10.4,-16,44);fw(16,10.4,16.4,24);fw(16,25.4,16.4,44);fw(16,24,16.4,25.4,QY+2.3);door('gh',16,QY,24,16.4,QY+2.3,25.4,[0,1.45],RED);
// guard hut behind that door
b(16.4,QY-.3,22.4,19.6,QY,27,DK2);for(const[x1,z1,x2,z2]of[[16.4,22,19.6,22.4],[16.4,27,19.6,27.4],[19.6,22,20,27.4]])b(x1,QY,z1,x2,QY+2.8,z2,ST);b(16.4,QY+2.8,22,20,QY+3,27.4,DK);
sign('GATE HOUSE',15.97,QY+2.75,24.7,-Math.PI/2,1.7,.4,'#f3efe8','#1f6f73');
cont(-11.95,39.2,'x','bl','NORSA LINE');cont(-5.5,36,'z','rd');cont(1.5,39.5,'x','gr');cont(8.5,36.5,'z','te','PORT ASTER');cont(8.5,36.5,'z','or','',QY+2.63,false);cont(-12,31,'z','ye');cont(-1,31.5,'x','te','NORSA LINE');cont(5,28,'z','bl');cont(12.8,31,'z','rd','KELLER MARITIME');cont(-7.5,25.5,'x','or','PORT ASTER');cont(-7.5,25.5,'x','bl','',QY+2.63,false);cont(.5,22.5,'z','gr');cont(9.5,20.5,'x','ye','NORSA LINE');cont(-13.4,20,'z','te');cont(-5.5,17.4,'x','rd');cont(12.8,31,'z','gr','',QY+2.63,false);
for(const q of[[3.2,42,4.5,43],[-8.9,31.6,-7.8,32.8],[9.4,29.4,10.6,30.6],[-1.6,35.4,-.4,36.5],[4.2,20.4,5.3,21.6],[13.4,14,14.8,15.4],[2.4,16.2,3.7,17.3],[-9.6,13.2,-8.4,14.3]])crate(...q);
crate(-8.7,31.8,-7.9,32.6,.8,QY+1.15,false);crate(13.7,14.2,14.6,15,.8,QY+1.15,false);
for(const[x,z]of[[-15.4,42.6],[-15.2,36.2],[7,31.8],[-3.2,24],[14.6,18.6]])model(x,QY,z,0,g=>{for(const[a,e,c]of[[0,0,0x2f7d85],[.62,.1,OR],[.24,.6,0x3f5a9c]]){const q=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.86,14),mt(c));q.position.set(a,.43,e);g.add(q);for(const y of[.28,.58]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.295,.295,.04,14),mt(DK));r.position.set(a,y,e);g.add(r)}}}),solid(x-.3,QY,z-.3,x+.92,QY+.86,z+.9),shade(x+.3,QY+.012,z+.25,2,1.9);
// lookout platform on the west side
for(let i=0;i<12;i++){b(-15.95,QY,31.5,-14.55,QY+.3*(i+1),37.5-i*.5,0x9aa4c4);d(-15.95,QY+.3*(i+1),37.42-i*.5,-14.55,QY+.3*(i+1)+.012,37.51-i*.5,YE)}
b(-15.95,OY-.2,27.6,-12.4,OY,31.5,tm(T.wood,2,2),{kind:'wood'});for(const[x,z]of[[-15.8,27.8],[-12.6,27.8],[-13.8,31.3]])d(x-.08,QY,z-.08,x+.08,OY-.2,z+.08,DK);rail(-14.5,31.7,-14.5,37.4,QY+1.9,{block:false});solid(-14.6,QY,31.6,-14.45,OY+2.6,37.5,{clear:true,rail:true});
for(const[x1,z1,x2,z2]of[[-12.5,27.6,-12.4,31.5],[-15.95,27.6,-12.4,27.7],[-14.5,31.4,-12.4,31.5]]){b(x1,OY,z1,x2,OY+.88,z2,0x5f6c98);d(x1-.03,OY+.88,z1-.03,x2+.03,OY+.95,z2+.03,OR);solid(x1-.03,OY+.8,z1-.03,x2+.03,OY+.95,z2+.03);solid(x1,OY+1,z1,x2,OY+3.2,z2,{clear:true,rail:true})}
d(-15.95,OY+2.4,27.6,-12.4,OY+2.5,31.5,DK);for(const[x,z]of[[-15.85,27.7],[-12.5,27.7],[-12.5,31.4]])d(x-.05,OY,z-.05,x+.05,OY+2.4,z+.05,DK,{hit:false});glow(-13.4,29.4,1,2.2,0xffc27a,.4);
mast(-7.6,39.3,0,-1,5);mast(3.2,34.2,-1,0,4.6);mast(10.9,26.8,-1,0,5);mast(-3,28.9,0,-1,4.4);mast(-9.6,21.8,1,0,4.6);mast(5.8,14.4,-1,0,5.4,1.1);glow(14.6,24.7,0,3,0xffb870,.8,1);lampB(15.7,QY+2.95,24.4,15.95,QY+3.05,25);
// gantry crane over the yard, with a box still on the hook
for(const s of[-1,1])for(const z of[21.4,27.8]){d(s*15.7-.22,QY,z-.22,s*15.7+.22,14,z+.22,YE)}for(const z of[21.4,27.8])d(-16,13.4,z-.35,16,14.3,z+.35,YE);for(const x of[-15.7,15.7])d(x-.2,13.5,21.4,x+.2,14.1,27.8,YE);d(3.4,13.2,21,6.6,14.8,28.2,DK);for(const z of[23.2,26])d(4.95,11.4,z-.03,5.05,13.3,z+.03,DK2);cont(5,24.6,'z','kt','',8.7,false);
/* ---- warehouse shell ---- */
const wl=(x1,y1,z1,x2,y2,z2,m=wallT)=>b(x1,y1,z1,x2,y2,z2,tm(m,Math.max(x2-x1,z2-z1)/3.4,(y2-y1)/4),{kind:'concrete'}),H=10.4,D0=QY+2.4;
b(-16.4,0,-30.4,16.4,QY,10.4,tm(T.concrete,12,15),{kind:'concrete'});for(const[a,c]of[[-16.4,-12.2],[-10.8,-3.2],[3.2,10.8],[12.2,16.4]])wl(a,QY,10,c,H,10.4);for(const[a,c]of[[-12.2,-10.8],[10.8,12.2]])wl(a,D0,10,c,H,10.4);wl(-3.2,QY+3.6,10,3.2,H,10.4);
wl(-16.4,QY,-30.4,-16,OY,10);wl(-16.4,OY,-30.4,-16,H,-16.8);wl(-16.4,OY,-15.5,-16,H,10);wl(-16.4,OY+2.4,-16.8,-16,H,-15.5);wl(16,QY,-30.4,16.4,H,10);wl(-16,QY,-30.4,6,H,-30);wl(7.4,QY,-30.4,16,H,-30);wl(6,D0,-30.4,7.4,H,-30);
b(-16.4,H,-30.4,16.4,H+.3,10.4,DK);d(-16.8,H-.1,10,16.8,H+.45,10.9,ST);d(-16.4,QY,10.4,-12.4,QY+.5,10.5,DK);d(3.4,QY,10.4,10.6,QY+.5,10.5,DK);d(-10.6,QY,10.4,-3.4,QY+.5,10.5,DK);
door('ww',-12.2,QY,10,-10.8,D0,10.4,[1.45,0],0x3f6f8f);door('we',10.8,QY,10,12.2,D0,10.4,[-1.45,0],0x3f6f8f);door('roll',-3.2,QY,10.02,3.2,QY+3.6,10.3,[6.5,0],0x5f6c98);door('bk',6,QY,-30.4,7.4,D0,-30,[1.45,0],RED);
for(let y=.4;y<3.5;y+=.4)d(-3.2,QY+y,10.4,3.2,QY+y+.05,10.44,DK2);for(const s of[-1,1])d(s*3.3-.12,QY,10.36,s*3.3+.12,QY+3.8,10.6,YE);d(-3.4,QY+3.6,10.36,3.4,QY+3.9,10.6,YE);
sign('PIER 9 COLD STORE',0,8.3,10.44,0,9.6,1.1,'#f7e6bd','#27346b');for(const x of[-11.5,11.5]){sign(x<0?'WEST DOOR':'EAST DOOR',x,D0+.35,10.44,0,1.3,.34,'#f3efe8','#1f6f73');lampB(x-.35,D0+1,10.45,x+.35,D0+1.12,10.8);flood(x,D0+1,10.7,-.28,0,0xffd29a);glow(x,11.8,0,3.6,0xffc27a,1,1)}
for(const x of[-14,-7.6,7.6,14])d(x-1.1,7.6,10.38,x+1.1,8.7,10.44,mb(0xb88a52));lampB(-.6,QY+4.3,10.45,.6,QY+4.42,10.8);
// closets the reinforcements come from
const box3=(x1,z1,x2,z2,y,h=2.8)=>{b(x1,y-.3,z1,x2,y,z2,DK2);b(x1,y+h,z1,x2,y+h+.2,z2,DK)};box3(4.4,-34.4,9,-30.4,QY);for(const[x1,z1,x2,z2]of[[4,-34.4,4.4,-30.4],[9,-34.4,9.4,-30.4],[4,-34.8,9.4,-34.4]])b(x1,QY,z1,x2,QY+2.8,z2,ST);
box3(-20,-18.6,-16.4,-13.6,OY);for(const[x1,z1,x2,z2]of[[-20,-19,-16.4,-18.6],[-20,-13.6,-16.4,-13.2],[-20.4,-19,-20,-13.2]])b(x1,OY,z1,x2,OY+2.8,z2,ST);door('fire',-16.4,OY,-16.8,-16,OY+2.4,-15.5,[0,1.4],RED);
// roof trusses and hanging lamps
for(let z=-26;z<10;z+=6){d(-16,H-.9,z-.1,16,H-.75,z+.1,DK);for(let x=-14;x<16;x+=4)d(x-.05,H-.9,z-.05,x+.05,H,z+.05,DK2)}
for(const[x,z,r]of[[-6.1,1.4,4.4],[-6.1,-8,4],[0,3,4.2],[0,-7.4,4.2],[6.1,-1.6,4.2],[12.6,-3,4.2],[12.6,6,3.6],[-12.4,3.4,4],[3,-17,4.6],[9.4,-21,4.2],[-3.6,-22.6,4.4]]){d(x-.02,8.2,z-.02,x+.02,H-.8,z+.02,DK2);model(x,8,z,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.12,.46,.3,16,1,true),mt(TE));q.material.side=THREE.DoubleSide;g.add(q);const e=new THREE.Mesh(new THREE.CircleGeometry(.38,16).rotateX(Math.PI/2),mb(0xffe8bc));e.position.y=-.1;g.add(e)});flood(x,7.9,z,0,0,0xffe0b0);glow(x,z,0,r,0xffdcae,1.05,1)}
/* ---- racks ---- */
const rack=(x1,z1,x2,z2)=>{solid(x1-.05,QY,z1-.05,x2+.05,QY+4.7,z2+.05);L.covers.RACK.push([x1,z1,x2,z2]);for(let z=z1;z<z2+.01;z+=(z2-z1)/3)for(const x of[x1,x2])d(x-.05,QY,z-.05,x+.05,QY+4.7,z+.05,OR);const cs=[0x6f82b8,0xa9744e,0x8a5a44,0x4f8a86,0xc0a878,0x5a5f86];
  for(let k=0;k<3;k++){const y=QY+.12+k*1.52;d(x1,y-.1,z1,x2,y,z2,0x3a4a80);let z=z1+.12,n=Math.round(x1*3+z1+k*5);while(z<z2-.6){n++;const l=.7+(Math.abs(n*37)%5)*.19,h=.85+(Math.abs(n*53)%4)*.17,e=Math.min(z2-.08,z+l);d(x1+.08,y,z,x2-.08,y+h,e,cs[Math.abs(n)%6],{kind:'wood'});z=e+.06}}shade((x1+x2)/2,QY+.012,(z1+z2)/2,2.4,(z2-z1)*1.2)};
for(const x of[-9.6,-3.8,2.6,8.4])for(const[a,c]of[[-11,-4.2],[-2.2,5]])rack(x,a,x+1.2,c);
for(const q of[[-7,6.4,-5.2,7.6],[-.9,-4,.9,-2.8],[5.2,-13.6,6.9,-12.4],[-1.4,-14.4,.4,-13.2],[12,-8.2,13.6,-7],[11.2,1.6,12.8,2.8],[-13.6,-2.4,-12.2,-1.2],[-6.4,-19,-5,-17.8],[.6,6.6,2.2,7.7]])crate(...q);crate(12.2,-8,13.2,-7.2,.8,QY+1.15,false);
// the long west wall: pipes, bay numbers, high windows with the moon in them, a switch cabinet and pallets
for(const[y,c]of[[5.1,0xb5453c],[5.36,ST]])model(-15.86,y,-2.6,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,24.6,10,1).rotateX(Math.PI/2),mt(c));q.userData.noInk=true;g.add(q)},'metal');
for(let z=-8;z<9;z+=4)d(-16,5,z-.05,-15.74,5.5,z+.05,DK2);for(const z of[-5.6,.6,6.6]){d(-15.99,7.6,z-1.1,-15.94,8.9,z+1.1,mb(0x3a5296));for(const e of[-1.14,-.03,1.08])d(-15.99,7.55,z+e,-15.9,8.95,z+e+.06,DK);d(-15.99,7.5,z-1.16,-15.88,7.6,z+1.16,DK)}
sign('BAY 1',-15.97,4.2,5.6,Math.PI/2,1.9,.6,'#f3efe8','#27346b');sign('BAY 2',-15.97,4.2,-3.6,Math.PI/2,1.9,.6,'#f3efe8','#27346b');sign('KEEP DOORS SHUT · 4 C',-15.97,4.25,.4,Math.PI/2,2.4,.46,'#1a0d04','#ffc23c');
b(-16,QY,1.9,-15.62,QY+1.9,3.1,0x5f6c98);d(-15.62,QY+.15,1.98,-15.59,QY+1.75,2.48,0x7583b4);d(-15.62,QY+.15,2.52,-15.59,QY+1.75,3.02,0x7583b4);d(-15.6,QY+1.45,2.1,-15.57,QY+1.62,2.36,mb(0x7dffb0));
for(let i=0;i<5;i++)for(let k=0;k<4;k++)d(-15.95,QY+i*.15+.03,-6.9+k*.3,-14.95,QY+i*.15+.14,-6.68+k*.3,i%2?0xa9744e:0x9a6845,{kind:'wood'});solid(-15.97,QY,-6.95,-14.93,QY+.76,-5.75);shade(-15.4,QY+.012,-6.35,1.7,1.9);
d(-15.99,QY+1.05,-1.35,-15.8,QY+1.6,-1.15,0xb5453c);d(-15.99,QY+1.85,-1.45,-15.96,QY+2.1,-1.05,mb(0xf3efe8));
// loading floor
cont(3,-20,'x','kt','KTL 4471');cont(-3,-26.6,'x','gr','NORSA LINE');cont(12.8,-17,'z','bl','PORT ASTER');cont(11.4,-26.4,'x','te');for(const z of[-16.4,-23.4])d(-8,QY,z,10,QY+.012,z+.14,YE,{hit:false});
model(-7.4,QY,-14,.5,g=>{bm(1.05,.75,1.7,mt(YE),0,.62,.2,g);bm(.95,.5,.6,mt(DK),0,1.2,.75,g);for(const s of[-1,1]){bm(.06,1.5,.06,mt(DK),s*.45,1.5,-.35,g);bm(.06,1.4,.06,mt(DK),s*.45,1.5,.85,g);bm(.07,2.2,.09,mt(DK2),s*.28,1.15,-.86,g);bm(.12,.05,1.1,mt(ST),s*.28,.12,-1.45,g);for(const z of[-.45,.75]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.27,.27,.2,14).rotateZ(Math.PI/2),mt(TYRE));w.position.set(s*.52,.27,z);g.add(w)}}bm(1.1,.07,1.4,mt(DK),0,2.26,.25,g)});solid(-8.2,QY,-14.9,-6.5,QY+2.1,-12.8);L.covers.LOW.push([-8.2,-14.9,-6.5,-12.8]);
// tracker, shown once it is on
L.tracker=new THREE.Group();L.live.add(L.tracker);L.tracker.position.set(X(3),QY+1.15,-18.74);bm(.2,.13,.06,mt(DK2),0,0,0,L.tracker);bm(.05,.05,.03,mb(0x7dffb0),.05,0,.03,L.tracker);bm(.012,.14,.012,mt(ST),-.07,.12,0,L.tracker);toonify(L.tracker);
/* ---- stairs, landing and office ---- */
for(let i=0;i<12;i++){b(-16,QY,-15,-14.6,QY+.3*(i+1),-9-i*.5,i%2?0x7f8ab2:0x8a95bc);d(-16,QY+.3*(i+1),-9.08-i*.5,-14.6,QY+.3*(i+1)+.012,-8.99-i*.5,YE)}
solid(-14.6,QY,-15,-14.46,OY+2.8,-9.2,{clear:true,rail:true});rail(-14.5,-15,-14.5,-9.2,QY+1.8,{block:false});
b(-16,OY-.3,-30,-9,OY,-15,DK);d(-16,OY,-30,-9,OY+.008,-17.4,tm(T.wood,3,5));d(-16,OY,-17.4,-9,OY+.008,-15,tm(T.concrete,3,1));for(const z of[-16,-22,-28.6]){b(-9.4,QY,z-.2,-9,OY-.3,z+.2,DK)}d(-9.04,OY-.32,-30,-8.94,OY+.04,-15,YE);d(-14.5,OY-.32,-15.06,-9,OY+.04,-14.96,YE);
rail(-14.4,-15.05,-9.05,-15.05,OY,{see:true});rail(-9.05,-17.3,-9.05,-15.05,OY,{see:true});
const ow=(x1,y1,z1,x2,y2,z2)=>b(x1,y1,z1,x2,y2,z2,tm(offT,Math.max(x2-x1,z2-z1)/2.6,(y2-y1)/2.7),{kind:'concrete'}),OH=8.7;ow(-16,OY,-17.4,-13.2,OH,-17.2);ow(-11.8,OY,-17.4,-9,OH,-17.2);ow(-13.2,OY+2.3,-17.4,-11.8,OH,-17.2);door('of',-13.2,OY,-17.4,-11.8,OY+2.3,-17.2,[1.42,0],TE);
ow(-9.2,OY,-30,-9,OY+1,-17.4);ow(-9.2,OY+2.3,-30,-9,OH,-17.4);b(-16,OH,-30,-9,OH+.15,-17.2,DK);for(let i=0;i<=5;i++){const z=-29.9+i*2.5;ow(-9.2,OY+1,z-.12,-9,OY+2.3,z+.12);if(i<5)pane(-9.1,OY+1.65,z+1.25,.04,1.3,2.26)}d(-9.3,OY+.97,-30,-8.9,OY+1.03,-17.4,OR);sign('SHIFT OFFICE',-12.5,OY+2.5,-17.17,0,1.5,.3,'#f3efe8','#27346b');
b(-14.2,OY,-25,-11.6,OY+.95,-23.8,WOOD,{kind:'wood'});d(-14.3,OY+.95,-25.1,-11.5,OY+1.02,-23.7,0x9a6248);model(-12.9,OY+1.02,-24.4,0,g=>{bm(.5,.03,.36,mt(0xf3efe8),-.6,.02,.1,g,0,.2);bm(.5,.03,.36,mt(0xf3efe8),-.45,.04,-.1,g,0,-.3);bm(.24,.09,.26,mt(RED),.55,.05,0,g);bm(.3,.06,.08,mt(DK2),.55,.13,0,g);bm(.62,.42,.04,mt(DK2),.0,.3,-.28,g);bm(.56,.36,.02,mb(0x4a84d8),0,.3,-.255,g);bm(.1,.1,.1,mt(DK2),0,.05,-.28,g)});
b(-15.95,OY,-29.6,-15.3,OY+2.1,-26.6,0x5f6c98);for(let i=0;i<3;i++)for(let k=0;k<4;k++)d(-15.3,OY+.12+k*.5,-29.55+i,-15.27,OY+.55+k*.5,-28.7+i,0x7583b4);b(-15.6,OY,-20.4,-14.6,OY+.9,-18.4,0x3f5a9c,{kind:'mat'});b(-15.95,OY,-20.4,-15.6,OY+1.3,-18.4,0x35508c,{kind:'mat'});b(-11.2,OY,-29.7,-9.8,OY+1.1,-28.9,crateM,{kind:'wood'});
sign('TONIGHT 02:40 · KESTREL · ALONE',-12.6,OY+1.75,-29.96,0,3.4,.9,'#2b2030','#e8dcc0');for(const x of[-15,-14.4])d(x-.22,OY+1.3,-29.99,x+.22,OY+1.95,-29.95,0xf3efe8);
L.covers.OFF=[[-14.2,-25,-11.6,-23.8],[-15.95,-20.4,-14.6,-18.4]];
for(const[x,z,r]of[[-12.8,-20.4,4],[-12.8,-26.6,4]]){lampB(x-.7,OH-.12,z-.1,x+.7,OH-.04,z+.1);glow(x,z,1,r,0xffe2b8,1.1,1)}lampB(-12.8,OY+3.2,-16.3,-12.2,OY+3.3,-16);glow(-12.5,-16,1,3.2,0xffdcae,.9,1);
/* ---- panels: alarm and fuse box ---- */
const panel=(x,y,z,c,ry)=>model(x,y,z,ry,g=>{bm(.6,.8,.16,mt(c),0,0,0,g);bm(.44,.5,.03,mt(DK2),0,.04,.09,g);bm(.12,.12,.06,mb(c===YE?0xffe08a:0xff4a3a),0,.52,0,g);bm(.08,.14,.05,mt(W1),.14,-.02,.12,g)});
panel(15.86,QY+1.45,22.4,RED,-Math.PI/2);sign('ALARM',15.97,QY+2.2,22.4,-Math.PI/2,.8,.26,'#f3efe8','#b5453c');panel(15.86,QY+1.45,-12,RED,-Math.PI/2);sign('ALARM',15.97,QY+2.2,-12,-Math.PI/2,.8,.26,'#f3efe8','#b5453c');panel(-15.86,QY+1.45,13.6,YE,Math.PI/2);sign('POWER',-15.97,QY+2.2,13.6,Math.PI/2,.8,.26,'#1a0d04','#ffc23c');for(const[a,c]of[[15.9,22.4],[15.9,-12],[-15.9,13.6]])d(a-.04,QY+2.35,c-.04,a+.04,QY+3.5,c+.04,DK2);glow(-14.8,13.6,0,1.9,0xffd070,.5,1);
/* ---- cameras ---- */
b(3.05,QY,24.05,3.25,QY+3.7,24.25,DK);addCam(B,3.15,QY+3.8,24.4,QY,Math.PI,.75,11,{stage:1,last:2});
addCam(B,-7.4,QY+3.5,10.8,QY,Math.PI,.8,12,{stage:1,last:2,ph:2});d(-7.5,QY+3.62,10.4,-7.3,QY+3.72,10.8,DK);
b(-.1,QY,-11.9,.1,QY+3.9,-11.7,DK);addCam(B,0,QY+3.9,-11.5,QY,Math.PI,.3,15,{stage:2,last:2,ph:1});
/* ---- pickups ---- */
for(const[t,x,y,z,s]of[['ammo',-14.8,0,62.6,0],['ammo',-13.2,OY,30.6,1],['flash',14.8,QY,20.8,1],['ammo',14.6,QY,8.8,2],['ammo',-14.8,QY,8.6,2],['ammo',-10.4,OY,-21,3],['flash',-10.4,OY,-26,3],['ammo',-10.4,OY,-22,4],['ammo',4.4,QY,8.6,5],['flash',5.4,QY,8.6,5]])pickup(B,t,x,y,z,s);
// Marr's launch, which only appears once there is water to float it
{const g=L.boat=new THREE.Group();L.live.add(g);g.position.set(X(-11.7),0,51.2);g.rotation.y=Math.PI/2;ext([[-3,.1],[2.4,.1],[3.5,.95],[-3,.85]],2.1,mt(0xf3efe8),g,.1);ext([[-3.02,.5],[3.1,.62],[3.2,.72],[-3.02,.62]],2.16,mt(OR),g,.02);bm(1.7,.08,4.6,mt(WOOD),0,.86,.4,g);bm(1.5,1.0,.9,mt(0x27346b),0,1.35,-.9,g);bm(1.56,.5,.05,mt(GLASS),0,2.0,-1.3,g,-.25);bm(.5,.8,.4,mt(DK2),0,1.0,3.1,g);bm(.2,.12,.1,mb(0xfff0c0),0,1.2,-3.2,g);for(const s of[-1,1])bm(.1,.1,.1,mb(s>0?0x5affa0:0xff5a3a),s*.8,1.95,-.9,g);
 g.traverse(o=>{if(o.isMesh&&!o.material.isMeshBasicMaterial)o.add(new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry,30),lineMat))});toonify(g);casts(g)}
L.beamM=beams(L.beams);L.root.add(L.beamM);L.glass=makeGlass(L,panes);
})}
function tideZones(L){const o=L.ox,c=L.cols,Z={mud:mkZone(o-16,44,o+16,65.5,0,c),jetty:mkZone(o+4,44,o+9,62,QY,c),yard:mkZone(o-16,10.5,o+16,44,QY,c),nest:mkZone(o-16,27.5,o-12.5,31.5,OY,c),ware:mkZone(o-16,-30,o+16,10,QY,c),up:mkZone(o-16,-30,o-9,-15,OY,c),shut:mkZone(o-20,-34,o+20,30,-50,[])},V=L.covers,
   cv=(z,list,low)=>{for(const[a,b,d,e]of list)addCover(z,o+a,b,o+d,e,low)},inY=q=>q[1]>10;
  cv(Z.mud,[V.BAR],false);cv(Z.mud,[[-2.92,56.75,-.48,62.85]],false);cv(Z.mud,[[-13.5,58.3,-11.6,59.7],[11.5,52.2,13.7,53.8],[0,51.3,1.8,52.7]],true);
  cv(Z.yard,V.CON.filter(inY),false);cv(Z.yard,V.LOW.filter(inY),true);cv(Z.ware,V.CON.filter(q=>!inY(q)),false);cv(Z.ware,V.RACK,false);cv(Z.ware,V.LOW.filter(q=>!inY(q)),true);cv(Z.up,V.OFF,true);return Z}

/* ---------- the script (see ferry.js for how stages work) ---------- */
const TIDE={id:'tide',key:'tide',title:'Low Tide',par:'Gold: no deaths, the alarm never raised, under 9 minutes. Silver: two deaths at most.',goldT:540,quiet:4,sneak:true,red:.35,powerAt:i=>i<4,friend:'You hit Captain Marr',
 brief:{text:'The plans that got four people taken at the embassy came from inside the city. Black Tide is moving something out of Pier 9 on the morning tide, and the unit wants to know where it goes. Go in across the mud, put a tracker on container KTL 4471, and leave the way you came. Nobody should know you were there.',steps:['Cross the mud and climb the quay steps','Slip through the container yard into the warehouse','Plant the tracker on container KTL 4471','Search the shift office, then get out'],go:'Go in across the mud'},
 make(){const L=buildTide(),w={L,Z:tideZones(L)},o=L.ox,E=new THREE.Group();E.position.set(o,0,10);L.root.add(E);const n=nightSky(E);n.moon.position.set(-70,80,100);n.moon.lookAt(E.position);
  w.sea=new THREE.Mesh(new THREE.PlaneGeometry(500,500).rotateX(-Math.PI/2),seaMat(waveT()));w.sea.material.map.repeat.set(42,42);w.sea.position.set(o,-.22,0);L.root.add(w.sea);
  // cranes and ships across the water
  const far=(a,b1,c,x,y,z,m)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(a,b1,c),mb(m));q.position.set(x,y,z);E.add(q)};for(const[x,z]of[[-70,92],[-46,104],[58,96]]){for(const s of[-5,5])far(1,26,1,x+s,12,z,0x222c5c);far(40,1.6,1.6,x+6,25,z,0x222c5c);far(1,10,1,x,30,z,0x222c5c);far(.7,.7,.7,x,35.4,z,0xff5a4a)}far(54,8,8,10,2,118,0x1c2550);far(9,9,7,30,9,118,0x222c5c);for(let i=0;i<9;i++)far(4.6,3.4,5,-12+i*4.9,7.5,118,[0x5a3440,0x2f4a78,0x2c5a5c][i%3]);for(let i=0;i<4;i++)far(.9,.9,.4,27+i*1.9,11,114.3,0xffe2a8);
  const c=w.marr=mkFoe(0,0,Math.PI,arenaZone,'raider',CAP());L.boat.add(c.root);c.pos.set(.05,.9,1);c.yaw=-Math.PI/2;poseFoe(c,0);
  w.light={lamps:bakeLamps(L.lamps,L.cols.filter(c=>!c.clear),o-17,-31,o+20,67,5.6,[3.9,7.6]),dir:new V3(-.42,1,.4).normalize(),casters:[casterFrom(L.shapes,b=>b.min.y<5.2&&b.max.y>.05),casterFrom(L.shapes,b=>b.max.y>6.1&&b.min.y<8.6&&b.max.y<10)]};L.root.traverse(q=>{if(q.isMesh)q.updateMatrixWorld()});return w},
 look(m){const y=m.ly,z=m.lz;if(z>44||y<2.1)return'shore';if(z>10.2)return m.power?'yard':'shore';return m.power?'ware':'wdark'},
 fall(m){if(m.i>=5&&m.ly<1.5)MS.over(false,'The tide took you')},
 scenery(m,dt,w){const up=m.i>=5,t=up?1.85:-.22;w.sea.position.y+=(t-w.sea.position.y)*(m.f.sea===undefined?(m.f.sea=1):Math.min(1,dt*.4));w.sea.material.map.offset.y=(clock*.04)%1;w.sea.material.map.offset.x=Math.sin(clock*.1)*.02;
  const L=w.L,b=L.boat;b.visible=up;if(up){b.position.set(L.ox-11.7,w.sea.position.y-.35+Math.sin(clock*1.1)*.05,48.6+(m.f.boat?0:15)*(1-(m.f.bk||0)));b.rotation.z=Math.sin(clock*.9)*.025;b.rotation.y=-Math.PI/2;if(m.f.boat)m.f.bk=Math.min(1,(m.f.bk||0)+dt*.3);w.marr.yaw=Math.PI/2+.2;poseFoe(w.marr,0);w.marr.head.rotation.y=Math.sin(clock*.7)*.4}
  L.tracker.visible=m.i>=3||!!m.f.tr;if(L.tracker.visible)L.tracker.children[1].visible=(clock%1)<.55},
 // what is wired up in the yard: the alarm panel and the fuse box
 yardKit(m){setAlarm(m,15.86,QY,22.4,'yard',[15.2,22.4],()=>{m.open('gh');sfx.doorS();for(const[x,z,t]of[[17.6,24.2],[18.4,25.4,'runner'],[17.6,26],[18.8,23.6,'heavy']].slice(-TIDE.room(m)))m.foe('shut',x,z,{awake:1,slow:.4,t}).z=m.Z.yard,TIDE.floor(m)});
  if(m.power)m.extra.push({id:'fuse',x:m.L.ox-15.3,y:QY,z:13.6,hold:.9,label:'Cut the power',fn:()=>{m.power=false;sfx.powerDown();m.say('wren','Lights are out, and the cameras with them. Someone will come to look at that box. Do not be next to it.');const e=foes.filter(e=>e.state==='patrol'&&e.z===m.Z.yard&&!e.off).sort((a,b)=>a.pos.distanceTo(P.pos)-b.pos.distanceTo(P.pos))[0];if(e)curious(e,new V3(m.L.ox-14.4,QY,14))}})},
 wareKit(m){setAlarm(m,15.86,QY,-12,'ware',[15.2,-12],()=>{m.open('bk');sfx.doorS();for(const[x,z,t]of[[6,-32],[7.4,-32.4,'runner'],[6.6,-33.4],[5.2,-33,'heavy']].slice(-TIDE.room(m)))m.foe('shut',x,z,{awake:1,slow:.4,t}).z=m.Z.ware,TIDE.floor(m)})},
 // how many the alarm brings: four, or fewer if plenty are already up and about
 room(m){return Math.max(2,Math.min(4,10-m.about()))},
 floor(m){for(const e of foes)if(e.pos.y<-20){e.pos.y=e.z.y;poseFoe(e,0)}},
 yardCrew(m){m.foe('yard',-9,30,{yaw:0,look:0,route:[[-9,28.6],[-9,35.2]]});m.foe('yard',2.9,30,{t:'runner',yaw:0,look:.5,route:[[2.9,28.4],[2.7,36]]});m.foe('yard',8.8,27,{t:'heavy',yaw:.4,look:.4,route:[[8.6,27.4],[8.2,23.2]]});m.foe('yard',-4.6,21.4,{yaw:-1.2,look:-1.4,route:[[-3,21],[-9,20]]});m.foe('nest',-13.4,29.4,{t:'marksman',yaw:-1.5,look:-1.4});m.foe('yard',2,13,{yaw:Math.PI/2,look:.2,route:[[5,12.8],[-6.6,12.6]]})},
 wareCrew(m){m.foe('ware',-6.1,-1,{yaw:0,look:0,route:[[-6.1,-10],[-6.1,3.6]]});m.foe('ware',6.1,-7,{t:'runner',yaw:0,look:.4,route:[[6.1,-10.4],[6.1,2.6]]});m.foe('ware',11.6,-4,{yaw:0,look:.3,route:[[11,-10.4],[11.2,-.4]]});m.foe('ware',0,-16.4,{t:'heavy',yaw:-1.4,look:-1.2,route:[[-3,-16.4],[7.4,-15.6]]});m.foe('ware',5,-23.6,{yaw:1.5,look:1.3,route:[[7.4,-23.6],[-2.6,-23.2]]})},
 stages:[
 {name:'Foreshore',obj:'Cross the mud to the quay steps',goal:[-11.7,1.4,47.6],cp:{pos:[-6.2,0,62.8],yaw:.1},
  enter(m){m.foe('mud',-11.6,51.6,{yaw:.5,look:.5,route:[[-11.8,51.4],[-2,49.6]]});m.foe('jetty',6.6,50,{yaw:0,look:-1.2,route:[[6.4,47],[6.6,59]]});
   m.say('halden','Kestrel, Commander Halden. I asked for you by name tonight. Quiet in, quiet out, and nobody will ever know we were there.');m.say('wren','Wren here too. Tide is out for another twenty minutes. One guard on the mud, one on the jetty. The steps are to the left, past that barge.');
   m.tip(IS_TOUCH?'Shadow hides you. Push the stick gently to walk quietly':'Shadow hides you · Hold Shift to walk quietly')},
  tick(m){if(m.lz<57&&!m.f.t){m.f.t=1;m.tip(IS_TOUCH?'Tap the yellow button right behind a guard to take them down':'Press E right behind a guard to take them down')}if(m.lz<49.4&&m.lx<-9&&!m.f.up){m.f.up=1;m.goal=[-11.7,3.8,42.6];m.obj('Go up the quay steps')}return m.ly>2.2&&m.lz<43.6}},
 {name:'Container yard',obj:'Get into the warehouse',goal:[-11.5,3.8,10.4],cp:{pos:[-11.8,QY,42.6],yaw:-1.2},
  enter(m){TIDE.yardCrew(m);TIDE.yardKit(m);m.say('wren','Six in the yard, one of them up on the platform with a long rifle. There are cameras too. Stay out of the light they throw.');m.say('wren','The alarm panel is by the gate house, the fuse box is by the west door. Cut either one and this gets easier. If somebody sees you, stop them before they reach that panel.');
   for(const[x,id]of[[-11.5,'ww'],[11.5,'we']])m.extra.push({id,x:m.L.ox+x,y:QY,z:10.7,hold:.5,label:'Open the door',fn:()=>{m.open(id);sfx.doorS()}})},
  tick(m){m.goal=m.lx>4?[11.5,3.8,10.4]:[-11.5,3.8,10.4];return m.lz<9.4&&m.ly>2}},
 {name:'Warehouse',obj:'Plant the tracker on KTL 4471',goal:[3,3.6,-18.6],cp:{pos:[-13.4,QY,8.4],yaw:-.3},open:['ww'],
  enter(m,r){m.drop('mud');m.drop('jetty');for(const e of foes)if(e.state==='patrol'&&(e.z===m.Z.yard||e.z===m.Z.nest))e.off=true;m.extra=[];TIDE.wareCrew(m);TIDE.wareKit(m);m.say('wren','You are in. Five on the floor and a camera down the middle aisle. KTL 4471 is the orange one at the back.');
   m.use(3,-18.2,QY,'Plant the tracker',2.2,()=>{m.f.tr=1;sfx.twist();sfx.magIn()})},
  // whoever is still outside stays outside: a fight in the yard must not follow you through a shut wall
  tick(m){if(!m.f.dr&&m.lz<4){m.f.dr=1;m.drop('yard');m.drop('nest')}return!!m.f.tr}},
 {name:'Shift office',obj:'Search the shift office',goal:[-12.5,7.4,-17.3],cp:{pos:[-7.6,QY,-20.6],yaw:.6},open:['ww'],
  enter(m,r){m.f.tr=1;TIDE.wareKit(m);m.foe('up',-10.6,-16.2,{yaw:-1.5,look:-1.5});m.foe('up',-13.2,-27.4,{yaw:.2,look:.2,off:1});m.say('wren','The tracker is talking. That is what we came for, but there is a shift office up those stairs, and I would like to know who they answer to.');
   m.use(-12.5,-16.9,OY,'Open the office',0,()=>{m.open('of');sfx.doorS();for(const e of foes)if(e.z===m.Z.up)e.off=false;m.goal=[-12.4,7.3,-24.4];m.obj('Answer the phone');
    m.use(-12.35,-23.5,OY,'Pick up the phone',.6,()=>{m.f.go=1;sfx.click(AC?AC.currentTime:0,900)})})},
  // nobody can listen to a phone with a guard shooting at them
  tick(m){const e=foes.filter(e=>e.z===m.Z.up&&e.state!=='dead'&&e.state!=='patrol'&&!e.off).sort((a,b)=>a.pos.distanceTo(P.pos)-b.pos.distanceTo(P.pos))[0];if(m.f.go&&e){if(!m.f.w){m.f.w=1;m.goal=null;m.obj('Deal with the guards up here first')}m.count=foes.filter(e=>e.z===m.Z.up&&m.mine(e)&&e.state!=='patrol').length}return m.f.go&&!e}},
 {name:'The call',obj:'Listen',cp:{pos:[-12.6,OY,-22.6],yaw:.2,nades:1},open:['ww','of'],
  enter(m,r){m.f.tr=1;m.alarm=null;m.extra=[];for(let i=foes.length;i--;)foes[i].off=true;for(const z of['up','ware','yard','nest'])m.drop(z);
   if(!r){m.say('halden','It loads at four. The embassy plans were the last of it, and nobody looks twice at paper with my name on.');m.say('halden','Kestrel is on the quay tonight. I sent them there myself. See that they do not leave it.')}
   m.say('wren','Kestrel. That voice is Commander Halden. That is our own commander.');m.say('halden','Kestrel, Halden. Fine work. Walk out to the end of the jetty, there is a boat waiting for you.');m.say('wren','There is no boat. I would know. Get away from those windows!')},
  tick(m,dt){m.f.t=(m.f.t||0)+dt;if(!m.f.s){if(m.lines.length||m.line&&m.lineT>1.2)return false;m.f.s=1;m.f.t=0;m.power=false;sfx.powerDown();m.obj('Hold the office');return false}
   if(!m.f.a&&m.f.t>3.4){m.f.a=1;m.open('roll');sfx.doorS();for(const[x,z,t]of[[-1.6,12.4],[1.4,12.8,'runner'],[0,14],[2.4,14.4,'heavy']])m.foe('shut',x,z,{awake:1,slow:.8,t}).z=m.Z.ware;TIDE.floor(m);m.say('wren','Four through the main door, below you. The office has the height, use it.')}
   if(m.f.a&&!m.f.b&&(m.alive()<=1||m.f.t>24)){m.f.b=1;m.open('fire');sfx.doorS();for(const[x,z,t]of[[-18,-16.2,'runner'],[-18.8,-15.2]])m.foe('shut',x,z,{awake:1,slow:1.2,t}).z=m.Z.up;m.open('bk');for(const[x,z,t]of[[6.4,-32.4],[7,-33.4,'raider']])m.foe('shut',x,z,{awake:1,slow:.6,t}).z=m.Z.ware;TIDE.floor(m);m.say('wren','Fire door on the landing! And two more from the back.')}
   m.count=m.f.a?m.alive()||null:null;if(m.f.b&&!m.alive()&&!m.f.c){m.f.c=1;m.obj('Leave by the main door');m.goal=[0,3.8,10.2];m.say('wren','That is all of them inside. Go out by the main door. I have called in a favour, and it is on its way.')}return m.f.c&&m.lz>10.9}},
 {name:'High water',obj:'Get to the quay steps',goal:[-11.7,3.8,43.4],cp:{pos:[-4.8,QY,14.6],yaw:Math.PI-.4,nades:1},open:['ww','of','roll','fire','bk'],
  enter(m){m.f.tr=1;m.power=false;m.foe('yard',-9,34,{yaw:Math.PI,look:Math.PI,route:[[-9,34],[-9,29.4]]});m.foe('yard',2.8,35,{t:'runner',yaw:Math.PI,look:-2.4,route:[[2.8,35],[2.8,29.4]]});m.foe('yard',6.6,42,{t:'heavy',yaw:Math.PI,look:Math.PI,route:[[6.6,42],[1,42.2]]});m.foe('yard',-6,42,{yaw:-2.4,look:-2.4,route:[[-6,42],[-12,42.2]]});m.foe('nest',-13.4,29.4,{t:'marksman',yaw:Math.PI,look:-2.6});
   m.say('wren','They are all watching the jetty, waiting for you to walk out on it. Use that. The mud is gone, the tide is right up to the steps.');m.say('marr','Kestrel, this is Marr. You will not remember my launch, but I remember you. Get to the steps and I will be there.');
   m.f.jump=()=>m.use(-11.7,43.2,QY,'Jump aboard',0,()=>{if(m.f.won)return;m.f.won=1;m.lines=[];m.say('marr','Low tide is over. Get down, and hold on to something.');m.say('wren','The tracker is still talking. Wherever that box goes, we get there first. And Halden has no idea.');m.win()})},
  tick(m){const f=m.f;if(!f.boat&&(m.lz>34||!m.alive())){f.boat=1;m.say('marr','I see the quay. Coming in now, no lights.')}
   if(f.boat&&f.bk<1&&!f.wt&&m.lz>40&&m.lx<-7){f.wt=1;m.obj('Wait for the launch')}if(f.bk>=1&&!f.us){f.us=1;m.obj('Jump aboard');f.jump()}return false}}]};
