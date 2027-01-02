// Firing Line: audio, movement, shooting, range rounds, HUD and input.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- audio ---------- */
let AC=null,master=null,noiseB=null,muffle=null;
function initAudio(){VOICE.unlock();if(AC){AC.resume?.();return}try{AC=new(W.AudioContext||W.webkitAudioContext)();master=AC.createGain();master.gain.value=.45;muffle=AC.createBiquadFilter();muffle.type='lowpass';muffle.frequency.value=19000;muffle.Q.value=.4;master.connect(muffle).connect(AC.destination);
 noiseB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){AC=null}}
let sfxOut=null; // set while a positional sound is being built
function nz(t,dur,type,f,q,g0,dec){const s=AC.createBufferSource();s.buffer=noiseB;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=AC.createGain();g.gain.setValueAtTime(g0,t);g.gain.exponentialRampToValueAtTime(.0001,t+dec);s.connect(fl).connect(g).connect(sfxOut||master);s.start(t,Math.random()*.5,dur)}
function osc(t,type,f1,f2,g0,dec){const o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(f1,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dec);const g=AC.createGain();g.gain.setValueAtTime(g0,t);g.gain.exponentialRampToValueAtTime(.0001,t+dec);o.connect(g).connect(sfxOut||master);o.start(t);o.stop(t+dec+.02)}
const sfx={
 shot(k,sil){if(!AC)return;const t=AC.currentTime;if(sil){nz(t,.09,'bandpass',k==='rifle'?1500:1900,.7,.42,.07);nz(t,.12,'lowpass',620,1,.4,.09);this.click(t+.03,k==='rifle'?1300:1700)}else if(k==='dart'){nz(t,.16,'bandpass',2300,.8,.34,.12);nz(t,.07,'lowpass',520,1,.5,.05);osc(t,'sine',240,120,.12,.05)}else if(k==='rifle'){nz(t,.25,'lowpass',3800,.7,1,.16);osc(t,'sine',140,38,.9,.12);nz(t,.7,'bandpass',700,.8,.22,.6)}else if(k==='sniper'){nz(t,.34,'lowpass',3000,.7,1.25,.22);osc(t,'sine',120,28,1.1,.2);nz(t+.03,1.4,'bandpass',520,.7,.42,1.25);nz(t+.16,1.1,'bandpass',900,.8,.12,.9)}else if(k==='shotgun'){nz(t,.3,'lowpass',2300,.7,1.35,.2);osc(t,'sine',112,26,1.15,.2);nz(t+.02,.8,'bandpass',430,.7,.34,.7)}else{nz(t,.2,'lowpass',5200,.7,.8,.1);osc(t,'triangle',260,70,.5,.08);nz(t,.5,'bandpass',1200,.9,.15,.4)}},
 dry(){if(!AC)return;const t=AC.currentTime;osc(t,'square',1800,900,.08,.03)},
 click(t,f){osc(t,'square',f,f*.5,.06,.04);nz(t,.05,'highpass',2500,.7,.15,.04)},
 magOut(){if(!AC)return;const t=AC.currentTime;this.click(t,700);nz(t+.02,.12,'bandpass',1500,1.5,.12,.1)},
 magIn(){if(!AC)return;const t=AC.currentTime;nz(t,.08,'lowpass',1200,1,.35,.06);this.click(t+.01,1200);osc(t,'sine',220,120,.15,.06)},
 sbolt(k){if(!AC)return;const t=AC.currentTime;if(k==='lift'||k==='lock'){this.click(t,k==='lift'?1500:1150);osc(t,'triangle',340,190,.16,.05)}else{nz(t,.11,'highpass',2500,.8,.24,.09);this.click(t+.07,k==='back'?900:1250)}},
 bolt(p){if(!AC)return;const t=AC.currentTime;this.click(t,p?1700:1400);nz(t,.1,'highpass',3000,.8,.25,.08);osc(t+.01,'triangle',p?420:300,p?200:140,.2,.07)},
 twist(){if(!AC)return;const t=AC.currentTime;nz(t,.09,'bandpass',2900,3,.16,.07);this.click(t+.05,1900)},
 clack(dist,imp){if(!AC)return;const t=AC.currentTime,g=Math.min(1,imp/3)*Math.max(.15,1-dist/12);nz(t,.1,'bandpass',2400+Math.random()*800,2,.5*g,.07);nz(t,.12,'lowpass',700,1,.4*g,.09);osc(t,'square',900+Math.random()*300,500,.04*g,.03)},
 tink(dist,imp){if(!AC)return;const t=AC.currentTime,g=Math.min(1,imp/3)*Math.max(.1,1-dist/9),f=3600+Math.random()*1500;osc(t,'sine',f,0,.07*g,.12);osc(t+.004,'sine',f*1.62,0,.035*g,.08)},
 aim(){if(!AC)return;const t=AC.currentTime;nz(t,.12,'bandpass',1800,1.2,.07,.1);this.click(t+.06,1500)},
 draw(){if(!AC)return;const t=AC.currentTime;this.click(t+.05,1100);nz(t,.15,'bandpass',3000,1,.08,.12)},
 ding(dist,r){if(!AC)return;const t=AC.currentTime+dist/340;const b=900/(r*3);osc(t,'sine',b*1.4,0,.25,1.3);osc(t,'sine',b*2.27,0,.12,.9);osc(t,'sine',b*3.9,0,.05,.5)},
 thunk(dist){if(!AC)return;const t=AC.currentTime+dist/340;nz(t,.12,'lowpass',900,1,.5,.09);osc(t,'sine',180,90,.25,.08)},
 tick(head){if(!AC)return;const t=AC.currentTime;osc(t,'sine',head?2600:1800,0,head?.22:.14,.06);if(head)osc(t+.04,'sine',3400,0,.12,.08)},
 step(){if(!AC)return;const t=AC.currentTime;nz(t,.08,'lowpass',380+Math.random()*120,1,.3,.07)},
 land(){if(!AC)return;const t=AC.currentTime;nz(t,.12,'lowpass',300,1,.5,.1)},
 beep(f){if(!AC)return;const t=AC.currentTime;osc(t,'square',f,0,.08,.15)},
 buzz(){if(!AC)return;const t=AC.currentTime;osc(t,'sawtooth',220,180,.15,.6)}};

