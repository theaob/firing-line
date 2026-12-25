// Firing Line: pop-up targets, the movement course and range dressing.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- targets ---------- */
const LANES=[...Array(8)].map((_,i)=>-8.75+i*2.5), ROWS=[-9,-15,-22,-30,-39];
// joins many small meshes that share a material into one draw call; geometry is baked into root's space
function mergeInto(root,list){const made=[];root.updateWorldMatrix(true,true);const inv=root.matrixWorld.clone().invert(),by=new Map();
  for(const o of list){if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push(o)}
  for(const[mat,os]of by){const P0=[],N0=[],U0=[];
    for(const o of os){o.updateWorldMatrix(true,false);let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();const m=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld);g.applyMatrix4(m);
      const a=g.attributes,c=a.position.count,flip=m.determinant()<0;for(let i=0;i<c;i++){const k=flip?i-i%3+[0,2,1][i%3]:i;P0.push(a.position.getX(k),a.position.getY(k),a.position.getZ(k));N0.push(a.normal.getX(k),a.normal.getY(k),a.normal.getZ(k));U0.push(a.uv?a.uv.getX(k):0,a.uv?a.uv.getY(k):0)}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N0,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U0,2));
    const m=new THREE.Mesh(g,mat);m.userData.noInk=true;root.add(m);made.push(m)}
  for(const o of list)o.parent.remove(o);return made}
// the solid surfaces of a place once more, depth only and drawn first: whatever they hide is then never shaded. Phones sort this out in hardware
function depthFirst(root,list){if(IS_TOUCH)return;const p=[];for(const m of list){const a=m.isMesh&&!m.isInstancedMesh&&!Array.isArray(m.material)&&m.material;if(!a||a.transparent||a.alphaTest||!(a.isMeshToonMaterial||a.isMeshBasicMaterial)||a.side!==THREE.FrontSide||!m.visible)continue;m.updateMatrix();const g=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(m.matrix).attributes.position.array;for(let i=0;i<g.length;i++)p.push(g[i])}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({colorWrite:false,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1,fog:false}));q.renderOrder=-1e3;q.frustumCulled=false;q.userData.noInk=true;root.add(q)}
const cardM=new THREE.MeshStandardMaterial({color:0xc99a62}),lathM=new THREE.MeshStandardMaterial({color:0xd9a566}),postM=new THREE.MeshStandardMaterial({color:0x39406a}),capM=new THREE.MeshStandardMaterial({color:0xff7a2a});
function fitTex(t,x0,x1,y0,y1){t.repeat.set(1/(x1-x0),1/(y1-y0));t.offset.set(-x0/(x1-x0),-y0/(y1-y0));return new THREE.MeshStandardMaterial({map:t})}
const bodyMats=[fitTex(T.body,-.3,.3,.58,1.42),cardM],headMats=[fitTex(T.head,-.15,.15,1.36,1.74),cardM];
function card(shape){const g=new THREE.ExtrudeGeometry(shape,{depth:.014,bevelEnabled:false,curveSegments:8});g.translate(0,0,-.007);return g}
const bodyGeo=card((()=>{const s=new THREE.Shape();s.moveTo(BODY_PTS[0][0],BODY_PTS[0][1]);for(const q of BODY_PTS.slice(1))q.length===4?s.quadraticCurveTo(...q):s.lineTo(...q);return s})());
const headGeo=card((()=>{const s=new THREE.Shape();s.moveTo(-.065,1.388);s.lineTo(.065,1.388);s.lineTo(.07,1.425);s.bezierCurveTo(.15,1.47,.15,1.71,0,1.715);s.bezierCurveTo(-.15,1.71,-.15,1.47,-.07,1.425);s.closePath();return s})());
const wheelGeo=new THREE.CylinderGeometry(.045,.045,.03,12).rotateZ(Math.PI/2);
const railM=new THREE.MeshStandardMaterial({color:0x4a5070});
const targets=[];
const shadowM=new THREE.MeshBasicMaterial({color:0x1d1a3a,transparent:true,opacity:.26,depthWrite:false}),shadowGeo=new THREE.CircleGeometry(.5,28).rotateX(-Math.PI/2);
function shadowBlob(x,y,z,w,d){const m=new THREE.Mesh(shadowGeo,shadowM);m.position.set(x,y,z);m.scale.set(w,1,d);return m}
function mkTarget(){
  const g=new THREE.Group();g.visible=false;scene.add(g);
  const add=(geo,mat,x,y,z,p)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);p.add(m);return m},bx=(w,h,d,mat,x,y,z,p)=>add(new THREE.BoxGeometry(w,h,d),mat,x,y,z,p);
  // trolley: plate, hinge housing with an orange cap, four wheels
  const st=[bx(.62,.05,.36,postM,0,.055,0,g),bx(.4,.09,.13,postM,0,.115,-.02,g),bx(.42,.022,.15,capM,0,.165,-.02,g)];
  for(const x of[-.25,.25])for(const z of[-.15,.15])st.push(add(wheelGeo,postM,x*1.24,.045,z,g));
  mergeInto(g,st);
  g.add(shadowBlob(0,.008,0,.9,.62));
  const pv=new THREE.Group();pv.position.y=.14;g.add(pv);
  mergeInto(pv,[bx(.04,1.12,.022,lathM,-.12,.56,-.024,pv),bx(.04,1.12,.022,lathM,.12,.56,-.024,pv),bx(.32,.035,.016,lathM,0,.5,-.041,pv),bx(.05,.4,.018,lathM,0,1.36,-.022,pv)]);
  const body=new THREE.Mesh(bodyGeo,bodyMats);pv.add(body);
  const head=new THREE.Mesh(headGeo,headMats);pv.add(head);
  const t={g,pv,body,head,state:'off',ang:-Math.PI/2,age:0,life:2,vx:0,row:0,lane:0,holes:[]};
  body.userData={kind:'target',zone:'body',t};head.userData={kind:'target',zone:'head',t};
  return t}
