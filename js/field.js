// Firing Line: field equipment. Charges to defuse, charges to breach with, and Rook, the marksman who covers you.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
Object.assign(sfx,{
 boom(k=1){if(!AC)return;const t=AC.currentTime;nz(t,.9,'lowpass',900,.6,1.5*k,.8);osc(t,'sine',92,24,1.4*k,.7);nz(t+.02,.25,'highpass',1600,.7,.5*k,.18);nz(t+.12,1.8,'lowpass',260,.8,.6*k,1.6)},
 tock(hi){if(!AC)return;const t=AC.currentTime;osc(t,'square',hi?1960:1480,0,.05,.05)},
 safeS(){if(!AC)return;const t=AC.currentTime;for(const[i,f]of[880,1175,1568].entries())osc(t+i*.09,'triangle',f,0,.12,.16)},
 far(){if(!AC)return;const t=AC.currentTime;nz(t,.3,'lowpass',1500,.7,1.3,.2);osc(t,'sine',100,30,.9,.16);nz(t+.05,1.6,'bandpass',420,.7,.5,1.4)}});
/* ---------- explosion ---------- */
// p: where; o.k size; o.quiet: only the picture. Blinds nobody by itself: see breach()
function boom(p,o={}){const k=o.k||1;at(p,()=>sfx.boom(k),16);emit(worldFx,T.star,p,new V3(),{s0:.8*k,s1:5.5*k,life:.16});
  for(let i=0;i<Math.round(9*k);i++)emit(worldFx,T.puff,p,new V3(rnd(-3,3),rnd(.2,2.6),rnd(-3,3)).multiplyScalar(k),{s0:.5*k,s1:rnd(1.6,3)*k,life:rnd(.8,1.7),drag:2.6,c:i%3?0x8d8aa4:0xffb45a,a:.8});
  for(let i=0;i<Math.round(16*k);i++)emit(worldFx,T.chip,p,new V3(rnd(-6,6),rnd(1,7),rnd(-6,6)),{s0:rnd(.05,.2),life:rnd(.5,1.2),g:11,c:i%2?0x4a4668:0xd9a27a,spin:rnd(-12,12)});
  flashLight.position.copy(p);flashLight.intensity=9*FLASH_K;flashOwn=1;const d=cam.position.distanceTo(p);if(d<26&&!CALM){MS.shake=Math.max(MS.shake||0,.05*k*(1-d/26))}}

/* ---------- a charge with a clock on it ---------- */
const chC=document.createElement('canvas');chC.width=128;chC.height=48;const chT=new THREE.CanvasTexture(chC);chT.encoding=THREE.sRGBEncoding;let chS='';
function chargeClock(s,col='#ff5a3a'){if(chS===s+col)return;chS=s+col;const g=chC.getContext('2d');g.fillStyle='#12060a';g.fillRect(0,0,128,48);g.fillStyle=col;g.font='700 42px "Barlow Condensed",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s,64,26);chT.needsUpdate=true}
chargeClock('0:00');
// lies flat against whatever is behind it; the face looks along +z before turning by ry
function mkCharge(B,x,y,z,ry,o={}){const g=new THREE.Group(),k=o.k||1;g.position.set(B.X(x),y,z);g.rotation.order='YXZ';g.rotation.y=ry;g.rotation.x=o.rx||0;g.scale.setScalar(k);
  bm(.62,.4,.05,mt(0x3b4030),0,0,.025,g);for(let i=0;i<4;i++){const q=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.34,12),mt(i%2?0xb5653a:0xa9552f));q.position.set(-.23+i*.1,-.01,.085);g.add(q)}bm(.44,.035,.1,mt(0x232438),-.08,.09,.085,g);bm(.44,.035,.1,mt(0x232438),-.08,-.11,.085,g);
  bm(.2,.3,.1,mt(0x2b3054),.2,0,.08,g);bm(.17,.075,.012,mt(0x12060a),.2,.07,.136,g);for(let i=0;i<6;i++)bm(.03,.025,.012,mt(0xb9c1d6),.155+(i%3)*.045,-.03-(i>2?.045:0),.136,g);
  for(const[i,c]of[0xff4a3a,0xffc23c,0x4a9aff].entries())bm(.2,.012,.012,mb(c),.03,.145+i*.022,.1-i*.012,g,0,0,-.12+i*.1);
  fuse(g);const face=new THREE.Mesh(new THREE.PlaneGeometry(.16,.06),new THREE.MeshBasicMaterial({map:chT}));face.position.set(.2,.07,.144);face.userData.noInk=true;g.add(face);
  const led=[0xff3a2a,0x5affa0].map(c=>{const q=new THREE.Mesh(new THREE.SphereGeometry(.024,10,8),new THREE.MeshBasicMaterial({color:c}));q.position.set(.2,.125,.14);q.userData.noInk=true;g.add(q);return q});
  toonify(g);casts(g);B.L.live.add(g);const c={g,led,face,p:g.position,off:false};c.set=off=>{c.off=off;led[0].visible=!off;led[1].visible=off;face.visible=!off};c.set(false);(B.L.charges=B.L.charges||[]).push(c);return c}
