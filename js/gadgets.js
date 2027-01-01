// Firing Line: flashbangs and breakable glass.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- flashbang: thrown with the left hand, bounces, goes off after a moment ---------- */
const NADE_MAX=3,THROW_T=.85,FUSE=1.35;let nades=0,throwT=0,thrown=false;
const NC={body:sm(0x47507c),band:sm(0xff7a2a),cap:sm(0xb9c1d6),dark:sm(0x232438)};
function nadeModel(g,k=1){const c=(r,h,y,m)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r*k,r*k,h*k,14),m);q.position.y=y*k;g.add(q)};c(.021,.078,0,NC.body);c(.0222,.014,.02,NC.band);c(.0222,.008,-.024,NC.band);c(.017,.014,.046,NC.cap);c(.009,.022,.062,NC.dark);bm(.008*k,.05*k,.012*k,NC.cap,.018*k,.04*k,0,g,0,0,-.25);return g}
const nadeLive=[];for(let i=0;i<4;i++){const g=nadeModel(new THREE.Group(),1.5);ink(g,.004);toonify(g);casts(g);g.visible=false;scene.add(g);nadeLive.push({g,v:new V3(),t:0,on:false,hit:0})}
// in the hand: one per gun, because each has its own left arm
for(const w of Object.values(WEP)){const g=nadeModel(new THREE.Group());ink(g,.0011);toonify(g,false);g.visible=false;w!==WEP.pistol&&w!==WEP.dart?g.position.set(-.016,.05,-.3):g.position.set(-.024,-.03,.095);w.left.add(g);w.nadeM=g}
const FLK={ev:{bolt:9},mag:[[0,[0,1]]]};
WEP.rifle.TH={...FLK,gun:[[0,Z6],[.22,[.12,-.22,.16,.03,-.03,.02]],[.66,[.12,-.22,.16,.03,-.03,.02]],[1,Z6]],left:[[0,L0],[.16,[-.1,-.34,.12,.2]],[.2,[-.1,-.34,.12,.2]],[.42,[-.13,.03,.1,.45]],[.5,[-.13,.06,.14,.6]],[.6,[-.08,.12,-.16,-.1]],[.74,[-.1,-.3,-.04,0]],[1,L0]]};
WEP.sniper.TH=WEP.shotgun.TH=WEP.rifle.TH;
WEP.pistol.TH={...FLK,gun:[[0,Z6],[.22,[.1,-.2,.12,.03,-.02,.02]],[.66,[.1,-.2,.12,.03,-.02,.02]],[1,Z6]],left:WEP.rifle.TH.left.map(([t,q],i,a)=>i&&i<a.length-1?[t,[q[0]+.005,q[1]+.09+.36*Math.sin(q[3]),q[2]-.38*Math.cos(q[3]),q[3]]]:[t,q])};
WEP.dart.TH=WEP.pistol.TH;
Object.assign(sfx,{pinS(){if(!AC)return;const t=AC.currentTime;nz(t,.05,'highpass',4200,1,.25,.04);osc(t+.02,'sine',2900,2400,.08,.09)},
 clink(k=1){if(!AC)return;const t=AC.currentTime;osc(t,'triangle',1900,1300,.2*k,.07);nz(t,.05,'bandpass',3000,3,.2*k,.05)},
 bang(){if(!AC)return;const t=AC.currentTime;nz(t,.3,'lowpass',7000,.6,1.1,.22);osc(t,'sine',190,40,.9,.16);nz(t,.9,'bandpass',900,.7,.3,.8)},
 ring(k){if(!AC)return;const t=AC.currentTime;osc(t,'sine',3150,3080,.1*k,2.2*k+.4)},
 shatter(){if(!AC)return;const t=AC.currentTime;nz(t,.4,'highpass',3600,.8,.6,.3);for(let i=0;i<5;i++)osc(t+i*.045+Math.random()*.04,'sine',2200+Math.random()*2600,1800,.08,.16)}});
const canNade=()=>nades>0&&!(throwT>0)&&!(cur.rl>0)&&!(cur.silT>0)&&!(drawT>0)&&!(cur.cyc>0)&&A.on&&A.state==='fight';
function throwNade(){if(!canNade()||handsFree())return;throwT=THROW_T;thrown=false;if(S.adsToggle)adsWant=false;sfx.pinS()}
function stepThrow(dt){if(!(throwT>0))return;throwT-=dt;const q=1-throwT/THROW_T;if(q>=.57&&!thrown){thrown=true;nades--;hudNade();launch()}if(throwT<=0)throwT=0}
function launch(){const n=nadeLive.find(q=>!q.on)||nadeLive[0],d=new V3(-Math.sin(P.yaw)*Math.cos(P.pitch),Math.sin(P.pitch),-Math.cos(P.yaw)*Math.cos(P.pitch));n.g.position.copy(cam.position).addScaledVector(d,.35);n.g.position.y-=.06;if(inSolid(n.g.position))n.g.position.copy(cam.position);
  n.v.copy(d).multiplyScalar(12.5);n.v.y+=2.4;n.v.x+=P.vel.x*.5;n.v.z+=P.vel.z*.5;n.t=FUSE;n.on=true;n.hit=0;n.g.visible=true;sfx.draw()}
