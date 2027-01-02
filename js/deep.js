// Firing Line: Deep Line, the level (ticket hall, flooded platforms, tunnel, pump room, service tunnel, control room) and the mission script.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
// Local coordinates: you come down from the street at +z and work north (-z), east is +x. Ticket hall y 4, platforms and most rooms y 0, track bed -1.3, service tunnel -3.2.
const DEEP_X=2500,HALLY=4,BEDY=-1.3,SVCY=-3.2,WET=-.45;
// inside of a barrel vault along z: springs at height y0 between x1 and x2 and rises by h
function vaultG(x1,x2,z1,z2,y0,h,n=14,tu=3){const P0=[],N0=[],U0=[],cx=(x1+x2)/2,rx=(x2-x1)/2,m=Math.max(1,Math.round((z2-z1)/6)),pt=i=>{const a=Math.PI*i/n;return[cx-rx*Math.cos(a),y0+h*Math.sin(a),new V3(Math.cos(a)/rx,-Math.sin(a)/h,0).normalize(),i/n*(rx+h)*1.5/tu]};
 for(let j=0;j<m;j++){const za=z1+(z2-z1)*j/m,zb=z1+(z2-z1)*(j+1)/m;for(let i=0;i<n;i++){const A0=pt(i),B0=pt(i+1);for(const[q,z]of[[A0,za],[B0,zb],[B0,za],[A0,za],[A0,zb],[B0,zb]]){P0.push(q[0],q[1],z);N0.push(q[2].x,q[2].y,q[2].z);U0.push(z/tu,q[3])}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N0,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U0,2));
 const a=g.attributes.position,e1=new V3(),e2=new V3(),v=i=>new V3(a.getX(i),a.getY(i),a.getZ(i));e1.subVectors(v(1),v(0));e2.subVectors(v(2),v(0));if(e1.cross(e2).dot(new V3(N0[0],N0[1],N0[2]))<0)for(let i=0;i<a.count;i+=3)for(const at of Object.values(g.attributes)){const s=at.itemSize,q=at.array;for(let k=0;k<s;k++){const t=q[(i+1)*s+k];q[(i+1)*s+k]=q[(i+2)*s+k];q[(i+2)*s+k]=t}}
 return g}