for(let i=0;i<12;i++)targets.push(mkTarget());
// rails for movers
for(const z of ROWS){box(-XW,0,z-.04,XW,.03,z+.04,railM,{collide:false,hit:false})}

/* ---------- movement course (hall behind the booth) ---------- */
const ZS=14,PIT0=46.5,PIT1=49.5;
box(-XW,-.2,ZF+.5,XW,0,ZC,tmat(T.concrete,10,26));
box(-XW-.5,0,ZF+.5,-XW,HC,ZC,tmat(T.block,26,2.3));
box(XW,0,ZF+.5,XW+.5,HC,ZC,tmat(T.block,26,2.3));
box(-XW,0,ZC,XW,HC,ZC+.5,tmat(T.block,10,2.3));
box(-XW,HC,ZF+.5,XW,HC+.3,ZC,new THREE.MeshStandardMaterial({color:0x5d6a9c}));
const divM=tmat(T.block,3,1.2),cwM=new THREE.MeshStandardMaterial({color:0xe7a35a}),cCrate=tmat(T.slab,6,1);
box(-.25,0,ZS,.25,HC,52,tmat(T.block,19,2.3));
// lane A (heading away from the door): peek walls, hurdle, crouch-jump wall, crouch tunnel, long-jump pit
box(.25,0,18,6,2.6,18.4,divM);box(4,0,22,XW,2.6,22.4,divM);
box(.25,0,27,XW,.9,28,cCrate,{kind:'wood'});
box(.25,0,31.5,XW,1.3,32,cwM);
box(.25,0,36,3,2.6,42,divM);box(7,0,36,XW,2.6,42,divM);box(3,1.45,36,7,2.6,42,divM);
const hazM=new THREE.MeshBasicMaterial({map:ctex(256,64,(g,w,h)=>{g.fillStyle='#ff5a1f';g.fillRect(0,0,w,h);g.fillStyle='#2a1a3a';for(let i=-2;i<10;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32+16,0);g.lineTo(i*32-16,h);g.lineTo(i*32-32,h);g.fill()}},1)});
hazM.map.repeat.set(4,1);
box(.25,0,PIT0,XW,.02,PIT1,hazM,{collide:false,hit:false});
// lane B (heading back): stair hop, cover crates
box(-XW,0,33,-.25,.55,34.2,cCrate,{kind:'wood'});box(-XW,0,28,-.25,1.1,33,cCrate,{kind:'wood'});
box(-7.5,0,22,-5.5,1.05,23,crateM,{kind:'wood'});box(-3.5,0,19,-1.5,1.05,20,crateM,{kind:'wood'});
function sign(text,x,y,z,ry,w,h,fg,bg){const W2=Math.round(w*200),H2=Math.round(h*200);const tex=ctex(W2,H2,g=>{g.fillStyle=bg||'#2b2722';g.fillRect(0,0,W2,H2);let f=H2*.66;g.font=`700 ${f}px "Barlow Condensed",sans-serif`;const m=g.measureText(text).width;if(m>W2*.88){f*=W2*.88/m;g.font=`700 ${f}px "Barlow Condensed",sans-serif`}g.fillStyle=fg||'#f3efe8';g.textAlign='center';g.textBaseline='middle';g.fillText(text,W2/2,H2/2+2)});const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));p.position.set(x,y,z);p.rotation.y=ry;buildRoot.add(p);statics.push(p);return p}
sign('MOVEMENT COURSE',8,3.3,ZF-.01,Math.PI,2.6,.5,'#1a0d04','#ff6a1a');
sign('START',5,3.4,ZS,Math.PI,1.6,.5,'#1a0d04','#7fe08a');sign('FINISH',-5,3.4,ZS,0,1.6,.5,'#1a0d04','#7fe08a');
sign('JUMP',5,.45,26.99,Math.PI,1.4,.42);sign('CROUCH-JUMP',5,.7,31.49,Math.PI,2,.42);
sign('CROUCH',5,2.05,35.99,Math.PI,1.6,.42);sign('LONG JUMP',XW-.01,1.8,44,-Math.PI/2,1.8,.42,'#1a0d04','#ff6a1a');
sign('COUNTER-STRAFE',-.26,2.2,48,-Math.PI/2,2.4,.42);sign('STEP UP',-5,.3,34.21,0,1.4,.36);
for(const [x0,x1,c] of[[.25,XW,0],[-XW,-.25,1]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,.3),new THREE.MeshBasicMaterial({map:ctex(256,16,(g,w,h)=>{for(let i=0;i<32;i++){g.fillStyle=(i+(c?1:0))%2?'#f3efe8':'#1d1a30';g.fillRect(i*8,0,8,8);g.fillStyle=(i+(c?0:1))%2?'#f3efe8':'#1d1a30';g.fillRect(i*8,8,8,8)}})}));m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,.006,ZS);scene.add(m)}

