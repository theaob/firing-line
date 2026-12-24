// Firing Line: flashbangs and breakable glass.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- flashbang: thrown with the left hand, bounces, goes off after a moment ---------- */
const NADE_MAX=3,THROW_T=.85,FUSE=1.35;let nades=0,throwT=0,thrown=false;
const NC={body:sm(0x47507c),band:sm(0xff7a2a),cap:sm(0xb9c1d6),dark:sm(0x232438)};
function nadeModel(g,k=1){const c=(r,h,y,m)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r*k,r*k,h*k,14),m);q.position.y=y*k;g.add(q)};c(.021,.078,0,NC.body);c(.0222,.014,.02,NC.band);c(.0222,.008,-.024,NC.band);c(.017,.014,.046,NC.cap);c(.009,.022,.062,NC.dark);bm(.008*k,.05*k,.012*k,NC.cap,.018*k,.04*k,0,g,0,0,-.25);return g}
const nadeLive=[];for(let i=0;i<4;i++){const g=nadeModel(new THREE.Group(),1.5);ink(g,.004);toonify(g);casts(g);g.visible=false;scene.add(g);nadeLive.push({g,v:new V3(),t:0,on:false,hit:0})}
// in the hand: one per gun, because each has its own left arm
for(const w of Object.values(WEP)){const g=nadeModel(new THREE.Group());ink(g,.0011);toonify(g,false);g.visible=false;w!==WEP.pistol?g.position.set(-.016,.05,-.3):g.position.set(-.024,-.03,.095);w.left.add(g);w.nadeM=g}
const FLK={ev:{bolt:9},mag:[[0,[0,1]]]};
WEP.rifle.TH={...FLK,gun:[[0,Z6],[.22,[.12,-.22,.16,.03,-.03,.02]],[.66,[.12,-.22,.16,.03,-.03,.02]],[1,Z6]],left:[[0,L0],[.16,[-.1,-.34,.12,.2]],[.2,[-.1,-.34,.12,.2]],[.42,[-.13,.03,.1,.45]],[.5,[-.13,.06,.14,.6]],[.6,[-.08,.12,-.16,-.1]],[.74,[-.1,-.3,-.04,0]],[1,L0]]};
WEP.sniper.TH=WEP.rifle.TH;
WEP.pistol.TH={...FLK,gun:[[0,Z6],[.22,[.1,-.2,.12,.03,-.02,.02]],[.66,[.1,-.2,.12,.03,-.02,.02]],[1,Z6]],left:WEP.rifle.TH.left.map(([t,q],i,a)=>i&&i<a.length-1?[t,[q[0]+.005,q[1]+.09+.36*Math.sin(q[3]),q[2]-.38*Math.cos(q[3]),q[3]]]:[t,q])};
Object.assign(sfx,{pinS(){if(!AC)return;const t=AC.currentTime;nz(t,.05,'highpass',4200,1,.25,.04);osc(t+.02,'sine',2900,2400,.08,.09)},
 clink(k=1){if(!AC)return;const t=AC.currentTime;osc(t,'triangle',1900,1300,.2*k,.07);nz(t,.05,'bandpass',3000,3,.2*k,.05)},
 bang(){if(!AC)return;const t=AC.currentTime;nz(t,.3,'lowpass',7000,.6,1.1,.22);osc(t,'sine',190,40,.9,.16);nz(t,.9,'bandpass',900,.7,.3,.8)},
 ring(k){if(!AC)return;const t=AC.currentTime;osc(t,'sine',3150,3080,.1*k,2.2*k+.4)},
 shatter(){if(!AC)return;const t=AC.currentTime;nz(t,.4,'highpass',3600,.8,.6,.3);for(let i=0;i<5;i++)osc(t+i*.045+Math.random()*.04,'sine',2200+Math.random()*2600,1800,.08,.16)}});
const canNade=()=>nades>0&&!(throwT>0)&&!(cur.rl>0)&&!(cur.silT>0)&&!(drawT>0)&&!(cur.cyc>0)&&A.on&&A.state==='fight';
function throwNade(){if(!canNade())return;throwT=THROW_T;thrown=false;if(S.adsToggle)adsWant=false;sfx.pinS()}
function stepThrow(dt){if(!(throwT>0))return;throwT-=dt;const q=1-throwT/THROW_T;if(q>=.57&&!thrown){thrown=true;nades--;hudNade();launch()}if(throwT<=0)throwT=0}
function launch(){const n=nadeLive.find(q=>!q.on)||nadeLive[0],d=new V3(-Math.sin(P.yaw)*Math.cos(P.pitch),Math.sin(P.pitch),-Math.cos(P.yaw)*Math.cos(P.pitch));n.g.position.copy(cam.position).addScaledVector(d,.35);n.g.position.y-=.06;if(inSolid(n.g.position))n.g.position.copy(cam.position);
  n.v.copy(d).multiplyScalar(12.5);n.v.y+=2.4;n.v.x+=P.vel.x*.5;n.v.z+=P.vel.z*.5;n.t=FUSE;n.on=true;n.hit=0;n.g.visible=true;sfx.draw()}