// the clock of a mission stage: shows on every live charge, ticks when you are close, and goes off at nought
function chargeTick(m,dt,why){if(m.timer==null||SCN.hold)return;const was=Math.ceil(m.timer);m.timer=Math.max(0,m.timer-dt);const s=Math.ceil(m.timer);chargeClock(fmtT(s));let near=99,c0=null;for(const c of m.L.charges){if(c.off)continue;c.led[0].visible=(m.timer%1)<.5;const d=c.p.distanceTo(P.pos);if(d<near){near=d;c0=c}}
  if(s!==was&&s>0){if(s<=10)sfx.tock(true);else if(near<9)at(c0.p,()=>sfx.tock(false),4)}
  if(s!==was&&s===30)m.say('wren','Thirty seconds, Kestrel!');
  if(m.timer<=0&&A.state==='fight'){m.timer=null;const p=c0?c0.p.clone():P.pos.clone();boom(p,{k:3});flashA=1;flashH=.5;flashR=.7;m.over(false,why||'The charge went off')}}
// hold E on it: what you have done stays done if you let go. Returns the use point
function defuseAt(m,i,x,z,y,hold,fn){const c=m.L.charges[i];const u=m.use(x,z,y,'Defuse the charge',hold,()=>{c.set(true);sfx.safeS();pop('Charge safe',true);fn()});u.keep=1;u.snips=0;return u}