const CT=[],inA=p=>p.x>.25,inB=p=>p.x<-.25;
function ct(x,y,z,fx,fz,trig,mv){const t=mkTarget();t.course=true;t.home=new V3(x,y,z);t.g.position.copy(t.home);t.g.rotation.y=Math.atan2(fx-x,fz-z);t.trig=trig;t.mv=mv||null;CT.push(t)}
ct(2.5,0,20.8,8,15,p=>inA(p)&&p.z>15);
ct(8.5,0,25,2,20,p=>inA(p)&&p.z>19);
ct(1,0,30.6,1,20,p=>inA(p)&&p.z>23.5,{x0:1,x1:9.2,v:2.6});
ct(2,0,35.2,6,30,p=>inA(p)&&p.z>29);
ct(5,0,45,5,36,p=>inA(p)&&p.z>36.5);
ct(8,0,55,5,44,p=>inA(p)&&p.z>43.5);
ct(8,0,58.8,8,50,p=>p.z>50.5,{x0:-8.6,x1:8.6,v:-3.4});
ct(-8,0,40,-5,52,p=>inB(p)&&p.z<54);
ct(-1,0,36.6,-1,46,p=>inB(p)&&p.z<51,{x0:-9.2,x1:-1,v:3});
ct(-2,0,38.4,-5,48,p=>inB(p)&&p.z<47);
ct(-9,0,25.5,-3,34,p=>inB(p)&&p.z<34);
ct(-8.5,0,21,-5,30,p=>inB(p)&&p.z<32.5);
ct(-2.5,0,18,-5,30,p=>inB(p)&&p.z<31);
ct(-9,0,15.4,-9,26,p=>inB(p)&&p.z<27,{x0:-9.2,x1:-1,v:3.2});
const C={state:'idle',t:0,hits:0,pen:0,falls:0,final:0,lastZ:null,hall:null};
const inHall=()=>!A.on&&P.pos.z>ZF+.25;
function courseLower(){for(const t of CT){if(t.state==='wait')t.state='off';else if(t.state==='rise'||t.state==='up')t.state='fall'}}
function courseStart(){
  if(R.active||R.count>0){R.active=false;R.count=0;for(const t of targets)resetTarget(t);startBoard.visible=true;msg('')}
  Object.assign(C,{state:'run',t:0,hits:0,pen:0,falls:0});
  for(const t of CT){resetTarget(t);t.state='wait';t.g.position.copy(t.home);if(t.mv)t.vx=t.mv.v}
  for(const w of Object.values(WEP)){w.ammo=w.mag;w.reserve=w.res;w.rl=0}
  $('res').style.display='none';hudAmmo();sfx.beep(1320);msg('GO',.6);touchUI()}
