// Firing Line: the guards of your own headquarters. What they look like, and how they fight when they are on your side.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- uniform: navy shirt, black vest with a white name band, peaked cap ---------- */
const HGU={navy:sm(0x1f58d0),navy2:sm(0x1a47a8),vest:sm(0x1a1e38),vest2:sm(0x2a3052),band:sm(0xe9edf7),teal:sm(0x2fc4b2),black:sm(0x181826),pant:sm(0x1c2f7a),pant2:sm(0x172664),skin:skinM(0xd9a07a),skin2:skinM(0x8a5a40),hair:sm(0x3a2622),hair2:sm(0x1d1822),red:sm(0xc8443a),gun:sm(0x2d3044),gun2:sm(0x4c526e),coat:sm(0x2450a8)};
function guardFig(o){const s0=o.skin,arm=(g,s,a,b,c,gl)=>{seg(P3(...a),P3(...b),.06,.05,HGU.navy,g);seg(P3(...b),P3(...c),.046,.037,HGU.navy2,g);ell(.04,.04,.046,gl,...P3(...c).toArray(),g)};return{
 torso:bakePart(g=>{ell(.152,.105,.115,HGU.pant,0,0,0,g);seg(P3(0,.04,0),P3(0,.3,.01),.128,.148,HGU.navy,g);for(const s of[-1,1]){ell(.074,.068,.078,HGU.navy,s*.172,.415,0,g);bm(.085,.018,.07,HGU.navy2,s*.172,.478,0,g,0,0,s*-.3);bm(.05,.012,.03,HGU.teal,s*.178,.488,-.006,g,0,0,s*-.3)}
  ext([[-.125,.1],[.125,.1],[.148,.27],[.115,.43],[-.09,.45],[-.135,.3]],.3,HGU.vest,g,.02);bm(.2,.045,.012,HGU.band,0,.345,-.147,g,-.15);bm(.15,.008,.014,HGU.black,0,.345,-.15,g,-.15);bm(.22,.05,.02,HGU.band,0,.36,.142,g,.05);
  for(const x of[-.085,.085])bm(.085,.1,.045,HGU.vest2,x,.19,-.152,g);bm(.05,.12,.04,HGU.black,.1,.34,-.155,g,-.1);cz(.004,.003,.12,HGU.black,0,0,g).position.set(.115,.44,-.15);seg(P3(.1,.4,-.15),P3(.06,.5,-.06),.005,.005,HGU.black,g);
  seg(P3(-.125,.03,0),P3(.125,.03,0),.052,.052,HGU.black,g);bm(.05,.04,.02,HGU.band,0,.03,-.125,g);bm(.05,.14,.09,HGU.black,.168,-.03,0,g);bm(.06,.09,.07,HGU.vest2,-.16,0,-.02,g);seg(P3(0,.42,0),P3(0,.51,0),.05,.048,s0,g);for(const s of[-1,1])ext([[.02,.43],[.075,.41],[.06,.475],[.0,.49]],.05,HGU.navy2,g,.006)}),
 head:bakePart(g=>{ell(.09,.117,.103,s0,0,.1,-.005,g);ell(.012,.015,.018,s0,0,.075,-.11,g);for(const s of[-1,1]){ell(.0135,.0165,.008,HGU.band,s*.036,.102,-.098,g);ell(.008,.0125,.006,HGU.black,s*.035,.102,-.105,g);bm(.036,.008,.011,o.hair,s*.037,.136,-.1,g,0,0,s*-.12);ell(.014,.026,.018,s0,s*.092,.092,.004,g)}bm(.03,.006,.008,HGU.black,0,.041,-.097,g);
  ell(.1,.085,.1,o.hair,0,.125,.03,g);if(o.bun){ell(.045,.045,.045,o.hair,0,.09,.125,g);for(const s of[-1,1])ell(.02,.05,.04,o.hair,s*.086,.1,0,g)}if(o.beard)ell(.068,.045,.05,o.hair,0,.03,-.056,g);
  seg(P3(0,.158,.005),P3(0,.2,.005),.108,.112,HGU.navy2,g);ell(.118,.045,.12,HGU.navy,0,.205,.008,g);ext([[.07,.163],[.175,.142],[.178,.15],[.07,.178]],.15,HGU.black,g,.004);bm(.045,.032,.012,HGU.teal,0,.192,-.112,g,.1);bm(.02,.014,.014,HGU.band,0,.192,-.114,g,.1);
  ell(.012,.016,.012,HGU.black,.097,.09,-.005,g);seg(P3(.097,.08,-.01),P3(.055,.045,-.095),.004,.004,HGU.black,g)},.0065),
 // a short carbine held at the shoulder
 arms:bakePart(g=>{arm(g,1,[.182,0,0],[.245,-.21,.07],[.055,-.095,.24],HGU.black);arm(g,-1,[-.182,0,0],[-.215,-.19,.17],[.01,-.075,.44],HGU.black);const q=new THREE.Group();q.position.x=.045;g.add(q);ext([[-.02,-.032],[.33,-.03],[.33,.03],[-.02,.03]],.05,HGU.gun,q,.006);ext([[.33,-.024],[.5,-.02],[.5,.02],[.33,.026]],.044,HGU.gun2,q,.006);cz(.012,.012,.1,HGU.gun,.5,0,q,0,10);cz(.018,.018,.05,HGU.gun,.58,0,q,0,10);ext([[.2,-.03],[.26,-.03],[.285,-.19],[.225,-.2]],.032,HGU.gun2,q,.004);ext([[.07,-.03],[.12,-.03],[.1,-.12],[.05,-.115]],.032,HGU.gun,q,.004);ext([[-.02,.02],[-.14,.018],[-.15,-.07],[-.12,-.075],[-.02,-.02]],.036,HGU.gun2,q,.005);bm(.03,.035,.08,HGU.gun,0,.055,-.14,q);bm(.02,.02,.004,HGU.teal,0,.055,-.182,q)},.0072),
 // arms at the sides, for people who are not on guard
 idle:bakePart(g=>{for(const s of[-1,1])arm(g,s,[s*.18,0,0],[s*.225,-.215,.03],[s*.205,-.37,.14],s0)},.0065),
 ...legParts(HGU.pant,HGU.pant2,HGU.black,.96)}}