function buildDeep(){return buildLevel(DEEP_X,B=>{B.lit=1;const{b,d,solid,model,rail,door,shade,L,X}=B,Q=levelTools(B),{tm,tx,glow,flood,lampB,crate,drums}=Q,TALL=L.covers.TALL,LOW=L.covers.LOW;
const DK=0x2b3054,DK2=0x232a4c,OR=0xff7a2a,YE=0xffc23c,ST=0x8f98ba,W1=0xdfe3ee,RED=0xb5453c,WOOD=0x7a4a38,TEAL='#1f6f73';
const stain=(g,w,h,n)=>{for(let i=0;i<n;i++){const x=Math.random()*w,l=h*(.25+Math.random()*.7),q=g.createLinearGradient(0,0,0,l);q.addColorStop(0,'rgba(62,42,34,.26)');q.addColorStop(1,'rgba(40,50,54,0)');g.fillStyle=q;const k=2+Math.random()*9;g.beginPath();g.moveTo(x-k,0);g.lineTo(x+k,0);g.lineTo(x+k*.3,l);g.lineTo(x-k*.3,l);g.fill()}};
const tileT=(c,j,s=16)=>tx(256,256,(g,w,h)=>{g.fillStyle=j;g.fillRect(0,0,w,h);for(let y=0;y<h;y+=s)for(let x=-(y/s%2)*s;x<w;x+=s*2){const k=Math.random();g.fillStyle=k<.05?'#8a8474':c;g.globalAlpha=.86+Math.random()*.14;g.fillRect(x+1,y+1,s*2-2,s-2);g.globalAlpha=1}stain(g,w,h,7)}),
 wallM=tileT('#cfc8b4','#6d6a66'),bandM=tileT('#1f7a7c','#123c44'),vaultT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#8d8a86',340,.06);g.fillStyle='rgba(20,22,44,.3)';for(const x of[0,128])g.fillRect(x,0,3,h);for(const y of[0,85,170])g.fillRect(0,y,w,3);stain(g,w,h,10)}),
 bedT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#5d6170',700,.1);g.fillStyle='rgba(20,22,44,.35)';for(let i=0;i<30;i++)g.fillRect(Math.random()*w,Math.random()*h,10+Math.random()*30,4)}),floorT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#9a978e',300,.05);g.fillStyle='rgba(30,30,54,.35)';for(let i=0;i<4;i++){g.fillRect(i*64,0,2,h);g.fillRect(0,i*64,w,2)}for(let i=0;i<8;i++){g.fillStyle='rgba(40,44,60,.18)';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,10+Math.random()*30,6+Math.random()*14,0,0,7);g.fill()}}),
 concT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#7d8196',300,.05);g.fillStyle='rgba(24,26,64,.3)';for(const x of[0,128])g.fillRect(x,0,3,h);g.fillRect(0,0,w,3);stain(g,w,h,9)});
const concF=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#777b8e',600,.06);g.fillStyle='rgba(24,26,64,.28)';g.fillRect(0,0,3,h);g.fillRect(0,0,w,3);for(let i=0;i<10;i++){g.fillStyle='rgba(30,34,56,.16)';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,8+Math.random()*34,6+Math.random()*16,Math.random()*3,0,7);g.fill()}});
surf(bedT,{g:.3,n:1});surf(concF,{g:.5,n:.6});surf(vaultT,{g:.45,n:.5});surf(wallM,{g:.7,n:.35});surf(bandM,{g:.8,n:.35});
const U=(x1,x2,z1,z2,y1,y2)=>[Math.max(x2-x1,z2-z1),y2-y1],tile=(x1,y1,z1,x2,y2,z2)=>{const[l]=U(x1,x2,z1,z2,y1,y2);b(x1,y1,z1,x2,y2,z2,tm(wallM,l/2,(y2-y1)/2),{kind:'concrete'})},conc=(x1,y1,z1,x2,y2,z2)=>b(x1,y1,z1,x2,y2,z2,tm(concT,Math.max(x2-x1,z2-z1)/3,Math.max(.4,(y2-y1)/3)),{kind:'concrete'}),flr=(x1,y1,z1,x2,y2,z2,t=floorT,s=2.4)=>b(x1,y1,z1,x2,y2,z2,tm(t,(x2-x1)/s,(z2-z1)/s),{kind:'concrete'});
const band=(x1,y1,z1,x2,y2,z2)=>d(x1,y1,z1,x2,y2,z2,tm(bandM,Math.max(x2-x1,z2-z1)/2,(y2-y1)/2),{hit:false});
// painted signs: lit like everything else, so in here you only read them by lamp
const lsign=(t,x,y,z,ax,w,h,fg,bg,s)=>{const q=tx(512,Math.max(32,Math.round(512*h/w)),(g,W2,H2)=>{g.fillStyle=bg;g.fillRect(0,0,W2,H2);g.strokeStyle=fg;g.lineWidth=5;g.strokeRect(7,7,W2-14,H2-14);g.fillStyle=fg;let f=H2*.66;g.textAlign='center';g.textBaseline='middle';do{g.font=`700 ${f}px "Barlow Condensed",sans-serif`;f-=2}while(g.measureText(t).width>W2-40&&f>10);g.fillText(t,W2/2,H2*.54)});const m=tm(q,1,1),e=.03;ax==='z'?d(x-w/2,y-h/2,z-e,x+w/2,y+h/2,z+e,m):d(x-e,y-h/2,z-w/2,x+e,y+h/2,z+w/2,m)};
const vault=(x1,x2,z1,z2,y0,h,m,n)=>model(0,0,0,0,g=>{const q=new THREE.Mesh(vaultG(x1,x2,z1,z2,y0,h,n),m);q.userData.noInk=true;g.add(q)},'concrete');
/* ---- street stair and vestibule ---- */
flr(-8.3,3.6,23.2,8.3,HALLY,43.4);for(let i=0;i<7;i++)b(-4,HALLY,40+i*.5,4,HALLY+.31*(i+1),40.5+i*.5,i%2?0x7f8ab2:0x8a95bc);solid(-4,HALLY,40.6,4,8,41);b(-4.3,HALLY,43.4,4.3,8,43.7,mb(0x05060f));
for(const s of[-1,1])tile(s>0?4:-4.3,HALLY,30.3,s>0?4.3:-4,7.4,43.4);b(-4.3,7.2,30,4.3,7.5,43.4,DK);
tile(-8,HALLY,30,-1.7,7.4,30.3);tile(1.7,HALLY,30,8,7.4,30.3);tile(-1.7,6.5,30,1.7,7.4,30.3);
{const D=door('sh',-1.7,HALLY,30.06,1.7,6.5,30.24,[0,0],0x7d86a4);D.blast=[0,-1]}for(let i=0;i<6;i++)d(-1.72,HALLY+.1+i*.42,30.24,1.72,HALLY+.14+i*.42,30.3,DK,{hit:false});
for(const s of[-1,1]){band(s*3.99-.01,HALLY+1.2,30.4,s*3.99+.01,HALLY+1.45,40)}lsign('HARBOUR CROSS',0,6.85,30.33,'z',3,.42,'#f7e6bd',TEAL);lsign('LINE 6 CLOSED UNTIL FURTHER NOTICE',-3.96,6,35,'x',2.4,.5,'#f3efe8','#b5453c');lsign('MIND YOUR HEAD',3.96,5.9,33,'x',1.4,.34,'#1a0d04','#ffc23c');
crate(2.6,38.2,3.7,39.3,1.1,HALLY,false);drums(-3.5,38.4,HALLY);b(-3.9,HALLY,33.4,-3.2,HALLY+.45,36.6,WOOD,{kind:'wood'});d(-3.95,HALLY+.45,33.3,-3.1,HALLY+.52,36.7,0x9a6248);
/* ---- ticket hall ---- */
tile(-8.3,HALLY,23.2,-8,7.4,30.3);tile(8,HALLY,23.2,8.3,7.4,30.3);b(-8.3,7.2,16.4,8.3,7.5,30,DK);tile(-3.8,HALLY,22.9,8.3,7.4,23.2);tile(-8.3,-.4,14,-7.2,7.4,23.2);
for(const x of[-5.5]){d(x-1.7,7.02,23.5,x+1.7,7.18,23.7,DK2)}lsign('TRAINS',-5.5,6.6,23.24,'z',2.2,.5,'#f7e6bd',TEAL);
// barriers
for(let i=0;i<5;i++){const x=-7.5+i*1.35;if(i===2)continue;b(x-.15,HALLY,25.4,x+.15,HALLY+1.05,26.9,0x6a7296);d(x-.17,HALLY+.98,25.35,x+.17,HALLY+1.08,26.95,YE)}for(const i of[0,3]){const x=-7.5+i*1.35;b(x+.15,HALLY+.35,26.1,x+1.2,HALLY+.95,26.2,0xa94a40)}
b(-1.9,HALLY,25.6,-1.75,HALLY+1.05,26.8,0x6a7296);
// booth, machines, a fallen ceiling where the escalators were
b(3.2,HALLY,23.2,7.9,HALLY+1.05,25.2,tm(tx(8,8,g=>{g.fillStyle='#6b4a3c';g.fillRect(0,0,8,8)}),1,1),{kind:'wood'});b(3.2,HALLY+1.05,25.05,7.9,HALLY+1.15,25.35,0x9a6248,{kind:'wood'});for(let i=0;i<5;i++)d(3.3+i*1.12,HALLY+1.15,25.1,3.36+i*1.12,HALLY+2.4,25.16,ST);d(3.2,HALLY+2.4,23.2,7.9,HALLY+2.7,25.3,0x1f5a60);lsign('TICKETS',5.5,HALLY+2.55,25.34,'z',2.4,.26,'#f7e6bd',TEAL);solid(3.2,HALLY+1.15,23.2,7.9,7.2,25.1);
for(let i=0;i<3;i++){b(7.2,HALLY,26.2+i*1.15,7.95,HALLY+1.9,27.15+i*1.15,[0x2f6d78,0x3f5a9c,0x8a4a3c][i]);d(7.17,HALLY+1.1,26.35+i*1.15,7.2,HALLY+1.6,27+i*1.15,0x10142c)}
/* ---- the stair down ---- */
for(let i=0;i<13;i++){const y=HALLY-(i+1)*4/13;b(-7.2,y-.5,23.2-(i+1)*.5,-3.8,y,23.2-i*.5,i%2?0x7f8ab2:0x8a95bc);d(-7.2,y-.01,23.2-(i+1)*.5+.42,-3.8,y+.012,23.2-(i+1)*.5+.5,0xb89a50,{hit:false})}
b(-3.8,-.4,14.3,-3.5,7.4,23.2,tm(wallM,4,3.6),{kind:'concrete'});tile(-7.2,3.1,16.4,-3.8,7.4,16.7);flr(-7.2,-.4,14,-3.8,0,16.7);b(-7.2,3.1,14,-3.8,3.3,16.4,DK);
for(const s of[-1,1]){const x=s>0?-3.86:-7.14;model(x,2.95,19.95,0,g=>{const l=Math.hypot(6.5,4),q=bm(.06,.06,l,mt(ST),0,0,0,g);q.rotation.x=-Math.atan2(4,6.5)})}
/* ---- platforms ---- */
flr(-8,-1.7,-26,.1,0,14);flr(4.9,-1.7,-26,13,0,14);for(const[x1,x2]of[[.1,.4],[4.6,4.9]])b(x1,-1.7,-26,x2,0,14,0xd8d2c0,{kind:'concrete'});for(const[x1,x2]of[[-.4,-.12],[5.12,5.4]])d(x1,0,-26,x2,.012,14,0xc9a040,{hit:false});
flr(-1.4,-1.7,-62.4,5,BEDY,14.3,bedT,3);for(const s of[-1,1]){d(2.5+s*.8-.045,BEDY,-62,2.5+s*.8+.045,BEDY+.14,14,ST,{hit:false})}for(let z=-61;z<14;z+=.9)d(1.2,BEDY,z,3.8,BEDY+.05,z+.26,0x4a3a3c,{hit:false});
tile(-8.3,0,-26.3,-8,3,14.3);tile(13,0,-26.3,13.3,3,14.3);for(const[x1,x2]of[[-7.99,-7.97],[12.97,12.99]])band(x1,1.5,-26,x2,2.1,14);
tile(-8.3,0,14,-7.2,6.2,14.3);tile(-3.8,0,14,.4,6.2,14.3);tile(-7.2,3.1,14,-3.8,6.2,14.3);tile(4.6,0,14,13.3,6.2,14.3);b(.4,-1.7,14,4.6,6.2,14.3,0x3a4170);for(let i=0;i<4;i++)d(.5,-1+i*1.1,13.9,4.5,-.86+i*1.1,14,ST);lsign('FLOOD GATE 3',2.5,2.6,13.95,'z',2.2,.44,'#1a0d04','#ffc23c');
vault(-8,13,-26,14,2.9,2.7,tm(vaultT,1,1),18);for(let z=-23;z<14;z+=6)vault(-7.86,12.86,z,z+.45,2.9,2.55,tm(vaultT,1,1),18);
tile(-8.3,0,-26.3,-1,6.2,-26);tile(4.6,0,-26.3,13.3,6.2,-26);tile(-1,3.2,-26.3,4.6,6.2,-26);
door('tg',-1,0,-26.24,.4,2.4,-26.08,[-1.5,0],0x6a7296);d(-1,2.4,-26.24,.4,3.2,-26.08,DK);for(let i=0;i<9;i++)d(.62+i*.48,BEDY,-26.2,.68+i*.48,3.2,-26.12,ST,{hit:false});for(const y of[-.1,1.5,2.9])d(.4,y,-26.22,4.6,y+.08,-26.1,ST,{hit:false});solid(.4,-1.7,-26.24,4.6,3.2,-26.08,{clear:true});
// a hole someone has cut in the bars is on the far side; the gate is the way through
for(const s of[-1,1]){const x=s<0?-7.95:12.95;for(const z of[8,-4,-16]){lsign('HARBOUR CROSS',x,1.8,z,'x',3.4,.55,'#f7e6bd',TEAL);}for(const z of[3,-10,-21]){const q=tx(200,280,(g,w,h)=>{const c=[['#b5453c','#f7e6bd'],['#27346b','#ffc23c'],['#c98a35','#1a0d04']][(z+30)%3];g.fillStyle=c[0];g.fillRect(0,0,w,h);g.fillStyle=c[1];g.beginPath();g.arc(100,110,54,0,7);g.fill();g.fillRect(20,190,160,14);g.fillRect(40,214,120,10);stain(g,w,h,5)});d(x-.03,.7,z-.65,x+.03,2.5,z+.65,tm(q,1,1))}}
// pillars, benches, kiosk, machines
for(const z of[10,4,-2,-8,-14,-20]){for(const x of[-3,7.6]){b(x-.3,0,z-.3,x+.3,4.9,z+.3,tm(wallM,.4,2.4),{kind:'concrete'});band(x-.32,1.5,z-.32,x+.32,2.1,z+.32);d(x-.36,0,z-.36,x+.36,.2,z+.36,DK2);TALL.push([x-.3,z-.3,x+.3,z+.3])}}
for(const[x,z]of[[-7.4,5],[-7.4,-11],[12.3,-1],[12.3,-13]]){b(x-.3,0,z-1.1,x+.3,.46,z+1.1,WOOD,{kind:'wood'});d(x-.34,.46,z-1.15,x+.34,.53,z+1.15,0x9a6248);LOW.push([x-.3,z-1.1,x+.3,z+1.1])}
b(-6.4,0,-6.6,-4.4,2.5,-3.8,0x1f5a60);d(-6.5,2.5,-6.7,-4.3,2.62,-3.7,DK);d(-4.4,1,-6.3,-4.36,2,-4.1,0x10142c);lsign('NEWS',-4.34,2.24,-5.2,'x',1.6,.34,'#1a0d04','#ffc23c');TALL.push([-6.4,-6.6,-4.4,-3.8]);
b(9.6,0,-7.4,11.6,2.5,-4.6,0x6a3a3c);d(9.5,2.5,-7.5,11.7,2.62,-4.5,DK);TALL.push([9.6,-7.4,11.6,-4.6]);
crate(-1.9,-17.6,-.7,-16.4);crate(-6.2,-20.8,-5,-19.6);crate(-6.1,-20.7,-5.1,-19.7,.9,1.15,false);crate(5.8,-15.6,7,-14.4);crate(-5.4,8.2,-4.2,9.4);crate(9.2,4.4,10.4,5.6);drums(-1.7,1.2);drums(10.9,-19.6);
// rubble closes the far end of the east platform
for(const[x,y,z,a,e,c]of[[8,0,-24.6,3.2,1.6,2],[11,0,-24.2,3,2.3,2.4],[9.6,1.2,-25,2.4,1.5,1.8],[6.2,0,-25.3,1.6,.9,1.2]])model(x,y+e/2,z,x*.7,g=>{bm(a,e,c,mt(0x737892),0,0,0,g,.12,0,.1);bm(a*.5,e*.4,c*.6,mt(0x5f6480),a*.3,e*.5,.2,g,.3,.4,-.2)},'concrete');solid(5.4,0,-26,13,3,-23);
// steps between platform and track bed
const steps=(x1,x2,z,dir)=>{for(let i=0;i<3;i++)b(x1,-1.7,dir>0?z+i*.45:z-(i+1)*.45,x2,BEDY+.325*(i+1),dir>0?z+(i+1)*.45:z-i*.45,i%2?0x7f8ab2:0x8a95bc)};
steps(.4,1.5,6,1);steps(3.5,4.6,1.4,-1);steps(.4,1.5,-12,1);steps(3.5,4.6,-17,1);for(const[x1,x2,z1,z2]of[[.4,1.5,7.35,8.6],[3.5,4.6,-1.2,.05],[.4,1.5,-10.65,-9.4],[3.5,4.6,-15.65,-14.4]])b(x1,-1.7,z1,x2,0,z2,0x7f8ab2);
/* ---- the tunnel ---- */
for(const[z1,z2]of[[-31,-26],[-62,-37]]){flr(-1,-1.7,z1,.4,0,z2,concF,2);d(.28,0,z1,.4,.02,z2,0xc9a040,{hit:false})}
steps(-1,.4,-32.35,1);steps(-1,.4,-35.65,-1);for(const[x,z,r]of[[.9,-33.4,.5],[-.3,-34.6,.4],[1.5,-34.3,.35]])model(x,BEDY,z,z,g=>{bm(r*2.2,r*1.4,r*1.8,mt(0x737892),0,r*.6,0,g,.2,.3,.15)},'concrete');
conc(-1.4,-1.7,-57.2,-1,2.3,-26.3);conc(-1.4,-1.7,-62.4,-1,2.3,-58.6);conc(-1.4,2.2,-58.6,-1,2.3,-57.2);b(-1.4,-1.7,-58.6,-1,0,-57.2,0x737892);conc(4.6,-1.7,-62.4,5,2.3,-26.3);
vault(-1,4.6,-62,-26.3,2.3,1.3,tm(vaultT,1,1),12);for(let z=-60;z<-27;z+=5.5){vault(-.94,4.54,z,z+.35,2.3,1.2,tm(vaultT,1,1),12);for(const x of[-1,4.5])d(x,BEDY,z,x+.1,2.32,z+.35,tm(vaultT,.2,1),{hit:false})}
for(const y of[1.3,1.6,1.9])d(4.5,y,-61.5,4.58,y+.06,-26.4,[0x2b3054,0x8a4a3c,0x3f5a9c][Math.round((y-1.3)/.3)],{hit:false});
for(const[x,y,z,a,e,c]of[[.4,-1.2,-61,2.6,2,2],[3.2,-1.2,-60.8,3,2.6,2.2],[1.9,.6,-61.4,3.4,1.8,1.6],[3.6,1.6,-61.6,2.2,1.6,1.4],[-.2,.4,-61.5,1.6,1.8,1.2]])model(x,y+e/2,z,x,g=>{bm(a,e,c,mt(0x6b7088),0,0,0,g,.15,.1,.12);bm(a*.4,e*.5,c*.7,mt(0x5a5f78),-a*.2,e*.45,.3,g,.4,.2,.3)},'concrete');solid(-1,-1.7,-62.4,4.6,3.6,-60.4);conc(-1.4,-1.7,-62.6,5,3.8,-62.2);
/* ---- the dead train: floor level with the walkway ---- */
{const x1=.75,x2=3.65,z1=-56,z2=-40,side=tx(512,128,(g,w,h)=>{speckle(g,w,h,'#8b93a8',240,.05);g.fillStyle='#1f7a7c';g.fillRect(0,18,w,34);g.fillStyle='#f3efe8';g.fillRect(0,56,w,5);g.font='700 30px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillText('LINE 6',70,45);stain(g,w,h,12)}),sm2=tm(side,2,1),up=0x7d86a0;
 d(x1,-.55,z1,x2,-.12,z2,DK2);b(x1,-.12,z1,x2,.02,z2,tm(floorT,1.2,6));solid(x1,-1.7,z1,x2,.02,z2);for(const z of[-53.6,-42.4])for(const s of[-1,1]){model(2.2+s*.8,-.78,z,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.13,14).rotateZ(Math.PI/2),mt(TYRE));g.add(q)})}
 const wallx=(xa,xb,holes)=>{let z=z1;for(const[a,c]of[...holes,[z2,z2]]){if(a>z){b(xa,.02,z,xb,.98,a,sm2,{kind:'metal'});b(xa,1.9,z,xb,2.36,a,up);const n=Math.max(1,Math.round((a-z)/1.9));for(let i=0;i<=n;i++){const q=z+(a-z)*i/n;b(xa,.98,Math.max(z,q-.09),xb,1.9,Math.min(a,q+.09),up)}for(let i=0;i<n;i++){const p=z+(a-z)*(i+.5)/n;if((i+n+(xa>2?1:0))%3)Q.pane((xa+xb)/2,1.44,p,.03,.92,(a-z)/n-.18)}}
   if(c>a){b(xa,2.06,a,xb,2.36,c,up);d(xa+(xa>2?.1:-.06),.02,c,xa+(xa>2?.16:0),2.06,Math.min(z2,c+.62),0x1f6f73);d(xa-.02,0,a,xb+.02,.05,c,YE)}z=c}};
 wallx(x1,x1+.1,[[-54,-52.7],[-43.8,-42.5]]);wallx(x2-.1,x2,[[-48.8,-47.5]]);for(const z of[z1,z2-.1]){b(x1+.1,.02,z,1.75,2.36,z+.1,up);b(2.65,.02,z,x2-.1,2.36,z+.1,up);b(1.75,.02,z,2.65,2.36,z+.1,0x1f6f73);d(1.95,1.2,z-.02,2.45,1.8,z+.12,0x10142c)}
 b(x1-.02,2.36,z1-.05,x2+.02,2.5,z2+.05,0x6a7296);d(x1+.25,2.5,z1+.2,x2-.25,2.68,z2-.2,0x59617f);d(x1+.1,2.3,z1+.1,x2-.1,2.36,z2-.1,0x9aa0b4,{hit:false});
 for(const[a,c]of[[-52.5,-44],[-42.3,-40.3]]){b(x1+.1,.02,a,x1+.55,.46,c,0x8a3a3c,{kind:'mat'});d(x1+.1,.46,a,x1+.2,.95,c,0x8a3a3c)}for(const[a,c]of[[-55.7,-49],[-47.3,-40.3]]){b(x2-.55,.02,a,x2-.1,.46,c,0x8a3a3c,{kind:'mat'});d(x2-.2,.46,a,x2-.1,.95,c,0x8a3a3c)}
 for(const z of[-54.8,-49.6,-46,-41.5]){d(2.18,.02,z-.02,2.22,2.36,z+.02,YE,{hit:false})}for(const x of[1.5,2.9])d(x,2.05,z1+.3,x+.03,2.08,z2-.3,YE,{hit:false});
 for(const z of[-53,-48,-43]){lampB(2,2.26,z-.6,2.4,2.3,z+.6,0x9fd0ff)}glow(2.2,-43,0,2.6,0x8fc4ff,.5);glow(2.2,-48,0,2,0x8fc4ff,.34);glow(2.2,-53,0,2.6,0x8fc4ff,.5);
 crate(2.2,-51.4,3.08,-50.5,.95,.02);TALL.push([x1,-54.2,x1+.4,-54],[x1,-52.7,x1+.4,-52.4],[x1,-44.2,x1+.4,-43.8],[x1,z2-.4,x1+.8,z2]);lsign('HARBOUR CROSS',2.2,2.18,z2+.06,'z',1.5,.24,'#ffc23c','#10142c')}
// the walkway beside it is blocked, so the way is through the train
for(const[x,y,z,a,e,c]of[[-.3,0,-48.4,1.3,1.4,2.2],[-.4,1.1,-48.9,1.1,1.2,1.4],[-.2,.2,-49.6,1.2,.8,1]])model(x,y+e/2,z,z*.3,g=>{bm(a,e,c,mt(0x6b7088),0,0,0,g,.1,.1,.14)},'concrete');solid(-1,0,-50,.4,2.6,-47.4);

/* ---- pump room ---- */
flr(-11.4,-3.6,-66,-1.4,0,-51.7,concF,3);flr(-15,-3.6,-58.5,-11.4,0,-51.7,concF,3);flr(-15,-3.6,-66,-14.4,0,-58.5,concF,3);flr(-14.4,-3.9,-84,-11.4,SVCY,-58.5,concF,3);
const PH=5;conc(-1.7,0,-66,-1.4,PH,-58.6);conc(-1.7,0,-57.2,-1.4,PH,-51.7);conc(-1.7,2.2,-58.6,-1.4,PH,-57.2);{const D=door('pd',-1.6,0,-58.6,-1.45,2.2,-57.2,[0,0],0x8a6a3c);D.blast=[-1,0]}
conc(-15.3,0,-51.7,-1.4,PH,-51.4);conc(-15.3,-3.6,-66.3,-15,PH,-51.4);conc(-11.4,0,-66.3,-1.4,PH,-66);conc(-15,-.7,-66.3,-11.4,PH,-66);b(-15.3,PH,-66.3,-1.4,PH+.3,-51.4,DK);for(let z=-64;z<-52;z+=4)d(-15,PH-.35,z,-1.7,PH-.05,z+.25,DK2);
for(let i=0;i<10;i++){const y=-(i+1)*.32;b(-14.4,SVCY-.3,-58.5-(i+1)*.5,-11.4,y,-58.5-i*.5,i%2?0x7f8ab2:0x8a95bc);d(-14.4,y-.01,-58.5-(i+1)*.5+.42,-11.4,y+.012,-58.5-i*.5,0xb89a50,{hit:false})}
rail(-11.36,-66,-11.36,-58.5,0,{see:true});L.pumps=[];
for(const z of[-55,-62]){const x=-5.6;b(x-1.9,0,z-1.05,x+1.5,.35,z+1.05,0x4a5380);model(x,.35,z,0,g=>{const c=(r,l,m,xx,yy,ax='x')=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,20),mt(m));if(ax==='x')q.geometry.rotateZ(Math.PI/2);q.position.set(xx,yy,0);g.add(q);return q};c(.62,1.5,0x2f7d6a,.55,.75);c(.68,.12,DK,-.15,.75);c(.68,.12,DK,1.2,.75);c(.85,.6,0x276a5a,-1.05,.85);c(.3,3.9,0x5f86a8,-1.05,2.8,'y');c(.36,.14,OR,-1.05,1.75,'y');bm(.5,.3,.4,mt(0x6a7296),.6,1.45,0,g)});solid(x-1.9,0,z-1.05,x+1.5,1.75,z+1.05);TALL.push([x-1.9,z-1.05,x+1.5,z+1.05]);
 const w=new THREE.Group();w.position.set(X(x+1.62),1.1,z);const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.07,8,24).rotateY(Math.PI/2),mt(RED));w.add(r);for(let i=0;i<3;i++)bm(.05,.95,.07,mt(RED),0,0,0,w,i*Math.PI/3);fuse(w);toonify(w);casts(w);L.live.add(w);L.pumps.push(w)}
