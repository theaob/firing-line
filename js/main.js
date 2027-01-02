// Firing Line: the frame loop and start-up.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- loop ---------- */
// a gun loaded shell by shell runs the same short track again and again, so its moves are eased from one to the next
const softS={g:null,l:null};
function softTrack(k,v,dt){if(!cur.soft||cur.cyc>0){softS[k]=v.slice();return v}const s=softS[k]||v.slice(),f=Math.min(1,dt*17);softS[k]=s;for(let i=0;i<v.length;i++)s[i]+=((v[i]||0)-(s[i]||0))*f;return s}
let busyK=0; // hands on a charge: the gun is down
const vmSway=new THREE.Vector2(),vmS=new THREE.Vector2();
let lastT=performance.now();
function update(dt){
  const rd=dt;dt*=SCN.rate;clock+=dt;
  if(locked){if(A.on)updateArena(dt);if(A.on){SCN.step(dt,rd);stepActors(dt)}VOICE.step(rd);if(!A.on||A.state!=='dead'){if(!(A.on&&SWIM.step(dt)))movePlayer(dt)}else P.h=Math.max(.45,P.h-dt*2.6);
    if(mouseDown&&cur.shells&&cur.rl>0&&cur.ammo>0&&!shotThisPress){cur.rl=0;hudAmmo()} // a shot stops the loading
    if(mouseDown&&!MS.busy&&!(A.on&&A.state==='dead')&&(cur.auto||!shotThisPress)){if(cur.cool<=0&&!(cur.rl>0)&&!(cur.silT>0)&&!(cur.cyc>0)&&!(throwT>0)&&!(drawT>0)){shotThisPress=true;fire()}}
    updateRound(dt)}
  for(const w of Object.values(WEP)){w.cool=Math.max(0,w.cool-dt);
    if(clock-w.last>w.rate*1.2)w.recoil=Math.max(0,w.recoil-dt*w.recover)}
  if(cur.rl>0){cur.rl-=dt;rlEvents(cur,Math.min(1,1-Math.max(0,cur.rl)/cur.reload));if(cur.rl<=0){cur.rl=0;const take=Math.min(cur.shells?1:99,cur.mag-cur.ammo,cur.reserve);cur.ammo+=take;cur.reserve-=take;if(!R.active&&!(A.on&&A.mode==='mission'&&cur!==WEP.pistol)&&cur.reserve<cur.res)cur.reserve=cur.res;if(cur.shells&&cur.ammo<cur.mag&&cur.reserve>0&&!mouseDown){const e=cur.rlEmpty;cur.rlEmpty=false;cur.rlEv={};cur.reload=cur.rl=cur.RL.tac.dur;cur.rlPump=cur.rlPump||e}else if(cur.BT&&(cur.shells?cur.rlPump||cur.rlFrom===0:cur.rlEmpty)){cur.cycQuiet=true;cur.rlPump=false;startBolt(cur)}hudAmmo()}}
  stepSil(cur,dt);stepBolt(cur,dt);if(locked){stepThrow(dt);updateNades(dt)}
  if(drawT>0)drawT=Math.max(0,drawT-dt);
  updateTargets(dt);updateCourse(dt);updateDrops(dt);MS.ambience();
  // particles & effects
  updateFx(worldFx,dt);updateFx(gunFx,dt);
  for(const tr of tracers){if(tr.t>0){tr.t-=dt;tr.l.material.opacity=Math.max(0,tr.t/.05)*.7}tr.l.visible=tr.t>0}
  for(const q of pools)for(const m of q.meshes)m.visible=m.count>0;for(const k in decalKinds)decalKinds[k].m.visible=decalKinds[k].m.count>0;
  if(flashT>0){flashT-=dt;if(flashT<=0){for(const w of Object.values(WEP))w.flash.visible=false}}
  flashLight.intensity*=Math.pow(.0005,dt);vmFlash.intensity=flashLight.intensity*.28*flashOwn;
  if(hmT>0){hmT-=dt;$('hm').style.opacity=Math.min(1,hmT/.08)}
  if(msgT>0){msgT-=dt;if(msgT<=0)msg('')}
  const aT=adsWant&&canAds()?1:0;ads+=Math.sign(aT-ads)*Math.min(Math.abs(aT-ads),dt*6);
  const ae=ads*ads*(3-2*ads);
  const fov=HIP_FOV+((cur.adsFov||HIP_FOV)-HIP_FOV)*ae-SCN.zm*(CALM?0:1);if(Math.abs(cam.fov-fov)>.01){cam.fov=fov;cam.updateProjectionMatrix()}
  // camera with view punch (CS-like: view shows half the recoil)
  const p=patAt(cur,cur.recoil);
  P.punch.x+=((p[0]*.5)-P.punch.x)*Math.min(1,dt*20);P.punch.y+=((p[1]*.5)-P.punch.y)*Math.min(1,dt*20);
  P.eye*=Math.pow(.00001,dt);cam.position.set(P.pos.x,P.pos.y+P.h-.14+P.eye,P.pos.z);
  cam.rotation.set(P.pitch+P.punch.y+A.flinch+swayV.y,P.yaw+P.punch.x-swayV.x,A.on&&A.state==='dead'?Math.min(.5,(1.8-P.h)*.4):0);
  if(A.on&&A.mode==='mission'){MS.rock();TILT.view()}SWIM.view(dt);FL.step(dt);WADE.step(dt);SCN.view(dt);
  cam.updateMatrixWorld();
  // viewmodel
  stepScope(dt);for(const w of Object.values(WEP))w.model.visible=cur===w&&!scoped()&&!CCTV.on&&!SCN.bare;
  vmSway.x=.07*Math.tanh(vmSway.x/.07);vmSway.y=.05*Math.tanh(vmSway.y/.05);
  vmS.x+=(vmSway.x-vmS.x)*Math.min(1,dt*14);vmS.y+=(vmSway.y-vmS.y)*Math.min(1,dt*14);vmSway.multiplyScalar(Math.pow(.0001,dt));
  const hs=Math.hypot(P.vel.x,P.vel.z)/cur.speed;kick*=Math.pow(.00002,dt);
  busyK+=((MS.busy?1:0)-busyK)*Math.min(1,dt*9);const draw=Math.max(drawT>0?drawT/cur.draw:0,busyK*(handsFree()?1.9:.8)),sq=cur.silT>0?1-cur.silT/SIL_T:0,plan=cur.rl>0?cur.RL[cur.rlEmpty?'empty':'tac']:cur.silT>0?cur.SL:throwT>0?cur.TH:cur.cyc>0?cur.BT:null,ph=!plan?0:cur.rl>0?1-cur.rl/cur.reload:plan===cur.TH?1-throwT/THROW_T:plan===cur.BT?1-cur.cyc/cycT(cur):cur.sil?1-sq:sq,G=softTrack('g',plan?track(plan.gun,ph):Z6,dt);
  const hipK=1-ae*.85,base=cur.ads?cur.pos.clone().lerp(cur.ads,ae):cur.pos;
  vmRoot.position.set(base.x+(Math.sin(P.bob)*.012*hs+vmS.x*.25)*hipK,base.y+(-Math.abs(Math.cos(P.bob))*.01*hs-vmS.y*.15+(P.ground?0:.015)-(P.h<1.6?.01:0))*hipK-draw*.25+G[4],base.z+kick*cur.kick*(1-ae*.5)+G[5]);vmRoot.position.x+=G[3];if(lungeT>0){const q=Math.sin(Math.PI*Math.pow(1-lungeT/LUNGE,.6));vmRoot.position.z-=q*.2;vmRoot.position.x-=q*.07;vmRoot.position.y+=q*.05}
  const ho=1-ae;vmRoot.rotation.set(kick*.06*(1-ae*.6)+G[0]+draw*-.6+cur.rot[0]*ho,vmS.x*.6*hipK+cur.rot[1]*ho+G[1],G[2]+Math.sin(P.bob)*.01*hs*hipK+cur.rot[2]*ho);
  slideKick*=Math.pow(.000001,dt);if(cur.slide)cur.slide.position.z=slideKick*.022+(cur.ammo===0&&!(plan&&cur.rlEmpty&&ph>=plan.ev.bolt)?.022:0);
  {const L=softTrack('l',plan?track(plan.left,ph):Z4,dt);cur.left.position.set(L[0],L[1],L[2]);cur.left.rotation.x=L[3];
   if(cur.SL){const s=cur.silM,F=cur.SL.F,fit=plan===cur.SL;s.visible=fit?ph>.36:cur.sil;const on=fit?Math.min(1,Math.max(0,(ph-.6)/.22)):1;s.position.set(0,0,0);if(fit&&ph<.6)s.position.set(L[0]-F[0],L[1]-F[1],L[2]-F[2]);
    const a=(1-on)*-8,v=s.userData.v;s.rotation.z=a;if(a){s.position.x+=Math.sin(a)*v;s.position.y+=v-Math.cos(a)*v}}
   cur.nadeM.visible=plan===cur.TH&&ph>.18&&!thrown;
   if(cur.right){const r=plan&&plan.right?track(plan.right,ph):R0,q=plan&&plan.bolt?track(plan.bolt,ph):Z4;cur.right.position.set(r[0],r[1],r[2]);cur.right.rotation.set(r[3],0,r[4]);cur.bolt.rotation.z=q[0];cur.bolt.position.z=q[1]}
   const mg=plan?track(plan.mag,ph):[0,1];cur.magM.position.copy(cur.magAxis).multiplyScalar(mg[0]);cur.magM.visible=mg[1]>.5}
  updateLight(dt);
  $('xh').style.opacity=Math.max(0,1-ae*2)*(handsFree()?1-busyK:1);
  vmFlash.position.set(base.x,base.y,base.z-.6);
  // hud
  hudCross();$('spdv').textContent=Math.round(Math.hypot(P.vel.x,P.vel.z)/.0254);
}
function frame(now){if(!locked&&now-lastT<30){requestAnimationFrame(frame);return} // menus are drawn at half pace
  gfxWatch(now-lastT);const dt=Math.min(.033,(now-lastT)/1000);lastT=now;update(dt);draw();requestAnimationFrame(frame)}