/* ---------- Rook: a rifle on a tower that shoots what you point out, and what threatens you ---------- */
let rookF=null;const ROOK_LOOK={coat:0x4f6a58,coat2:0x3b5246,shirt:0xe9e2d2,skin:0x8a5a40,hair:0x2a2030,trouser:0x2e3350,style:'short'};
const ROOK={on:false,pinned:false,cd:0,auto:0,shot:null,p:new V3(),e:null,seeT:0,see:false,
 // stand at (x,y,z) looking along yaw
 post(m,x,y,z,yaw){if(!this.e){rookF=rookF||{...CIV(ROOK_LOOK),arms:FP_MARKS.arms};this.e=mkFoe(0,0,0,arenaZone,'raider',rookF);for(const h of this.e.hit)h.userData={kind:'metal'}}const e=this.e;e.pos.set(m.L.ox+x,y,z);e.yaw=yaw;e.c=.75;e.ready=0;e.pit=-.35;e.root.visible=true;poseFoe(e,0);this.p.set(m.L.ox+x,y+1.05,z);this.on=true;this.pinned=false;this.cd=0;this.auto=6;this.shot=null;this.said=0},
 off(){this.on=false;this.mute=0;this.shot=null;if(this.e)this.e.root.visible=false},
 clear(e){return losClear(this.p.x,this.p.y,this.p.z,e.pos.x,e.pos.y+1.15,e.pos.z)},
 // whoever is under the crosshair, if the player can really see them
 mark(){const d=cam.getWorldDirection(new V3()),c=cam.position,v=new V3();let b=null,ba=9;for(const e of foes){if(e.state==='dead'||e.off||e.state==='rope')continue;v.set(e.pos.x-c.x,e.pos.y+1.05-c.y,e.pos.z-c.z);const L=v.length(),a=Math.acos(Math.min(1,v.dot(d)/L));if(a<Math.max(.03,.75/L)&&a<ba){ba=a;b=e}}
  return b&&losClear(c.x,c.y,c.z,b.pos.x,b.pos.y+1.25,b.pos.z)?b:null},
 call(){if(!this.on||this.pinned||this.shot||this.cd>0)return null;const e=this.mark();if(!e||!this.clear(e))return null;return{x:e.pos.x,y:e.pos.y,z:e.pos.z,id:'rook',hold:0,label:'Rook, take the shot',fn:()=>{this.shot={e,t:.42,call:1};sfx.radio()}}},
 step(m,dt){if(!this.on)return;this.cd=Math.max(0,this.cd-dt);this.e.kick=Math.max(0,(this.e.kick||0)-dt*8);poseFoe(this.e,0);
  this.seeT-=dt;if(this.seeT<=0){this.seeT=.35;this.see=losClear(this.p.x,this.p.y,this.p.z,P.pos.x,P.pos.y+1.2,P.pos.z)}
  const t=A.state!=='fight'?'':this.pinned?'Rook is pinned down':this.cd>0||this.shot?'Rook is reloading':this.see?'Rook has you covered':'Rook cannot see you here';if(!this.mute&&(t!==this.txt||$('ppl').textContent!==t)){this.txt=t;$('ppl').textContent=t;$('ppl').style.opacity=t.endsWith('covered')?1:.65}
  if(A.state!=='fight')return;
  // unasked: someone who is after you, out in the open, now and then. Quicker while your hands are on a charge
  if(!this.pinned&&!this.shot&&this.cd<=0){this.auto-=dt*(m.busy?2.4:1);if(this.auto<=0){this.auto=.4;const q=foes.filter(e=>e.state!=='dead'&&!e.off&&e.state!=='patrol'&&e.state!=='rope'&&this.clear(e)).sort((a,b)=>(b.see?1:0)-(a.see?1:0)||a.pos.distanceTo(P.pos)-b.pos.distanceTo(P.pos))[0];if(q)this.shot={e:q,t:.5}}}
  const s=this.shot;if(!s)return;const dx=s.e.pos.x-this.p.x,dz=s.e.pos.z-this.p.z;this.e.yaw+=angD(Math.atan2(-dx,-dz),this.e.yaw)*Math.min(1,dt*9);this.e.pit=Math.atan2(s.e.pos.y+1-this.p.y,Math.hypot(dx,dz));s.t-=dt;if(s.t>0)return;this.shot=null;
  const e=s.e;if(e.state==='dead'||!s.call&&!this.clear(e)){this.auto=1;return}this.cd=s.call?6.5:5;this.auto=(s.call?7:9.5)*(S.diff==='easy'?.7:S.diff==='hard'?1.3:1);
  this.e.kick=1;const mz=this.p.clone().add(new V3(dx,s.e.pos.y+1-this.p.y,dz).normalize().multiplyScalar(1.3)),hit=new V3(e.pos.x,e.pos.y+1.25-.6*e.c,e.pos.z);emit(worldFx,T.flash[0],mz,new V3(),{s0:1.1,s1:1.6,life:.07});at(mz,()=>sfx.far(),34);
  const dir=hit.clone().sub(this.p).normalize(),miss=!s.call&&e.spd>2.6&&Math.random()<.4;const end=miss?hit.clone().add(new V3(rnd(-.7,.7),-1.1,rnd(-.7,.7))):hit;tracer(mz,end);if(miss){impact('concrete',end,new V3(0,1,0));return}
  impact('cloth',hit,dir.clone().negate());const quiet=e.state==='patrol';
  if(e.K.hp>150&&!quiet&&e.hp>150){e.hp-=140;e.flinch=1;e.mat.emissive.setHex(0x553344);e.flash=.07;pop('Rook: armour, still up')}else{downFoe(e,dir,'Rook: down')}
  if(quiet)whiz(e.pos)}};

