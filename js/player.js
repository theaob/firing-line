// Firing Line: audio, movement, shooting, range rounds, HUD and input.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- audio ---------- */
let AC=null,master=null,noiseB=null,muffle=null;
function initAudio(){if(AC){AC.resume?.();return}try{AC=new(W.AudioContext||W.webkitAudioContext)();master=AC.createGain();master.gain.value=.45;muffle=AC.createBiquadFilter();muffle.type='lowpass';muffle.frequency.value=19000;muffle.Q.value=.4;master.connect(muffle).connect(AC.destination);
 noiseB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){AC=null}}
let sfxOut=null; // set while a positional sound is being built
function nz(t,dur,type,f,q,g0,dec){const s=AC.createBufferSource();s.buffer=noiseB;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=AC.createGain();g.gain.setValueAtTime(g0,t);g.gain.exponentialRampToValueAtTime(.0001,t+dec);s.connect(fl).connect(g).connect(sfxOut||master);s.start(t,Math.random()*.5,dur)}
function osc(t,type,f1,f2,g0,dec){const o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(f1,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dec);const g=AC.createGain();g.gain.setValueAtTime(g0,t);g.gain.exponentialRampToValueAtTime(.0001,t+dec);o.connect(g).connect(sfxOut||master);o.start(t);o.stop(t+dec+.02)}
const sfx={
 shot(k,sil){if(!AC)return;const t=AC.currentTime;if(sil){nz(t,.09,'bandpass',k==='rifle'?1500:1900,.7,.42,.07);nz(t,.12,'lowpass',620,1,.4,.09);this.click(t+.03,k==='rifle'?1300:1700)}else if(k==='rifle'){nz(t,.25,'lowpass',3800,.7,1,.16);osc(t,'sine',140,38,.9,.12);nz(t,.7,'bandpass',700,.8,.22,.6)}else if(k==='sniper'){nz(t,.34,'lowpass',3000,.7,1.25,.22);osc(t,'sine',120,28,1.1,.2);nz(t+.03,1.4,'bandpass',520,.7,.42,1.25);nz(t+.16,1.1,'bandpass',900,.8,.12,.9)}else{nz(t,.2,'lowpass',5200,.7,.8,.1);osc(t,'triangle',260,70,.5,.08);nz(t,.5,'bandpass',1200,.9,.15,.4)}},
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
  const targetH=crouchKey?1.3:1.8;
  if(targetH>P.h){const nh=Math.min(1.8,P.h+dt*6),q=P.pos.clone();if(!P.ground)q.y-=nh-P.h;if(!blocked(q,nh)){P.pos.y=q.y;P.h=nh}}
  else if(targetH<P.h){const nh=Math.max(targetH,P.h-dt*6);if(!P.ground){const q=P.pos.clone();q.y+=P.h-nh;if(!blocked(q,nh))P.pos.y=q.y}P.h=nh}
  const crouched=P.h<1.6;
  let ws=wl>0?cur.speed*(crouched&&P.ground?DUCK:walk?.52:1)*(1-.3*ads):0;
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
  P.pos.x+=P.vel.x*dt;for(const b of colliders)if(hits(P.pos,P.h,b)&&!stepUp(b,P.ground)){P.pos.x=P.vel.x>0?b.min.x-RAD-1e-4:b.max.x+RAD+1e-4;P.vel.x=0}
  P.pos.z+=P.vel.z*dt;for(const b of colliders)if(hits(P.pos,P.h,b)&&!stepUp(b,P.ground)){P.pos.z=P.vel.z>0?b.min.z-RAD-1e-4:b.max.z+RAD+1e-4;P.vel.z=0}
  const hs=Math.hypot(P.vel.x,P.vel.z);
  if(P.ground&&hs>cur.speed*.55){P.step-=dt*hs;if(P.step<=0){P.step=2.4;sfx.step()}}
  P.bob+=dt*hs*1.7*(P.ground?1:0);
}

