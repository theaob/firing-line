// Firing Line: Qualification, the training mission (firing line, obstacles, plywood kill house, live room).
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
// Local coordinates: the firing line is on the east side, the obstacle lane and the kill house on the west; both run towards -z. Floor y 0.
const QUAL_X=1700;
/* ---------- the instructor: padded grey suit, hi-vis vest, mesh mask, blue training carbine ---------- */
const TC={pad:sm(0x8f98b4),pad2:sm(0x6e7796),vest:sm(0xc8f04a),tape:sm(0xf3efe8),mask:sm(0x2a2d40),mesh:sm(0x565d7c),blue:sm(0x2f7fd8),blue2:sm(0x2360ac),boot:sm(0x2a2438)};
const FP_TRAINER={
 torso:bakePart(g=>{ell(.17,.115,.13,TC.pad2,0,0,0,g);seg(P3(0,.03,0),P3(0,.32,.01),.145,.165,TC.pad,g);for(const s of[-1,1])ell(.095,.085,.095,TC.pad,s*.19,.42,0,g);
  ext([[-.135,.08],[.14,.08],[.165,.27],[.13,.44],[-.105,.46],[-.15,.3]],.33,TC.vest,g,.022);for(const y of[.15,.27])bm(.34,.035,.31,TC.tape,0,y,.004,g);for(const s of[-1,1])bm(.04,.2,.3,TC.tape,s*.085,.37,0,g);seg(P3(0,.42,0),P3(0,.52,0),.062,.058,TC.pad2,g);bm(.3,.06,.26,TC.mask,0,.02,0,g)}),
 head:bakePart(g=>{ell(.112,.135,.128,TC.pad2,0,.105,.006,g);ext([[.02,-.03],[.1,-.01],[.142,.05],[.142,.16],[.06,.2]],.17,TC.mask,g,.018);for(const y of[.05,.09,.13])bm(.13,.012,.01,TC.mesh,0,y,-.157,g);for(const x of[-.04,0,.04])bm(.01,.12,.01,TC.mesh,x,.09,-.156,g);bm(.05,.03,.2,TC.vest,0,.235,.02,g);seg(P3(0,-.04,0),P3(0,.02,0),.09,.09,TC.pad2,g)},.0075),
 arms:bakePart(g=>{holdArms(g,TC.pad,TC.pad2,TC.mask,1.18,q=>{ext([[-.02,-.03],[.3,-.03],[.3,.03],[-.02,.03]],.055,TC.blue,q,.007);cz(.014,.014,.3,TC.blue2,.28,.006,q,0,10);ext([[.1,-.03],[.16,-.03],[.19,-.17],[.13,-.175]],.036,TC.blue2,q,.004);ext([[-.02,.025],[-.2,.01],[-.21,-.07],[-.02,-.03]],.045,TC.blue2,q,.007);cz(.02,.02,.05,TC.vest,.56,.006,q,0,12);bm(.02,.045,.09,TC.mask,0,.055,-.1,q)});for(const s of[-1,1])ell(.056,.05,.056,TC.pad2,s*.225,-.2,.03,g)},.008),
 ...legParts(TC.pad,TC.pad2,TC.boot,1.12,g=>{bm(.12,.14,.05,TC.pad2,0,-.4,-.06,g)})};
// marker rounds: they sting, they do not stop you unless you stand there
FOE.trainer={...FOE.raider,P:FP_TRAINER,hp:90,dmg:9,acc:.9,aim:1.25,push:.3,pitch:1.15};