function courseEnd(ok){courseLower();
  if(!ok){C.state='idle';sfx.buzz();msg('Run cancelled',1.2);touchUI();return}
  C.state='done';const n=CT.length,miss=n-C.hits,pen=C.pen+miss*3,fin=C.t+pen;C.final=fin;
  const nb=!S.bestCourse||fin<S.bestCourse;if(nb){S.bestCourse=+fin.toFixed(2);save();showSens()}
  sfx.buzz();
  const e=$('res');e.innerHTML=`<h2>${nb?'New best: ':'Course: '}${fin.toFixed(2)} s</h2><div class="g"><div><b>${C.t.toFixed(2)}</b><span>run time (s)</span></div><div><b>${C.hits}/${n}</b><span>targets</span></div><div><b>+${pen}</b><span>penalty (s)</span></div><div><b>${S.bestCourse.toFixed(2)}</b><span>best (s)</span></div></div><p>Missed targets add 3 s each${C.falls?`, falls into the pit 2 s each (${C.falls})`:''}. ${IS_TOUCH?'':'Walk back over the start line or press E to run again.'}</p>`;resButtons();
  e.style.display='block';C.res=true;C.resT=IS_TOUCH?1e9:6;touchUI()}
function courseReset(){courseLower();C.state='idle';$('res').style.display='none';P.pos.set(5,0,11);P.vel.set(0,0,0);P.yaw=Math.PI;P.pitch=0;C.lastZ=11;msg('');touchUI()}
function courseHit(t,zone,dist){t.state='fall';const head=zone==='head';C.hits++;sfx.thunk(dist);sfx.tick(head);flashHit(head);if(C.state==='run')pop(`${C.hits}/${CT.length}${head?' · headshot':''}`,head)}
function updateCourse(dt){if(A.on)return;
  const p=P.pos;if(C.lastZ==null)C.lastZ=p.z;const pz=C.lastZ;C.lastZ=p.z;
  if(C.state==='run'){C.t+=dt;
    if(pz>=ZS&&p.z<ZS)courseEnd(inB(p));
    else for(const t of CT)if(t.state==='wait'&&t.trig(p)){t.state='rise';t.g.visible=true;t.age=0;if(AC)sfx.click(AC.currentTime,420)}}
  else if(pz<ZS&&p.z>=ZS&&inA(p))courseStart();
  if(P.ground&&inA(p)&&p.z>PIT0&&p.z<PIT1&&p.y<.05){P.pos.set(5,0,44.4);P.vel.set(0,0,0);P.yaw=Math.PI;C.lastZ=44.4;sfx.land();if(C.state==='run'){C.pen+=2;C.falls++;pop('Fell in · +2 s')}}
  for(const t of CT){if(t.state==='off'||t.state==='wait')continue;
    if(t.state==='rise'){t.ang=Math.min(0,t.ang+dt*12);if(t.ang>=0)t.state='up'}
    if(t.state==='fall'){t.ang=Math.max(-Math.PI/2,t.ang-dt*9);if(t.ang<=-Math.PI/2){t.state='off';t.g.visible=false}}
    if(t.mv&&t.state!=='fall'){const g=t.g.position;g.x+=t.vx*dt;if(g.x>t.mv.x1){g.x=t.mv.x1;t.vx=-Math.abs(t.vx)}if(g.x<t.mv.x0){g.x=t.mv.x0;t.vx=Math.abs(t.vx)}}
    t.pv.rotation.x=t.ang}
  if(C.res&&(C.resT-=dt)<=0){C.res=false;$('res').style.display='none'}
  const hall=inHall();if(hall!==C.hall){C.hall=hall;if(C.res){C.res=false;$('res').style.display='none'}document.body.classList.toggle('course',hall);touchUI()}
  if(hall){$('crst').textContent=C.state==='run'?C.t.toFixed(1):C.state==='done'?C.final.toFixed(2):'--';
    $('crsn').textContent=C.state==='run'?`${C.hits}/${CT.length} targets`:C.state==='done'?'final time':S.bestCourse?`best ${S.bestCourse.toFixed(2)} s · cross the start line`:'cross the start line'}}

