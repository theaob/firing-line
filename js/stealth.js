// Firing Line: stealth. Who is noticing you, guards who come and look, cameras, alarm panels and takedowns.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
// Missions with `sneak:true` use all of it; the noticing arcs and takedowns work everywhere.
const sneaking=()=>A.on&&A.mode==='mission'&&!!(MS.def.sneak||MS.def.dark);
Object.assign(sfx,{huh(){const t=AC.currentTime;osc(t,'triangle',300,410,.16,.12);osc(t+.13,'triangle',430,380,.12,.13)},
 siren(){if(!AC)return;const t=AC.currentTime;osc(t,'sawtooth',420,760,.1,.75);osc(t+.75,'sawtooth',760,420,.1,.75)},
 snip(){if(!AC)return;const t=AC.currentTime;this.click(t,2300);nz(t+.05,.25,'highpass',3800,1,.3,.2)},
 thump(){if(!AC)return;const t=AC.currentTime;nz(t,.12,'lowpass',500,1,.8,.1);osc(t,'sine',130,55,.6,.12);nz(t+.05,.2,'bandpass',1200,1,.12,.15)}});
/* ---------- light: how well you can be seen where you stand ---------- */
let lit=1;const _lit=new THREE.Color();
function stepLit(dt){lampAt(P.pos.x,P.pos.y+.5,P.pos.z,_lit);const l=_lit.r*.35+_lit.g*.45+_lit.b*.2;lit+=(Math.max(sstep(.05,.42,l),FL.lit())-lit)*Math.min(1,dt*6)}
// weather that hides you: 1 in still air, less while a storm blows
const storm=()=>A.mode==='mission'&&MS.def&&MS.def.veil?MS.def.veil():1;
const seenK=()=>(sneaking()?.34+.66*lit:1)*storm();
/* ---------- guards who come and look ---------- */
const askM=new THREE.SpriteMaterial({map:ctex(64,64,g=>{g.font='700 58px "Barlow Condensed",sans-serif';g.textAlign='center';g.lineWidth=9;g.strokeStyle='#1d1a30';g.strokeText('?',32,53);g.fillStyle='#f3efe8';g.fillText('?',32,53)}),depthTest:false});
function curious(e,p){if(e.state!=='patrol'||e.off)return;const fresh=!e.inv;if(fresh){e.home=e.home||e.pos.clone();e.inv={p:p.clone(),t:0,st:'look'};e.path=null;e.bang.material=askM;at(e.pos,()=>sfx.huh())}else{e.inv.p.copy(p);if(e.inv.st==='search')Object.assign(e.inv,{st:'look',t:.6})}}
function investigate(e,dt){const v=e.inv;v.t+=dt;e.bang.visible=v.st==='look'&&v.t<1.2;
  if(v.st==='look'){e.ty=Math.atan2(-(v.p.x-e.pos.x),-(v.p.z-e.pos.z));if(v.t>1.2){v.st='go';v.t=0;goTo(e,v.p)}}
  else if(v.st==='go'){if(v.t>14||walk(e,dt,1.7)){e.path=null;v.st='search';v.t=0;v.y=e.yaw}}
  else{if(v.wake&&v.wake.asleep){e.ty=Math.atan2(-(v.p.x-e.pos.x),-(v.p.z-e.pos.z));e.ct=.9;if(v.t<1.7)return;wakeSleeper(e,v.wake);v.t=0}e.ty=v.y+Math.sin(v.t*1.5)*1.25;if(v.t>4.2){e.inv=null;e.bang.visible=false;if(!e.route)e.route=[e.home];e.ri=e.ri??-1;e.wait=.1}}}