const GUARD_A=guardFig({skin:HGU.skin,hair:HGU.hair}),GUARD_B=guardFig({skin:HGU.skin2,hair:HGU.hair2,bun:1}),GUARD_C=guardFig({skin:HGU.skin,hair:HGU.hair2,beard:1});
// own: they work where you work. Nothing you do to them kills them
{const g={hp:100,v:1,dmg:10,n:2,r:1,gap:.17,aim:1.3,acc:.8,size:1,push:.35,muz:.62,pitch:1.25,own:1};FOE.guard={P:GUARD_A,...g};FOE.guard2={P:GUARD_B,...g,v:1.08};FOE.guard3={P:GUARD_C,...g,size:1.03}}
Object.assign(sfx,{pfft(){this.shot('dart')},
 stick(d=3){if(!AC)return;const t=AC.currentTime;this.click(t,2600);osc(t,'triangle',620,300,.1*Math.max(.2,1-d/20),.06)},
 snore(){if(!AC)return;const t=AC.currentTime;nz(t,.7,'bandpass',240,5,.28,.6);nz(t+.9,.5,'bandpass',420,4,.1,.45)},
 up(){if(!AC)return;const t=AC.currentTime;osc(t,'triangle',330,495,.12,.12);osc(t+.11,'triangle',495,660,.12,.16)}});

/* ---------- on your side ---------- */
// a small blue arrow over the head, so nobody shoots them by mistake
const allyM=new THREE.SpriteMaterial({map:ctex(64,64,g=>{g.lineJoin='round';g.beginPath();g.moveTo(12,20);g.lineTo(32,46);g.lineTo(52,20);g.closePath();g.lineWidth=9;g.strokeStyle='#1d1a30';g.stroke();g.fillStyle='#5fd8ff';g.fill()}),depthTest:false}),
 downM=new THREE.SpriteMaterial({map:ctex(64,64,g=>{g.fillStyle='#1d1a30';g.fillRect(6,6,52,52);g.fillStyle='#ff6a5a';g.fillRect(11,11,42,42);g.fillStyle='#fff';g.fillRect(27,17,10,30);g.fillRect(17,27,30,10)}),depthTest:false});
