// Firing Line: Night Ferry, the level (geometry, doors, pickups, enemy zones) and the mission script.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
// Local coordinates: the ship sails towards -z, starboard is +x. Car deck y 0, catwalk 3.3, passenger deck 6, bridge 7.8.
const FERRY_X=500;
// a fuel truck, the same size as the other trucks
function tanker(B,x,z){B.model(x,0,z,0,g=>{const cyl=(r,l,m,u,y)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,26).rotateX(Math.PI/2),mt(m));q.position.set(0,y,u);g.add(q);return q};cyl(1.06,4.9,0xe7e4ee,1.0,1.98);for(const u of[-1.46,3.46]){const q=cyl(1.0,.16,0xb9c1d6,u,1.98);q.scale.set(1,1,1)}for(const u of[-.7,1,2.7])cyl(1.085,.1,0x8f98ba,u,1.98).userData.noInk=true;
    for(const k of[-1,1]){bm(.03,.3,4.8,mt(0xff7a2a),k*1.055,2.1,1.0,g);bm(.1,.5,4.6,mt(0x3a3f5c),k*.9,1.0,1.0,g)}bm(.5,.1,4.3,mt(0x3a3f5c),0,3.06,1,g);for(const u of[-.4,1,2.4]){const q=new THREE.Mesh(new THREE.CylinderGeometry(.26,.28,.16,16),mt(0x3a3f5c));q.position.set(0,3.14,u);g.add(q)}
    bm(2.1,.3,6.7,mt(0x3a3f5c),0,.7,.05,g);bm(2.2,.16,.1,mt(0x3a3f5c),0,.55,3.5,g);bm(1.5,.5,.3,mt(0xc8503a),0,1.05,3.5,g);for(const k of[-.45,0,.45]){const q=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.16,12).rotateX(Math.PI/2),mt(0xd9a441));q.position.set(k,1.05,3.7);g.add(q)}
    for(let i=0;i<7;i++)bm(.5,.035,.04,mt(0xb9c1d6),-.55,1.35+i*.28,3.58,g);for(const k of[-.8,-.3])bm(.04,2,.04,mt(0xb9c1d6),k,2.2,3.58,g);
    ext([[1.62,.5],[3.4,.5],[3.5,.9],[3.44,1.5],[3.1,2.45],[1.62,2.55]],2.2,mt(0xc8503a),g,.06);ext([[3.5,1.5],[3.16,2.34],[3.06,2.34],[3.38,1.48]],1.9,mt(GLASS),g,.01);
    for(const k of[-1,1]){bm(.03,.62,.8,mt(GLASS),k*1.11,1.9,-2.4,g);bm(.4,.2,.06,mb(0xfff0c0),k*.75,.95,-3.5,g);bm(.16,.3,.06,mb(0xe0483a),k*1.0,.75,3.52,g)}
    wheels(g,[2.5,-1.5,-2.5],1.04,.46)});B.sign('FUEL',x-1.1,2.1,z+1,-Math.PI/2,1.7,.56,'#1a0d04','#ffc23c');
  B.solid(x-1.2,0,z-1.55,x+1.2,3.1,z+3.55);B.solid(x-1.1,0,z-3.5,x+1.1,2.55,z-1.55);B.shade(x,.012,z,3,8)}