/* ---------- breaching charges: put one on the door, step back, set it off ---------- */
Object.assign(sfx,{bombS(){if(!AC)return;osc(AC.currentTime,'square',1750,0,.06,.07)},
 splash(k=1){if(!AC)return;const t=AC.currentTime;nz(t,.22,'bandpass',900+Math.random()*500,.8,.32*k,.2);nz(t+.05,.3,'highpass',2600,.7,.1*k,.25)},
 drip(){if(!AC)return;const t=AC.currentTime,f=900+Math.random()*900;osc(t,'sine',f,f*1.7,.09,.05);osc(t+.16,'sine',f*1.02,f*1.6,.03,.05)},
 lampS(on){if(!AC)return;this.click(AC.currentTime,on?2500:1800)},
 pump(){if(!AC)return;const t=AC.currentTime;osc(t,'sawtooth',24,62,.3,2.2);nz(t,2.4,'lowpass',240,.8,.7,2);osc(t+2,'sine',58,62,.35,2.5)}});
const BREACH={b:null,g:null,
 // door id, where to stand (local), floor height, which way it opens (into the room beyond)
 set(m,id,x,z,y,dx,dz,fn){const D=m.L.doors[id];this.b={m,D,p:D.home.clone(),dx,dz,fn,on:false,t:0};m.use(x,z,y,'Set the breaching charge',1.3,()=>{this.b.on=true;sfx.tock(true);sfx.magIn();if(!this.g){const g=this.g=new THREE.Group();bm(.3,.42,.05,mt(0xc9b06a),0,0,.03,g);bm(.34,.05,.06,mt(0x232438),0,.12,.03,g);bm(.34,.05,.06,mt(0x232438),0,-.12,.03,g);bm(.1,.14,.05,mt(0x2b3054),0,0,.07,g);bm(.05,.03,.02,mb(0xff4a3a),0,.03,.1,g);fuse(g);toonify(g);scene.add(g)}
   const D=this.b.D;this.g.visible=true;this.g.position.set(D.home.x-dx*.09,y+1.25,D.home.z-dz*.09);this.g.rotation.y=Math.atan2(-dx,-dz);m.tip('Step back from the door');m.obj('Step back and blow the charge')})},
 step(dt){const b=this.b;if(this.g&&(!b||!b.on))this.g.visible=false;if(!b||!b.on)return;b.t-=dt;if(b.t<=0){b.t=1.1;at(b.p,()=>sfx.bombS(),4)}},
 call(){const b=this.b;if(!b||!b.on||A.state!=='fight')return null;const d=Math.hypot(P.pos.x-b.p.x,P.pos.z-b.p.z);if(d<2.5||d>17)return null;return{x:b.p.x,y:P.pos.y,z:b.p.z,id:'blow',hold:0,label:'Blow the charge',fn:()=>this.blow()}},
 blow(){const b=this.b,m=b.m,D=b.D;this.b=null;if(this.g)this.g.visible=false;D.open=true;D.fly={v:new V3(b.dx*6.5+rnd(-.6,.6),2.4,b.dz*6.5+rnd(-.6,.6)),s:rnd(3,5),t:0,dx:b.dx,dz:b.dz,y:D.col.min.y};m.cols();boom(new V3(b.p.x,b.p.y,b.p.z),{k:1.15});at(b.p,()=>sfx.bang(),20);
  for(const e of foes){if(e.state==='dead'||e.off)continue;const dx=e.pos.x-b.p.x,dz=e.pos.z-b.p.z,d=Math.hypot(dx,dz);if(d>10||Math.abs(e.pos.y-P.pos.y)>2||dx*b.dx+dz*b.dz<-.5)continue;const dir=new V3(dx,0,dz).normalize();if(d<2.3&&e.K.hp<150){downFoe(e,dir,'Caught by the door');continue}e.bang.visible=false;laser(e,false);e.path=null;e.burst=0;setState(e,'blind',Math.max(2.4,4.8-d*.2));e.sway=rnd(0,6)}
  noise(30);b.fn&&b.fn()}};
// a door that has been blown in: tumbles, then lies where it fell
function flyDoor(D,dt){const f=D.fly;if(f.rest)return;f.t+=dt;f.v.y-=13*dt;const g=D.g;g.position.addScaledVector(f.v,dt);const h=D.col.max.y-D.col.min.y;g.rotation.order='YXZ';const a=Math.min(1,f.t*1.7)*Math.PI/2;g.rotation.set(f.dz?a*Math.sign(f.dz):0,0,f.dx?-a*Math.sign(f.dx):0);if(g.position.y<f.y+.12+Math.cos(a)*h/2){g.position.y=f.y+.12+Math.cos(a)*h/2;f.v.y=0;f.v.x*=Math.pow(.02,dt);f.v.z*=Math.pow(.02,dt);if(a>=Math.PI/2&&Math.hypot(f.v.x,f.v.z)<.3)f.rest=1}}
function restDoor(D){const[dx,dz]=D.blast,h=D.col.max.y-D.col.min.y;D.fly={rest:1};D.g.rotation.order='YXZ';D.g.rotation.set(dz*Math.PI/2,0,-dx*Math.PI/2);D.g.position.set(D.home.x+dx*(h/2+1.3),D.col.min.y+.1,D.home.z+dz*(h/2+1.3))}