/* ---------- shooting ---------- */
const ray=new THREE.Raycaster();
function spreadNow(w){const hs=Math.hypot(P.vel.x,P.vel.z);const mf=Math.min(1,Math.max(0,(hs-w.speed*(P.h<1.6?DUCK+.01:.34))/(w.speed*.6)));
  const a=w===cur&&w.ads?ads:0;
  return w.base*(P.h<1.6?.6:1)*(1-(w.scope?.995:.65)*a)+mf*w.move*(1-.3*a)+(P.ground?0:w.air)+w.recoil*w.rs*(1-.35*a)}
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
  // glass breaks and the round carries on
  let h=ray.intersectObjects(list,false)[0];for(let i=0;i<4&&h&&h.object.userData.kind==='glass';i++){MS.L.glass.hit(h.instanceId);h.object.updateMatrixWorld();h=ray.intersectObjects(list,false)[0]}
  const muzzle=new V3(.14*(1-ads),-.12+.07*ads,-.6).applyMatrix4(cam.matrixWorld);
  const end=h?h.point:eye.clone().addScaledVector(dir,120);
  tracer(muzzle,end);
  w.flash.visible=!w.sil;w.flash.rotation.z=Math.random()*6;w.flash.scale.setScalar(rnd(.85,1.15));{const k=Math.random()*3|0;w.flash.userData.front.map=T.flash[k];w.flash.userData.side.map=T.jet[k]}muzzleSmoke(w);if(!w.BT)ejectBrass(w);else if(w.ammo>0)startBolt(w);flashT=.035;kick=w.sil?.75:1;slideKick=1;
  flashLight.position.copy(muzzle);flashLight.intensity=w.sil?0:5*FLASH_K;flashOwn=1;
  sfx.shot(w.snd,w.sil);hudAmmo();
  if(!h)return;
  if(w.sil&&A.on)whiz(h.point);
  const n=h.face?h.face.normal.clone().transformDirection(h.object.matrixWorld):dir.clone().negate();
  const k=h.object.userData.kind;
  if(k==='target'){const t=h.object.userData.t;hitTarget(t,h.object.userData.zone,h.distance);
    if(t.holes.length<16){const hm=new THREE.Mesh(holeGeo,paperMat);hm.scale.setScalar(.05);hm.rotation.z=Math.random()*6;h.object.add(hm);const lp=h.object.worldToLocal(h.point.clone());hm.position.set(lp.x,lp.y,lp.z<0?-.0095:.0095);if(lp.z<0)hm.rotation.y=Math.PI;t.holes.push(hm)}
    impact('paper',h.point,n)}
  else if(k==='enemy'){impact('cloth',h.point,n);hurtFoe(h.object.userData.e,h.object.userData.zone,dir,h.distance)}
  else if(k==='cam'){impact('steel',h.point,n);breakCam(h.object.userData.cam,h.point)}
  else if(k==='friend'){impact('cloth',h.point,n);MS.friendHit()}
  else if(k==='steel'){const g=h.object.userData.gong;g.v+=2.5+Math.random();sfx.ding(h.distance,g.r);impact('steel',h.point,n);{const hm=new THREE.Mesh(holeGeo,steelMat);hm.scale.setScalar(.1);h.object.add(hm);hm.position.copy(h.object.worldToLocal(h.point.clone().addScaledVector(n,.004)));hm.quaternion.setFromUnitVectors(new V3(0,0,1),h.face.normal);g.marks=g.marks||[];g.marks.push(hm);if(g.marks.length>10)h.object.remove(g.marks.shift())}flashHit(false)}
  else if(k==='start'){impact('start',h.point,n);startRound()}
  else{addDecal(h.point,n,k==='wood'?.13:.12,k);impact(k,h.point,n)}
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
  const e=$('res');e.innerHTML=`<h2>${nb?'New best: ':'Round over: '}${R.score.toLocaleString()}</h2><div class="g"><div><b>${R.hits}</b><span>targets hit</span></div><div><b>${acc}%</b><span>accuracy</span></div><div><b>${hsr}%</b><span>headshots</span></div><div><b>${rt||'–'}<small style="font-size:16px">${rt?' ms':''}</small></b><span>avg reaction</span></div></div><p>${R.missed} target${R.missed===1?'':'s'} got away · best ${S.best.toLocaleString()}. Shoot the green board or press E to go again.</p>`;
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
function hudAmmo(){$('mag').textContent=cur.ammo;$('rsv').textContent=' / '+cur.reserve;$('wname').textContent=cur.rl>0?'Reloading…':cur.name+(cur.sil?' · silenced':'');$('tSil').classList.toggle('fit',!!cur.sil);$('ammo').className=cur.ammo<=Math.ceil(cur.mag*.2)?'low':''}
function hudTop(){$('score').textContent=R.score.toLocaleString();$('combo').textContent='x'+(1+Math.min(Math.max(R.combo-1,0),10)*.1).toFixed(1);hudTime()}
function hudTime(){$('time').firstChild.textContent=R.active||R.count>0?Math.ceil(R.time):'--'}
const xs=[$('xt'),$('xb'),$('xl'),$('xr')];
function hudCross(){const sp=spreadNow(cur)+(drawT>0?.01:0);const f=innerHeight/2/Math.tan(cam.fov*DEG/2);const gap=Math.min(90,3+sp*f*.9);
  xs[0].style.top=(-gap-7)+'px';xs[1].style.top=gap+'px';xs[2].style.left=(-gap-7)+'px';xs[3].style.left=gap+'px'}