/* ---------- cameras ---------- */
// distance to the first wall at height y, for the light a camera throws on the floor
function wallAt(x,z,dx,dz,y,max){let t=max;for(const b of colliders){if(b.clear||b.min.y>y||b.max.y<y)continue;let u=(b.min.x-x)/(dx||1e-9),v=(b.max.x-x)/(dx||1e-9),a=Math.min(u,v),c=Math.max(u,v);u=(b.min.z-z)/(dz||1e-9);v=(b.max.z-z)/(dz||1e-9);a=Math.max(a,Math.min(u,v));c=Math.min(c,Math.max(u,v));if(a<c&&a>0&&a<t)t=a}return t}
const CAM_N=16;
// a sweeping camera on a bracket: (x,y,z) lens, f floor height, yaw centre, sw half sweep, r reach
function addCam(B,x,y,z,f,yaw,sw,r,o={}){const g=new THREE.Group();g.position.set(B.X(x),y,z);bm(.2,.17,.44,mt(0xdfe3ee),0,0,-.02,g);bm(.24,.04,.52,mt(0x3a4170),0,.11,-.06,g);const lens=new THREE.Mesh(new THREE.CylinderGeometry(.065,.075,.08,14).rotateX(Math.PI/2),mt(0x232438));lens.position.z=-.27;g.add(lens);const led=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),new THREE.MeshBasicMaterial({color:0xff3a2a}));led.position.set(.06,.055,-.25);g.add(led);
  g.traverse(q=>{if(q.isMesh)q.userData.kind='cam'});const parts=g.children.slice();toonify(g);casts(g);B.L.live.add(g);
  const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array((CAM_N+1)*3),3));const ix=[];for(let i=1;i<CAM_N;i++)ix.push(0,i+1,i);wg.setIndex(ix);
  const w=new THREE.Mesh(wg,new THREE.MeshBasicMaterial({color:0xffc23c,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));w.frustumCulled=false;B.L.live.add(w);
  // a bright rim, so the edge of what it sees is plain
  const rim=new THREE.LineLoop(new THREE.BufferGeometry().setAttribute('position',wg.attributes.position),new THREE.LineBasicMaterial({color:0xffc23c,transparent:true,opacity:.75}));rim.frustumCulled=false;w.add(rim);
  const c={x:B.X(x),y,z,f,yaw0:yaw,yaw,sw,r,half:.42,ph:o.ph||0,sus:0,dead:false,g,w,led,parts,stage:o.stage??0,last:o.last??99,n:0};for(const q of parts)q.userData.cam=c;(B.L.cams=B.L.cams||[]).push(c);return c}
function breakCam(c,p){if(c.dead)return;c.dead=true;c.sus=0;c.w.visible=false;c.led.visible=false;c.g.rotation.x=-.9;at(c.g.position,()=>sfx.shatter(),6);for(let i=0;i<9;i++)emit(worldFx,T.chip,p.clone(),new V3(rnd(-1.5,1.5),rnd(-.4,2),rnd(-1.5,1.5)),{s0:rnd(.04,.1),life:rnd(.4,.8),g:9,c:i%2?0xffc23c:0xdfe3ee,spin:rnd(-9,9)});pop('Camera out')}
function updateCams(dt){const L=MS.L;if(!L.cams)return;const live=MS.power&&!(MS.alarm&&MS.alarm.cut);
  for(const c of L.cams){const on=!c.dead&&live&&MS.i>=c.stage&&MS.i<=c.last;c.w.visible=on;c.led.visible=on&&(clock%1.2)<.8;if(!on){c.sus=0;continue}
    if(c.sus<.15)c.yaw=c.yaw0+Math.sin(clock*.55+c.ph)*c.sw;else{const t=Math.atan2(-(P.pos.x-c.x),-(P.pos.z-c.z));c.yaw+=Math.max(-dt*.9,Math.min(dt*.9,angD(t,c.yaw)))}
    c.g.rotation.set(0,0,0);c.g.rotation.order='YXZ';c.g.rotation.y=c.yaw;c.g.rotation.x=-.42;
    const dx=P.pos.x-c.x,dz=P.pos.z-c.z,d=Math.hypot(dx,dz),see=A.state==='fight'&&d<c.r*(.35+.65*storm())&&Math.abs(P.pos.y-c.f)<1.6&&Math.abs(angD(Math.atan2(-dx,-dz),c.yaw))<c.half&&losClear(c.x,c.y,c.z,P.pos.x,P.pos.y+P.h*.7,P.pos.z);
    const was=c.sus;c.sus=Math.max(0,c.sus+(see?dt*DF.see*(d<6?.95:.5):-dt*.5));if(see&&was<.02)at(c.g.position,()=>sfx.click(AC.currentTime,2100),5);if(c.sus>1){c.sus=.6;if(!MS.alarm||!MS.alarm.on)raiseAlarm('A camera has you.')}
    c.w.material.color.setHex(c.sus>.5?0xff3a2a:c.sus>.05?0xff8a3a:0xffc23c);c.w.children[0].material.color.copy(c.w.material.color);
    if((c.n=(c.n+1)%3)===0){const a=c.w.geometry.attributes.position;a.setXYZ(0,c.x,c.f+.03,c.z);for(let i=0;i<CAM_N;i++){const y=c.yaw-c.half+2*c.half*i/(CAM_N-1),ux=-Math.sin(y),uz=-Math.cos(y),t=wallAt(c.x+ux*.3,c.z+uz*.3,ux,uz,c.f+1.1,c.r*(.35+.65*storm()))+.3;a.setXYZ(i+1,c.x+ux*t,c.f+.03,c.z+uz*t)}a.needsUpdate=true}}}