/* ---------- wading ---------- */
// L.water: [{x0,z0,x1,z1 (world), y}]
const WADE={k:1,d:0,st:0,dr:3,at(x,z){const W=A.on&&A.mode==='mission'&&MS.L&&MS.L.water;if(!W)return null;for(const w of W)if(x>w.x0&&x<w.x1&&z>w.z0&&z<w.z1)return w;return null},
 ring(x,y,z,k=1){for(let i=0;i<Math.round(4*k);i++)emit(worldFx,T.puff,new V3(x+rnd(-.2,.2),y+.05,z+rnd(-.2,.2)),new V3(rnd(-1.1,1.1),rnd(.6,2.1)*k,rnd(-1.1,1.1)),{s0:.05,s1:rnd(.1,.26)*k,life:rnd(.25,.5),g:8,c:0xbfe0ea,a:.7})},
 step(dt){const w=this.at(P.pos.x,P.pos.z),d=this.d=w?Math.max(0,w.y-P.pos.y):0;this.k=1-.4*Math.min(1,d/.85);if(d>.1&&P.ground){this.st-=dt*Math.hypot(P.vel.x,P.vel.z);if(this.st<=0){this.st=1.5;this.ring(P.pos.x,w.y,P.pos.z);sfx.splash(P.h<1.6?.45:.8)}}
  if(A.on&&A.mode==='mission'&&MS.L.water&&A.state==='fight'){for(const e of foes)if(e.spd>.6&&e.state!=='dead'){const q=this.at(e.pos.x,e.pos.z);if(q&&q.y>e.pos.y+.1){e.wd=(e.wd||0)-dt*e.spd;if(e.wd<=0){e.wd=1.4;this.ring(e.pos.x,q.y,e.pos.z);at(e.pos,()=>sfx.splash(.7),7)}}}
   if((this.dr-=dt)<=0){this.dr=rnd(1.2,4.5);sfx.drip()}}},
 // bullets that end under water make a splash where they went in
 hit(p){if(!A.on)return false;const w=this.at(p.x,p.z);if(!w||p.y>w.y)return false;this.ring(p.x,w.y,p.z,1.3);return true}};