const NR=.05,inSolid=p=>{for(const b of colliders)if(!b.rail&&p.x+NR>b.min.x&&p.x-NR<b.max.x&&p.y+NR>b.min.y&&p.y-NR<b.max.y&&p.z+NR>b.min.z&&p.z-NR<b.max.z)return true;return p.y<NR&&!(A.mode==='mission'&&MS.def&&(MS.def.rock||MS.def.pit))};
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

/* ---------- the garden fountain: every bullet hole below the water line lets out a jet, until the checkpoint starts again ---------- */
function makeLeaks(root,cx,cz){const g=new THREE.Group(),list=[],MAX=14,out=new V3(),v=new V3();root.add(g);let mat=null,wet=null,snd=0;
  const mats=()=>{const t=ctex(32,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='rgba(120,170,232,.8)';c.fillRect(0,0,w,h);for(let i=0;i<16;i++){c.fillStyle=i%3?'rgba(214,234,255,.95)':'rgba(70,112,190,.9)';const y=i*8+(i*5)%7,x=(i*11)%24;for(const o of[0,-h])c.fillRect(x,y+o,5+i%4*2,14+i%5*5)}},1);
    mat=new THREE.MeshBasicMaterial({map:t,color:new THREE.Color(.62,.68,.8),transparent:true,opacity:.86,depthWrite:false});wet=new THREE.MeshBasicMaterial({color:0x04060f,transparent:true,opacity:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})};
  // what the falling water lands on: the basin, its rim, or the ground
  const floor=(x,z,low)=>{const r=Math.hypot(x-cx,z-cz);return low?.03:r<1.6?.735:r<1.86?.71:.03};
  const drops=(p,n,k)=>{for(let i=0;i<n;i++)emit(worldFx,T.chip,p,v.set(rnd(-.7,.7),rnd(.6,1.7),rnd(-.7,.7)).multiplyScalar(k),{s0:rnd(.012,.026),life:rnd(.18,.34),g:9.8,c:0x9fc4ee,a:.85,spin:rnd(-6,6)})};
  return{list,reset(){for(const l of list){g.remove(l.m,l.w);l.m.geometry.dispose()}list.length=0},
   // 'leak' = water comes out here, 'splash' = the shot went into the water, '' = nothing to do with the fountain
   hit(p,n){const dx=p.x-cx,dz=p.z-cz,r=Math.hypot(dx,dz);if(r>1.95||p.y>2.5||p.y<.04)return'';
     if(n.y>.9&&(r<1.6&&Math.abs(p.y-.73)<.04||r<.87&&Math.abs(p.y-1.94)<.04)){const q=p.clone().setY(p.y+.03);drops(q,9,1.5);emit(worldFx,T.puff,q,v.set(0,.5,0),{s0:.05,s1:.24,life:.35,drag:3,c:0xbcd6f4,a:.7});if(AC)nz(AC.currentTime,.3,'lowpass',1700,.7,.3,.25);return'splash'}
     const top=r>1.7?.72:p.y>1.66&&r>.38?1.93:r<.45?2.7:0,head=top-p.y;if(head<.02||Math.abs(n.y)>.93)return'';
     if(!mat)mats();if(list.length>=MAX){const o=list.shift();g.remove(o.m,o.w);o.m.geometry.dispose()}
     out.set(dx,0,dz).normalize();const sp=.45+Math.sqrt(19.6*Math.min(head,.8))*.72,pts=[];let x=p.x,y=p.y,z=p.z,vy=0;
     for(let i=0;i<60;i++){pts.push(new V3(x,y,z));if(i&&y<=floor(x,z,top<1))break;x+=out.x*sp*.02;z+=out.z*sp*.02;y+=vy*.02;vy-=9.8*.02}
     const end=pts[pts.length-1];end.y=floor(end.x,end.z,top<1);const ss=[];for(let i=0;i<=12;i++)ss.push(pts[Math.round(i/12*(pts.length-1))]);
     const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ss),14,.017,5),mat),a=m.geometry.attributes.uv,q=m.geometry.attributes.position,c=m.geometry.parameters.path;
     for(let i=0;i<a.count;i++){const k=a.getX(i),o=c.getPointAt(Math.min(1,k)),w=.75+k*.95;q.setXYZ(i,o.x+(q.getX(i)-o.x)*w,o.y+(q.getY(i)-o.y)*w,o.z+(q.getZ(i)-o.z)*w);a.setXY(i,a.getY(i),k*c.getLength()*1.1)}
     m.frustumCulled=true;const w=new THREE.Mesh(new THREE.CircleGeometry(1,20).rotateX(-Math.PI/2),wet);w.position.set(end.x,.027+list.length*.0004,end.z);w.scale.setScalar(.01);w.visible=end.y<.1;g.add(m,w);
     list.push({m,w,end:end.clone(),t:0,d:0,far:.45+Math.min(.5,head)});drops(p,7,1.3);return'leak'},
   step(dt){if(!list.length)return;mat.map.offset.y-=dt*2.1;let near=99;for(const l of list){l.t+=dt;const d=l.end.distanceTo(cam.position);near=Math.min(near,d);if(l.w.visible){const k=l.far*(1-Math.exp(-l.t/14));l.w.scale.set(k*1.15,1,k)}l.d-=dt;if(l.d<=0&&d<20){l.d=rnd(.1,.2);drops(l.end,1,.8)}}
     snd-=dt;if(AC&&locked&&near<13&&snd<=0){snd=.26;const k=1-near/13;nz(AC.currentTime,.5,'bandpass',2300+Math.random()*700,.6,.06*k*k*Math.min(2,.8+list.length*.2),.45)}}}}