/* ---------- kill house cards: raiders to shoot, people not to ---------- */
const CARD_ART=(()=>{const ink='#1d1a30',tr=(g,X,Y)=>{g.beginPath();g.moveTo(X(BODY_PTS[0][0]),Y(BODY_PTS[0][1]));for(const q of BODY_PTS.slice(1))q.length===4?g.quadraticCurveTo(X(q[0]),Y(q[1]),X(q[2]),Y(q[3])):g.lineTo(X(q[0]),Y(q[1]));g.closePath()};
 const body=civ=>ctex(420,588,(g,w,h)=>{const X=x=>(x+.3)*700,Y=y=>(1.42-y)*700,R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(X(x),Y(y),a*700,b*700)},O=(c,f)=>{g.fillStyle=c;g.beginPath();f();g.fill();g.strokeStyle=ink;g.lineWidth=6;g.lineJoin='round';g.stroke()};g.fillStyle=civ?'#e9f4f2':'#f0d9c0';g.fillRect(0,0,w,h);
  tr(g,X,Y);g.save();g.fillStyle=civ?'#3fb0a6':'#3a3148';g.fill();g.clip();
  if(civ){R('#2f8f87',-.3,1.42,.17,.9);O('#f6f0e2',()=>{g.moveTo(X(-.07),Y(1.4));g.lineTo(X(0),Y(1.16));g.lineTo(X(.07),Y(1.4))});R('#f6f0e2',-.012,1.18,.024,.5);R('#2b3f66',-.3,.74,.6,.2);
   // both hands up, open and empty
   for(const s of[-1,1]){O('#2f8f87',()=>{g.moveTo(X(s*.24),Y(.86));g.lineTo(X(s*.12),Y(.84));g.lineTo(X(s*.09),Y(1.05));g.lineTo(X(s*.19),Y(1.07));g.closePath()});O('#e0a37c',()=>{const x=X(s*.14),y=Y(1.1);g.moveTo(x-30,y+24);g.lineTo(x-32,y-14);for(let i=0;i<4;i++){g.lineTo(x-32+i*17,y-54-(i%3?10:0));g.lineTo(x-20+i*17,y-54-(i%3?10:0));g.lineTo(x-18+i*17,y-14)}g.lineTo(x+34,y+20);g.closePath()})}}
  else{R('#2a2336',-.3,1.42,.17,.9);O('#c8412e',()=>{g.moveTo(X(-.13),Y(1.42));g.lineTo(X(.13),Y(1.42));g.lineTo(X(.02),Y(1.2));g.closePath()});R('#d9762a',-.3,.8,.6,.05);for(const x of[-.14,-.03,.08])R('#5a4c6a',x,1.0,.085,.13);
   // a pistol held out at you
   O('#c98f6c',()=>g.ellipse(X(.02),Y(1.0),64,46,0,0,7));O('#20202c',()=>g.rect(X(-.045),Y(1.19),64,150));O('#565d7c',()=>g.rect(X(-.045),Y(1.19),64,54));O('#0b0b12',()=>g.arc(X(.001),Y(1.15),15,0,7));O('#b57c5b',()=>{g.ellipse(X(.02),Y(.97),58,24,0,0,7)})}
  g.restore();tr(g,X,Y);g.strokeStyle=civ?'#fdfdf8':'#ff7a2a';g.lineWidth=20;g.stroke()});
 const head=civ=>ctex(210,266,(g,w,h)=>{const cx=105,cy=133,E=(c,x,y,a,b)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};g.fillStyle=civ?'#fdfdf8':'#ff7a2a';g.fillRect(0,0,w,h);
  if(civ){E('#6a3a28',cx,cy-8,78,98);g.fillStyle='#6a3a28';g.fillRect(27,cy,156,90);E('#e0a37c',cx,cy+10,54,72);g.fillStyle='#e0a37c';g.fillRect(cx-26,cy+60,52,70);E('#6a3a28',cx-22,cy-58,56,30);for(const s of[-1,1]){E('#fff',cx+s*22,cy+4,13,15);E(ink,cx+s*22,cy+6,6,9);g.strokeStyle='#6a3a28';g.lineWidth=6;g.beginPath();g.moveTo(cx+s*10,cy-22);g.lineTo(cx+s*34,cy-16);g.stroke()}E('#7a2f2a',cx,cy+48,10,13)}
  else{E('#3a3148',cx,cy,78,100);g.fillStyle='#3a3148';g.fillRect(cx-46,cy+50,92,80);g.fillStyle='#c98f6c';g.fillRect(cx-54,cy-26,108,38);for(const s of[-1,1]){E('#fff',cx+s*25,cy-7,14,9);E(ink,cx+s*23,cy-7,6,8);g.strokeStyle=ink;g.lineWidth=9;g.beginPath();g.moveTo(cx+s*8,cy-14);g.lineTo(cx+s*46,cy-30);g.stroke()}g.fillStyle='#c8412e';g.fillRect(cx-60,cy+14,120,50)}});
 return[false,true].map(c=>({b:fitTex(body(c),-.3,.3,.58,1.42),h:fitTex(head(c),-.15,.15,1.36,1.74)}))})();
// set: which group it belongs to; it comes up `wait` seconds after the group is called, and a mover slides between x0 and x1
function mkCard(B,set,x,z,ry,civ,o={}){const t=mkTarget(),a=CARD_ART[civ?1:0];scene.remove(t.g);B.L.live.add(t.g);t.body.material=[a.b,cardM];t.head.material=[a.h,cardM];toonify(t.g);casts(t.g);t.g.position.set(B.X(x),0,z);t.g.rotation.y=ry;Object.assign(t,{house:true,set,civ,wait:o.wait||.25,mv:o.v?{x0:B.X(o.x0),x1:B.X(o.x1),v:o.v}:null,home:t.g.position.clone()});(B.L.cards=B.L.cards||[]).push(t);return t}
function cardSet(set,st){for(const t of MS.L.cards)if(set==null||t.set===set){resetTarget(t);t.st=st;t.g.position.copy(t.home);t.vx=t.mv?t.mv.v:0;t.w=t.wait;if(st==='wait')t.state='wait';if(st==='down'){t.state='down';t.g.visible=true;t.ang=-Math.PI/2+.04;t.pv.rotation.x=t.ang}}}
const cardsUp=set=>MS.L.cards.filter(t=>t.set===set&&!t.civ&&t.state!=='down').length;
function cardHit(t,zone,dist){const head=zone==='head';t.state='fall';sfx.thunk(dist);
  if(t.civ){MS.alarms++;A.t+=5;sfx.buzz();pop('No-shoot hit · +5 s');if(MS.alarms===1)MS.say('wren','That one had their hands up. Look at the hands before you fire.');else if(MS.alarms===3)MS.say('halden','That is three, Kestrel. Slow down.');return}
  A.hits++;if(head)A.heads++;sfx.tick(head);flashHit(head);const n=cardsUp(t.set)-1;pop(n>0?`${n} left`:'Clear',head)}