/* ---------- hand lamps ---------- */
// yours is on T (or the lamp button); theirs show where they are looking. In the dark a lamp works both ways
const FL={on:false,k:0,d:new V3(0,0,-1),pool:[],pick:[],pt:0,litK:0,
 has:()=>A.on&&A.mode==='mission'&&!!MS.def.dark,
 toggle(v){if(!this.has()||A.state!=='fight')return;v=v??!this.on;if(v===this.on)return;this.on=v;sfx.lampS(v);touchUI()},
 lit(){return Math.max(this.on&&this.has()?1:0,this.litK)},
 cone(i){if(this.pool[i])return this.pool[i];if(!this.cg){const g=new THREE.CylinderGeometry(1.5,.05,6,18,1,true).toNonIndexed();g.rotateX(-Math.PI/2);g.translate(0,0,-3);const a=g.attributes.position,c=[];for(let j=0;j<a.count;j++){const k=a.getZ(j)>-1?.11:0;c.push(k*.85,k*.95,k)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));this.cg=g;this.cm=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
   this.sm=new THREE.SpriteMaterial({map:ctex(64,64,q=>{const r=q.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.18,'rgba(230,244,255,.85)');r.addColorStop(.45,'rgba(150,190,255,.22)');r.addColorStop(1,'rgba(120,160,255,0)');q.fillStyle=r;q.fillRect(0,0,64,64)}),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false})}
  const c={m:new THREE.Mesh(this.cg,this.cm.clone()),s:new THREE.Sprite(this.sm)};c.m.userData.noInk=c.s.userData.noInk=true;scene.add(c.m,c.s);return this.pool[i]=c},
 // where a guard's lamp is and where it points
 of(e,p,d){const a=e.yaw+(e.state==='patrol'?Math.sin(clock*.9+e.pos.x)*.28:0),t=e.state==='patrol'?-.13+Math.sin(clock*.6+e.pos.z)*.07:e.pit;d.set(-Math.sin(a)*Math.cos(t),Math.sin(t),-Math.cos(a)*Math.cos(t));p.set(e.pos.x-Math.sin(e.yaw)*.55+Math.cos(e.yaw)*.12,e.pos.y+1.28-.55*(e.c||0),e.pos.z-Math.cos(e.yaw)*.55-Math.sin(e.yaw)*.12)},
 step(dt){const act=this.has(),U=LT;U.flN.value=act?1:0;if(!act){this.k=0;this.litK=0;if(this.shown){for(const c of this.pool)c.m.visible=c.s.visible=false;this.shown=false}return}
  this.shown=true;const want=this.on&&A.state!=='won'?1:0;this.k+=Math.sign(want-this.k)*Math.min(Math.abs(want-this.k),dt*9);const cd=cam.getWorldDirection(this._a=this._a||new V3());this.d.lerp(cd,Math.min(1,dt*16)).normalize();
  const c=cam.position,sx=Math.cos(P.yaw),sz=-Math.sin(P.yaw);U.flP.value[0].set(c.x+sx*.2,c.y-.16,c.z+sz*.2,30);U.flD.value[0].set(this.d.x,this.d.y,this.d.z,.9);U.flC.value[0].set(1.0,.93,.78).multiplyScalar(1.55*this.k*(MS.power?.75:1));
  const p=new V3(),d=new V3(),v=new V3(),near=[];let hit=0,n=0;
  for(const e of foes){const on=e.state!=='dead'&&!e.off&&!e.noLamp;if(!on)continue;this.of(e,p,d);const q=this.cone(n++);q.m.visible=q.s.visible=true;q.m.position.copy(p);q.m.lookAt(v.copy(p).sub(d));q.s.position.copy(p).addScaledVector(d,.06);v.copy(c).sub(p);const L=v.length(),f=v.dot(d)/L;q.s.scale.setScalar(.3+1.15*sstep(.6,.99,f)*Math.min(1,L/7));
   {const t=Math.max(0,Math.min(6,v.dot(d))),r=Math.sqrt(Math.max(0,L*L-v.dot(d)**2)+(v.dot(d)-t)**2)/(.05+1.45*t/6+.3);q.m.material.opacity=sstep(1,2.6,r)*(1-sstep(.55,.92,f))}
   const clr=L<24&&losClear(p.x,p.y,p.z,P.pos.x,P.pos.y+P.h*.6,P.pos.z);if(clr&&f>.88&&L<13)hit=1;if(L<26)near.push([L+(clr?0:14),e])}
  for(let i=n;i<this.pool.length;i++)this.pool[i].m.visible=this.pool[i].s.visible=false;this.litK=hit;
  near.sort((a,b)=>a[0]-b[0]);for(let i=0;i<2;i++){const s=near[i],C=U.flC.value[i+1];if(!s||s[0]>26){C.multiplyScalar(.8);if(C.x<.01)C.set(0,0,0);continue}this.of(s[1],p,d);U.flP.value[i+1].set(p.x,p.y,p.z,15);U.flD.value[i+1].set(d.x,d.y,d.z,.9);C.set(.82,.92,1).multiplyScalar(.62*Math.min(1,.35+p.distanceTo(c)/9))}
  // a beam in someone's face, or on the wall in front of them, brings them over
  if(this.on&&A.state==='fight'&&(this.pt-=dt)<=0){this.pt=.4;for(const e of foes){if(e.state!=='patrol'||e.off)continue;v.set(e.pos.x-c.x,e.pos.y+1.2-c.y,e.pos.z-c.z);const L=v.length();if(L<20&&v.dot(this.d)/L>.93&&losClear(c.x,c.y,c.z,e.pos.x,e.pos.y+1.3,e.pos.z))curious(e,P.pos)}}}};