function buildFerry(){return buildLevel(FERRY_X,B=>{const{b,d,solid,model,sign,rail,door,shade,L,X}=B;
const tx=(w,h,f)=>ctex(w,h,f,1),
 plate=(c,l)=>tx(256,256,(g,w,h)=>{speckle(g,w,h,c,260,.035);g.strokeStyle=l;g.lineWidth=3;g.strokeRect(1,1,w-2,h-2);g.fillStyle=l;for(const x of[14,w/2,w-14])for(const y of[14,h-14]){g.beginPath();g.arc(x,y,4,0,7);g.fill()}}),
 deckT=plate('#6f7ba6','rgba(30,30,80,.35)'),wetT=plate('#5a679c','rgba(25,28,80,.4)'),wallT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#e4e2ea',200,.03);g.fillStyle='rgba(70,70,130,.28)';for(let i=0;i<4;i++)g.fillRect(i*64,0,3,h);g.fillStyle='#2f7d85';g.fillRect(0,h*.72,w,h*.28);g.fillStyle='#ff7a2a';g.fillRect(0,h*.7,w,h*.025)}),
 hullT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#eceaf2',200,.03);g.fillStyle='rgba(70,70,130,.3)';for(let i=0;i<2;i++){g.fillRect(i*128,0,3,h);g.fillRect(0,i*128,w,3)}}),
 carpT=tx(128,128,(g,w,h)=>{g.fillStyle='#37417c';g.fillRect(0,0,w,h);g.fillStyle='#424e92';for(let y=0;y<4;y++)for(let x=0;x<4;x++)if((x+y)%2){g.beginPath();g.moveTo(x*32+16,y*32+3);g.lineTo(x*32+29,y*32+16);g.lineTo(x*32+16,y*32+29);g.lineTo(x*32+3,y*32+16);g.fill()}}),
 panT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#f0e4cc',160,.03);g.fillStyle='rgba(130,90,80,.3)';for(let i=0;i<4;i++)g.fillRect(i*64,0,3,h);g.fillStyle='#b9744a';g.fillRect(0,h*.68,w,h*.32);g.fillStyle='rgba(80,40,40,.35)';for(let i=0;i<8;i++)g.fillRect(i*32,h*.68,3,h);g.fillStyle='#8a4f36';g.fillRect(0,h*.66,w,h*.03)}),
 seaWin=tx(256,128,(g,w,h)=>{g.fillStyle='#1b2558';g.fillRect(0,0,w,h);g.fillStyle='#26337a';g.fillRect(0,h*.6,w,h*.4);g.fillStyle='rgba(160,185,255,.28)';for(const x of[30,60]){g.beginPath();g.moveTo(x+60,0);g.lineTo(x+(x<40?85:70),0);g.lineTo(x-20+(x<40?25:10),h);g.lineTo(x-20,h);g.fill()}g.fillStyle='rgba(190,210,255,.6)';for(let i=0;i<34;i++)g.fillRect(Math.random()*w,Math.random()*h,2,5+Math.random()*9)});
surf(carpT,{g:.04,n:.4});surf(wetT,{g:1.15});
const tm=(t,x,y)=>tmat(t,x,y),W1=0xeceaf2,DK=0x3a4170,DK2=0x262c55,OR=0xff7a2a,YE=0xffc23c,TE=0x2f7d85,RE=0xc8503a,ST=0x8f98ba;
const lamp=(x1,y1,z1,x2,y2,z2,c=0xfff0cc)=>{d(x1-.06,y1-.02,z1-.06,x2+.06,y2+.05,z2+.06,DK);d(x1,y1-.05,z1,x2,y1,z2,mb(c))};
// lamp pools on the floor: x, z, storey (0 car deck, 1 above), radius, colour, strength, switched off with the lounge power
const glow=(x,z,st,r,c,s,sw)=>L.lamps.push([X(x),z,st,r,c,s,sw]);L.lamps=[];L.beams=[];
const flood=(x,y,z,ax,az,c)=>L.beams.push([X(x),y,z,ax,az,c]);
const post=(x,y,z,h,c=DK)=>d(x-.06,y,z-.06,x+.06,y+h,z+.06,c);
const fence=(x1,z1,x2,z2,y,h)=>{b(x1,y,z1,x2,y+h,z2,W1);d(x1-.03,y+h-.06,z1-.03,x2+.03,y+h+.04,z2+.03,OR);solid(x1,y+h,z1,x2,y+4,z2)};
/* ---- outside: hull, stern deck ---- */
b(-9,-.4,46,9,0,80,tm(wetT,9,17));
d(-9.6,-6,-62,-9.05,5.9,46,0x33407e);d(9.05,-6,10,9.6,5.9,46,0x33407e);for(const x of[-9.6,9.05])d(x,-6,46,x+.55,-.02,80.4,0x33407e);d(9.05,-6,-62,9.6,3,10,0x33407e);d(-9.6,-6,80,9.6,-.02,80.4,0x33407e);
d(-9.63,-1.2,-62,-9.6,-.6,80.4,OR);d(9.6,-1.2,-62,9.63,-.6,80.4,OR);
fence(-9.05,46,-8.8,80,0,1);fence(8.8,46,9.05,80,0,1);fence(-9.05,79.8,1.6,80.05,0,1);fence(4.4,79.8,9.05,80.05,0,1);solid(1.5,0,80,4.5,5,80.3);
// mooring deck: you land here, behind a windbreak the lookouts cannot see through
for(const[x1,x2]of[[-9,4.2],[6.6,9]]){b(x1,0,63.9,x2,3.1,64.2,tm(hullT,(x2-x1)/3,1));d(x1,3.1,63.84,x2,3.2,64.26,OR)}for(const x of[4.2,6.6])d(x-.1,0,63.8,x+.1,3.2,64.3,YE);solid(-9,3.2,63.9,9,8,64.2,{clear:true});
lamp(4.9,3.25,64.2,5.9,3.4,64.55);flood(5.4,3.3,64.5,-.3,0,0xffd9a0);glow(5.4,65.8,0,4.2,0xffc98a,1);glow(2.6,77.6,0,3.4,0xff9a50,.7);
b(-3.4,0,70,-1.2,1.15,71.1,crateM,{kind:'wood'});b(-3.2,1.15,70.1,-2.1,2.15,71,crateM,{kind:'wood'});b(7,0,72.6,8.4,1.2,73.9,crateM,{kind:'wood'});
// the boat you came in, and its ladder
model(3,-2.6,83.4,Math.PI/2,g=>{ext([[-2.6,.1],[2.2,.1],[3,.75],[-2.6,.65]],1.5,mt(0x2b3054),g,.1);for(const s of[-1,1]){const t=cz(.3,.3,4.8,mt(0x3f4a86),-2.6,.75,g,s*.85,12);t.userData.noInk=true}bm(.5,.5,.6,mt(0x47507c),0,1.1,.4,g);bm(.5,.8,.4,mt(OR),0,1.0,2.6,g)});
for(const s of[1.8,4.2])post(s,-2.2,80.1,3.2,YE);for(let y=-1.8;y<.9;y+=.4)d(1.8,y,80.05,4.2,y+.06,80.15,YE);
// winches and stores: first cover of the mission
const winch=(x,z)=>{model(x,0,z,0,g=>{bm(2,.16,1.3,mt(DK2),0,.08,0,g);for(const s of[-1,1])bm(.16,1.05,1.0,mt(TE),s*.8,.6,0,g);const q=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,1.4,16).rotateZ(Math.PI/2),mt(0xd9a566));q.position.y=.68;g.add(q);for(const s of[-1,1]){const f=new THREE.Mesh(new THREE.CylinderGeometry(.54,.54,.08,18).rotateZ(Math.PI/2),mt(OR));f.position.set(s*.66,.66,0);g.add(f)}});solid(x-1,0,z-.65,x+1,1.2,z+.65);shade(x,.012,z,2.8,2)};
// what a mooring deck has lying about: painted walkway, vents, lifebuoys and a lamp by the wall
for(const x of[3.9,6.9])d(x-.05,0,64.3,x+.05,.012,79.4,YE,{hit:false});for(let z=65;z<79;z+=1.2)d(3.95,0,z,6.85,.01,z+.28,0x7d89b8,{hit:false});sign('KEEP CLEAR',-3.4,1.7,64.23,0,2.2,.5,'#1a0d04','#ffc23c');
for(const[x,z]of[[-7.6,66.4],[1.6,66.2]]){model(x,0,z,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.2,.24,.9,12),mt(W1));q.position.y=.45;g.add(q);const e=new THREE.Mesh(new THREE.CylinderGeometry(.2,.4,.26,14),mt(W1));e.position.y=1.0;g.add(e);const r=new THREE.Mesh(new THREE.CylinderGeometry(.41,.41,.05,14),mt(OR));r.position.y=.88;g.add(r)});solid(x-.3,0,z-.3,x+.3,1.12,z+.3);shade(x,.012,z,1.3,1.3)}
for(const x of[-6.2,-.6])model(x,1.75,64.28,0,g=>{const q=new THREE.Mesh(new THREE.TorusGeometry(.32,.085,8,22),mt(OR));g.add(q);for(let i=0;i<4;i++){const a=i*Math.PI/2+.785;bm(.1,.2,.19,mt(W1),Math.cos(a)*.32,Math.sin(a)*.32,0,g,0,0,a+Math.PI/2)}});
for(const[x,z]of[[-1.2,76.6],[8,69.2]])model(x,0,z,0,g=>{for(let i=0;i<4;i++){const q=new THREE.Mesh(new THREE.TorusGeometry(.42-i*.05,.06,6,20).rotateX(Math.PI/2),mt(i%2?0xc9a66a:0xd9b67a));q.position.y=.06+i*.1;g.add(q)}});
lamp(-6.6,2.86,64.2,-5.8,3,64.5);flood(-6.2,2.9,64.45,-.3,0,0xffd9a0);glow(-6.2,65.8,0,3.8,0xffc98a,.8);
winch(-5,56);winch(-5.6,75);winch(5.4,53.4);
b(-1.1,0,57,1.1,1.15,58.1,crateM,{kind:'wood'});b(6.6,0,59,7.9,1.2,60.3,crateM,{kind:'wood'});b(6.8,1.2,59.2,7.7,2,60.1,crateM,{kind:'wood'});b(-8.2,0,50,-7,1.2,51.4,crateM,{kind:'wood'});
for(const[x,z]of[[-7.6,61],[7.4,49.2],[-2.4,61.6],[-7.4,78.6],[6.6,78.4]])model(x,0,z,0,g=>{for(const s of[-.35,.35]){const q=new THREE.Mesh(new THREE.CylinderGeometry(.16,.2,.5,12),mt(YE));q.position.set(s,.25,0);g.add(q)}bm(1.1,.08,.5,mt(DK2),0,.04,0,g)});
// bulkhead with the open stern gate
const bk=tm(hullT,3,3);b(-9,0,45.5,-4,6.6,46,bk);b(4,0,45.5,9,6.6,46,bk);b(-4,4.2,45.5,4,6.6,46,tm(hullT,4,1.2));
for(const s of[-1,1])d(s*4-.14,0,45.4,s*4+.14,4.3,46.1,YE);d(-4.14,4.16,45.4,4.14,4.4,46.1,YE);
sign('MV NORTHERN LANTERN',0,5.5,46.02,0,6.4,.8,'#27346b','#eceaf2');sign('CAR DECK',-6.4,2.6,46.02,0,1.8,.5,'#1a0d04','#ff6a1a');
lamp(-6.6,4,46.05,-5.6,4.15,46.4);lamp(5.6,4,46.05,6.6,4.15,46.4);for(const x of[-6.1,6.1]){glow(x,48,0,5.4,0xffc98a,1.05);flood(x,4.05,46.3,-.35,0,0xffd9a0)}glow(0,46.6,0,5.5,0xffd9a8,.7);glow(3,62.4,0,3,0xff9a50,.5);
/* ---- car deck ---- */
b(-9,-.4,10,9,0,46,tm(deckT,9,18));const cw=tm(wallT,18,1);b(-9.5,0,10,-9,5.6,45.5,cw);b(9,0,10,9.5,5.6,45.5,cw);b(-9.5,5.6,10,9.5,5.9,46,0x5b679c);
b(-9.5,5.9,10,-9,6.6,46,W1);b(9,5.9,10,9.5,6.6,46,W1);
for(let z=13;z<45;z+=5.4){for(const s of[-1,1])d(s>0?8.7:-9,0,z-.16,s>0?9:-8.7,5.6,z+.16,DK);d(-9,5.2,z-.14,9,5.6,z+.14,DK)}
for(const x of[-5.8,-1,4.2])for(let z=15.7;z<45;z+=5.4){const dead=x===-1&&z>30&&z<33;lamp(x-.12,5.1,z-1,x+.12,5.18,z+1,dead?0x4a5078:0xfff0cc);if(!dead)glow(x,z,0,3.2,0xffe8c8,1.25)}
for(const x of[-5.75,-1,3.9])for(let z=12;z<45;z+=3)d(x-.05,.0,z,x+.05,.008,z+1.6,YE,{hit:false});
for(const[x,c]of[[-2.6,0xb04a3a],[-2.3,0x8f98ba],[7.7,0x5f8f5a]])model(x,5.02,45,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,35,10,1).rotateX(Math.PI/2),mt(c));q.position.z=-17.5;q.userData.noInk=true;g.add(q)});
const fw=tm(wallT,4,1);
b(-7.3,0,9.7,5.5,5.6,10,tm(wallT,6,1));b(7.1,0,9.7,9,5.6,10,tm(wallT,.9,1));b(5.5,2.3,9.7,7.1,5.6,10,0xe4e2ea);b(-9,0,9.7,-7.3,3.3,10,tm(wallT,.8,.6));b(-9,5.45,9.7,-7.3,5.6,10,W1);
// crew room behind the hatch
b(4.6,-.4,6,8.6,0,9.7,DK);b(4.6,0,6,4.8,3,9.7,W1);b(8.4,0,6,8.6,3,9.7,W1);b(4.6,0,5.8,8.6,3,6,W1);b(4.6,2.7,6,8.6,3,9.7,DK);
// the sealed stairwell
d(1.4,0,10,3.2,2.4,10.06,RE);for(const r of[.62,-.62])model(2.3,1.2,10.12,0,g=>bm(2.1,.12,.05,mt(0xb9c1d6),0,0,0,g,0,0,r));
model(2.3,1.2,10.16,0,g=>bm(.26,.3,.1,mt(YE),0,0,0,g));sign('STAIRS',2.3,2.75,10.02,0,1.3,.4,'#f3efe8','#2f7d85');
sign('UP',-6.4,2.2,10.02,0,.9,.6,'#1a0d04','#ffc23c');
// catwalk and the climb: car, van, ledge
b(-9,3.12,10,-7.2,3.3,27,tm(deckT,1,8));d(-7.24,3.06,10,-7.14,3.34,27,OR);d(-9,3.06,26.95,-7.14,3.34,27.06,YE);
rail(-7.24,10.1,-7.24,24.4,3.3,{top:2});for(let z=12;z<27;z+=4)d(-9,2.6,z-.06,-7.3,3.1,z+.06,DK);
car(B,-8.02,35.0,false,0xd9543a);van(B,-8.0,30.15,true,0xf0e9dc);
for(let i=0;i<3;i++)d(-7.9,3.32,25.9-i*.8,-7.7,3.325,26.4-i*.8,YE,{hit:false});
// the rest of the traffic
car(B,-3.4,41,false,0x5f8fd0);truck(B,-3.4,31.4,false,'PORT ASTER ICE','#4f86c9',0x4f86c9);car(B,-3.3,21.6,false,0xf0c04a);car(B,-3.5,15.2,false,0x8d6bb8);
car(B,1.4,38.6,false,0x5fae8a);car(B,1.5,28.6,false,0xe7e2ee);van(B,1.4,20.2,false,0x4f78c4);
tanker(B,6.5,40.4);car(B,6.5,31.4,false,0x47507c);car(B,6.4,25,false,0xe98a4a);car(B,6.5,17.4,false,0x7fb069);
b(-.5,0,13.6,1.9,1.15,14.6,crateM,{kind:'wood'});b(-6.3,0,17.8,-5.4,1.1,18.9,0x5f8f5a);
/* ---- stairwell, port side ---- */
b(-9,3,9.3,-5.6,3.3,9.7,tm(deckT,2,.3));for(let i=0;i<9;i++)b(-9,3,8.94-i*.36,-5.6,3.6+i*.3,9.3-i*.36,i%2?0x7a86b4:0x6f7ba6);
for(let i=0;i<9;i++)d(-9,3.57+i*.3,9.25-i*.36,-5.6,3.61+i*.3,9.32-i*.36,YE);
b(-9,5.6,4,-5.6,6,6.06,tm(deckT,2,1));b(-9.5,3,3.7,-9,9.2,10,tm(hullT,2,2));b(-5.6,3,3.7,-5.3,9.2,9.7,tm(hullT,2,2));b(-9,5.6,9.7,-5.3,9.2,10,tm(hullT,1.4,1.2));b(-9.5,9.2,3.7,-5.3,9.4,10,DK);
b(-7.3,3.3,9.65,-5.6,5.6,9.72,W1);
lamp(-7.6,9.0,6,-7,9.08,7.4);glow(-7.3,6.7,1,4,0xffe2b8,.9);glow(-7.3,7.5,0,3.6,0xffe2b8,.7);glow(6.4,7.8,0,3,0xff9a50,.8);sign('PASSENGER LOUNGE',-7.3,8.5,4.02,0,2.6,.46,'#f3efe8','#2f7d85');
b(-5.3,5.9,4,9.5,9.2,10,tm(hullT,5,1.2));
/* ---- lounge ---- */
const Y=6,HL=9.2;b(-9,5.6,-25,6,Y,4,tm(carpT,8,15));b(-9,HL,-25,6.3,9.4,4,DK);d(-9,9.14,-22,6,HL,3.7,0xe8dcc4);
b(-9,Y,3.7,-8.5,HL,4,W1);b(-6.9,Y,3.7,6.3,HL,4,tm(panT,5,1));b(-8.5,8.2,3.7,-6.9,HL,4,W1);
for(const[x1,x2,s]of[[-9.3,-9,1],[6,6.3,-1]]){const doorZ=s<0;b(x1,Y,doorZ?-18:-25,x2,HL,4,tm(panT,doorZ?9:12,1));if(doorZ){b(x1,Y,-25,x2,HL,-19.4,tm(panT,2,1));b(x1,8.2,-19.4,x2,HL,-18,W1)}
  for(let z=-1;z>-22;z-=4){if(doorZ&&z<-15)continue;for(const sd of[-1,1]){const q=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.3),new THREE.MeshBasicMaterial({map:seaWin}));q.position.set(X(sd>0?x2+.012:x1-.012),7.75,z);q.rotation.y=sd*Math.PI/2;L.root.add(q);statics.push(q);const xx=sd>0?x2:x1;
      for(const[y1,y2,z1,z2]of[[7.05,7.13,z-1.35,z+1.35],[8.37,8.45,z-1.35,z+1.35],[7.05,8.45,z-1.38,z-1.3],[7.05,8.45,z+1.3,z+1.38],[7.05,8.45,z-.03,z+.03]])d(xx-.03,y1,z1,xx+.03,y2,z2,DK)}}}