/* ---------- player ---------- */
const P={pos:new V3(1.25,0,3.5),vel:new V3(),ground:false,h:1.8,eye:0,yaw:0,pitch:0,punch:new THREE.Vector2(),step:0,bob:0};
const DUCK=.5; // ducked walking speed, as a share of running
const RAD=.32,GRAV=20,JUMP=6.8,ACCEL=5.5,AIRACC=12,FRIC=5.2,STOP=2.03,AIRCAP=.76,STEP=.46;
const K={};let jumpQ=false,mouseDown=false,shotThisPress=false,locked=false;
function hits(p,h,b){return p.x+RAD>b.min.x&&p.x-RAD<b.max.x&&p.y+h>b.min.y&&p.y<b.max.y&&p.z+RAD>b.min.z&&p.z-RAD<b.max.z}
function blocked(p,h){for(const b of colliders)if(hits(p,h,b))return true;return false}
function accel(wx,wz,ws,ac,dt,cap){const cs=P.vel.x*wx+P.vel.z*wz;const add=(cap??ws)-cs;if(add<=0)return;let a=ac*dt*ws;if(a>add)a=add;P.vel.x+=a*wx;P.vel.z+=a*wz}
// step onto a low ledge instead of stopping at it; the camera eases after
function stepUp(b,g){const up=b.max.y-P.pos.y;if(!g||up<=0||up>STEP)return false;const q=P.pos.clone();q.y=b.max.y+1e-4;if(blocked(q,P.h))return false;P.pos.y=q.y;P.eye-=up;P.ground=true;P.vel.y=0;return true}
function movePlayer(dt){
  const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw);
  const jm=Math.min(1,Math.hypot(J.x,J.y)),fm=Math.max(-1,Math.min(1,(K.KeyW?1:0)-(K.KeyS?1:0)-J.y)),sm=Math.max(-1,Math.min(1,(K.KeyD?1:0)-(K.KeyA?1:0)+J.x));
  let wx=fx*fm+rx*sm,wz=fz*fm+rz*sm;const wl=Math.hypot(wx,wz);if(wl>0){wx/=wl;wz/=wl}
  const crouchKey=K.KeyC||K.ControlLeft||K.ControlRight||TS.crouch||(TS.jumpId!=null&&!P.ground), walk=K.ShiftLeft||K.ShiftRight||(J.on&&jm<.6);
  const held=A.on&&A.mode==='mission'&&MS.held0,targetH=held&&held.h||(crouchKey?1.3:1.8); // held: sitting down, say
  if(targetH>P.h){const nh=Math.min(1.8,P.h+dt*6),q=P.pos.clone();if(!P.ground)q.y-=nh-P.h;if(!blocked(q,nh)){P.pos.y=q.y;P.h=nh}}
  else if(targetH<P.h){const nh=Math.max(targetH,P.h-dt*6);if(!P.ground){const q=P.pos.clone();q.y+=P.h-nh;if(!blocked(q,nh))P.pos.y=q.y}P.h=nh}
  const crouched=P.h<1.6;
  let ws=wl>0?WADE.k*cur.speed*(crouched&&P.ground?DUCK:walk?.52:1)*(1-.3*ads)*(A.on&&A.mode==='mission'&&MS.def.pace?MS.def.pace(MS):1):0;if(held){ws=0;jumpQ=false;P.vel.x=P.vel.z=0}
  if(P.ground&&jumpQ){if(P.h<1.8&&!blocked(P.pos,1.8)){P.eye-=1.8-P.h;P.h=1.8}P.vel.y=JUMP;P.ground=false}
  jumpQ=false;const y0=P.pos.y;
  if(P.ground){const sp=Math.hypot(P.vel.x,P.vel.z);if(sp>.001){const drop=Math.max(sp,STOP)*FRIC*dt;const ns=Math.max(0,sp-drop)/sp;P.vel.x*=ns;P.vel.z*=ns}else{P.vel.x=P.vel.z=0}
    if(ws>0)accel(wx,wz,ws,ACCEL,dt)}
  else if(ws>0)accel(wx,wz,ws,AIRACC,dt,Math.min(ws,AIRCAP));
  P.vel.y-=GRAV*dt;
  const wasG=P.ground,vyBefore=P.vel.y;
  P.pos.y+=P.vel.y*dt;P.ground=false;
  for(const b of colliders)if(hits(P.pos,P.h,b)){if(P.vel.y<=0){P.pos.y=b.max.y;P.ground=true}else P.pos.y=b.min.y-P.h-1e-4;P.vel.y=0}
  if(wasG&&!P.ground&&P.vel.y<=0){let g=-1e9;for(const b of colliders)if(P.pos.x+RAD>b.min.x&&P.pos.x-RAD<b.max.x&&P.pos.z+RAD>b.min.z&&P.pos.z-RAD<b.max.z&&b.max.y<=y0+1e-3&&b.max.y>g)g=b.max.y;if(y0-g<=STEP){P.pos.y=g;P.eye+=y0-g;P.vel.y=0;P.ground=true}}
  if(P.ground&&!wasG&&vyBefore<-4)sfx.land();
  // the way you were going decides which side you end up on, also when two solids overlap (a railing against a wall)
  const gx=P.vel.x,gz=P.vel.z;
  P.pos.x+=gx*dt;for(const b of colliders)if(hits(P.pos,P.h,b)&&!stepUp(b,P.ground)){P.pos.x=gx>0?b.min.x-RAD-1e-4:b.max.x+RAD+1e-4;P.vel.x=0}
  P.pos.z+=gz*dt;for(const b of colliders)if(hits(P.pos,P.h,b)&&!stepUp(b,P.ground)){P.pos.z=gz>0?b.min.z-RAD-1e-4:b.max.z+RAD+1e-4;P.vel.z=0}
  const hs=Math.hypot(P.vel.x,P.vel.z);
  if(P.ground&&hs>cur.speed*.55){P.step-=dt*hs;if(P.step<=0){P.step=2.4;sfx.step()}}
  P.bob+=dt*hs*1.7*(P.ground?1:0);
}