for(const y of[3.4,3.9])d(-14.9,y,-51.95,-1.8,y+.24,-51.75,y>3.6?0x5f86a8:0x8a4a3c);for(const y of[2.9,4.3])d(-1.95,y,-65.8,-1.75,y+.22,-51.8,0x5f86a8);
// control panel
b(-9.4,0,-52.2,-7.4,1.9,-51.7,0x3a4a86);d(-9.2,1.15,-52.23,-7.6,1.75,-52.2,0x10142c);for(let i=0;i<4;i++)d(-9.05+i*.38,1.3,-52.25,-8.8+i*.38,1.55,-52.23,i%2?0xdfe3ee:0xc9a040);L.pl=model(-8.1,1,-52.24,0,g=>{bm(.08,.5,.08,mt(RED),0,.2,0,g,.4);bm(.3,.08,.08,mt(DK),0,0,0,g)});lsign('PUMPS 1 + 2',-8.4,2.2,-51.95,'z',1.7,.34,'#1a0d04','#ffc23c');
crate(-12.6,-53.6,-11.4,-52.4);crate(-3.4,-59.7,-2.3,-58.8);crate(-9.4,-60.8,-8.2,-59.6);crate(-9.3,-60.7,-8.3,-59.7,.9,1.15,false);drums(-2.6,-65.2);drums(-10.6,-56.4);b(-10.2,0,-65.9,-8,.95,-65,WOOD,{kind:'wood'});d(-10.3,.95,-66,-7.9,1.02,-64.9,0x9a6248);
L.lampM=mb(0xffffff);const lamp2=(x,y,z,st,r,s,c=0xffd8a0)=>{d(x-.65,y,z-.12,x+.65,y+.1,z+.12,DK,{hit:false});d(x-.6,y-.05,z-.09,x+.6,y,z+.09,L.lampM,{hit:false});glow(x,z,st,r,c,s,1)};
lamp2(-4.6,4.5,-58.4,0,5.4,1.05);lamp2(-10,4.5,-55,0,4.8,1);lamp2(-9.4,4.5,-62.6,0,4.6,1);lamp2(-12.9,4.5,-62,0,3.4,.7);
/* ---- service tunnel ---- */
for(const[x1,x2]of[[-14.7,-14.4],[-11.4,-11.1]]){conc(x1,-3.6,-84,x2,-.6,-66.3)}conc(-14.7,-3.6,-95.7,-14.4,3.3,-84);conc(-11.4,-3.6,-89,-11.1,0,-84);b(-14.7,-.6,-84,-11.1,-.3,-66.3,0x5a5f7c);
for(const[x,y,c]of[[-14.25,-1.05,0x5f86a8],[-14.25,-1.4,0x8a4a3c],[-11.6,-1.0,0x5f86a8]])model(x,y,-75.1,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,17.4,12).rotateX(Math.PI/2),mt(c));g.add(q);for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.12,12).rotateX(Math.PI/2),mt(DK));r.position.z=-7+i*4.6;g.add(r)}});
crate(-14.35,-71.2,-13.2,-70.1,1.15,SVCY);crate(-12.6,-75.6,-11.45,-74.5,1.15,SVCY);crate(-14.35,-79.6,-13.2,-78.5,1.15,SVCY);b(-12.2,SVCY,-68.6,-11.4,-1.2,-67.6,0x3a4a86);TALL.push([-12.2,-68.6,-11.4,-67.6]);drums(-14.1,-82.6,SVCY,1);
lamp2(-12.9,-.68,-70,0,2.7,.8);lamp2(-12.9,-.68,-76.4,0,2.5,.6,0xff9a6a);lamp2(-12.9,-.68,-82,0,2.7,.8);
for(let i=0;i<10;i++){const y=SVCY+(i+1)*.32;b(-14.4,-3.6,-84-(i+1)*.5,-11.4,y,-84-i*.5,i%2?0x7f8ab2:0x8a95bc)}flr(-14.7,-3.6,-95.7,-11.1,0,-89,concF,3);b(-14.7,3,-95.7,-11.1,3.3,-83.7,DK);b(-14.4,-.6,-84,-11.4,3.3,-83.7,0x5a5f7c);conc(-14.7,0,-95.7,-11.1,3.3,-95.4);
lamp2(-12.9,2.9,-92,0,3.4,.85);lsign('LINE CONTROL',-11.44,2.55,-92.4,'x',1.9,.4,'#f7e6bd',TEAL);crate(-14.3,-95.3,-13.2,-94.2);
/* ---- control room ---- */
const CH=4.2;flr(-11.4,-.4,-97.3,5.7,0,-83.7);
conc(-11.4,0,-97.3,-11.1,CH,-93.4);conc(-11.4,0,-91.4,-11.1,CH,-83.7);conc(-11.4,2.3,-93.4,-11.1,CH,-91.4);{const D=door('cd',-11.36,0,-93.4,-11.2,2.3,-91.4,[0,0],0x55608a);D.blast=[1,0]}
conc(-11.4,0,-84,5.7,CH,-83.7);conc(-11.4,0,-97.3,5.7,CH,-97);conc(5.4,0,-97.3,5.7,CH,-83.7);b(-11.4,CH,-97.3,5.7,CH+.3,-83.7,DK);for(let x=-9;x<5;x+=3.4)d(x,CH-.3,-97,x+.25,CH,-84,DK2);
for(const z of[-83.99,-97.01])d(-11.1,0,z-.02,5.4,1.1,z+.02,0x1f4a52,{hit:false});
{// the wall map
 const t=tx(1024,320,(g,w,h)=>{g.fillStyle='#0c1330';g.fillRect(0,0,w,h);const ln=(c,p,l=9)=>{g.strokeStyle=c;g.lineWidth=l;g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};ln('#3f6fd8',[[40,80],[260,80],[380,170],[640,170],[760,80],[980,80]]);ln('#d8a83f',[[60,260],[300,260],[420,130],[600,130],[820,250],[980,250]]);ln('#c8503a',[[200,30],[200,200],[330,290],[700,290],[880,150],[880,30]]);ln('#49c0b0',[[40,170],[380,170],[512,210],[900,210]],12);
  for(const[x,y,c]of[[260,80],[380,170],[640,170],[760,80],[300,260],[600,130],[200,200],[700,290],[880,150],[512,210,1],[900,210,2],[120,170],[820,250]]){g.fillStyle=c?'#ff5a3a':'#f3efe8';g.beginPath();g.arc(x,y,c?13:8,0,7);g.fill()}g.fillStyle='#f3efe8';g.font='700 26px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillText('HARBOUR CROSS',512,250);g.fillText('TIDAL BARRIER',890,246);g.fillText('MERIDIAN',760,62);g.font='600 20px "Barlow Condensed",sans-serif';g.fillStyle='#8fa0d8';g.fillText('PORT ASTER UNDERGROUND · LINE CONTROL',512,24)}),q=new THREE.Mesh(new THREE.PlaneGeometry(9.6,3),new THREE.MeshBasicMaterial({map:t}));q.position.set(X(-2.4),2.4,-96.96);L.root.add(q);q.userData.kind='metal';L.statics.push(q);d(-7.4,.8,-97,2.6,4,-96.98,DK)}
glow(-5,-95.2,0,3.8,0x7f9cff,.62);glow(0,-95.2,0,3.8,0x7f9cff,.62);
const desk=(x,z)=>{b(x-1.4,0,z-.4,x+1.4,.8,z+.4,0x3a4a78);d(x-1.5,.8,z-.45,x+1.5,.86,z+.45,0x9a6248);for(const u of[-.8,.1,.95]){d(x+u-.3,.86,z-.12,x+u+.3,1.3,z+.08,DK);d(x+u-.26,.9,z+.08,x+u+.26,1.26,z+.1,mb([0x5f8fe8,0x49c0b0,0x5f8fe8][Math.round(u+1)%3]),{hit:false})}LOW.push([x-1.4,z-.4,x+1.4,z+.4])};
desk(-5.8,-91.6);desk(-.8,-91.6);desk(-5.8,-88);desk(-.8,-88);for(const[x,z]of[[-9.9,-85.4],[-8.6,-85.4],[3.9,-85.4],[4.8,-95.6]]){b(x-.45,0,z-.4,x+.45,2.1,z+.4,0x4a5380);for(let i=0;i<4;i++)d(x-.36,.4+i*.42,z-.42,x+.36,.6+i*.42,z-.4,i%2?mb(0x49c0b0):0x10142c,{hit:false});TALL.push([x-.45,z-.4,x+.45,z+.4])}
for(const x of[-8.3,2.4]){b(x-.25,0,-91.9,x+.25,CH,-91.4,tm(concT,.3,1.4),{kind:'concrete'});TALL.push([x-.25,-91.9,x+.25,-91.4])}crate(-9.8,-88.8,-8.7,-87.7);crate(2.2,-87.4,3.4,-86.2);
b(2.9,0,-90.6,4.9,.8,-89.6,WOOD,{kind:'wood'});d(2.8,.8,-90.7,5,.86,-89.5,0x9a6248);d(3.4,.86,-90.3,4,.9,-89.9,0xf3efe8);d(3.75,.87,-90.2,4.3,.92,-89.8,0xc9b06a);d(4.5,.86,-90.4,4.62,1.25,-90.28,DK);d(4.35,1.2,-90.46,4.77,1.32,-90.2,0x1f6f73);LOW.push([2.9,-90.6,4.9,-89.6]);
// papers burning in a bin
model(3.4,0,-93.4,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.34,.28,.8,14,1,true),mt(0x4a4a5c));q.material.side=THREE.DoubleSide;q.position.y=.4;g.add(q);const f=new THREE.Mesh(new THREE.CircleGeometry(.3,14).rotateX(-Math.PI/2),mb(0xff9a3a));f.position.y=.7;g.add(f)});solid(3.05,0,-93.75,3.75,.8,-93.05);glow(3.4,-93.4,0,2.8,0xff8a3a,.9);
for(const[x,z]of[[-8,-90],[-3.2,-86.6],[-3.2,-90],[1.8,-89.6]]){d(x-.65,CH-.38,z-.1,x+.65,CH-.3,z+.1,DK,{hit:false});d(x-.6,CH-.42,z-.08,x+.6,CH-.38,z+.08,mb(0xe6ecff),{hit:false});glow(x,z,0,4.4,0xc4d0ff,.95)}
/* ---- the few lamps that still work, and the ones they brought ---- */
const eml=(x,y,z,st,c,r,s,ax)=>{ax?d(x-.06,y,z-.16,x+.06,y+.16,z+.16,mb(c)):d(x-.16,y,z-.06,x+.16,y+.16,z+.06,mb(c));glow(x,z,st,r,c,s)};
eml(3.95,6.4,37,1,0x5affa0,2.8,.3,1);eml(-7.95,6.3,28,1,0x5affa0,2.6,.3,1);eml(-6.6,2.7,14.4,0,0xffb066,2.6,.42);eml(-7.93,2.5,-1,0,0xffb066,2.6,.4,1);eml(12.93,2.5,9,0,0xffb066,3,.42,1);eml(12.93,2.5,-14,0,0xffb066,2.8,.4,1);eml(-.92,1.95,-37.6,0,0xffb066,2,.4,1);eml(-.92,1.95,-56.4,0,0xffb066,2,.4,1);
for(const[x,z,ry]of[[-4.9,-23.8,.5],[10.6,.4,-1.2]]){model(x,0,z,ry,g=>{for(let i=0;i<3;i++)bm(.04,1.5,.04,mt(ST),Math.cos(i*2.1)*.24,.72,Math.sin(i*2.1)*.24,g,Math.sin(i*2.1)*-.3,0,Math.cos(i*2.1)*.3);bm(.6,.34,.12,mt(YE),0,1.6,0,g,.15);bm(.52,.26,.03,mb(0xfff2d0),0,1.6,-.07,g,.15)});solid(x-.25,0,z-.25,x+.25,1.7,z+.25);glow(x-.3*Math.sin(ry),z+.6,0,4.4,0xffe0a8,.95)}
/* ---- pickups ---- */
for(const[t,x,y,z,s]of[['flash',6.4,HALLY,28.4,0],['ammo',5.4,HALLY,27,0],['ammo',-6.9,0,-20,1],['ammo',11.6,0,4,1],['flash',-.7,0,-29.6,2],['ammo',2.9,.02,-55,2],['ammo',-14.4,0,-52.6,3],['flash',-10.8,0,-64.9,3],['ammo',-14,0,-91,5],['flash',-14,0,-93,5]])pickup(B,t,x,y,z,s);
/* ---- water ---- */
const wt=ctex(256,256,(g,w,h)=>{g.fillStyle='#2f6a78';g.fillRect(0,0,w,h);for(let i=0;i<60;i++){const x=Math.random()*w,y=Math.random()*h,l=10+Math.random()*28;for(const ox of[0,-w,w])for(const oy of[0,-h,h]){g.strokeStyle=i%3?'rgba(20,56,70,.8)':'rgba(120,190,200,.55)';g.lineWidth=i%3?5:2;g.beginPath();g.moveTo(x+ox-l,y+oy);g.quadraticCurveTo(x+ox,y+oy-6,x+ox+l,y+oy);g.stroke()}}},1);surf(wt,{g:1.5,n:.7});
L.sea=[[-1,-62,4.6,14],[-14.4,-66.3,-11.4,-58.5]].map(([x1,z1,x2,z2])=>{const t=wt.clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set((x2-x1)/3,(z2-z1)/3);t.needsUpdate=true;if(wt.userData)t.userData=wt.userData;const m=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,z2-z1).rotateX(-Math.PI/2),toonLit({map:t,transparent:true,opacity:.86}));m.position.set(X((x1+x2)/2),WET,(z1+z2)/2);m.renderOrder=1;m.userData.noInk=true;m.receiveShadow=true;L.live.add(m);return{m,t}});
L.water=[{x0:X(-1),z0:-62,x1:X(4.6),z1:14,y:WET},{x0:X(-14.4),z0:-84,x1:X(-11.4),z1:-58.5,y:WET}];
// nobody swims: the flooded stair is closed until the pumps have done their work
L.doors.wt={id:'wt',g:new THREE.Group(),parts:[],slide:[0,0],home:new V3(),k:0,open:false,col:{min:new V3(X(-14.4),-3.6,-66.3),max:new V3(X(-11.4),3,-59.6),clear:true}};
L.beamM=beams(L.beams.length?L.beams:[[X(-4.9),-20,-23,0,0,0]]);L.root.add(L.beamM);L.glass=makeGlass(L,Q.panes);
})}
function deepZones(L){const o=L.ox,c=L.cols,V=L.covers,Z={low:mkZone(o-15,-97,o+13,14,0,c.filter(b=>b.max.y>.05),[[o+.4,-40,o+4.6,14],[o-1,-37,o+.4,-31],[o+3.65,-56,o+4.6,-40],[o+.4,-62,o+4.6,-56],[o-14.4,-89,o-11.4,-58.5]]),bed:mkZone(o-1,-60,o+4.6,14,BEDY,c.filter(b=>b.max.y>BEDY+.05),[[o+.4,-56.4,o+4.6,-39.6]]),svc:mkZone(o-14.4,-84,o-11.4,-64,SVCY,c.filter(b=>b.max.y>SVCY+.05))};
 for(const[a,b,d,e]of V.TALL)addCover(Z.low,o+a,b,o+d,e,false);for(const[a,b,d,e]of V.LOW)addCover(a<-11&&b<-66&&b>-84?Z.svc:Z.low,o+a,b,o+d,e,true);addCover(Z.svc,o-12.2,-68.6,o-11.4,-67.6,false);return Z}