function start(d){if(d&&DIFF[d.diff]){S.diff=d.diff;DF=DIFF[S.diff]}if(d&&+d.sens)S.sens=+d.sens;if(d&&'adsToggle'in d)S.adsToggle=!!d.adsToggle;if(d&&'full'in d)S.full=!!d.full;if(d&&'voice'in d)S.voice=!!d.voice;if(d&&+d.best>S.best)S.best=+d.best;if(d&&+d.bestCourse&&(!S.bestCourse||+d.bestCourse<S.bestCourse))S.bestCourse=+d.bestCourse;if(d)for(const k of MKEYS)if(d[k]&&typeof d[k]==='object'&&!Object.keys(S[k]).length)S[k]=d[k];if(d&&d.touch&&typeof d.touch==='object')Object.assign(S.touch,d.touch);if(d&&d.gfx&&typeof d.gfx==='object')S.gfx=d.gfx;if(d&&d.story&&d.story.at&&!S.story.at)S.story=d.story;gfxApply();showSens();hudAmmo();hudTop();if(IS_TOUCH){touchSettings();layoutPads();menuUI()}requestAnimationFrame(frame)}
W.claude?.hot?.ready?W.claude.hot.ready(start):start(W.claude?.hot?.data??{});
W.__fl={A,MS,mkZone,K,S,update,moveP:movePlayer,get colliders(){return colliders},kill:hurtFoe,step:dt=>updateArena(dt),foes,arenaEnter,arenaStart,arenaLeave,losClear,navPath,P,R,C,CT,startRound,targets,cam,scene,vmScene,vmCam,vmRoot,rifleM,pistolM,renderer,WEP,pools,cur:()=>cur};
// Android shell: Back pauses a running game (returns true) or lets the app close (false)
W.flBack=()=>{if(TS.arr){arrange(false);return true}if(inBrief()){$('bback').click();return true}if(inDebug()){STORY.debug(false);return true}if(locked){if(document.pointerLockElement)document.exitPointerLock();setLocked(false);return true}return false};