/* ---------- input ---------- */
function lock(){initAudio();try{const p=canvas.requestPointerLock({unadjustedMovement:true});if(p&&p.catch)p.catch(()=>{try{const q=canvas.requestPointerLock();q&&q.catch&&q.catch(()=>lockFail())}catch(e){lockFail()}})}catch(e){try{canvas.requestPointerLock()}catch(e2){lockFail()}}}
function lockFail(){$('warn').textContent='The browser blocked mouse capture here. Open the page on its own tab and try again.'}
$('go').addEventListener('click',()=>IS_TOUCH?touchStart():lock());
$('mode').addEventListener('click',()=>{A.on?arenaLeave():arenaEnter();IS_TOUCH?touchStart():lock()});
$('story0').addEventListener('click',()=>MS.brief(QUAL));$('story').addEventListener('click',()=>MS.brief(FERRY));$('story2').addEventListener('click',()=>MS.brief(GLASSH));$('story3').addEventListener('click',()=>MS.brief(TIDE));
canvas.addEventListener('click',()=>{if(!locked&&!IS_TOUCH)lock()});
document.addEventListener('pointerlockerror',lockFail);
function setLocked(l){locked=l;$('menu').style.display=locked?'none':'grid';document.body.classList.toggle('paused',!locked);$('go').textContent=locked?'':(A.on||R.active||R.count>0?'Resume':'Enter the range');if(!locked)showDiff();$('mode').textContent=A.on?'Back to the range':'Combat test';$('story0').style.display=$('story').style.display=$('story2').style.display=$('story3').style.display=A.on?'none':'';if(!locked){for(const k in K)K[k]=false;mouseDown=false;adsWant=false;J.on=false;J.x=J.y=0;TS.crouch=false;TS.jumpId=null;touchUI()}}
document.addEventListener('pointerlockchange',()=>{if(!IS_TOUCH)setLocked(document.pointerLockElement===canvas)});
/* ---- touch controls ---- */
const J={on:false,x:0,y:0,id:null,ox:0,oy:0},TS={crouch:false,jumpId:null,look:new Map()};
const stick=$('stick'),stickKnob=stick.firstElementChild;
function touchUI(){$('tAds').classList.toggle('on',adsWant&&!!cur.ads);$('tCrouch').classList.toggle('on',TS.crouch);$('tRound').textContent=A.on&&A.mode==='mission'?'RETRY':A.on?'RESTART':inHall()?'RESET':R.active||R.count>0?'RESTART':'START';$('stickHint').style.display=J.on?'none':'grid'}
function lookBy(dx,dy){const m=S.sens*.12*DEG*Math.tan(cam.fov*DEG/2)/Math.tan(HIP_FOV*DEG/2);P.yaw-=dx*m;P.pitch=Math.max(-89*DEG,Math.min(89*DEG,P.pitch-dy*m));vmSway.x+=dx*m*.5;vmSway.y+=dy*m*.5}
function touchStart(){initAudio();setLocked(true);touchUI();try{const f=document.documentElement.requestFullscreen?.({navigationUI:'hide'});f&&f.catch&&f.catch(()=>{})}catch(e){}try{screen.orientation?.lock?.('landscape').catch(()=>{})}catch(e){}}
if(IS_TOUCH){document.body.classList.add('touch');
  $('touch').addEventListener('contextmenu',e=>e.preventDefault());
  $('touch').addEventListener('pointerdown',e=>{e.preventDefault();if(!locked)return;const b=e.target.closest('.tb'),a=b&&b.dataset.a;
    try{e.target.setPointerCapture(e.pointerId)}catch(_){}
    if(a==='fire'){mouseDown=true;shotThisPress=false;TS.look.set(e.pointerId,{x:e.clientX,y:e.clientY,fire:true});b.classList.add('on');return}
    if(a){b.classList.add('on');setTimeout(()=>b.classList.remove('on'),120);
      if(a==='ads'){adsWant=!adsWant;sfx.aim()}
      if(a==='jump'){jumpQ=true;TS.jumpId=e.pointerId}
      if(a==='crouch')TS.crouch=!TS.crouch;
      if(a==='reload')startReload();
      if(a==='sil')toggleSil();
      if(a==='nade')throwNade();
      if(a==='swap')nextGun();
      if(a==='pause')setLocked(false);
      if(a==='use'){K.KeyE=true;TS.useId=e.pointerId}
      if(a==='round')restartRound(true);
      setTimeout(touchUI,130);return}
    if(e.clientX<innerWidth*.42&&J.id===null){J.id=e.pointerId;J.on=true;J.ox=e.clientX;J.oy=e.clientY;J.x=J.y=0;stick.style.display='block';stick.style.left=J.ox+'px';stick.style.top=J.oy+'px';stickKnob.style.transform='';touchUI();return}
    TS.look.set(e.pointerId,{x:e.clientX,y:e.clientY})});
  $('touch').addEventListener('pointermove',e=>{if(!locked)return;
    if(e.pointerId===J.id){let dx=e.clientX-J.ox,dy=e.clientY-J.oy;const d=Math.hypot(dx,dy),R0=55;if(d>R0){dx*=R0/d;dy*=R0/d}J.x=dx/R0;J.y=dy/R0;stickKnob.style.transform=`translate(${dx}px,${dy}px)`;return}
    const l=TS.look.get(e.pointerId);if(l){lookBy(e.clientX-l.x,e.clientY-l.y);l.x=e.clientX;l.y=e.clientY}});
  const end=e=>{if(e.pointerId===TS.jumpId)TS.jumpId=null;if(e.pointerId===TS.useId){TS.useId=null;K.KeyE=false}if(e.pointerId===J.id){J.id=null;J.on=false;J.x=J.y=0;stick.style.display='none';touchUI()}
    const l=TS.look.get(e.pointerId);if(l){TS.look.delete(e.pointerId);if(l.fire){mouseDown=[...TS.look.values()].some(v=>v.fire);if(!mouseDown)document.querySelectorAll('[data-a=fire]').forEach(x=>x.classList.remove('on'))}}};
  for(const ev of['pointerup','pointercancel','lostpointercapture'])$('touch').addEventListener(ev,end);
  document.querySelector('.lede').textContent='New here? Start with Qualification. Then three night missions: a hijacked ferry, an embassy siege, and a quiet job on Pier 9. Or practise on the range: shoot the green board or tap START for a 60 second round. The door behind the booth leads to a timed movement course.';
  document.querySelector('.note').firstChild.textContent='Look speed for dragging on the screen. ';$('sensl').textContent='Look sensitivity';
  $('adst').parentElement.style.display='none';
}
document.addEventListener('mousemove',e=>{if(!locked)return;const m=S.sens*.022*DEG*Math.tan(cam.fov*DEG/2)/Math.tan(HIP_FOV*DEG/2);P.yaw-=e.movementX*m;P.pitch=Math.max(-89*DEG,Math.min(89*DEG,P.pitch-e.movementY*m));vmSway.x+=e.movementX*m;vmSway.y+=e.movementY*m});
document.addEventListener('mousedown',e=>{if(!locked)return;if(e.button===0){mouseDown=true;shotThisPress=false}if(e.button===2){adsWant=S.adsToggle?!adsWant:true;if(cur.ads)sfx.aim()}});
document.addEventListener('mouseup',e=>{if(e.button===0)mouseDown=false;if(e.button===2&&!S.adsToggle)adsWant=false});
document.addEventListener('contextmenu',e=>{if(locked)e.preventDefault()});
document.addEventListener('wheel',e=>{if(locked)nextGun(e.deltaY<0?-1:1)},{passive:true});
addEventListener('keydown',e=>{if(!locked)return;if(e.code!=='Escape')e.preventDefault();if(e.repeat&&e.code==='Space')return;K[e.code]=true;
  if(e.code==='Space')jumpQ=true;
  if(e.code==='KeyR')startReload();
  if(e.code==='KeyF'&&!e.repeat)toggleSil();
  if(e.code==='KeyG'&&!e.repeat)throwNade();
  if(e.code==='Digit1')switchTo(WEP.rifle);
  if(e.code==='Digit2')switchTo(WEP.pistol);
  if(e.code==='Digit3')switchTo(WEP.sniper);
  if(e.code==='KeyQ')switchTo(prev);
  if(e.code==='KeyE'&&!e.repeat)restartRound()});
function restartRound(force){if(A.on&&A.mode==='mission'){if(A.state!=='fight')MS.retry();return}if(A.on){if(force||A.state!=='fight')arenaStart();return}if(inHall()){courseReset();return}if(R.active||R.count>0){R.active=false;R.count=0;for(const t of targets)resetTarget(t);msg('')}startRound();touchUI()}
addEventListener('keyup',e=>{K[e.code]=false});
addEventListener('blur',()=>{for(const k in K)K[k]=false;mouseDown=false});