/* ---------- shooting ---------- */
const ray=new THREE.Raycaster();
function spreadNow(w){const hs=Math.hypot(P.vel.x,P.vel.z);const mf=Math.min(1,Math.max(0,(hs-w.speed*(P.h<1.6?DUCK+.01:.34))/(w.speed*.6)));
  const a=w===cur&&w.ads?ads:0;
  return w.base*(P.h<1.6&&!w.pellets?.6:1)*(1-(w.scope?.995:w.adsT||.65)*a)+mf*w.move*(1-.3*a)+(P.ground?0:w.air)+w.recoil*w.rs*(1-.35*a)}
function patAt(w,r){const i=Math.min(Math.floor(r),w.pat.length-1),j=Math.min(i+1,w.pat.length-1),f=r-Math.floor(r);return[w.pat[i][0]+(w.pat[j][0]-w.pat[i][0])*f,w.pat[i][1]+(w.pat[j][1]-w.pat[i][1])*f]}
let clock=0,flashT=0,kick=0;
function fire(){
  const w=cur;if(w.rl>0||w.silT>0||w.cyc>0||throwT>0||drawT>0||w.cool>0)return;
  if(w.ammo<=0){sfx.dry();w.cool=.25;startReload();return}
  w.ammo--;w.cool=w.rate;w.last=clock;
  const p=patAt(w,w.recoil),sp=spreadNow(w);
  const r=Math.sqrt(Math.random())*sp,a=Math.random()*Math.PI*2;
  const yaw=P.yaw+p[0]+Math.cos(a)*r-swayV.x,pitch=P.pitch+p[1]+Math.sin(a)*r+swayV.y;
  w.recoil=Math.min(w.recoil+1,w.pat.length-1);
  const dir=new V3(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));
  const eye=cam.position.clone();
  if(R.active)R.shots++;
  const list=A.on?statics.slice():statics.concat(gongs.map(g=>g.d));
  if(A.on){A.shots++;noise(w.sil?5.5:w.loud);for(const e of foes)if(e.state!=='dead')list.push(...e.hit)}
  if(A.on&&A.mode==='mission')list.push(...MS.shootable());
  if(startBoard.visible&&!A.on)list.push(startBoard);
  for(const t of targets.concat(CT))if(t.state==='up'||t.state==='rise')list.push(t.body,t.head);
  ray.set(eye,dir);ray.far=150;
  const h=w.pellets?null:rayGlass(list);
  const muzzle=new V3(.14*(1-ads),-.12+.07*ads,-.6).applyMatrix4(cam.matrixWorld);
  if(w.pellets)firePellets(w,eye,P.yaw+p[0]-swayV.x,P.pitch+p[1]+swayV.y,sp,list,muzzle);else tracer(muzzle,h?h.point:eye.clone().addScaledVector(dir,120));
  w.flash.visible=!w.sil&&!w.dart;w.flash.rotation.z=Math.random()*6;w.flash.scale.setScalar(rnd(.85,1.15));{const k=Math.random()*3|0;w.flash.userData.front.map=T.flash[k];w.flash.userData.side.map=T.jet[k]}muzzleSmoke(w);if(!w.BT)ejectBrass(w);else if(w.ammo>0)startBolt(w);flashT=.035;kick=w.sil?.75:1;slideKick=1;
  flashLight.position.copy(muzzle);flashLight.intensity=w.sil||w.dart?0:5*FLASH_K;flashOwn=1;
  sfx.shot(w.snd,w.sil);hudAmmo();
  if(!h)return;
  if((w.sil||w.dart)&&A.on)whiz(h.point);w.dart?dartLands(h,dir,w):landed(h,dir,w)}