// c.hp, c.st ('follow','cover','peek','down'), c.cv cover taken, c.tg2 whom they shoot at, c.slot where they like to walk beside you, c.post a place to hold instead of following you
const ALLY={list:[],pool:{},
 add(m,o){const F=o.F||GUARD_A,k=F===GUARD_A?'a':F===GUARD_B?'b':F===GUARD_C?'c':'x',P0=this.pool[k]||(this.pool[k]=[]);let c=P0.find(q=>!q.on);if(!c){c=mkFoe(0,0,0,arenaZone,'raider',F);for(const h of c.hit)h.userData={kind:'friend'};c.ally=1;c.bang.material=allyM;c.bang.scale.setScalar(.26);P0.push(c)}
   claim(c,null);Object.assign(c,{on:1,name:o.name||'Guard',z:m.Z[o.zone],hp:o.hp||120,max:o.hp||120,calm:9,st:'follow',t:0,path:null,pi:0,tg2:null,slot:o.slot||[1.6,1.8],post:o.post?new V3(m.L.ox+o.post[0],0,o.post[1]):null,fear:0,c:0,ct:0,spd:0,burst:0,aimT:rnd(.4,1),shotT:0,ready:1,pit:0,flinch:0,kick:0,see2:0,stepT:0,body0:0,say:0});
   c.pos.set(m.L.ox+o.x,c.z.y,o.zz);c.yaw=c.ty=o.yaw||0;c.root.visible=true;c.bang.visible=true;c.bang.material=allyM;c.arms.visible=true;this.list.push(c);poseFoe(c,0);return c},
 clear(){for(const c of this.list){claim(c,null);c.on=0;c.root.visible=false}this.list.length=0},
 up(){return this.list.filter(c=>c.st!=='down')},
 // the one of them an enemy would rather shoot at than at you
 mark(e,y){let b=null,bd=34;const dp=e.pos.distanceTo(P.pos);for(const c of this.list){if(c.st==='down')continue;const d=c.pos.distanceTo(e.pos);if(d<bd&&losClear(e.pos.x,y,e.pos.z,c.pos.x,c.pos.y+1.1-.5*c.c,c.pos.z)){bd=d;b=c}}return b&&(!e.see||bd+4<dp||e.pick>.52)?b:null},
 hurt(c,d){if(c.st==='down'||A.state!=='fight')return;c.hp-=d;c.calm=0;c.flinch=1;c.mat.emissive.setHex(0x553344);c.flash=.07;if(c.hp>0)return;c.hp=0;c.st='down';claim(c,null);c.path=null;c.burst=0;c.downT=0;c.bang.material=downM;at(c.pos,()=>sfx.body());pop(c.name+' is down',true);if(!this.told){this.told=1;MS.tip('Help a guard up, or they get up by themselves when it is quiet')}},
 help(c){c.st='follow';c.hp=c.max*.75;c.calm=0;c.bang.material=allyM;sfx.up();pop(c.name+' is back up',true)},
 // what E does next to one who is down
 uses(){return this.list.filter(c=>c.st==='down').map(c=>({x:c.pos.x,y:c.pos.y,z:c.pos.z,id:'up'+this.list.indexOf(c),hold:.9,first:1,label:'Help '+c.name+' up',fn:()=>this.help(c)}))},
 foeFor(c){let b=null,bd=36;const y=c.pos.y+1.5;for(const e of foes){if(e.state==='dead'||e.off||e.state==='patrol'&&!MS.f.loud)continue;const d=e.pos.distanceTo(c.pos);if(d<bd&&losClear(c.pos.x,y,c.pos.z,e.pos.x,e.pos.y+1.25-.5*e.c,e.pos.z)){bd=d;b=e}}return b},
 // a place behind something, seen from where the nearest enemy is, not too far from you
 cover(c,from,near,r){let b=null,bs=1e9;for(const cv of c.z.covers){if(cv.by&&cv.by!==c)continue;const dn=Math.hypot(cv.p.x-near.x,cv.p.z-near.z);if(dn>r)continue;const df=cv.p.distanceTo(from);if(df<4.5||df>26)continue;if(losClear(from.x,from.y+1.5,from.z,cv.p.x,cv.p.y+(cv.low?.8:1.4),cv.p.z))continue;const s=c.pos.distanceTo(cv.p)*.7+dn*.35+Math.abs(df-11)*.35+Math.random()*3+(cv.p.distanceTo(P.pos)<1.3?20:0);if(s<bs){bs=s;b=cv}}return b},
 shoot(c,e){c.root.updateMatrixWorld(true);const m=c.arms.localToWorld(new V3(.045,0,-.62)),y=e.pos.y+1.15-.55*e.c,p=new V3(e.pos.x,y,e.pos.z),d=c.pos.distanceTo(e.pos);emit(worldFx,T.flash[Math.random()*3|0],m,new V3(),{s0:.32,s1:.4,life:.05});at(c.pos,()=>sfx.foeShot(1.2),8);c.kick=1;
   const hit=Math.random()<Math.max(.2,.58-d*.013)*(1-.35*Math.min(1,e.spd/4)),q=hit?p:p.clone().add(new V3(rnd(-1,1),rnd(-.4,.9),rnd(-1,1)).normalize().multiplyScalar(rnd(.4,.9))),h=foeRay(m,q,hit?m.distanceTo(q):60),end=h?h.point:hit?q:m.clone().addScaledVector(q.clone().sub(m).normalize(),40);tracer(m,end);
   if(h){const n=h.face.normal.clone().transformDirection(h.object.matrixWorld);addDecal(h.point,n,.12,h.object.userData.kind);impact(h.object.userData.kind,h.point,n);return}if(!hit)return;
   const dir=p.clone().sub(m).normalize();impact('cloth',p,dir.clone().negate());e.hp-=e.K.armour?4:e.K.boss?0:14;e.flinch=1;e.mat.emissive.setHex(0x553344);e.flash=.07;if(e.state==='patrol')alertAll(e);if(e.hp<=0)downFoe(e,dir,c.name+': got one')},
 step(m,dt){let n=0;const fight=foes.some(e=>e.state!=='dead'&&!e.off&&(e.state!=='patrol'||m.f.loud));
  for(const c of this.list){GN=c.z;if(c.flash>0&&(c.flash-=dt)<=0)c.mat.emissive.setHex(FOE_EM);c.flinch=Math.max(0,c.flinch-dt*5);c.kick=Math.max(0,c.kick-dt*12);c.calm+=dt;let want=0;c.ct=0;c.ready0=fight?0:1;
   // not sure about you yet
   if(c.aimP){c.ready0=0;c.path=null;c.ty=Math.atan2(-(P.pos.x-c.pos.x),-(P.pos.z-c.pos.z));c.bang.visible=false}else if(c.st==='down'){c.ct=1.3;c.ready0=1;c.downT+=dt;if(!fight&&c.downT>2.5||c.downT>22)this.help(c)}
   else{if(c.calm>3.5)c.hp=Math.min(c.max,c.hp+16*dt);if((c.see2-=dt)<=0){c.see2=.15;c.tg2=fight?this.foeFor(c):null}c.t-=dt;
    const near=c.post||P.pos,dn=Math.hypot(near.x-c.pos.x,near.z-c.pos.z);
    if(!fight){claim(c,null);c.st='follow';c.burst=0;
      // walk a little behind you, each on their own side; stand still once there
      const a=c.post?0:Math.atan2(c.slot[0],c.slot[1]),d=Math.hypot(...c.slot),gx=c.post?near.x:P.pos.x+Math.sin(P.yaw+a)*d,gz=c.post?near.z:P.pos.z+Math.cos(P.yaw+a)*d;if((c.rp=(c.rp||0)-dt)<=0){c.rp=.5;if(Math.hypot(gx-c.pos.x,gz-c.pos.z)>(c.path?.7:2.1))goTo(c,new V3(gx,c.z.y,gz))}if(!c.path)c.ty=P.yaw+(c.slot[0]>0?-.3:.3);want=dn>7?4.4:2.7}
    else{const e=c.tg2,from=e?e.pos:this.last||(foes.find(q=>q.state!=='dead')||{pos:P.pos}).pos;if(e)this.last=e.pos.clone();
      if(c.st==='follow'||c.st==='cover'&&(c.t<0&&!e&&dn>11||dn>17)){const cv=this.cover(c,from,near,c.post?6:10)||null;claim(c,cv);if(cv)goTo(c,cv.p);else if(dn>6)goTo(c,near);c.st='cover';c.t=rnd(5,9);c.aimT=rnd(.5,1.2)}
      want=c.path?3.9:0;
      if(!c.path){if(c.cv&&c.cv.low&&c.burst<=0&&c.aimT>.45)c.ct=1;
        // tall cover: step out to shoot, step back after
        if(c.cv&&!c.cv.low&&!e&&c.aimT<.6&&!c.out){const s=Math.random()<.5?1:-1,q=new V3(c.cv.p.x+(c.cv.sx?0:s*1.05),c.cv.p.y,c.cv.p.z+(c.cv.sx?s*1.05:0));if(!GN.b[cellOf(q.x,q.z)]){c.path=[q];c.pi=0;c.out=1;c.oT=2.6}}
        if(c.out&&(c.oT-=dt)<0){c.out=0;c.path=[c.cv?c.cv.p:c.pos.clone()];c.pi=0;c.aimT=rnd(.9,1.7)}
        c.ty=Math.atan2(-(from.x-c.pos.x),-(from.z-c.pos.z));c.aimT-=dt;
        if(e&&c.burst<=0&&c.aimT<=0&&Math.abs(angD(c.ty,c.yaw))<.25&&c.c<.5){c.burst=2+(Math.random()*3|0);c.shotT=0}
        if(c.burst>0){if(!e)c.burst=0;else if((c.shotT-=dt)<=0){this.shoot(c,e);c.shotT=.13;if(--c.burst<=0)c.aimT=rnd(.8,1.9)}}
        else if(!e&&c.aimT<-2.5){c.aimT=rnd(.5,1);if(Math.random()<.5)c.st='follow'}}}
    if(c.path){const w=c.path[c.pi];if(!w)c.path=null;else{const dx=w.x-c.pos.x,dz=w.z-c.pos.z,d=Math.hypot(dx,dz),s=Math.min(d,Math.max(c.spd,.6)*dt);if(d<.12+s){if(++c.pi>=c.path.length)c.path=null}else{c.pos.x+=dx/d*s;c.pos.z+=dz/d*s;if(!(c.tg2&&fight&&d<1.2))c.ty=Math.atan2(-dx,-dz)}}}
    // nobody stands inside anybody else
    for(const o of[...this.list,...foes])if(o!==c&&o.state!=='dead'){const dx=c.pos.x-o.pos.x,dz=c.pos.z-o.pos.z,q=Math.hypot(dx,dz);if(q<.7&&q>1e-3)nudge(c,dx/q*(.7-q)*.5,dz/q*(.7-q)*.5)}{const dx=c.pos.x-P.pos.x,dz=c.pos.z-P.pos.z,q=Math.hypot(dx,dz);if(q<.8&&q>1e-3&&Math.abs(c.pos.y-P.pos.y)<1)nudge(c,dx/q*(.8-q),dz/q*(.8-q))}}
   if(!c.path)want=0;c.spd+=Math.sign(want-c.spd)*Math.min(Math.abs(want-c.spd),12*dt);c.ph+=c.spd*dt*2.9;c.yaw+=angD(c.ty,c.yaw)*Math.min(1,dt*9);c.c+=(c.ct-c.c)*Math.min(1,dt*7);c.fear=Math.min(1,c.c);c.ready+=(c.ready0-c.ready)*Math.min(1,dt*8);if(!c.aimP)c.bang.visible=true;const tp=c.tg2&&!c.ready0?Math.atan2(c.tg2.pos.y+1.1-c.pos.y-1.4,Math.max(1,c.tg2.pos.distanceTo(c.pos))):0;c.pit+=(tp-c.pit)*Math.min(1,dt*9);poseFoe(c,dt);
   if(c.st==='down'){c.head.rotation.x-=.5;c.arms.rotation.x-=.5;c.up.rotation.x-=.25}c.bang.position.y=2.12-.55*c.c;n++}
  return n}};