function updateCards(dt){for(const t of MS.L.cards){if(t.state==='off'||t.state==='down')continue;
  if(t.state==='wait'){if((t.w-=dt)<=0){t.state='rise';t.g.visible=true;if(AC)sfx.click(AC.currentTime,420)}continue}
  if(t.state==='rise'){t.ang=Math.min(0,t.ang+dt*10);if(t.ang>=0)t.state='up'}
  if(t.state==='fall'){t.ang=Math.max(-Math.PI/2+.04,t.ang-dt*9);if(t.ang<=-Math.PI/2+.05)t.state='down'}
  if(t.mv&&t.state!=='fall'){const g=t.g.position;g.x+=t.vx*dt;if(g.x>t.mv.x1){g.x=t.mv.x1;t.vx=-Math.abs(t.vx)}if(g.x<t.mv.x0){g.x=t.mv.x0;t.vx=Math.abs(t.vx)}}
  t.pv.rotation.x=t.ang}}

/* ---------- the hall ---------- */
function buildQual(){return buildLevel(QUAL_X,B=>{const{b,d,solid,model,sign,rail,door,shade,L,X}=B,tm=(t,x,y)=>tmat(t,x,y),tx=(w,h,f)=>ctex(w,h,f,1);
const DK=0x2b3054,DK2=0x232a4c,OR=0xff7a2a,YE=0xffc23c,TE=0x1f6f73,W1=0xdfe3ee,STUD=0xc99a62,ST=0x8f98ba,H=6.2,PH=2.75;
const plyT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#d3a56c',160,.04);g.strokeStyle='rgba(120,72,34,.3)';for(let i=0;i<16;i++){g.lineWidth=1.5+Math.random()*2;const y=Math.random()*h,a=6+Math.random()*16;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y-a,w*.6,y+a,w,y);g.stroke()}g.fillStyle='rgba(90,50,24,.55)';g.fillRect(0,0,3,h);g.fillRect(0,0,w,3);for(const x of[12,128,244])for(let y=16;y<h;y+=44){g.beginPath();g.arc(x,y,2.6,0,7);g.fill()}}),
 matT=tx(128,128,(g,w,h)=>{speckle(g,w,h,'#3a4a80',120,.05);g.strokeStyle='rgba(20,24,60,.6)';g.lineWidth=4;g.strokeRect(0,0,w,h)}),
 sofaC=0x5a6fb0;
surf(matT,{g:.12});
L.lamps=[];L.beams=[];const glow=(x,z,r,c,s)=>L.lamps.push([X(x),z,0,r,c,s,1]);
const hang=(x,z,r=5,s=1,y=4.2)=>{d(x-.02,y+.2,z-.02,x+.02,H,z+.02,DK2);model(x,y,z,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.12,.44,.28,16,1,true),mt(TE));q.material.side=THREE.DoubleSide;g.add(q);const e=new THREE.Mesh(new THREE.CircleGeometry(.36,16).rotateX(Math.PI/2),mb(0xffe8bc));e.position.y=-.09;g.add(e)});L.beams.push([X(x),y-.1,z,0,0,0xffe0b0]);glow(x,z,r,0xffdcae,s)};
/* shell */
b(-14.4,-.3,-32.4,12.4,0,36.4,tm(T.concrete,13,34),{kind:'concrete'});const wl=(x1,z1,x2,z2,y1=0,y2=H)=>b(x1,y1,z1,x2,y2,z2,tm(T.block,Math.max(x2-x1,z2-z1)/2.6,(y2-y1)/2.6),{kind:'concrete'});
wl(-14.4,-32.4,-14,36.4);wl(12,-32.4,12.4,36.4);wl(-14,36,12,36.4);wl(-14,-32.4,12,-32);wl(-.2,-32,.2,30);wl(-.2,31.4,.2,36);wl(-.2,30,.2,31.4,2.3);b(-14.4,H,-32.4,12.4,H+.3,36.4,DK2);
for(let z=-28;z<36;z+=7)d(-14,H-.7,z-.1,12,H-.5,z+.1,DK);for(const[x1,x2]of[[-14,-13.96],[11.96,12]])d(x1,1.1,-32,x2,1.28,36,OR);
/* firing line */
d(.2,0,26.9,12,.012,27.1,YE,{hit:false});for(const[x1,x2]of[[.2,4.6],[7.4,12]]){b(x1,0,27.3,x2,.98,27.8,tm(plyT,2.4,.6),{kind:'wood'});d(x1,.98,27.2,x2,1.05,27.9,0x9a6248)}solid(4.6,0,27.3,7.4,.98,27.8);rail(4.6,27.55,7.4,27.55,0,{block:false,c:YE});solid(.2,1,27.4,12,4,27.7,{clear:true,rail:true});
for(const x of[3,6,9]){d(x-.04,2.6,26.9,x+.04,H-.7,27,DK2);sign(String(x/3),x,2.75,27.02,0,.5,.5,'#1a0d04','#ffc23c')}
for(const z of[14,2,-10,-22]){d(.24,.02,z-.06,12,.03,z+.06,ST,{hit:false});sign(`${27-z} M`,11.95,1.9,z,-Math.PI/2,1.1,.42,'#f3efe8','#27346b')}
b(.2,0,-32,12,3.2,-31,tm(T.concrete,4,1),{kind:'mat'});for(let i=0;i<5;i++)d(.3,.1+i*.62,-31.04,12,.2+i*.62,-30.96,0x5a4a3a);
for(const x of[2.6,9.6]){b(x-.8,0,34.9,x+.8,.46,35.6,0x7a4a38,{kind:'wood'});shade(x,.012,35.2,2.4,1.4)}for(let i=0;i<5;i++){const x=4.6+i*.62;b(x,0,35.5,x+.58,1.9,36,i%2?0x5f6c98:0x67759f);d(x+.42,.95,35.47,x+.48,1.1,35.5,W1)}
sign('UNIT 7 · TRAINING HALL',6.4,3.3,35.97,Math.PI,5,.6,'#f7e6bd','#27346b');
door('gate',-.2,0,30,.2,2.3,31.4,[0,1.45],TE);sign('KILL HOUSE',.23,2.6,30.7,Math.PI/2,1.7,.4,'#1a0d04','#ff7a2a');
hang(3,31,5.5);hang(9,31,5.5);for(const[x,z]of[[3.4,15],[8.6,8],[3.4,-3],[8.6,-14],[6,-26]])hang(x,z,6,1.05,4.6);
/* obstacles: the hurdle, the crouch-jump wall and the crawl, as on the course */
b(-14,0,25,-.2,.9,25.8,tm(plyT,6,.5),{kind:'wood'});d(-14,.9,24.96,-.2,.96,25.84,OR);b(-14,0,20.6,-.2,1.3,21.1,tm(plyT,6,.7),{kind:'wood'});d(-14,1.3,20.56,-.2,1.36,21.14,OR);
b(-14,0,14.6,-6.4,PH,17.4,tm(plyT,4,1.2),{kind:'wood'});b(-2.4,0,14.6,-.2,PH,17.4,tm(plyT,1,1.2),{kind:'wood'});b(-6.4,1.45,14.6,-2.4,PH,17.4,tm(plyT,2,.7),{kind:'wood'});d(-6.4,1.42,17.38,-2.4,1.52,17.44,OR);
sign('JUMP',-3.4,.5,25.82,0,1.3,.4,'#1a0d04','#ffc23c');sign('CROUCH-JUMP',-3.4,.72,21.12,0,1.9,.4,'#1a0d04','#ffc23c');sign('CROUCH',-4.4,1.95,17.42,0,1.5,.4,'#1a0d04','#ffc23c');
for(const[z1,z2]of[[22,24.6],[17.8,20.2]])d(-13.6,0,z1,-.6,.05,z2,tm(matT,8,1.6),{kind:'mat',hit:false});
hang(-4,30.6,5);hang(-10,29,4.6);hang(-4.4,23,5);hang(-10.5,19.4,4.6);
for(const[x,z,a]of[[11.3,24.6,0],[11.4,21.4,.4]])model(x,0,z,a,g=>{for(let i=0;i<4;i++){const q=new THREE.Mesh(new THREE.TorusGeometry(.3,.12,8,18).rotateX(Math.PI/2),mt(0x2a2c44));q.position.set((i%2)*.04,.12+i*.22,0);g.add(q)}},'mat'),solid(x-.42,0,z-.42,x+.42,.9,z+.42),shade(x,.012,z,1.5,1.5);
sign('LOOK AT THE HANDS',-13.96,1.9,12.4,Math.PI/2,2.4,.5,'#f3efe8','#b5453c');sign('SAFETY ON BETWEEN ROOMS',-13.96,3.9,0,Math.PI/2,4.2,.6,'#1a0d04','#ffc23c');sign('NO LIVE ROUNDS PAST THIS DOOR',-13.96,3.9,-22,Math.PI/2,5,.6,'#1a0d04','#ffc23c');sign('EVERY ROUND HAS YOUR NAME ON IT',11.95,3.4,31,-Math.PI/2,4.4,.5,'#f3efe8','#27346b');
// the gallery where they stand and watch
b(-14,0,31.6,-9.4,2.9,31.8,tm(plyT,2,1),{kind:'wood'});d(-13.9,1.2,31.8,-9.6,2.5,31.84,DK2);d(-13.94,3,21.6,-13.9,4.9,29.4,DK);d(-13.95,3.2,21.8,-13.88,4.7,29.2,mb(0xb88a52));for(let z=24.2;z<29;z+=2.5)d(-13.9,3.1,z-.05,-13.84,4.8,z+.05,DK);
for(const[z,s]of[[25.4,1],[26.4,.94]]){d(-13.88,3.2,z-.24*s,-13.85,3.95*1,z+.24*s,mb(0x1a1830));model(-13.86,4.12,z,0,g=>{const q=new THREE.Mesh(new THREE.SphereGeometry(.17*s,12,10),mb(0x1a1830));q.scale.x=.12;g.add(q)})}glow(-12.6,25.4,3.2,0xffb870,.5);
/* ---- kill house: open-topped plywood rooms ---- */
const ply=(x1,z1,x2,z2,y1=0,y2=PH)=>{b(x1,y1,z1,x2,y2,z2,tm(plyT,Math.max(x2-x1,z2-z1)/2.4,(y2-y1)/2.4),{kind:'wood'});d(x1-.03,y2,z1-.03,x2+.03,y2+.08,z2+.03,STUD)};
// a cross wall at z with one doorway at x..x+1.4, and studs on the far side
const cross=(z,x,id)=>{ply(-14,z,x,z+.2);ply(x+1.4,z,-.2,z+.2);ply(x,z,x+1.4,z+.2,2.2);for(const q of[x-.08,x+1.4])d(q,0,z-.04,q+.08,2.28,z+.24,OR);d(x-.08,2.2,z-.04,x+1.48,2.3,z+.24,OR);for(let q=-13.4;q<-.4;q+=1.6)if(q<x-.3||q>x+1.7)d(q-.04,0,z-.1,q+.04,PH,z,STUD);door(id,x,0,z+.02,x+1.4,2.2,z+.18,[x<-7?1.45:-1.45,0],id==='k5'?0xb5453c:0x3f6f8f)};
cross(10.6,-4.4,'k1');cross(3.6,-12.4,'k2');cross(-3.6,-3.6,'k3');cross(-10.6,-12.4,'k4');cross(-15.4,-3.6,'k5');
for(const[t,x,z]of[['1',-5.3,10.82],['2',-10.2,3.82],['3',-4.5,-3.38],['QUIET',-10,-10.38],['LIVE',-4.6,-15.18]])sign(t,x,1.75,z,0,t.length>1?1.1:.5,.5,'#1a0d04',t==='LIVE'?'#ff7a2a':'#ffc23c');
L.covers={LOW:[],TALL:[]};const low=(x1,z1,x2,z2)=>L.covers.LOW.push([x1,z1,x2,z2]);
const sofa=(x,z,ry,c=sofaC)=>{model(x,0,z,ry,g=>{bm(2.0,.42,.85,mt(c),0,.24,0,g);bm(2.0,.55,.24,mt(c),0,.68,.32,g);for(const s of[-1,1])bm(.22,.62,.85,mt(0x4a5c98),s*.98,.33,0,g);for(const s of[-.5,.5])bm(.9,.12,.6,mt(0x7a8cc8),s,.5,-.06,g)},'mat');const f=Math.abs(Math.sin(ry))>.5,hx=f?.44:1.1,hz=f?1.1:.44;solid(x-hx,0,z-hz,x+hx,.95,z+hz);shade(x,.012,z,hx*3,hz*3)};
const table=(x,z,w,dp)=>{model(x,0,z,0,g=>{bm(w,.07,dp,mt(0x9a6248),0,.74,0,g);for(const a of[-1,1])for(const e of[-1,1])bm(.07,.72,.07,mt(0x7a4a38),a*(w/2-.08),.36,e*(dp/2-.08),g)},'wood');solid(x-w/2,0,z-dp/2,x+w/2,.8,z+dp/2,{clear:true});shade(x,.012,z,w*1.5,dp*1.5)};
const crate=(x1,z1,x2,z2,h=1.1)=>{b(x1,0,z1,x2,h,z2,tm(plyT,.8,.6),{kind:'wood'});for(const y of[0,h-.09])for(const z of[z1-.03,z2])d(x1-.03,y,z,x2+.03,y+.09,z+.03,STUD);d(x1-.03,h,z1-.03,x2+.03,h+.05,z2+.03,STUD);shade((x1+x2)/2,.012,(z1+z2)/2,(x2-x1)*1.6,(z2-z1)*1.6);solid(x1-.03,0,z1-.03,x2+.03,h+.05,z2+.03);low(x1,z1,x2,z2)};
// room 1: a living room
sofa(-7.8,6.6,Math.PI);table(-10.6,8.4,1.4,.8);b(-14,0,5.2,-13.4,1.9,7.2,0x7a4a38,{kind:'wood'});d(-13.38,.2,5.3,-13.36,1.8,7.1,0x9a6248);d(-9.6,0,5.6,-5.8,.012,8.6,0x8c3444,{kind:'mat',hit:false});
// room 2: a kitchen, with a counter across it
b(-9,0,-.2,-4.6,1,.5,tm(plyT,2,.5),{kind:'wood'});d(-9.06,1,-.26,-4.54,1.07,.56,W1);table(-2.2,1.4,1.2,1.2);b(-14,0,-2.8,-13.3,2.0,-1.8,W1);d(-13.28,.2,-2.74,-13.26,1.2,-1.86,ST);
// room 3: an office floor with a partition down the middle
ply(-8.1,-8,-7.9,-5.4,0,2.1);table(-11.4,-7.6,1.6,.8);table(-3,-8.6,1.6,.8);b(-14,0,-9.8,-13.5,1.3,-8.2,0x5f6c98);
// quiet corridor, dark, with a stack of mats to slip behind
b(-9.4,0,-12.6,-8.2,1.2,-11.6,tm(matT,1,1),{kind:'mat'});shade(-8.8,.012,-12.1,2,1.7);
// live room
crate(-5.4,-19.2,-3.6,-18.1);crate(-11.6,-20.4,-9.8,-19.3);crate(-8,-24.2,-6.2,-23.1);crate(-2.6,-25,-1.2,-23.9);crate(-13.2,-26.4,-11.8,-25.3);ply(-7.1,-20.6,-6.9,-17.8,0,2.1);L.covers.TALL.push([-7.15,-20.65,-6.85,-17.75]);
// barrels by the wall and a target board with last week's scores
for(const[x,z,c]of[[-13.3,-29.6,0x2f7d85],[-13.35,-28.9,OR],[-1.1,-17.2,0x3f5a9c]]){model(x,0,z,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.29,.29,.88,14),mt(c));q.position.y=.44;g.add(q);for(const y of[.28,.6]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.305,.305,.04,14),mt(DK));r.position.y=y;g.add(r)}});solid(x-.27,0,z-.27,x+.27,.88,z+.27);shade(x,.012,z,1,1)}
b(-3.6,1,-32,-1.4,2.5,-31.95,0xf3efe8);for(let i=0;i<5;i++)d(-3.4,1.2+i*.24,-31.96,-3.4+.7+((i*7)%5)*.22,1.26+i*.24,-31.94,i===1?OR:0x5f6c98);
b(-8.2,0,-31.6,-5.8,.78,-30.8,0x7a4a38,{kind:'wood'});d(-8.3,.78,-31.7,-5.7,.85,-30.7,0x9a6248);model(-7,.85,-31.15,0,g=>{bm(.3,.1,.28,mt(0xb5453c),0,.05,0,g);bm(.34,.07,.09,mt(DK2),0,.15,-.02,g);bm(.4,.02,.3,mt(0xf3efe8),-.6,.02,0,g,0,.2)});sign('DUTY DESK',-7,2.1,-31.97,0,1.6,.4,'#f3efe8','#1f6f73');
hang(-3.4,12.6,4.2,.95);hang(-7,7.2,5.2,1,3.7);hang(-10,0,4.6,1,3.7);hang(-3.6,.8,4.2,1,3.7);hang(-11,-6.4,4.4,1,3.7);hang(-4.2,-6.4,4.4,1,3.7);glow(-12.6,-11.6,2.2,0x8fb0ff,.35);hang(-2.8,-13,2.6,.7,3.4);hang(-10.2,-23,5,.95,3.7);hang(-4,-21.4,4.6,.95,3.7);hang(-7,-29.2,4.6,1.05,3.7);
// cards: [set, x, z, facing, no-shoot, options]
for(const[s,x,z,ry,c,o]of[['f1',3.2,14,0],['f1',6,11,0,0,{wait:.6}],['f1',9,13,0,0,{wait:1}],['f2',4.4,-3,0],['f2',8,-6,0,0,{wait:.6}],['f3',6,-27,0],
 ['r1',-9.4,5,.25],['r1',-3,4.8,-.2,0,{wait:.7}],
 ['r2',-11.6,-2.2,.1],['r2',-6.6,-1.4,-.35,0,{wait:.5}],['r2',-5.2,-2.4,-.4,1,{wait:.35}],['r2',-2,-2.6,-.6,1,{wait:.2}],
 ['r3',-1.6,-9.6,.0],['r3',-5.4,-9.8,.1,1,{x0:-6.6,x1:-2.6,v:1}],['r3',-10,-9.6,.5,0,{wait:.4}],['r3',-12.4,-5.2,1.2,0,{wait:.5}],['r3',-9.4,-8.4,.6,1,{wait:.2}]])mkCard(B,s,x,z,ry,!!c,o||{});