// glass breaks and the round carries on. Enemies see and shoot past trim that has no solid box behind it (a piano lid, the rim of a roof unit), so your rounds do too
const LIVE={enemy:1,friend:1,cam:1,target:1,glass:1};
function rayGlass(list){const a=ray.intersectObjects(list,false);let h=a[0];
  if(A.on&&h&&!LIVE[h.object.userData.kind]){const f=a.find(q=>LIVE[q.object.userData.kind]),o=ray.ray.origin;if(f&&f.object.userData.kind==='enemy'&&losClear(o.x,o.y,o.z,f.point.x,f.point.y,f.point.z))return f}
  for(let i=0;i<4&&h&&h.object.userData.kind==='glass';i++){MS.L.glass.hit(h.instanceId);h.object.updateMatrixWorld();h=ray.intersectObjects(list,false)[0]}return h}
// what a round does where it ends; light: only the mark, for the later pellets of a shot
function landed(h,dir,w,light){
  const n=h.face?h.face.normal.clone().transformDirection(h.object.matrixWorld):dir.clone().negate();
  const k=h.object.userData.kind;
  if(k==='target'){const t=h.object.userData.t;hitTarget(t,h.object.userData.zone,h.distance);
    if(t.holes.length<16){const hm=new THREE.Mesh(holeGeo,paperMat);hm.scale.setScalar(.05);hm.rotation.z=Math.random()*6;h.object.add(hm);const lp=h.object.worldToLocal(h.point.clone());hm.position.set(lp.x,lp.y,lp.z<0?-.0095:.0095);if(lp.z<0)hm.rotation.y=Math.PI;t.holes.push(hm)}
    impact('paper',h.point,n)}
  else if(k==='enemy'){impact('cloth',h.point,n);hurtFoe(h.object.userData.e,h.object.userData.zone,dir,h.distance)}
  else if(k==='cam'){impact('steel',h.point,n);breakCam(h.object.userData.cam,h.point)}
  else if(k==='prop'){h.object.userData.prop.shot(h,n)}
  else if(k==='friend'){impact('cloth',h.point,n);{const C=A.mode==='mission'&&MS.L.crowd;if(C&&h.object===C.hit)C.hurt(h.instanceId)}MS.friendHit()}
  else if(k==='steel'){const g=h.object.userData.gong;g.v+=2.5+Math.random();sfx.ding(h.distance,g.r);impact('steel',h.point,n);{const hm=new THREE.Mesh(holeGeo,steelMat);hm.scale.setScalar(.1);h.object.add(hm);hm.position.copy(h.object.worldToLocal(h.point.clone().addScaledVector(n,.004)));hm.quaternion.setFromUnitVectors(new V3(0,0,1),h.face.normal);g.marks=g.marks||[];g.marks.push(hm);if(g.marks.length>10)h.object.remove(g.marks.shift())}flashHit(false)}
  else if(k==='start'){impact('start',h.point,n);startRound()}
  else{const lk=A.on&&A.mode==='mission'&&MS.L.leaks?MS.L.leaks.hit(h.point,n):'';if(lk==='splash')return;addDecal(h.point,n,w.pellets?.07:k==='wood'?.13:.12,k);if(!light)impact(k,h.point,n)}
}