const bw=tm(panT,1,1);b(-9,Y,-22.3,-7,HL,-22,bw);b(-5.6,Y,-22.3,2.4,HL,-22,tm(panT,4,1));b(3.8,Y,-22.3,6,HL,-22,bw);for(const x of[-7,2.4])b(x,8.2,-22.3,x+1.4,HL,-22,W1);
b(-9.3,Y,-25.3,6.3,HL,-25,W1);sign('CREW ONLY',-6.3,8.55,-21.98,0,1.2,.36,'#f3efe8','#c8503a');sign('GALLEY',3.1,8.55,-21.98,0,1.2,.36,'#f3efe8','#2f7d85');sign('OUTER DECK',5.98,8.6,-18.7,-Math.PI/2,1.5,.4,'#1a0d04','#7fe08a');
// lobby partition: you come up the stairs behind it, not into the room
b(-9,Y,.6,-4.4,HL,.8,tm(panT,2,1));d(-4.5,Y,.52,-4.36,HL,.88,0x8a4f36);sign('LANTERN LOUNGE',-6.7,8.3,.83,0,2.2,.42,'#ffc23c','#2b2f5c');glow(-6.6,2.4,1,3,0xffe2b8,.8);
const LCV=[];for(const[x,z,n]of[[-5.6,-1.6,4],[-5.8,-6.6,4],[1.6,-5.4,4],[-1.9,-9.4,4],[-6,-12.4,4],[2.4,-12.2,4],[-2.4,-15.6,4],[-6.2,-18.2,3],[2.2,-17.8,3]])LCV.push(seatRow(B,x,Y,z,n,z<-10?0xc8503a:TE));
// bar
b(1.2,Y,-1.6,5,Y+1.1,-.9,tm(T.wood,2,.6),{kind:'wood'});d(1.1,Y+1.1,-1.7,5.1,Y+1.17,-.8,0xf3efe8);b(1.2,Y,-.9,1.7,Y+1.1,1.6,tm(T.wood,1,.6),{kind:'wood'});d(1.1,Y+1.1,-.9,1.8,Y+1.17,1.7,0xf3efe8);
d(2.2,Y+.9,3.3,5.8,Y+2.6,3.7,0x8a4f36);for(let r=0;r<2;r++)for(let i=0;i<9;i++)d(2.4+i*.37,Y+1.2+r*.65,3.1,2.52+i*.37,Y+1.5+r*.65,3.3,[TE,OR,0x5f8f5a,YE,RE][(i*3+r)%5]);
sign('LANTERN BAR',4,8.75,3.68,Math.PI,2.4,.44,'#ffc23c','#2b2f5c');for(const x of[2,3.1,4.2])model(x,Y,-2.35,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.1,14),mt(RE));q.position.y=.78;g.add(q);const p=new THREE.Mesh(new THREE.CylinderGeometry(.04,.16,.75,10),mt(DK));p.position.y=.38;g.add(p)});
const LPI=[[-3.3,-4.2],[3.6,-8.6],[-4.2,-9.8],[-.1,-19.2]];for(const[x,z]of LPI){b(x-.35,Y,z-.35,x+.35,HL,z+.35,0xf0e4cc);d(x-.4,Y,z-.4,x+.4,Y+.9,z+.4,0xb9744a);d(x-.42,Y+.9,z-.42,x+.42,Y+1,z+.42,0x8a4f36)}
b(4.9,Y,-15.2,5.9,Y+2.1,-14.2,TE);d(4.86,Y+.9,-15.0,4.9,Y+1.9,-14.6,mb(0xbfe6ff));b(-8.95,Y,-3.6,-8.1,Y+2,-2.6,RE);d(-8.12,Y+.9,-3.4,-8.07,Y+1.85,-2.95,mb(0xffe0a8));
door('ld1',-7,Y,-22.3,-5.6,8.2,-22,[1.45,0]);door('ld2',2.4,Y,-22.3,3.8,8.2,-22,[-1.45,0],TE);door('star',6,Y,-19.4,6.3,8.2,-18,[0,1.45],0x5fae8a);
// lamps the script can switch off
L.lampM=new THREE.MeshBasicMaterial({color:new THREE.Color(0xfff0cc).convertSRGBToLinear()});L.redM=new THREE.MeshBasicMaterial({color:0x3a1010});
{const gs=[],q=(w,h,dd,x,y,z,m)=>{const e=new THREE.Mesh(new THREE.BoxGeometry(w,h,dd),m);e.position.set(X(x),y,z);L.live.add(e)};for(const x of[-5.6,1.6])for(const z of[-1.5,-7,-12.5,-18]){q(1.6,.06,.5,x,9.1,z,L.lampM);glow(x,z,1,3.7,0xffe4c4,1.4,1)}for(const[x,z]of[[-6.3,-21.9],[3.1,-21.9]])q(.36,.16,.14,x,8.95,z,L.redM);q(.14,.16,.36,5.92,8.95,-18.7,L.redM)}
/* ---- outer deck, starboard ---- */
b(6,-4,-34,9.6,Y,-11.6,0x47538c);d(6.3,Y,-34,9.6,Y+.012,-11.6,tm(wetT,1.6,11));b(6,-4,-46.1,9.6,Y,-37,0x47538c);d(6.3,Y,-46.1,9.6,Y+.012,-37,tm(wetT,1.6,4.5));
b(6,Y,-46.1,6.3,HL,-25,tm(hullT,5,1.2));b(-9,2,-46.1,6,HL+.2,-25.3,0x9aa3c8);b(6.3,Y,-11.9,9.6,HL,-11.6,tm(hullT,1.4,1.2));d(6,-4,-37,6.05,Y,-34,0x33407e);solid(6,-6,-37,6.3,HL,-34);solid(9.55,-6,-37,9.8,HL,-34);
rail(9.5,-33.6,9.5,-11.9,Y);rail(9.5,-46.1,9.5,-37.4,Y);
// torn edge of the gap
for(const[z,s]of[[-34,1],[-37,-1]]){d(6.3,Y-.14,z-(s>0?0:.12),9.6,Y+.02,z+(s>0?.12:0),tm(T.haz,3,.2));for(let i=0;i<5;i++)model(6.7+i*.62,Y-.12,z,0,g=>bm(.3,.05,.5,mt(0x5a679c),0,-.08,-s*.12,g,s*(.5+(i%3)*.25),(i%2-.5)*.5,0))}
model(9.5,Y+.6,-34.1,0,g=>{bm(.05,.05,1.2,mt(W1),0,0,0,g,.5,.4,0);bm(.05,.05,1,mt(W1),.1,-.35,.1,g,.9,.2,0)});
sign('OUTER DECK CLOSED',7.95,8.35,-33.9,0,2.6,.46,'#1a0d04','#ffc23c');d(6.3,8.1,-34.05,9.6,8.62,-33.92,DK,{hit:false});post(6.4,Y,-34,2.2);post(9.45,Y,-34,2.2);
const vent=(x,z)=>{model(x,Y,z,0,g=>{bm(1.1,1.0,1.1,mt(W1),0,.5,0,g);bm(1.2,.12,1.2,mt(OR),0,1.08,0,g);for(let i=0;i<4;i++)bm(.8,.08,.04,mt(DK),0,.25+i*.18,.56,g);for(let i=0;i<4;i++)bm(.8,.08,.04,mt(DK),0,.25+i*.18,-.56,g)});solid(x-.55,Y,z-.55,x+.55,Y+1.15,z+.55)};
// life raft rack: a screen just forward of the door
{b(6.3,Y,-21.2,8.35,Y+.25,-20.4,DK);b(6.3,Y+.25,-21.15,8.3,Y+2.2,-20.45,W1);d(6.3,Y+2.2,-21.25,8.4,Y+2.3,-20.35,DK);for(const y of[.75,1.7])for(const s of[-1,1])model(7.3,Y+y,-20.8+s*.36,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,1.7,14).rotateZ(Math.PI/2),mt(OR));q.scale.z=.5;g.add(q);for(const k of[-.5,.5])bm(.08,.72,.4,mt(DK),k,0,0,g)});shade(7.3,Y+.02,-20.8,3,1.6)}
const OCV=[[8.85,-26.4],[7,-30],[8.8,-39.6],[7,-42.4]];for(const[x,z]of OCV)vent(x,z);
// lifeboat hanging outboard
model(11.3,8.1,-22,0,g=>{ext([[-2.6,.5],[-2.2,-.1],[2.0,-.1],[2.7,.55],[2.7,.75],[-2.6,.75]],1.6,mt(OR),g,.12);ext([[-2.2,.75],[1.9,.75],[1.3,1.3],[-1.7,1.35]],1.4,mt(0xf3efe8),g,.1);bm(1.7,.08,5,mt(0xf3efe8),0,.6,0,g)});
for(const z of[-20,-24]){d(9.5,Y,z-.09,9.7,10.6,z+.09,W1);d(9.5,10.4,z-.09,11.6,10.6,z+.09,W1);d(11.28,9.3,z-.02,11.32,10.4,z+.02,DK)}
for(const z of[-14,-23,-32,-41]){lamp(6.3,8.7,z-.3,6.5,8.8,z+.3);glow(7.6,z,1,3.4,0xffc98a,.8);flood(6.45,8.7,z,0,.3,0xffd9a0)}
sign('BRIDGE',6.32,7.6,-41,Math.PI/2,1.5,.46,'#1a0d04','#ff6a1a');
/* ---- up to the bridge ---- */
const YB=7.8,HB=10.8;for(let i=0;i<5;i++)b(6.3,Y,-44.36-i*.36,9.6,Y+.3+i*.3,-44-i*.36,i%2?0x7a86b4:0x6f7ba6);for(let i=0;i<6;i++)d(6.3,Y+.27+i*.3,-44.05-i*.36,9.6,Y+.31+i*.3,-43.98-i*.36,YE);
b(-11.6,7.4,-49.3,9.6,YB,-45.8,tm(wetT,10,2));rail(9.5,-49.2,9.5,-46.1,YB);rail(6.3,-45.86,-11.5,-45.86,YB);rail(-11.5,-49.2,-11.5,-45.9,YB);solid(6.2,YB,-46,6.4,HB,-45.8);
b(-8.3,7.4,-61.3,8.3,YB,-49,tm(deckT,8,6));b(-12,7.4,-61.3,-8.3,YB,-49.3,0x5a679c);b(8.3,7.4,-61.3,12,YB,-49.3,0x5a679c);b(-12.2,HB,-61.6,12.2,HB+.3,-46.6,DK);d(-8.3,HB-.06,-61,8.3,HB,-49.3,0xd9dbe8);
const gw=(w)=>tm(wallT,w,1);b(-8.3,YB,-49.3,-6.4,HB,-49,gw(1));b(-5,YB,-49.3,3,HB,-49,gw(4));b(4.4,YB,-49.3,8.3,HB,-49,gw(2));b(-6.4,10,-49.3,-5,HB,-49,W1);b(3,10,-49.3,4.4,HB,-49,W1);
for(const s of[-1,1]){const x1=s<0?-8.3:8,x2=s<0?-8:8.3;b(x1,YB,-61,x2,HB,-54.2,gw(3.4));b(x1,YB,-52.8,x2,HB,-49.3,gw(1.8));b(x1,10,-54.2,x2,HB,-52.8,W1);
  const a=s<0?-11.9:11.6;b(a,YB,-61.3,a+.3,HB,-49,W1);b(s<0?-11.9:8.3,YB,-49.3,s<0?-8.3:11.9,HB,-49,W1);b(s<0?-11.9:8.3,YB,-61.3,s<0?-8.3:11.9,HB,-61,W1)}