/* ---------- set dressing: stops bullets but never the player; baked into a few draw calls in the ink section ---------- */
{const S0=c=>new THREE.MeshStandardMaterial({color:c}),teal=S0(0x3f8f97),orange=S0(0xff7a2a),steelD=S0(0x47507c),steelL=S0(0x9aa5cc),dark=S0(0x2b3054),cream=S0(0xf4ead6),hazT=tmat(T.haz,1,1),green=S0(0x5f8f5a),rubber=S0(0x30344f);
const put=(m,x,y,z)=>{m.position.set(x,y,z);scene.add(m);statics.push(m);return m};
const d=(x1,y1,z1,x2,y2,z2,m)=>put(new THREE.Mesh(new THREE.BoxGeometry(x2-x1,y2-y1,z2-z1),m),(x1+x2)/2,(y1+y2)/2,(z1+z2)/2);
const tube=(r,len,m,x,y,z,ax)=>{const g=new THREE.CylinderGeometry(r,r,len,16);if(ax==='z')g.rotateX(Math.PI/2);if(ax==='x')g.rotateZ(Math.PI/2);return put(new THREE.Mesh(g,m),x,y,z)};
const haz=(x1,y1,z1,x2,y2,z2,rep)=>{const m=d(x1,y1,z1,x2,y2,z2,hazT),uv=m.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*rep);return m};
const shade=(x,y,z,w,dp)=>scene.add(shadowBlob(x,y,z,w,dp));
// painted dado and pinstripe on every long wall
for(const[z1,z2]of[[ZB,-2],[ZF+.5,ZC]])for(const sd of[-1,1]){const a=sd*XW,b=a-sd*.025,x1=Math.min(a,b),x2=Math.max(a,b);d(x1,0,z1,x2,1.05,z2,teal);d(x1-.008,1.05,z1,x2+.008,1.13,z2,orange)}
for(const sd of[-1,1])d(Math.min(sd*XW,sd*(XW-.025)),0,-.9,Math.max(sd*XW,sd*(XW-.025)),1.05,ZF,teal);
for(const sd of[-1,1]){const a=sd*.25,b=a+sd*.02;d(Math.min(a,b),0,ZS,Math.max(a,b),1.05,52,teal);d(Math.min(a,b),1.05,ZS,Math.max(a,b)+0,1.13,52,orange)}
d(-XW,0,ZC-.025,XW,1.05,ZC,teal);d(-XW,1.05,ZC-.03,XW,1.13,ZC,orange);
// wall pilasters carry the baffles; ducts, lamp housings
for(let z=-6;z>ZB+2;z-=7)for(const sd of[-1,1]){d(Math.min(sd*XW,sd*(XW-.2)),0,z-.22,Math.max(sd*XW,sd*(XW-.2)),HC-.9,z+.22,steelD);d(-XW,HC-.96,z-.17,XW,HC-.9,z+.17,orange)}
for(let z=16;z<ZC;z+=8)for(const sd of[-1,1])d(Math.min(sd*XW,sd*(XW-.16)),0,z-.2,Math.max(sd*XW,sd*(XW-.16)),HC,z+.2,steelD);
for(const x of[-8.6,8.6]){tube(.2,48,steelL,x,HC-.24,-26,'z');tube(.2,ZC-ZF-1,steelL,x,HC-.24,(ZC+ZF)/2,'z');for(let z=-48;z<ZC;z+=6)if(Math.abs(z-ZF)>1)tube(.225,.12,steelD,x,HC-.24,z,'z')}
const lamp=(x,z)=>{d(x-1.55,HC-.1,z-.3,x+1.55,HC-.002,z+.3,steelL);const m=new THREE.Mesh(new THREE.BoxGeometry(2.8,.04,.34),strip);put(m,x,HC-.11,z);LAMPS.push([x,z,0,3.9,0xffe6c4,1.2])};
for(let z=-6;z>ZB+2;z-=7)for(const x of[-6,0,6])lamp(x,z-3.45);for(const x of[-6,0,6])lamp(x,3.35);for(let z=12;z<ZC;z+=8)for(const x of[-5,5])lamp(x,z);
// firing line: kick plate, trim, rubber lane mats, numbered caps on the dividers, ammo boxes
d(-XW,0,-.985,XW,.16,-.97,dark);d(-XW,.9,-.99,XW,1.05,-.965,dark);d(-XW,1.0,-.95,XW,1.1,-.94,orange);
for(let i=0;i<8;i++){const x=-8.75+i*2.5;d(x-.85,1.1,-1.55,x+.85,1.112,-1.02,rubber);d(x-.02,.2,-.99,x+.02,.88,-.972,dark);
  if(i%2===0){d(x+.5,1.112,-1.45,x+.82,1.27,-1.24,green);d(x+.49,1.27,-1.46,x+.83,1.305,-1.23,dark);d(x+.6,1.305,-1.36,x+.72,1.325,-1.33,steelL);d(x+.5,1.17,-1.239,x+.82,1.21,-1.236,orange)}
  else{for(let k=0;k<3;k++)tube(.028,.1,k%2?orange:steelL,x-.62+k*.075,1.162,-1.4,'y')}}