/* ---------- round & scoring ---------- */
const R={active:false,count:0,time:0,score:0,shots:0,hits:0,heads:0,combo:0,react:0,missed:0,spawn:0,ended:false};
const LEN=60;
function startRound(){if(R.active||R.count>0)return;if(C.state==='run')courseEnd(false);
  Object.assign(R,{count:3.0,time:LEN,score:0,shots:0,hits:0,heads:0,combo:0,react:0,missed:0,spawn:.6});
  for(const t of targets)resetTarget(t);
  for(const w of Object.values(WEP)){w.ammo=w.mag;w.reserve=w.res;w.rl=0}
  startBoard.visible=false;$('res').style.display='none';touchUI();hudAmmo();hudTop();sfx.beep(660);lastCount=3}
let lastCount=3;
function endRound(){R.active=false;C.res=false;for(const t of targets)if(t.state==='up'||t.state==='rise')t.state='fall';
  startBoard.visible=true;sfx.buzz();
  const acc=R.shots?Math.round(R.hits/R.shots*100):0,hsr=R.hits?Math.round(R.heads/R.hits*100):0,rt=R.hits?Math.round(R.react/R.hits*1000):0;
  const nb=R.score>S.best;if(nb){S.best=R.score;save();showSens()}
  const e=$('res');e.innerHTML=`<h2>${nb?'New best: ':'Round over: '}${R.score.toLocaleString()}</h2><div class="g"><div><b>${R.hits}</b><span>targets hit</span></div><div><b>${acc}%</b><span>accuracy</span></div><div><b>${hsr}%</b><span>headshots</span></div><div><b>${rt||'–'}<small style="font-size:16px">${rt?' ms':''}</small></b><span>avg reaction</span></div></div><p>${R.missed} target${R.missed===1?'':'s'} got away · best ${S.best.toLocaleString()}. ${IS_TOUCH?'':'Shoot the green board or press E to go again.'}</p>`;resButtons();
  e.style.display='block';hudTop();touchUI()}