/* ---------- alarm panels ---------- */
// MS.alarm: {x,y,z world position, zone, stand:[x,z], ring()}. Someone who has seen you runs for it; cut the wire and nobody can
function setAlarm(m,x,y,z,zone,stand,ring){m.alarm={x:m.L.ox+x,y,z,zone:m.Z[zone],stand:new V3(m.L.ox+stand[0],y,stand[1]),t:0,cut:false,on:false,run:null,ring};
  m.extra.push({id:'alarm',x:m.L.ox+stand[0]+(x-stand[0])*.5,y,z:stand[1]+(z-stand[1])*.5,hold:1.1,label:'Cut the alarm wire',fn:()=>{m.alarm.cut=true;sfx.snip();pop('Alarm and cameras off',true)}})}
function raiseAlarm(why){const a=MS.alarm;if(a&&(a.on||a.cut))return;if(a)a.on=true;MS.extra=MS.extra.filter(q=>q.id!=='alarm');MS.alarms++;MS.sirenT=9;pop('Alarm raised',true);MS.lines=[];MS.say('wren',(why?why+' ':'')+'The alarm is up, more of them are coming. Find cover.');for(const e of foes)if(e.state==='patrol'&&!e.off){alertAll(e);break}if(a&&a.ring)a.ring()}
function updateAlarm(dt){const m=MS,a=m.alarm;if(m.sirenT>0){const k=Math.floor(m.sirenT/1.5);m.sirenT-=dt;if(Math.floor(m.sirenT/1.5)!==k)sfx.siren()}
  if(!a||a.cut||a.on)return;if(a.run&&a.run.state!=='ring')a.run=null;const up=foes.filter(e=>e.z===a.zone&&!e.off&&!['patrol','dead','blind','rope'].includes(e.state));if(!up.length){a.t=0;return}a.t+=dt;
  if(!a.run&&a.t>2.2){const e=up.filter(e=>e.kind!=='marksman').sort((p,q)=>p.pos.distanceTo(a.stand)-q.pos.distanceTo(a.stand))[0];if(e){claim(e,null);laser(e,false);GN=e.z;setState(e,'ring',16);e.ringT=0;goTo(e,a.stand);a.run=e;if(!m.f.runT){m.f.runT=1;m.say('wren','One of them is running for the alarm panel. Stop them!')}}}}