b(9.6,YB,-49.3,9.9,HB,-46,W1);
// front windows: low sill, thin mullions, nothing in between but the collider
b(-8,YB,-61.3,8,YB+1,-61,gw(5));solid(-8,YB+1,-61.3,8,HB,-61);d(-8,10.35,-61.3,8,HB,-61,W1);for(let i=0;i<=6;i++)d(-8.05+i*2.68,YB+1,-61.25,-7.95+i*2.68,10.4,-61.05,DK);
// helm console, chart table, radar
b(-3.6,YB,-60.9,3.6,YB+.95,-60.0,DK);d(-3.7,YB+.95,-60.95,3.7,YB+1.02,-59.92,TE);for(const[x,c]of[[-2.9,0x7fe08a],[-1.9,0x9fd0ff],[1.9,0xffc23c],[2.9,0x7fe08a]])model(x,YB+1.02,-60.45,0,g=>{bm(.7,.42,.08,mt(DK2),0,.2,0,g,-.35);bm(.6,.32,.02,mb(c),0,.21,.05,g,-.35)});
model(0,YB+1.12,-59.86,0,g=>{const q=new THREE.Mesh(new THREE.TorusGeometry(.34,.035,8,24),mt(0xb9744a));g.add(q);for(let i=0;i<3;i++)bm(.62,.03,.03,mt(0xb9744a),0,0,0,g,0,0,i*Math.PI/3);bm(.1,.1,.16,mt(YE),0,0,-.04,g)});
const BCV=[[-5.4,-55.6,-3.2,-54.4],[2.8,-56.2,5,-55],[-1.2,-53.4,1.2,-52.4],[-7.9,-59.4,-6.9,-57.6],[6.9,-59.4,7.9,-57.6]];for(const[x1,z1,x2,z2]of BCV){b(x1,YB,z1,x2,YB+1.12,z2,tm(wallT,Math.max(.4,(x2-x1)/2.2),1));d(x1-.05,YB+1.12,z1-.05,x2+.05,YB+1.18,z2+.05,0xf3efe8);shade((x1+x2)/2,YB+.012,(z1+z2)/2,(x2-x1)*1.4,(z2-z1)*1.5)}
d(-5.1,YB+1.185,-55.45,-3.5,YB+1.19,-54.55,0xbfe0ee);d(-4.6,YB+1.19,-55.2,-4.1,YB+1.2,-54.8,0xe8d9a0);d(3.2,YB+1.18,-55.95,4.6,YB+1.2,-55.25,DK2);d(3.3,YB+1.2,-55.88,4.5,YB+1.21,-55.32,mb(0x7fe08a));
for(const x of[-4.6,4.6])lamp(x-.8,10.7,-56,x+.8,10.74,-55.6,0x9fc4ff);lamp(-.8,10.7,-51.6,.8,10.74,-51.2,0x9fc4ff);for(const[x,z]of[[-4.6,-55.8],[4.6,-55.8],[0,-51.4]])glow(x,z,1,4.4,0xa9c8ff,.6);for(const[x,c]of[[-2.4,0x7fe0b0],[2.4,0xffc860]])glow(x,-59.4,1,2.6,c,.7);glow(3.7,-47.8,1,3.4,0xffc98a,.8);for(const x of[-10,10])glow(x,-55,1,3.2,0xffb070,.5);lamp(5.6,9.9,-49,6.4,10,-48.8);
sign('NO ENTRY',-5.7,10.4,-49.32,Math.PI,1.1,.32,'#f3efe8','#c8503a');
door('br',3,YB,-49.3,4.4,10,-49,[-1.45,0],0x5fae8a);door('ba',-6.4,YB,-49.3,-5,10,-49,[1.45,0]);door('bp',-8.3,YB,-54.2,-8,10,-52.8,[0,1.45]);door('bs',8,YB,-54.2,8.3,10,-52.8,[0,1.45]);door('hatch',5.5,0,9.7,7.1,2.3,10,[1.65,0]);
// foredeck seen through the bridge windows
d(-8,1,-84,8,4,-61.6,0x47538c);model(0,4,-84,0,g=>ext([[0,-3],[0,0],[7,0],[4.5,-3]],10,mt(0x47538c),g,.4));for(const z of[-68,-75])d(-3,4,z-2,3,5,z+2,W1);d(-.12,4,-79,.12,11,-78.8,W1);d(-.2,10.8,-79.1,.2,11.1,-78.7,mb(0xfff0c0));for(const s of[-1,1])rail(s*7.6,-83,s*7.6,-62,4,{block:false});
// funnel and mast above the lounge, for the view from the stern
model(-1.5,9.75,-8,0,g=>{ext([[-2,0],[2,0],[1.4,4.6],[-1.9,4.2]],2.6,mt(OR),g,.3);ext([[-1.95,3.4],[1.6,3.7],[1.4,4.7],[-1.9,4.3]],2.7,mt(DK2),g,.3)});
/* ---- pickups: type, place, first stage in which they exist ---- */
for(const[t,x,y,z,s]of[['ammo',7.8,0,55.5,0],['ammo',-6.2,0,42.6,1],['ammo',8.2,0,13,1],['ammo',3,6,1.2,3],['ammo',4.6,6,-20.4,3],['ammo',7.1,6,-13.6,5],['ammo',5.4,7.8,-47,5],['ammo',7.2,7.8,-50.3,6]])pickup(B,t,x,y,z,s);
L.covers={LCV,LPI,OCV,BCV};L.beamM=beams(L.beams);L.root.add(L.beamM);
})}
// enemy zones; doors are left out of the nav grids because enemies only spawn behind one when it opens
function ferryZones(L){const o=L.ox,c=L.cols,Z={deck:mkZone(o-9,6,o+9,64,0,c),lounge:mkZone(o-9,-25,o+6,4,6,c),outer:mkZone(o+6.3,-46,o+9.8,-12,6,c,[[o+6,-37,o+10,-34]]),bridge:mkZone(o-12,-61,o+12,-46,7.8,c)};
  const cv=(z,list,low)=>{for(const[a,b,d,e]of list)addCover(z,o+a,b,o+d,e,low)};
  cv(Z.deck,[[-6,55.35,-4,56.65],[4.4,52.75,6.4,54.05],[-1.1,57,1.1,58.1],[-8.2,50,-7,51.4],[-4.3,38.9,-2.5,43.1],[-4.2,19.5,-2.4,23.7],[-4.4,13.1,-2.6,17.3],[.5,36.5,2.3,40.7],[.6,26.5,2.4,30.7],[5.6,29.3,7.4,33.5],[5.5,22.9,7.3,27.1],[5.6,15.3,7.4,19.5],[-.5,13.6,1.9,14.6],[-6.3,17.8,-5.4,18.9]],true);
  cv(Z.deck,[[-4.6,27.8,-2.2,35],[.4,17.7,2.4,22.7],[5.3,36.8,7.7,44]],false);
  cv(Z.lounge,L.covers.LCV,true);cv(Z.lounge,[[1.2,-1.6,5,-.9]],true);cv(Z.lounge,L.covers.LPI.map(([x,z])=>[x-.35,z-.35,x+.35,z+.35]),false);
  cv(Z.outer,[[6.3,-21.2,8.35,-20.4]],false);cv(Z.outer,L.covers.OCV.map(([x,z])=>[x-.55,z-.55,x+.55,z+.55]),true);cv(Z.bridge,L.covers.BCV,true);return Z}