const NR=.05,inSolid=p=>{for(const b of colliders)if(!b.rail&&p.x+NR>b.min.x&&p.x-NR<b.max.x&&p.y+NR>b.min.y&&p.y-NR<b.max.y&&p.z+NR>b.min.z&&p.z-NR<b.max.z)return true;return p.y<NR&&!(A.mode==='mission'&&MS.def&&MS.def.rock)};
function updateNades(dt){for(const n of nadeLive){if(!n.on)continue;n.t-=dt;const p=n.g.position,k=Math.max(1,Math.ceil(n.v.length()*dt/.08)),h=dt/k;
  for(let s=0;s<k;s++){n.v.y-=15*h;for(const a of['x','y','z']){const o=p[a];p[a]+=n.v[a]*h;if(inSolid(p)){p[a]=o;const sp=Math.abs(n.v[a]);n.v[a]*=a==='y'?-.38:-.45;for(const b of['x','y','z'])if(b!==a)n.v[b]*=a==='y'?.8:.9;if(sp>1.2&&clock-n.hit>.06){n.hit=clock;at(p,()=>sfx.clink(Math.min(1,sp/7)),5)}if(a==='y'&&sp<.9)n.v.y=0}}}
  const q=n.v.length();n.g.rotation.x+=q*dt*1.6;n.g.rotation.z+=q*dt*.9;if(n.t<=0){n.on=false;n.g.visible=false;goFlash(p.clone())}}
  if(flashA>0){flashH-=dt;if(flashH<=0)flashA=Math.max(0,flashA-dt*flashR);$('flash').style.opacity=CALM?flashA*.7:flashA}}
function clearNades(){for(const n of nadeLive){n.on=false;n.g.visible=false}flashA=0;$('flash').style.opacity=0;throwT=0}
let flashA=0,flashH=0,flashR=1;
function goFlash(p){at(p,()=>sfx.bang(),14);const o=p.clone();o.y+=.12;emit(worldFx,T.star,o,new V3(),{s0:.5,s1:3.4,life:.12});for(let i=0;i<5;i++)emit(worldFx,T.puff,o,new V3(rnd(-1.6,1.6),rnd(.2,1.6),rnd(-1.6,1.6)),{s0:.3,s1:rnd(1,1.7),life:rnd(.7,1.3),drag:3,c:0xe6e9f6,a:.75});
  flashLight.position.copy(o);flashLight.intensity=6;flashOwn=1;
  // the player: full strength in view and close, much less when looking away
  const e=cam.position,d=e.distanceTo(o);if(losClear(e.x,e.y,e.z,o.x,o.y,o.z)){const v=o.clone().sub(e).normalize(),f=cam.getWorldDirection(new V3()).dot(v),k=Math.max(0,Math.min(1,1.3-d/17))*(f>.55?1:f>0?.7:.28);if(k>.08){flashA=Math.max(flashA,Math.min(1,k*1.1));flashH=.15+k*1.0;flashR=1/(.5+k*1.3);sfx.ring(k)}}
  for(const q of foes){if(q.state==='dead'||q.off)continue;const y=q.pos.y+1.5-.5*q.c,r=q.pos.distanceTo(o);if(r>12||!losClear(q.pos.x,y,q.pos.z,o.x,o.y,o.z))continue;const away=Math.abs(angD(Math.atan2(-(o.x-q.pos.x),-(o.z-q.pos.z)),q.yaw))>1.9;
    q.bang.visible=false;laser(q,false);q.path=null;q.burst=0;q.shout=0;if(q.state==='rope')continue;setState(q,'blind',(4.6-r*.14)*(away?.6:1));q.sway=rnd(0,6)}
  noise(26)}
function hudNade(){const e=$('nade');e.style.display=nades>0?'block':'none';e.firstChild.textContent=nades;e.lastChild.textContent=nades===1?' flashbang':' flashbangs';document.body.classList.toggle('hasnade',nades>0);if($('tnn'))$('tnn').textContent=nades}

/* ---------- glass: every pane of a level is one instanced mesh; a shot takes a pane out ---------- */
const glassT=()=>ctex(128,128,(g,w,h)=>{g.fillStyle='rgba(150,200,240,.07)';g.fillRect(0,0,w,h);g.fillStyle='rgba(225,242,255,.07)';for(const[a,b]of[[20,16],[46,5],[84,9]]){g.beginPath();g.moveTo(a+34,0);g.lineTo(a+34+b,0);g.lineTo(a-34+b,h);g.lineTo(a-34,h);g.fill()}});
// list: {p:[x,y,z] centre, s:[w,h,d], rz, col?:collider, tag}
function makeGlass(L,list){const mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({map:glassT(),transparent:true,depthWrite:false}),list.length),o=new THREE.Object3D();mesh.frustumCulled=false;mesh.userData.kind='glass';L.root.add(mesh);
  const G={mesh,list,cols:()=>list.filter(q=>q.col&&!q.gone).map(q=>q.col),set(q,on){q.gone=!on;o.position.set(...q.p);o.rotation.set(0,0,q.rz||0);o.scale.set(...q.s);if(!on)o.position.y=-900;o.updateMatrix();mesh.setMatrixAt(q.i,o.matrix);mesh.instanceMatrix.needsUpdate=true},
    reset(){for(const q of list)if(q.gone!==false)G.set(q,true)},
    hit(i,quiet){const q=list[i];if(q.gone)return;G.set(q,false);if(q.col&&A.on)MS.cols();const p=new V3(...q.p);if(!quiet)at(p,()=>sfx.shatter(),10);
      for(let n=0;n<11;n++){const v=new V3(p.x+rnd(-.5,.5)*q.s[0],p.y+rnd(-.5,.5)*q.s[1],p.z+rnd(-.5,.5)*q.s[2]);emit(worldFx,T.chip,v,new V3(rnd(-1,1),rnd(-.6,1),rnd(-1,1)),{s0:rnd(.06,.17),life:rnd(.5,.95),g:9,c:n%3?0xcfe8ff:0xffffff,spin:rnd(-9,9)})}}};
  list.forEach((q,i)=>{q.i=i;G.set(q,true)});return G}