/* ---------- mission ---------- */
const DEEP={id:'deep',key:'deep',title:'Deep Line',par:'Gold: no deaths, 50% accuracy, under 9 minutes. Silver: two deaths at most.',goldT:540,quiet:3,dark:true,pit:true,powerAt:i=>i>=4,friend:'You hit a friend',calls:()=>BREACH.call(),
 brief:{text:'Harbour Cross station has been shut since the flood thirty years ago. Somebody wanted it buried this morning. There is no power down there, no signal, and there are men with lamps where nobody should be.',steps:['Take the light and get down to the platforms','Go through the flooded tunnel','Start the pumps','Take the old control room and find out who they are hiding'],go:'Go down'},
 make(){const L=buildDeep(),w={L,Z:deepZones(L),wy:WET,sy:WET},o=L.ox;w.light={lamps:bakeLamps(L.lamps,L.cols.filter(c=>!c.clear),o-15.5,-97.5,o+13.5,43.6,3.05,[1.2,5.2]),dir:new V3(.16,1,.22).normalize(),casters:[casterFrom(L.shapes,b=>b.min.y<2.05&&b.max.y>-3.3&&b.max.y<5.3),casterFrom(L.shapes,b=>b.min.y>=3.5&&b.min.y<6.4&&b.max.y<7.45)]};L.root.traverse(q=>{if(q.isMesh)q.updateMatrixWorld()});return w},
 look(m){const x=m.lx,y=m.ly,z=m.lz;return m.i===6?'cave':z>16.7||z>14?'hush':z>-26.2?'plat':z<-83.9&&x>-11.3?'ctrl':x<-1.5&&z<-51&&z>-66.3&&y>-1.6?m.power?'pump':'hush':x<-11&&z<-58?m.power?'pump':'hush':'tube'},
 // the water, the wheels and the lever
 scenery(m,dt,w){const L=w.L,run=m.i>3||m.f.run,g=run?-1.12:WET,s=run?SVCY-.12:WET;if(m.f.fresh!==1){m.f.fresh=1;if(!(m.i===3&&m.f.run)){w.wy=g;w.sy=s}}w.wy+=Math.sign(g-w.wy)*Math.min(Math.abs(g-w.wy),dt*.032);w.sy+=Math.sign(s-w.sy)*Math.min(Math.abs(s-w.sy),dt*.14);
  L.sea[0].m.position.y=w.wy;L.sea[1].m.position.y=w.sy;L.water[0].y=w.wy;L.water[1].y=w.sy+.02;for(const[i,q]of L.sea.entries()){q.t.offset.set(Math.sin(clock*.11+i)*.12,clock*.012*(run?4:1)%1)}
  w.sp=(w.sp||0)+((run?9:0)-(w.sp||0))*Math.min(1,dt*.7);for(const p of L.pumps)p.rotation.x+=w.sp*dt;BREACH.step(dt)},
 stages:[
 {name:'Street level',obj:'Reach the ticket hall',goal:[0,5.6,30.2],cp:{pos:[0,HALLY,38.6],yaw:0},
  enter(m,r){m.say('wren','The shutter ahead has rusted shut. I packed you three breaching charges. Set one, step well back, and let it do the talking.');m.tip(IS_TOUCH?'Tap the lamp button for your light':'Press T for your light');BREACH.set(m,'sh',0,31.1,HALLY,0,-1,()=>{m.f.go=1;m.goal=[-5.5,2,16];m.obj('Go down to the platforms')})},
  tick(m){return m.f.go&&m.lz<17.4}},
 {name:'Harbour Cross',obj:'Get to the north end',goal:[-.3,1.4,-25.8],cp:{pos:[-5.5,0,16],yaw:0},open:['sh'],
  enter(m){m.foe('low',-1.4,2.4,{yaw:0,look:.2,route:[[-1.4,2.4],[-1.6,-7]]});m.foe('low',-6.2,-13.6,{yaw:Math.PI,look:Math.PI,route:[[-6.4,-13],[-5.4,-1.6]]});m.foe('low',9.4,-10,{t:'runner',yaw:Math.PI,look:Math.PI-.8,route:[[9.4,-10],[6.2,6]]});m.foe('low',6.2,-18.4,{yaw:1.2,look:1.4,route:[[6.2,-18],[6.2,-11]]});m.foe('low',-3.9,-22.6,{t:'heavy',yaw:Math.PI,look:Math.PI-.2,route:[[-4,-22.6],[-1.2,-21]]});
   m.say('wren','Lamps, five of them. They are looking for something, or making sure nobody else is.');m.say('wren','Your light works both ways. Off, you are a shadow. On, you are a lighthouse.');m.tip(IS_TOUCH?'Light off: hard to see. Light on: everyone sees you':'T turns your light off. In the dark they need to be close to see you');
   m.use(-.3,-25.3,0,'Open the gate',1.4,()=>{m.open('tg');sfx.creak();m.f.go=1})},
  tick(m){return m.f.go}},
 {name:'Flooded tunnel',obj:'Follow the tunnel north',goal:[-.3,1.4,-42],cp:{pos:[-.4,0,-25],yaw:0},open:['sh','tg'],
  enter(m){m.foe('bed',2.4,-36.4,{yaw:Math.PI,look:Math.PI,route:[[2.2,-37.6],[2.6,-31.8]]});m.foe('low',-.4,-43,{yaw:Math.PI,look:Math.PI});m.foe('low',2.2,-46.4,{t:'runner',yaw:Math.PI,look:Math.PI,route:[[2.2,-47],[2.2,-41.6]]});m.foe('low',-.2,-52.6,{yaw:Math.PI,look:Math.PI-.4,route:[[-.2,-52],[-.4,-56.6]]});
   m.say('wren','The line runs out under the harbour from here. The harbour has been running in under the line.');m.say('wren','If you wade, go slowly. Water talks.')},
  tick(m){if(!m.f.a&&m.lz<-39.4){m.f.a=1;m.goal=[2.2,1.3,-48];m.obj('Go through the train')}if(!m.f.b&&m.lz<-50.4&&m.lx<4){m.f.b=1;m.goal=[-1.2,1.2,-57.9];m.obj('Find the pump room')}return m.lz<-55.6&&m.lx<.6}},
 {name:'Pump room',obj:'Breach the pump room',goal:[-1.2,1.2,-57.9],cp:{pos:[-.3,0,-53.4],yaw:0},open:['sh','tg'],
  enter(m,r){const Z=m.Z;m.foe('low',-3.6,-57.6,{yaw:-Math.PI/2+3.1,look:-Math.PI/2+Math.PI});m.foe('low',-8.6,-54.4,{yaw:0,look:.4,route:[[-8.6,-54.2],[-9.6,-58]]});m.foe('low',-7,-64,{t:'runner',yaw:Math.PI,look:Math.PI,route:[[-7,-64.2],[-3.2,-64]]});m.foe('low',-10.4,-62.8,{t:'heavy',yaw:-1.2,look:-1.4,route:[[-10.2,-62.8],[-10.2,-58.8]]});
   m.say('wren','Voices behind that steel door. Give them something to listen to.');BREACH.set(m,'pd',-.35,-57.9,0,-1,0,()=>{m.f.in=1;m.goal=null;m.obj('Clear the pump room')})},
  tick(m,dt){if(m.f.in&&!m.f.c&&(m.count=m.alive())===0){m.f.c=1;m.count=null;m.goal=[-8.1,1.3,-52.4];m.obj('Start the pumps');m.say('wren','The only way on is that stair, and it is full to the brim. The pumps may be old, but they were built to last.');m.use(-8.1,-52.9,0,'Start the pumps',1.6,()=>{m.f.run=1;m.power=true;sfx.pump();FL.toggle(false);m.timer=22;m.goal=null;m.obj('Hold until the water is down');m.say('wren','That will have woken everybody between here and the sea. Hold on until the stair is clear!');for(const[x,z,t,s]of[[-.4,-46.4,'runner',.3],[-.6,-44.6,,1],[-.2,-43.4,,1.6],[-.4,-41.8,'heavy',2.2]])m.foe('low',x,z,{awake:1,t,slow:s})})}
   if(m.f.run&&m.timer!=null){m.timer=Math.max(0,m.timer-dt);if(m.timer<=0){m.timer=null;m.open('wt',true);m.goal=[-12.9,-1.6,-65];m.obj('Go down the drained stair')}}
   return m.f.run&&m.timer==null&&m.ly<-2.6}},
 {name:'Service tunnel',obj:'Follow the service tunnel',goal:[-12.9,1.2,-90],cp:{pos:[-12.9,0,-57.4],yaw:0},open:['sh','tg','pd','wt'],
  enter(m,r){m.foe('svc',-13.8,-73,{yaw:Math.PI,look:Math.PI,route:[[-13.8,-73],[-12.2,-70.4]]});m.foe('svc',-12.9,-79,{t:'heavy',yaw:Math.PI,look:Math.PI,route:[[-12.8,-78],[-12.9,-82.6]]});m.foe('svc',-12.2,-82.8,{t:'runner',yaw:Math.PI,look:Math.PI});
   m.say('wren','You are in range of their radio down there. I am putting it through to you.');m.say('halden','All sections, somebody is inside Harbour Cross. Burn the papers and leave. And have the clerk moved before nightfall.');m.say('wren','That was Halden. On their channel, giving the orders. I have every word on tape.')},
  tick(m){if(!m.f.a&&m.ly<-2&&m.lz<-66){m.f.a=1}return m.lz<-89&&m.ly>-.4}},
 {name:'Line control',obj:'Breach the control room',goal:[-11.3,1.3,-92.4],cp:{pos:[-12.9,0,-90],yaw:.1,nades:1},open:['sh','tg','pd','wt'],
  enter(m){m.foe('low',-9.6,-92.2,{yaw:Math.PI/2,look:Math.PI/2});m.foe('low',-8.8,-89.8,{yaw:Math.PI/2,look:1.9});m.foe('low',-3.2,-93.6,{yaw:.4,look:.4,route:[[-3.2,-93.6],[-6.6,-93.8]]});m.foe('low',1,-90,{t:'heavy',yaw:1.6,look:1.6});m.foe('low',-3.3,-86.6,{t:'runner',yaw:2,look:2});m.foe('low',4,-92,{yaw:-2.4,look:-2.4});for(const e of foes)e.noLamp=1;
   m.say('wren','Double doors, last charge. Six of them on the other side by the sound of it.');BREACH.set(m,'cd',-12.1,-92.4,0,1,0,()=>{m.f.in=1;m.goal=null;m.obj('Clear the control room')})},
  tick(m){if(m.f.in&&!m.f.c&&(m.count=m.alive())===0){m.f.c=1;m.count=null;m.goal=[3.8,1.1,-90];m.obj('Look through the papers');m.say('wren','Quiet at last. Anything that did not go in the fire?');m.use(3.8,-90.9,0,'Read the file',1.2,()=>{m.goal=null;m.f.rd=1;ACTS.play(m,'tape')})}return!!m.f.rd&&!SCN.hold}},
 // the ceiling comes down from the north end to the south, and it does not wait
 {name:'Way out',obj:'Run!',goal:[-5.5,1.6,16],cp:{pos:[-5.6,0,-15],yaw:Math.PI},open:['sh','tg','pd','wt','cd'],
  enter(m){for(const z of['low','svc','bed'])m.drop(z);m.timer=null;m.f.run=1;m.f.z=-29;m.f.t=0;if(FL.has())FL.toggle(true);m.say('wren','Up the stairs, through the ticket hall, out! Do not look back!')},
  tick(m,dt){const f=m.f;f.t+=dt;f.z+=dt*((S.diff==='easy'?2.7:S.diff==='hard'?3.9:3.3)*Math.min(1,.4+f.t*.3)+Math.max(0,m.lz-f.z-11)*.5);m.goal=m.ly<3.4||m.lz<22.8?[-5.5,m.lz>12?4:1.6,m.lz>15?23.4:16]:m.lz<27?[-4.3,5.4,26.2]:m.lz<30.6?[0,5.4,30.4]:[0,5.4,38];
   if(m.lz>36.6&&m.ly>3){m.win();return false}if(m.lz<f.z-1.2)m.over(false,'The station came down on you');return false}}]};