function resetTarget(t){t.state='off';t.g.visible=false;t.ang=-Math.PI/2;for(const h of t.holes)h.parent.remove(h);t.holes.length=0}
function spawnTarget(){
  const free=targets.find(t=>t.state==='off');if(!free)return;
  const prog=1-R.time/LEN;
  const used=new Set(targets.filter(t=>t.state!=='off').map(t=>t.row+':'+t.lane));
  const mover=prog>.2&&Math.random()<.28;
  for(let tries=0;tries<20;tries++){
    const row=Math.floor(Math.random()*Math.min(ROWS.length,2+prog*4)),lane=Math.floor(Math.random()*8);
    if(mover){if(targets.some(t=>t.state!=='off'&&t.row===row))continue}
    else if(used.has(row+':'+lane)||targets.some(t=>t.state!=='off'&&t.row===row&&t.vx))continue;
    resetTarget(free);
    free.row=row;free.lane=lane;free.state='rise';free.age=0;free.g.visible=true;
    free.life=(2.7-prog*1.2)*(1+row*.12)*(mover?1.3:1);
    free.vx=mover?(Math.random()<.5?-1:1)*(1.6+Math.random()*1.8+prog):0;
    free.g.position.set(mover?(free.vx>0?-8:8):LANES[lane],0,ROWS[row]);
    if(AC)sfx.click(AC.currentTime,420);
    return}
}
function hitTarget(t,zone,dist){if(t.house)return cardHit(t,zone,dist);if(t.course)return courseHit(t,zone,dist);
  t.state='fall';const head=zone==='head';
  R.hits++;if(head)R.heads++;R.react+=t.age;R.combo++;
  const speed=Math.round(100*Math.max(0,1-t.age/t.life));
  const mult=1+Math.min(R.combo-1,10)*.1;
  const pts=Math.round(((head?200:100)+speed+Math.round(-ROWS[t.row]*2))*mult);
  if(R.active)R.score+=pts;
  sfx.thunk(dist);sfx.tick(head);flashHit(head);
  if(R.active)pop(`+${pts}${head?' · headshot':''}`,head);
  hudTop()}
function pop(text,head){const d=document.createElement('div');d.textContent=text;if(head)d.className='head';d.style.left=(Math.random()*60-30)+'px';$('pops').appendChild(d);setTimeout(()=>d.remove(),950)}
let hmT=0;function flashHit(head){const e=$('hm');e.className=head?'head':'';hmT=.16}
function updateTargets(dt){
  for(const t of targets){if(t.state==='off')continue;
    if(t.state==='rise'){t.ang=Math.min(0,t.ang+dt*12);if(t.ang>=0)t.state='up'}
    if(t.state==='up'||t.state==='rise'){t.age+=dt;if(R.active&&t.age>t.life){t.state='fall';R.combo=0;R.missed++;hudTop()}}
    if(t.state==='fall'){t.ang=Math.max(-Math.PI/2,t.ang-dt*9);if(t.ang<=-Math.PI/2){t.state='off';t.g.visible=false}}
    if(t.vx&&t.state!=='fall'){t.g.position.x+=t.vx*dt;if(Math.abs(t.g.position.x)>8.6){t.g.position.x=Math.sign(t.g.position.x)*8.6;t.vx*=-1}}
    t.pv.rotation.x=t.ang}
  for(const g of gongs){g.v+=(-g.a*30-g.v*1.6)*dt;g.a+=g.v*dt;g.pv.rotation.x=-g.a}
}
function updateRound(dt){
  if(R.count>0){R.count-=dt;const c=Math.ceil(R.count);if(c!==lastCount&&c>0){lastCount=c;sfx.beep(660)}
    msg(R.count>0?String(Math.ceil(R.count)):'');if(R.count<=0){R.active=true;sfx.beep(1320);msg('GO',.6)}return}
  if(!R.active)return;
  R.time-=dt;R.spawn-=dt;
  const prog=1-R.time/LEN,maxUp=2+Math.floor(prog*2.5);
  if(R.spawn<=0){if(targets.filter(t=>t.state==='up'||t.state==='rise').length<maxUp)spawnTarget();R.spawn=1.05-prog*.5}
  if(R.time<=0){R.time=0;endRound()}
  hudTime()}