for(const[t,x,z,s]of[['ammo',9.6,34.1,0],['ammo',-1.2,12.6,2],['flash',-6,-14.4,3],['ammo',-13,-14.2,3]])pickup(B,t,x,0,z,s);
L.beamM=beams(L.beams);L.root.add(L.beamM);
})}
function qualZones(L){const o=L.ox,c=L.cols,Z={quiet:mkZone(o-14,-15.2,o-.2,-10.6,0,c),live:mkZone(o-14,-32,o-.2,-15.4,0,c)},V=L.covers;for(const[a,b,d,e]of V.LOW)addCover(Z.live,o+a,b,o+d,e,true);for(const[a,b,d,e]of V.TALL)addCover(Z.live,o+a,b,o+d,e,false);return Z}

/* ---------- the script (see ferry.js for how stages work) ---------- */
const QROOMS=[{id:'k1',at:[-3.7,11],set:'r1',next:'Through the far door',goal:[-11.7,1.4,3.7]},{id:'k2',at:[-11.7,4],set:'r2',goal:[-2.9,1.4,-3.5]},{id:'k3',at:[-2.9,-3.2],set:'r3',goal:[-11.7,1.4,-10.5]}];
const QUAL={id:'qual',key:'qual',title:'Qualification',par:'Gold: no no-shoots hit, never put down, under 2:30. Silver: at most two of each.',goldT:150,quiet:0,faults:'no-shoots hit',powerAt:()=>true,friend:'',
 brief:{text:'Your last evening before the response team takes you on. Commander Halden is up in the gallery with a clipboard, and Wren has the radio. Shoot straight, move well, and look at the hands before you fire.',steps:['Hit the targets on the firing line','Get over, up and under the obstacles','Clear the kill house, and leave the no-shoots standing','Finish with the instructors, who shoot back'],go:'Start the test'},
 make(){const L=buildQual(),w={L,Z:qualZones(L)},o=L.ox;w.light={lamps:bakeLamps(L.lamps,L.cols,o-14.5,-32.5,o+12.5,36.5,50,[1.6,60]),dir:new V3(-.36,1,.42).normalize(),casters:[casterFrom(L.shapes,b=>b.min.y<2.2&&b.max.y>.05&&b.max.y<4)]};L.root.traverse(q=>{if(q.isMesh)q.updateMatrixWorld()});return w},
 look(m){return m.lx<0&&m.lz<-10.6&&m.lz>-15.3?'qdark':'train'},
 // the clock for the ringing phone, and the pop-up cards
 scenery(m,dt){dtQ=dt;updateCards(dt)},
 // cards up to and including the earlier stages are lying down already
 lay(m,sets){for(const s of['f1','f2','f3','r1','r2','r3'])cardSet(s,sets.includes(s)?'down':'off')},
 stages:[
 {name:'Firing line',obj:'Hit the three near targets',cp:{pos:[6,0,30.4],yaw:0},
  enter(m){QUAL.lay(m,[]);m.say('halden','So you are Kestrel. Commander Halden. I plan the jobs, you do them. Show me why I should put your name on one.');m.say('wren','And I am Wren, I will be the voice in your ear. Three targets in front of you, whenever you like.');m.tip(IS_TOUCH?'Drag on the right to look, and hold Fire to shoot':'Left click to shoot · R to reload');cardSet('f1','wait')},
  tick(m){const f=m.f,n=cardsUp(f.s===2?'f3':f.s?'f2':'f1');m.count=f.s===3?null:n||null;if(n||f.s===3)return m.lx<-.3;
   f.s=(f.s||0)+1;if(f.s===1){cardSet('f2','wait');m.obj('Hit the two far targets');m.lines=[];m.say('wren','Good. Two more, further back. Aim down the sights for these, and stand still while you do it.');m.tip(IS_TOUCH?'Tap Aim to look down the sights':'Hold the right mouse button to aim')}
   else if(f.s===2){cardSet('f3','wait');m.obj('Hit the target at the back wall');m.lines=[];m.say('wren','Last one is at the back wall. Swap to the sniper rifle and use the scope.');m.tip(IS_TOUCH?'Tap the sniper rifle at the top, then Aim for the scope':'Press 3 for the sniper rifle · right mouse for the scope · Shift to hold your breath')}
   else{m.obj('Go through to the obstacles');m.goal=[0,1.4,30.7];m.lines=[];m.say('wren','That will do nicely. Through the door on your left, please.');m.tip(IS_TOUCH?'Tap the yellow button next to a door to open it':'Press E next to a door to open it · 1 for the rifle');m.use(.5,30.7,0,'Open the door',0,()=>{m.open('gate');sfx.doorS()})}return false}},
 {name:'Obstacles',obj:'Get over, up and under',goal:[-4.4,1.2,25.4],cp:{pos:[-2.2,0,30.7],yaw:.35},open:['gate'],
  enter(m){QUAL.lay(m,['f1','f2','f3']);m.lines=[];m.say('wren','Same three as on the course. Over the first, crouch-jump the second, duck under the third.')},
  tick(m){const z=m.lz,s=z>25?0:z>20.6?1:2;if(m.f.s!==s){m.f.s=s;m.goal=[[-3.4,1.3,25.4],[-3.4,1.7,20.8],[-4.4,1,17]][s];m.tip((IS_TOUCH?['Tap Jump to clear the hurdle','Hold Jump to tuck your legs over the higher wall','Tap Duck to go under']:['Space to jump','Space, then C in the air to tuck your legs over the higher wall','Hold C to crouch and go under'])[s])}return z<14.2}},
 {name:'Kill house',obj:'Clear room one',goal:[-3.7,1.4,10.7],cp:{pos:[-3.7,0,13.2],yaw:0},open:['gate'],
  enter(m){QUAL.lay(m,['f1','f2','f3']);m.f.r=0;m.lines=[];m.say('wren','Three rooms. Orange edge and a pistol, that is a target. White edge and empty hands, that is a person, and people cost you five seconds each.');QUAL.room(m)},
  tick(m){const f=m.f,R=QROOMS[f.r];if(!f.in){m.count=null;return false}const n=cardsUp(R.set);m.count=n||null;if(n)return false;f.in=0;f.r++;if(f.r===3)return true;m.goal=[QROOMS[f.r].at[0],1.4,QROOMS[f.r].at[1]-.3];m.obj(['','Clear room two','Clear room three'][f.r]);m.lines=[];m.say('wren',f.r===1?'Two and two in the next room. Look at the hands first.':'Last room. Somebody will walk straight across it, and they are not a target.');QUAL.room(m);return false}},
 {name:'Quiet corridor',obj:'Take down the instructor',goal:[-11.7,1.4,-10.5],cp:{pos:[-11.7,0,-8.9],yaw:0},open:['gate','k1','k2','k3'],
  enter(m,r){QUAL.lay(m,['f1','f2','f3','r1','r2','r3']);QUAL.q0=m.quietKills||0;m.foe('quiet',-3.6,-13.4,{t:'trainer',yaw:-1.2,look:-1.2});m.lines=[];m.say('wren','No more cardboard. The next one is an instructor in a padded suit, facing the other way. Get right behind them without being heard.');m.tip(IS_TOUCH?'Push the stick gently to walk quietly. Yellow button right behind them':'Hold Shift to walk quietly · E right behind them');
   m.use(-11.7,-10.2,0,'Open the door',0,()=>{m.open('k4');sfx.doorS();m.goal=[-3.6,1.6,-13.4]})},
  tick(m){const e=foes[0];if(m.f.d||!e||e.state!=='dead')return false;m.f.d=1;return true}},
 {name:'Live room',obj:'Flash the live room',goal:[-2.9,1.4,-15.2],cp:{pos:[-4.6,0,-12.4],yaw:-.4,nades:2},open:['gate','k1','k2','k3','k4'],
  enter(m,r){QUAL.lay(m,['f1','f2','f3','r1','r2','r3']);for(const[x,z,y]of[[-4.4,-21,2.4],[-10.6,-22,-2.2],[-6,-27,2.9]])m.foe('live',x,z,{t:'trainer',yaw:y,look:y});
   m.lines=[];if(!r)m.say('wren',((m.quietKills||0)>QUAL.q0?'They never heard you. ':'Loud, but it counts. ')+'Last room: three instructors, and these ones shoot back. Marker rounds only.');m.say('wren','Open the door, throw a flashbang in and look away until it goes off. If you get hit, stay behind cover for a few seconds and you will be fine.');m.tip(IS_TOUCH?'Flash throws a flashbang':'G throws a flashbang');
   m.use(-2.9,-15,0,'Open the door',0,()=>{m.open('k5');sfx.doorS();m.goal=null;m.f.o=1;m.obj('Clear the live room')})},
  tick(m){if(!m.f.o)return false;const n=m.alive();m.count=n||null;if(!n&&!m.f.c){m.f.c=1;m.obj('Answer the phone');m.goal=[-7,1.2,-31];m.lines=[];m.say('halden',MS.alarms?'Untidy in places. You will do. I will find you something suitable.':'Clean work. I will remember that. I will find you something suitable.');
    m.use(-7,-30.9,0,'Answer the phone',0,()=>{m.lines=[];m.line=null;m.say('wren','Kestrel, it is me. Forget the paperwork. The car ferry Northern Lantern has stopped answering, and she is not where she should be. Get your coat.');m.win()})}
   if(m.f.c){m.f.ring=(m.f.ring||0)-dtQ;if(m.f.ring<=0){m.f.ring=2.4;at(new V3(m.L.ox-7,1,-31),()=>sfx.phone(),12)}}return false}}],
 // the next door in the kill house
 room(m){const R=QROOMS[m.f.r];m.use(R.at[0],R.at[1],0,'Open the door',0,()=>{m.open(R.id);sfx.doorS();m.f.in=1;m.goal=null;cardSet(R.set,'wait')})}};
let dtQ=0;sfx.phone=()=>{if(!AC)return;const t=AC.currentTime;for(let i=0;i<14;i++)osc(t+i*.055,'triangle',i%2?1180:940,0,.12,.05)};