for(let i=1;i<8;i++){const x=-XW+i*2.5;d(x-.045,1.38,-1.63,x+.045,1.42,-.97,steelL);d(x-.05,1.1,-1.0,x+.05,1.42,-.955,orange);d(x-.05,1.1,-1.64,x+.05,1.42,-1.6,steelD)}
// crates: steel corner posts
for(const[x1,y1,z1,x2,y2,z2]of[[5.2,0,2.6,6.4,1.2,3.8],[5.4,1.2,2.8,6.2,2.0,3.6],[-7.2,0,4.2,-6.0,1.0,5.4],[-7.5,0,22,-5.5,1.05,23],[-3.5,0,19,-1.5,1.05,20]]){for(const x of[x1,x2])for(const z of[z1,z2])d(x-.035,y1,z-.035,x+.035,y2+.012,z+.035,steelD);if(!y1)shade((x1+x2)/2,.009,(z1+z2)/2,(x2-x1)*1.55,(z2-z1)*1.55)}
// bench by the back wall
haz(-2.52,.48,5.585,2.52,.56,5.6,14);
// gong racks: A-frames with a painted crossbar
for(const g of gongs){const{x,y,z}=g.pv.position,w=g.r+.28;tube(.03,w*2+.1,orange,x,y,z,'x');for(const sd of[-1,1])for(const f of[-1,1]){const a=new V3(x+sd*w,y+.02,z),b=new V3(x+sd*(w+.08),0,z+f*.5),L=a.distanceTo(b),m=new THREE.Mesh(new THREE.CylinderGeometry(.024,.024,L,16),steelL);m.quaternion.setFromUnitVectors(new V3(0,1,0),a.clone().sub(b).normalize());put(m,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)}shade(x,.009,z,w*2.6,1.4)}
// course: padded wall caps, hazard lips, take-off boards, floor arrows, tyre stacks
for(const[x1,x2,z]of[[.25,6,18.2],[4,XW,22.2]]){d(x1,2.6,z-.24,x2,2.7,z+.24,orange);d(x1,0,z-.215,x2,.9,z+.215,teal)}
for(const[x,z]of[[6,18.2],[4,22.2]])haz(x-.05,.0,z-.24,x+.05,2.62,z+.24,3);
haz(.25,.82,26.985,XW,.92,27.0,18);haz(.25,1.2,31.485,XW,1.31,31.5,18);d(.25,1.3,31.46,XW,1.33,32.04,orange);
haz(3,1.45,35.97,7,1.6,36,8);d(.25,2.6,35.95,XW,2.7,42.05,orange);for(const x of[3,7])haz(x-.06,0,35.975,x+.06,1.45,36,1);
d(.25,0,PIT0-.35,XW,.018,PIT0-.02,orange);d(.25,0,PIT1+.02,XW,.018,PIT1+.35,orange);
d(-XW,.55,34.12,-.25,.57,34.22,orange);d(-XW,1.1,32.92,-.25,1.12,33.02,orange);d(-XW,1.1,27.98,-.25,1.12,28.1,orange);
const arrowT=ctex(128,128,g=>{g.fillStyle='#ff7a2a';g.beginPath();g.moveTo(64,8);g.lineTo(116,62);g.lineTo(84,62);g.lineTo(84,120);g.lineTo(44,120);g.lineTo(44,62);g.lineTo(12,62);g.fill()}),arrowM=new THREE.MeshBasicMaterial({map:arrowT,transparent:true,opacity:.85,depthWrite:false});
const arrow=(x,z,r)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.1).rotateX(-Math.PI/2),arrowM);m.position.set(x,.012,z);m.rotation.y=r;scene.add(m)};
arrow(8,15.8,Math.PI);arrow(8,20.1,Math.PI/2);arrow(2.1,24.6,Math.PI);arrow(5,34,Math.PI);arrow(5,44.3,Math.PI);arrow(5,54,Math.PI/2);arrow(-5,54,0);arrow(-5,44,0);arrow(-5,25.6,0);
const tyre=new THREE.TorusGeometry(.33,.13,8,18).rotateX(Math.PI/2);
for(const[x,z,n]of[[9.3,57.6,4],[8.4,59.2,3],[-9.3,59.2,4],[-9.2,57.2,2],[-9.2,10,3],[2,9.3,2]]){for(let i=0;i<n;i++)put(new THREE.Mesh(tyre,i%3===1?orange:rubber),x+(i%2?.03:-.02),.13+i*.25,z);shade(x,.009,z,1.2,1.2);colliders.push({min:new V3(x-.42,0,z-.42),max:new V3(x+.42,n*.25,z+.42)})}
// door frame
for(const z of[ZF-.02,ZF+.52]){for(const x of[DX0-.06,DX1+.06])d(x-.08,0,z-.03,x+.08,DH+.14,z+.03,orange);d(DX0-.14,DH,z-.03,DX1+.14,DH+.14,z+.03,orange)}
// posters
const poster=(x,y,z,ry,a,b,bg,art)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.8),new THREE.MeshBasicMaterial({map:ctex(364,504,(g,w,h)=>{g.fillStyle='#fbf3df';g.fillRect(0,0,w,h);g.fillStyle=bg;g.fillRect(14,14,w-28,h-28);g.save();g.beginPath();g.rect(14,14,w-28,h-28);g.clip();art(g,w,h);g.restore();g.fillStyle='#fbf3df';g.textAlign='center';g.font='700 62px "Barlow Condensed",sans-serif';g.fillText(a,w/2,h-86,w-50);g.font='600 34px "Barlow Condensed",sans-serif';g.fillText(b,w/2,h-42,w-50)})}));m.position.set(x,y,z);m.rotation.y=ry;scene.add(m);statics.push(m)};
const rays=(g,w,c)=>{g.fillStyle=c;for(let i=0;i<14;i++){const a=i*Math.PI/7;g.beginPath();g.moveTo(w/2,200);g.lineTo(w/2+Math.cos(a)*500,200+Math.sin(a)*500);g.lineTo(w/2+Math.cos(a+.22)*500,200+Math.sin(a+.22)*500);g.fill()}};
const bull=(g,w)=>{for(const[r,c]of[[120,'#fbf3df'],[96,'#2d3a66'],[66,'#fbf3df'],[38,'#f04a2c']]){g.fillStyle=c;g.beginPath();g.arc(w/2,200,r,0,7);g.fill()}};
poster(-4.6,2.35,ZF-.012,Math.PI,'STOP, THEN SHOOT','moving shots miss','#2d3a66',(g,w)=>{rays(g,w,'#3d4d80');bull(g,w)});
poster(1.4,2.35,ZF-.012,Math.PI,'PULL DOWN','the spray climbs first','#c8432a',(g,w)=>{rays(g,w,'#e0603c');g.strokeStyle='#fbf3df';g.lineWidth=10;g.beginPath();g.moveTo(w/2,330);g.bezierCurveTo(w/2,240,w/2-60,190,w/2+20,130);g.stroke();for(const[x,y]of[[182,330],[182,290],[177,250],[163,215],[160,185],[172,155],[202,130]]){g.fillStyle='#1d1a30';g.beginPath();g.arc(x,y,13,0,7);g.fill()}});
poster(-9.965,2.35,12,Math.PI/2,'KEEP MOVING','missed targets cost 3 s','#2f7d85',(g,w)=>{rays(g,w,'#3f8f97');g.fillStyle='#ffc23c';for(let i=0;i<3;i++){g.beginPath();g.moveTo(90+i*60,110);g.lineTo(150+i*60,200);g.lineTo(90+i*60,290);g.lineTo(60+i*60,290);g.lineTo(120+i*60,200);g.lineTo(60+i*60,110);g.fill()}});
}