function ringing(e,dt){const a=MS.alarm;if(!a||a.cut||a.on||e.t<=0){relocate(e);return}if(e.path&&!walk(e,dt,3.7))return;e.ty=Math.atan2(-(a.x-e.pos.x),-(a.z-e.pos.z));e.ringT+=dt;if(e.ringT>1.2){raiseAlarm();relocate(e)}}
/* ---------- takedown: E right behind someone who has not noticed you ---------- */
let lungeT=0;const LUNGE=.42;
function takedowns(){if(lungeT>0||cur.rl>0||throwT>0)return[];const o=[];for(const e of foes){if(e.state!=='patrol'||e.off)continue;const dx=P.pos.x-e.pos.x,dz=P.pos.z-e.pos.z,d=Math.hypot(dx,dz);if(d>1.75||Math.abs(P.pos.y-e.pos.y)>.6||Math.abs(angD(Math.atan2(-dx,-dz),e.yaw))<1.75)continue;o.push({x:e.pos.x,y:e.pos.y,z:e.pos.z,id:'td',hold:0,label:e.K.own?'Put to sleep':'Take down',first:1,fn:()=>takedown(e)})}return o}
function takedown(e){lungeT=LUNGE;sfx.thump();if(e.K.own){sleepFoe(e,new V3(-Math.sin(P.yaw),0,-Math.cos(P.yaw)));MS.quietKills=(MS.quietKills||0)+1;return}e.hp=1;const h=A.hits;hurtFoe(e,'body',new V3(-Math.sin(P.yaw),0,-Math.cos(P.yaw)),1);A.hits=h;MS.quietKills=(MS.quietKills||0)+1}
/* ---------- arcs round the crosshair: who is noticing you, and how close they are to being sure ---------- */
const spotEl=$('spot'),spotA=[...Array(6)].map(()=>{const i=document.createElement('i');i.innerHTML='<b></b>';spotEl.appendChild(i);return{i,b:i.firstChild,on:false}});
function updateSpot(){const l=[];if(A.on&&A.state==='fight'){for(const e of foes)if(e.state==='patrol'&&!e.off&&e.sus>.06)l.push([e.pos.x,e.pos.z,Math.min(1,e.sus)]);if(A.mode==='mission'&&MS.L.cams)for(const c of MS.L.cams)if(c.sus>.04)l.push([c.x,c.z,Math.min(1,c.sus)]);if(A.mode==='mission'&&MS.def.eyes)for(const c of MS.def.eyes(MS))if(c.sus>.04)l.push([c.x,c.z,Math.min(1,c.sus)])}
  l.sort((a,b)=>b[2]-a[2]);spotA.forEach((q,n)=>{const s=l[n];if(!s){if(q.on){q.on=false;q.i.style.display='none'}return}if(!q.on){q.on=true;q.i.style.display='block'}q.i.style.transform=`rotate(${Math.atan2(s[0]-P.pos.x,-(s[1]-P.pos.z))+P.yaw}rad)`;q.b.style.width=(s[2]*100).toFixed(0)+'%';q.b.style.background=s[2]>.66?'#ff4a3a':'#ffc23c'})}
function updateSneak(dt){lungeT=Math.max(0,lungeT-dt);if(sneaking()){stepLit(dt);updateCams(dt);updateAlarm(dt);const hd=MS.def.hide?MS.def.hide(MS):null,t=A.state!=='fight'?'':hd!=null?hd:FL.on&&FL.has()?'Your light is on':storm()<.6?'The storm hides you':lit<.35?'In shadow':lit<.75?'Half lit':'In the light';if(t!==updateSneak.t){updateSneak.t=t;const e=$('ppl');e.textContent=t;e.style.opacity=t==='In shadow'||t==='The storm hides you'||t==='In the crowd'||t==='At a stall'?1:.65}}updateSpot()}
function resetSneak(){MS.alarm=null;MS.extra=[];MS.sirenT=0;updateSneak.t=null;lungeT=0;if(MS.L.cams)for(const c of MS.L.cams){c.dead=false;c.sus=0}}