/* ---------- HUD ---------- */
let msgT=0;function msg(t,dur){$('msg').textContent=t;$('msg').style.opacity=t?1:0;msgT=dur||0}
function hudAmmo(){$('mag').textContent=cur.ammo;$('rsv').textContent=' / '+cur.reserve;$('wname').textContent=cur.rl>0?'Reloading…':cur.name+(cur.sil?' · silenced':'');$('ammo').className=cur.ammo<=Math.ceil(cur.mag*.2)?'low':'';gunsUI()}
function hudTop(){$('score').textContent=R.score.toLocaleString();$('combo').textContent='x'+(1+Math.min(Math.max(R.combo-1,0),10)*.1).toFixed(1);hudTime()}
function hudTime(){$('time').firstChild.textContent=R.active||R.count>0?Math.ceil(R.time):'--'}
const xs=[$('xt'),$('xb'),$('xl'),$('xr')];
function hudCross(){const sp=spreadNow(cur)+(drawT>0?.01:0);const f=innerHeight/2/Math.tan(cam.fov*DEG/2);const gap=Math.min(90,3+sp*f*.9);
  xs[0].style.top=(-gap-7)+'px';xs[1].style.top=gap+'px';xs[2].style.left=(-gap-7)+'px';xs[3].style.left=gap+'px'}

/* ---------- input ---------- */
// In a window the browser keeps Ctrl+W (close), Ctrl+T, Ctrl+N and Ctrl+Tab to itself and a page cannot stop them, so holding Ctrl to crouch and
// walking forward closed the game. Full screen hands those keys to the page. Elsewhere Ctrl does not crouch; C always does
const IS_MAC=/mac/i.test(navigator.platform||'');
const ctrlSafe=()=>IS_MAC||!!document.fullscreenElement||matchMedia('(display-mode: fullscreen)').matches;
function goFull(){if(!S.full||document.fullscreenElement||!document.fullscreenEnabled)return;try{document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{})}catch(e){}}
if(IS_TOUCH||!document.fullscreenEnabled)$('fsl').style.display='none';
if(!IS_TOUCH)addEventListener('beforeunload',e=>{if(locked){e.preventDefault();e.returnValue=''}}); // closing in mid-game asks first
let ctrlT=-1e9,lockTry=false;
// Mouse first, full screen once it is caught: one click is good for both only in that order. Right after Esc the browser refuses
// the mouse for about a second, so a refusal is tried once more before the player is told
function lock(){initAudio();const ask=o=>{try{return Promise.resolve(canvas.requestPointerLock(o))}catch(e){return Promise.reject(e)}};
  lockTry=true;ask({unadjustedMovement:true}).catch(()=>ask()).catch(()=>new Promise(r=>setTimeout(r,1300)).then(()=>locked||ask())).then(()=>{lockTry=false},()=>{lockTry=false;lockFail()})}
function lockFail(){$('warn').textContent='The browser blocked mouse capture here. Open the page on its own tab and try again.'}
$('go').addEventListener('click',()=>IS_TOUCH?touchStart():lock());
$('cpt').addEventListener('click',()=>{if(!A.on||A.mode!=='mission')return;A.state==='fight'?MS.goCp(MS.cp):MS.retry();lock()});
$('mode').addEventListener('click',()=>{A.on?arenaLeave():arenaEnter();IS_TOUCH?touchStart():lock()});