/* ---------- the script ---------- */
// Each stage: obj (what the HUD says), goal (waypoint), enter(m) once, tick(m,dt) every frame, returning true to move on.
// A stage with cp is a checkpoint: where you stand, and which doors are already open when you retry from it.
const FERRY={id:'ferry',title:'Night Ferry',par:'Gold: no deaths, 50% accuracy, under 6:30. Silver: two deaths at most.',
 goldT:390,
 quiet:2,rock:true,key:'ferry',powerAt:i=>i<4,friend:'You hit the captain',
 brief:{text:'Black Tide has taken the car ferry Northern Lantern and set it on course for the harbour wall. You are Kestrel, first night on the response team. Wren is on the radio.',steps:['Board at the stern without waking the ship','Clear the car deck and find a way up','Get through the lounge to the outer deck','Free Captain Marr and hold the bridge'],go:'Board the ferry'},
 make(){const L=buildFerry(),w={L,Z:ferryZones(L)},o=L.ox;this.sky(w);
  w.light={lamps:bakeLamps(L.lamps,L.cols,o-13,-63,o+13,82,5.3),dir:new V3(.42,1,-.5).normalize(),casters:[casterFrom(L.shapes,b=>b.min.y<4.4&&b.max.z>9&&b.max.y>.05),casterFrom(L.shapes,b=>b.max.y>5.7&&b.max.z<11&&b.min.y<(b.max.z<-45.5?10.2:8.9))]};return w},
 look(m){const x=m.lx,y=m.ly,z=m.lz;if(z<-49.1)return'bridge';if(z>45.8||z<-45.9||(x>6.15&&y>-9&&z<-11.7&&y<9))return'out';if(z>9.9||y<5.4)return'car';return m.power?'lounge':'dark'},
 // off the side: back to the last safe spot, a little worse for it
 fall(m){if(m.ly>=-2.2)return;sfx.splash();const gap=m.lx>5&&m.lz<0,q=gap?[7.9,6,-32]:this.stages[m.cp].cp.pos;P.pos.set(m.L.ox+q[0],q[1],q[2]);P.vel.set(0,0,0);P.yaw=gap?0:P.yaw;hurtPlayer(20,P.pos.clone().add(new V3(0,0,1)));if(A.state==='fight')pop('Missed the jump',true)},
 sky(w){const L=w.L,o=L.ox;
  w.sea=new THREE.Mesh(new THREE.PlaneGeometry(500,500).rotateX(-Math.PI/2),seaMat(waveT()));w.sea.material.map.repeat.set(42,42);w.sea.position.set(o,-3.7,0);L.root.add(w.sea);
  w.rain=makeRain(IS_TOUCH?420:800,[[o-9.6,-1,10,o+9.6,5.9,45.7],[o-9.5,2,-25.3,o+6.2,9.3,10],[o-12.2,7,-61.5,o+12.2,10.9,-46.7]]);L.root.add(w.rain);
  // everything that turns when the ship does
  const E=w.env=new THREE.Group();E.position.set(o,0,-55);L.root.add(E);
  {const n=nightSky(E);n.sk.geometry.dispose();n.sk.geometry=new THREE.CylinderGeometry(178,178,30,48,1,true,Math.PI*1.5+.85,Math.PI*2-1.7)} // open sea to port, the city everywhere else
  const H=w.wall=new THREE.Group(),bx=(w,h,d,x,y,z,m)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);H.add(q);return q};
  const wm=new THREE.MeshToonMaterial({color:new THREE.Color(0x8f98ba).convertSRGBToLinear(),gradientMap:grad});bx(150,9,8,0,.5,0,wm);bx(150,1,8.6,0,5.4,0,mb(0xc7cde2));for(let i=-9;i<=9;i++){bx(1.4,8,1,i*7.6,.2,4.4,wm);bx(.5,2.4,.5,i*7.6,6.8,3,mb(0x3a4170));bx(.8,.5,.8,i*7.6,8.1,3,mb(i%2?0xff5a4a:0xffe2a8))}
  const lt=new THREE.Mesh(new THREE.CylinderGeometry(1.8,2.8,16,16),new THREE.MeshBasicMaterial({color:0xf3efe8}));lt.position.set(30,12,0);H.add(lt);for(const y of[8,14])bx(4.6,1.6,4.6,30,y,0,mb(0xc8503a));bx(2.6,2.2,2.6,30,21,0,mb(0xffe9a0));bx(3.2,.6,3.2,30,22.4,0,mb(0xc8503a));E.add(H);
  L.root.traverse(q=>{if(q.isMesh)q.updateMatrixWorld()})},
 scenery(m,dt,w){w.rain.material.uniforms.t.value=clock%1000;w.rain.material.uniforms.c.value.copy(cam.position);w.sea.material.map.offset.y=(clock*.055)%1;w.sea.material.map.offset.x=Math.sin(clock*.1)*.02;
  const h=m.timer!=null?1-m.timer/60:A.state==='won'||m.f.end0?1.15:0;m.turn+=(h-m.turn)*Math.min(1,dt*1.5);const e=m.turn*m.turn*(3-2*Math.min(1,m.turn));w.env.rotation.set(-m.rockP,-e*1.25,-m.rockR);w.sea.rotation.set(-m.rockP,0,-m.rockR);w.wall.position.set(0,-3,-(m.i>=7?118-m.turn*48:m.i>=6?122:150));w.wall.visible=m.i>=5;
  if(m.cap&&m.cap.mode==='tied')m.cap.head.rotation.x=.25+Math.sin(clock*1.3)*.06},
 stages:[
 {name:'Stern ramp',obj:'Get past the two lookouts',goal:[5.4,1.4,64],cp:{pos:[1.4,0,77.2],yaw:-.25},
  enter(m){m.foe('deck',-1.7,50.4,{yaw:.25});m.foe('deck',4.2,51.5,{t:'runner',look:0,route:[[4.4,47.6],[4.2,51.8],[1.4,49]]});m.deckCrew(true);
   m.say('wren','Two lookouts past that windbreak, and nobody has seen you. Your silencers are on. Take your time.');
   m.tip(IS_TOUCH?'Push the stick gently to walk quietly':'Hold Shift to walk quietly · F takes the silencer off')},
  tick(m){if(m.lz<63.5)m.goal=[0,1.4,45];if(!m.f.k&&!m.alive()){m.f.k=1;m.obj('Go forward to the car deck')}return m.lz<45.2}},
 {name:'Car deck',obj:'Clear the car deck',goal:[0,1.4,14],cp:{pos:[-6.4,0,48.4],yaw:-.55},
  enter(m,retry){if(retry)m.deckCrew(false);else for(const e of foes)if(e.off){e.off=false;e.st=m.i}m.say('wren','Car deck. Five of them between the vehicles. Drop them out of sight of each other and they may never call it in.')},
  tick(m){if(m.ly>2.9&&m.lz<16)return true;const n=m.alive();if(!m.f.more&&!m.f.loud&&n===0){m.f.more=1;m.open('hatch');pop('Car deck cleared unheard',true);m.say('wren','Not one call on their radio. Nice and quiet, Kestrel.')}
   if(!m.f.more&&m.f.loud&&n<=2){m.f.more=1;m.open('hatch');m.foe('deck',6.1,8.4,{awake:1,t:'runner'});m.foe('deck',7.2,7.2,{awake:1});m.say('wren','Crew hatch at the bow end is opening. Two more.')}
   m.count=n||null;if(m.goal&&m.lz<30)m.goal=null;return m.f.more&&n===0}},
 {name:'The climb',obj:'Find another way up',goal:[-8,3.6,27],cp:{pos:[-1,0,17.5],yaw:2.6},open:['hatch'],
  enter(m){m.say('wren','They welded the stairwell shut. There is a catwalk on the port side, above the white van.');m.tip(IS_TOUCH?'Car, van roof, then hold Jump to crouch-jump':'Car, van roof, then crouch-jump: jump and hold crouch')},
  tick(m){if(m.lz<27.2&&m.ly>3&&!m.f.up){m.f.up=1;m.goal=[-7.6,7,5];m.obj('Reach the passenger deck')}if(!(m.ly>5&&m.lz<7.2))return false;if(!m.f.bl){m.f.bl=1;ACTS.play(m,'blast');return false}return true}},
 {name:'Passenger lounge',obj:'Cross the lounge',goal:[-1,7.2,-12],cp:{pos:[-7.7,6,4.9],yaw:0},open:['hatch'],
  enter(m){clearFoes();m.power=true;m.foe('lounge',-2.6,-13.5,{yaw:-1.2});m.foe('lounge',3.6,-10.6,{t:'runner',yaw:0,look:-.6,route:[[-.2,-11],[4.6,-10.4]]});m.say('wren','Lounge ahead. Passengers are locked in the forward cabins, so anyone standing is hostile.')},
  tick(m,dt){if(!m.f.dark){if(m.lz<-5.5||m.alive()===0||(foes.some(e=>e.state!=='patrol')&&(m.f.w=(m.f.w||0)+dt)>5)){m.f.dark=1;m.f.t=0;m.power=false;sfx.powerDown();m.obj('Hold the lounge');m.goal=null;m.say('wren','They cut the power! Get behind something. Both doors at the far end.')}return false}
   m.f.t+=dt;if(m.f.t>3.4&&!m.f.a){m.f.a=1;m.open('ld1');m.open('ld2');m.foe('lounge',-6.3,-23.6,{awake:1});m.foe('lounge',3.1,-23.6,{awake:1,t:'heavy'});m.say('wren','That one in the plates is a heavy. Two in the helmet, or keep your distance.')}
   if(m.f.a&&!m.f.b&&(m.alive()<=1||m.f.t>17)){m.f.b=1;m.foe('lounge',-6.3,-23.6,{awake:1});m.foe('lounge',-4.8,-24,{awake:1,t:'runner'});m.foe('lounge',3.1,-23.6,{awake:1})}
   m.count=m.f.a?m.alive():null;return m.f.b&&m.alive()===0}},
 {name:'Lounge exit',obj:'Leave by the starboard door',goal:[6.1,7.2,-18.7],
  enter(m){m.say('wren','Clear. Starboard door, just before the galley, puts you on the outer deck.');m.f.hold=1;m.use(5.6,-18.7,6,'Open the door',0,()=>{m.open('star');sfx.doorS();m.f.go=1})},
  tick(m){return m.lx>6.7&&m.ly>5.5}},
 {name:'Outer deck',obj:'Go forward to the bridge',goal:[3.7,9,-48.4],cp:{pos:[7.2,6,-16.6],yaw:-.2},open:['hatch','star'],
  enter(m){clearFoes();m.power=false;m.foe('outer',8,-31.8,{yaw:-.2});m.foe('outer',8.3,-41,{yaw:-1.4,look:-1.2,route:[[8.6,-41],[7.5,-41.1]]});m.foe('outer',8,-43.7,{yaw:-1.2,look:-1.2,route:[[8,-43.7],[7.4,-43.6]],t:'marksman'});m.say('wren','Three on the outer deck, all looking the other way. One is a marksman: when his red line goes bright, get behind something.');m.say('wren','Part of the deck is gone further on. Take it at a run.')},
  tick(m){return m.ly>7.5&&m.lz<-45.9}},
 {name:'Bridge',obj:'Breach the bridge',goal:[3.7,9,-49],cp:{pos:[5.6,7.8,-47.3],yaw:.7},open:['hatch','star'],
  enter(m){m.captain('tied');m.foe('bridge',-4.2,-53.4,{yaw:.3,off:1});m.foe('bridge',3.9,-57.6,{yaw:.9,off:1,t:'runner'});m.foe('bridge',-6,-56.8,{yaw:-.9,off:1,t:'heavy'});m.say('wren','Three inside, watching the captain and not the door. Go in when you are ready, and watch your fire.');
   m.use(3.7,-48.4,7.8,'Breach the bridge',0,()=>{m.open('br');sfx.doorS();m.drop('outer');m.f.o=1;m.goal=null;m.obj('Take the bridge');for(const e of foes)e.off=false})},
  tick(m){if(!m.f.o)return false;m.count=m.alive()||null;if(!m.alive()&&!m.f.c){m.f.c=1;m.goal=[0,9.2,-58.6];m.obj('Free the captain');m.use(0,-58.6,7.8,'Cut the captain loose',1.6,()=>{m.f.go=1;m.goal=null;sfx.snip();ACTS.play(m,'meet')})}return m.f.go}},
 {name:'Hold the bridge',obj:'Hold until the ferry turns',cp:{pos:[1.4,7.8,-57.6],yaw:Math.PI},open:['hatch','star','br'],
  enter(m){m.captain('helm');m.timer=60;m.f.q=[[52,'ba','bridge',[[-6.6,-47.6],[-8.4,-47.4,'runner']]],[40,'bp','bridge',[[-10,-55.4,'heavy'],[-10,-57.4]]],[27,'bs','bridge',[[10,-55.4,'runner'],[10,-57.4]]],[14,null,'bridge',[[-6.6,-47.6,'heavy'],[-10,-57.4,'runner']]]];
   m.say('wren','Movement on both wings. Pick your cover, you have a few seconds.')},
  tick(m,dt){m.timer=Math.max(0,m.timer-dt);const q=m.f.q[0];m.f.idle=m.alive()?0:(m.f.idle||0)+dt;
   // a cleared room does not stay quiet for long: the next lot come early, and if they run out two more try the wings
   if(!q&&m.f.idle>3&&m.timer>9)m.f.q.push([99,null,'bridge',m.timer%2>1?[[10,-55.4],[10,-57.4,'runner']]:[[-10,-55.4],[-6.6,-47.6,'runner']]]);
   if(q&&(m.timer<=q[0]||m.f.idle>3.5&&m.timer<53)&&m.alive()<=3){m.f.q.shift();if(q[1]){m.open(q[1]);sfx.doorS()}for(const[x,z,t]of q[3])m.foe(q[2],x,z,{awake:1,t})}
   for(const[t,w,l]of[[44,'marr','She is answering. Slowly!'],[28,'wren','Harbour wall, four hundred metres. Keep them off the captain.'],[12,'marr','Come on, old girl. Come on...']])if(m.timer<t&&!m.f['l'+t]){m.f['l'+t]=1;m.say(w,l)}
   if(m.timer<=0){sfx.horn();m.win();return false}}}],
 // who patrols the car deck, with the way each one looks when he stops; off = not listening yet, so the fight on the stern stays small
 crew:[[-1,29,[[-1,24.5],[-1,28.5]],'runner',0],[3.9,27,[[3.9,30],[3.9,23]],,1.4],[-5.8,27,[[-5.8,33],[-5.8,25]],,-1.4],[4,15.4,[[4,15.4],[3.7,12.4]],'marksman',-1.3],[-1.6,11.8,[[3,11.8],[-3.4,11.8]],'heavy',1.3]]};