canvas.addEventListener('click',()=>{if(!locked&&!IS_TOUCH)lock()});
document.addEventListener('pointerlockerror',()=>{if(!lockTry)lockFail()});
let afterLock=null;
// straight to the briefing of the mission after this one
function goNext(){const n=nextMission();if(!n)return;if(IS_TOUCH||!document.pointerLockElement){toMenu();MS.brief(n)}else{afterLock=n;document.exitPointerLock()}}
// what the pause screen says in the middle of a mission
function pauseText(){const m=!locked&&!IS_TOUCH&&A.on&&A.mode==='mission',L=document.querySelector('.lede');L.dataset.t=L.dataset.t||L.textContent;L.textContent=m?`${MS.def.title}, ${MS.S.name.toLowerCase()}. ${A.state==='fight'?'Now: '+$('objt').textContent+'.':''}`:L.dataset.t;$('cpt').style.display=m?'':'none';if(m)$('cpt').textContent=A.state==='won'?'Play again':'Restart from checkpoint'}
function setLocked(l){locked=l;$('menu').style.display=locked?'none':'grid';document.body.classList.toggle('paused',!locked);$('go').textContent=locked?'':(A.on||R.active||R.count>0?'Resume':'Enter the range');if(!locked)showDiff();$('mode').textContent=A.on?'Back to the range':'Combat test';$('mlist').style.display=A.on?'none':'';pauseText();if(!locked){VOICE.hush();for(const k in K)K[k]=false;mouseDown=false;adsWant=false;J.on=false;J.x=J.y=0;TS.crouch=false;TS.jumpId=null;touchUI();menuUI()}}
document.addEventListener('pointerlockchange',()=>{if(!IS_TOUCH){setLocked(document.pointerLockElement===canvas);if(!locked&&afterLock){const n=afterLock;afterLock=null;if(A.on)arenaLeave();setLocked(false);MS.brief(n)}if(locked){$('warn').textContent='';goFull()}}});
document.addEventListener('mousemove',e=>{if(!locked)return;const m=S.sens*.022*DEG*Math.tan(cam.fov*DEG/2)/Math.tan(HIP_FOV*DEG/2);const[mx,my]=TILT.aim(e.movementX,e.movementY);P.yaw-=mx*m;P.pitch=Math.max(-89*DEG,Math.min(89*DEG,P.pitch-my*m));vmSway.x+=e.movementX*m;vmSway.y+=e.movementY*m});
document.addEventListener('mousedown',e=>{if(!locked)return;if(SCN.hold){if(e.button===0)SCN.click();return}if(e.button===0){mouseDown=true;shotThisPress=false}if(e.button===2){adsWant=S.adsToggle?!adsWant:true;if(cur.ads)sfx.aim()}});
document.addEventListener('mouseup',e=>{if(e.button===0)mouseDown=false;if(e.button===2&&!S.adsToggle)adsWant=false});
document.addEventListener('contextmenu',e=>{if(locked)e.preventDefault()});
document.addEventListener('wheel',e=>{if(locked&&!SCN.wheel(e.deltaY))nextGun(e.deltaY<0?-1:1)},{passive:true});
addEventListener('keydown',e=>{if(!locked)return;if(e.code!=='Escape')e.preventDefault();if(e.code!=='Escape'&&SCN.key(e))return;if(e.repeat&&e.code==='Space')return;if(e.key==='Control'&&!ctrlSafe()){if(clock-ctrlT>6){ctrlT=clock;msg('Crouch with C. In a window, Ctrl + W closes the tab',3)}return}K[e.code]=true;
  if(e.code==='KeyE'&&!e.repeat)MS.tap=true;
  if(e.code==='Space')jumpQ=true;
  if(e.code==='KeyR')startReload();
  if(e.code==='KeyF'&&!e.repeat)toggleSil();if(e.code==='KeyT'&&!e.repeat)FL.toggle();
  if(e.code==='KeyG'&&!e.repeat)throwNade();
  if(e.code==='Digit1')switchTo(WEP.rifle);
  if(e.code==='Digit2')switchTo(WEP.pistol);
  if(e.code==='Digit3')switchTo(WEP.sniper);
  if(e.code==='Digit4')switchTo(WEP.shotgun);
  if(e.code==='Digit5')switchTo(WEP.dart);
  if(e.code==='KeyQ')switchTo(prev);
  if(e.code==='KeyN'&&!e.repeat&&A.on&&A.mode==='mission'&&A.state==='won')goNext();
  if(e.code==='KeyE'&&!e.repeat)restartRound()});
function restartRound(force){if(A.on&&A.mode==='mission'){if(A.state!=='fight'&&(force||clock-MS.endT>(A.state==='won'?1:.35)))MS.retry();return}if(A.on){if(force||A.state!=='fight')arenaStart();return}if(inHall()){courseReset();return}if(R.active||R.count>0){R.active=false;R.count=0;for(const t of targets)resetTarget(t);msg('')}startRound();touchUI()}
addEventListener('keyup',e=>{K[e.code]=false});
addEventListener('blur',()=>{for(const k in K)K[k]=false;mouseDown=false});

