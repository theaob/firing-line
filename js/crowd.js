// Firing Line: crowds. Up to a few dozen bystanders who stroll, shop, chat, take cover and run, drawn together as one body mesh and one ink hull.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
// A person is one low-poly figure; the shader swings the limbs, crouches it, hides the parts it does not wear and picks its colours.
const CROWD_N=IS_TOUCH?44:76,CROWD_LOD=IS_TOUCH?49:100; // how many people, and how near (metres, squared) they get the full figure
// pa: limb (0 body, 1-2 legs, 3-4 arms, 5 head), wearable (0 always, 1 cap, 2 apron, 3 long coat, 4 lookout's glasses and scarf, 5 shopping bag, 6 long hair), colour slot, below the joint
// far: the same figure with fewer sides and without the small things, for people a good way off
function crowdGeo(far){const few=(n,k)=>far?Math.max(k,Math.round(n*.55)):n,P0=[],N0=[],Q0=[],H=[[],[],[]],v=new V3();
  const add=(g,limb,opt,slot,low,hull=.009)=>{if(far&&hull===.006)return;const q=g.index?g.toNonIndexed():g,p=q.attributes.position,n=q.attributes.normal;for(let i=0;i<p.count;i++){P0.push(p.getX(i),p.getY(i),p.getZ(i));N0.push(n.getX(i),n.getY(i),n.getZ(i));Q0.push(limb,opt,slot,low);if(hull){H[0].push(p.getX(i)+n.getX(i)*hull,p.getY(i)+n.getY(i)*hull,p.getZ(i)+n.getZ(i)*hull);H[1].push(n.getX(i),n.getY(i),n.getZ(i));H[2].push(limb,opt,slot,low)}}};
  // a tube from height y1 to y2; o: x, z at the bottom, x2, z2 at the top, s sides, f flattening
  const cyl=(r1,r2,y1,y2,o={})=>{const{x=0,z=0,s=8,f=1,open=true}=o,x2=o.x2??x,z2=o.z2??z,g=new THREE.CylinderGeometry(r2,r1,y2-y1,few(s,4),1,open).scale(1,1,f),a=g.attributes.position;for(let i=0;i<a.count;i++){const up=a.getY(i)>0;a.setXYZ(i,a.getX(i)+(up?x2:x),a.getY(i)+(y1+y2)/2,a.getZ(i)+(up?z2:z))}return g},
   ball=(rx,ry,rz,x,y,z,a=9,b=6)=>new THREE.SphereGeometry(1,few(a,4),few(b,3)).scale(rx,ry,rz).translate(x,y,z),bx=(w,h,d,x,y,z)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z),face=(w,h,x,y,z)=>new THREE.PlaneGeometry(w,h).rotateY(Math.PI).translate(x,y,z),
   poly=(...v)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();return g};
  // body: a jacket with a hem, sloping shoulders, an open collar
  add(ball(.15,.1,.115,0,.9,0,9,5),0,0,1,0);add(cyl(.176,.15,.82,1.03,{s:10,f:.76}),0,0,0,0);add(cyl(.15,.178,1.03,1.27,{s:10,f:.72}),0,0,0,0);add(ball(.186,.1,.126,0,1.285,.004,11,6),0,0,0,0);add(cyl(.128,.05,1.31,1.425,{s:9,f:.74,z2:.012}),0,0,0,0,.005);add(cyl(.047,.044,1.36,1.48,{s:7,z:.01}),0,0,3,0,.005);
  add(poly(.052,1.4,-.066,-.052,1.4,-.066,0,1.16,-.138),0,0,5,0,0);add(bx(.012,.3,.008,0,1.0,-.135),0,0,4,0,0);
  // legs: hip .88, knee .46
  for(const s of[-1,1]){const l=s<0?1:2;add(cyl(.07,.092,.45,.9,{x:s*.09,x2:s*.082,s:8}),l,0,1,0);add(cyl(.062,.07,.07,.48,{x:s*.092,s:8}),l,0,1,1);add(bx(.105,.075,.26,s*.094,.038,-.05),l,0,4,1)}
  // arms: shoulder 1.34, elbow 1.07
  for(const s of[-1,1]){const l=s<0?3:4;add(ball(.068,.075,.07,s*.192,1.3,0,8,5),l,0,0,0);add(cyl(.05,.064,1.05,1.31,{x:s*.232,x2:s*.2,s:7}),l,0,0,0);add(cyl(.041,.051,.83,1.07,{x:s*.246,x2:s*.232,z:-.02,s:7}),l,0,0,1);add(ball(.036,.056,.044,s*.247,.785,-.028,6,5),l,0,3,1,.006)}
  // head, with hair that has a fringe
  add(ball(.094,.12,.104,0,1.565,-.004,11,8),5,0,3,0);add(ball(.108,.1,.112,0,1.632,.016,11,6),5,0,2,0);add(ball(.1,.1,.07,0,1.575,.058,9,5),5,0,2,0);add(bx(.15,.03,.03,.012,1.655,-.092),5,0,2,0,.004);
  for(const s of[-1,1]){add(face(.026,.034,s*.037,1.565,-.1125),5,0,4,0,0);add(face(.034,.009,s*.038,1.6,-.112),5,0,2,0,0);add(ball(.014,.026,.018,s*.095,1.56,.002,5,4),5,0,3,0,0)}add(ball(.012,.016,.018,0,1.54,-.108,5,4),5,0,3,0,0);add(face(.034,.007,0,1.503,-.104),5,0,4,0,0);
  // what some of them wear
  add(cyl(.124,.108,1.625,1.725,{z:.01,s:12,open:false}),5,1,0,0);add(bx(.17,.016,.12,0,1.64,-.135),5,1,0,0,.005);
  add(ball(.115,.17,.085,0,1.5,.05,9,6),5,6,2,0);for(const s of[-1,1])add(ball(.03,.12,.055,s*.098,1.51,-.01,6,5),5,6,2,0,.005);
  add(bx(.27,.52,.03,0,.95,-.138),0,2,5,0);for(const s of[-1,1])add(bx(.04,.26,.016,s*.075,1.28,-.128),0,2,5,0,0);
  add(cyl(.225,.165,.48,.98,{s:11,f:.82}),0,3,0,0);
  add(bx(.2,.045,.02,0,1.568,-.112),5,4,4,0,.004);add(cyl(.1,.082,1.35,1.465,{s:10,z:.006}),0,4,6,0,.006);add(bx(.06,.24,.03,.06,1.24,-.135),0,4,6,0,.005);
  add(bx(.1,.24,.2,.252,.6,-.03),4,5,6,1,.007);add(cyl(.03,.004,.72,.78,{x:.252,z:-.03,s:4}),4,5,5,1,0);
  const mk=(a,b,c)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b,3));g.setAttribute('pa',new THREE.Float32BufferAttribute(c,4));return g};
  return[mk(P0,N0,Q0),mk(...H)]}
// aC coat, aT trousers, aX (skin 0-1, hair 0-1, head turn, arms carrying), aO (1 cap or -1 long hair, apron, long coat, 1 lookout or -1 bag), aP (step phase, stride, crouch, hands over head)
const CROWD_V=`attribute vec4 pa;attribute vec3 aC;attribute vec3 aT;attribute vec4 aX;attribute vec4 aO;attribute vec4 aP;
vec3 cwR(vec3 v,vec2 p,float a){float s=sin(a),c=cos(a);float y=v.y-p.x,z=v.z-p.y;return vec3(v.x,c*y-s*z+p.x,s*y+c*z+p.y);}
void cwPose(inout vec3 p,float o){float l=pa.x,c=aP.z,st=aP.y,h=aP.w;vec2 O=vec2(1.,1.)*o;
  if(l>.5&&l<2.5){float q=aP.x+(l<1.5?0.:3.1416),a=sin(q)*.6*st+1.25*c,k=-(max(0.,cos(q))*.95*st+.1*st+2.1*c);if(pa.w>.5)p=cwR(p,vec2(.46,0.)*O,k);p=cwR(p,vec2(.88,0.)*O,a);}
  else{if(l>2.5&&l<4.5){float q=aP.x+(l<3.5?3.1416:0.),a=sin(q)*.5*st*(1.-h)*(1.-aX.w)+.35*aX.w*(1.-h)+2.25*h,k=(.25+.5*st)*(1.-h)+1.15*aX.w*(1.-h)+2.05*h;if(pa.w>.5){p=cwR(p,vec2(1.07,0.)*O,k);p.x*=1.-.55*h;}p=cwR(p,vec2(1.34,0.)*O,a);}
    if(l>4.5){float s=sin(aX.z),k=cos(aX.z);p=vec3(k*p.x+s*p.z,p.y,-s*p.x+k*p.z);p=cwR(p,vec2(1.44,0.)*O,-.45*c);}
    if(pa.y>2.5&&pa.y<3.5&&o>.5)p.y=.95+(p.y-.95)*(1.-.75*c);
    p=cwR(p,vec2(.88,0.)*O,-(.05+.1*st+.62*c));}
  if(o>.5){p.y-=.43*c;p.y+=abs(sin(aP.x))*.03*st;}}
float cwShow(){return pa.y<.5?1.:pa.y<1.5?step(.5,aO.x):pa.y>5.5?step(.5,-aO.x):pa.y<2.5?aO.y:pa.y<3.5?aO.z:pa.y<4.5?step(.5,aO.w):step(.5,-aO.w);}
`,CROWD_C=`{float s=pa.z;vPC=s<.5?aC:s<1.5?aT:s<2.5?(aX.y>.9?vec3(.55,.55,.62):mix(vec3(.018,.014,.03),vec3(.36,.17,.07),aX.y)):s<3.5?mix(vec3(.82,.53,.35),vec3(.22,.115,.07),aX.x):s<4.5?vec3(.018,.018,.032):s<5.5?vec3(.7,.63,.5):vec3(2.1,.52,.06);}`;
const crowdV=(s,col)=>(CROWD_V+(col?'varying vec3 vPC;\n':'')+s).replace('#include <begin_vertex>',`#include <begin_vertex>
  transformed*=cwShow();cwPose(transformed,1.);if(cwShow()<.5)transformed=vec3(0.,.6,0.);${col?CROWD_C:''}`).replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n  cwPose(objectNormal,0.);');
const COATS=[0x3f66c0,0xb03a68,0x3f9a78,0xd8702f,0x6a52b0,0xb59a5a,0x2a96a0,0xc8433a,0x7a90c8,0xe0ac48,0x9a4a88,0x3a5490,0xd8cdb8],TROUS=[0x33304a,0x3a4a6a,0x4a3a44,0x2a2c44,0x5a5264];
// near and far figures are separate meshes; every frame whoever is in front of the camera is written into one of them
function makeCrowd(L,n=CROWD_N){const A0={},LAY=[['aC',3],['aT',3],['aX',4],['aO',4],['aP',4]];for(const[k,s]of LAY)A0[k]=new THREE.InstancedBufferAttribute(new Float32Array(n*s),s);
  const mat=toonLit({}),f=mat.onBeforeCompile;mat.onBeforeCompile=function(sh,r){f.call(this,sh,r);sh.vertexShader=crowdV(sh.vertexShader,1);sh.fragmentShader='varying vec3 vPC;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n  diffuseColor.rgb*=vPC;totalEmissiveRadiance+=vPC*vec3(.05,.045,.05);')};mat.customProgramCacheKey=()=>'crowd'+GX.key;mat.emissive.setHex(0x06050c);
  const hm=new THREE.MeshBasicMaterial({color:inkMat.color.clone(),side:THREE.BackSide});hm.onBeforeCompile=sh=>{sh.vertexShader=crowdV(sh.vertexShader,0)};hm.customProgramCacheKey=()=>'crowdhull';
  const M0=new THREE.InstancedMesh(new THREE.BufferGeometry(),mat,n).instanceMatrix,sets=[0,1].map(far=>{const N=far?n:Math.min(n,24),[g,gh]=crowdGeo(far),at={};for(const[k,s]of LAY){at[k]=new THREE.InstancedBufferAttribute(new Float32Array(N*s),s);at[k].setUsage(THREE.DynamicDrawUsage);g.setAttribute(k,at[k]);gh.setAttribute(k,at[k])}const body=new THREE.InstancedMesh(g,mat,N),hull=new THREE.InstancedMesh(gh,hm,N);hull.instanceMatrix=body.instanceMatrix;body.instanceMatrix.setUsage(THREE.DynamicDrawUsage);body.receiveShadow=true;return{N,at,body,hull}});
  const hit=new THREE.InstancedMesh(new THREE.BoxGeometry(.42,1,.36).translate(0,.5,0),new THREE.MeshBasicMaterial(),n),b0=shadowBlob(0,0,0,.62,.62),sh=new THREE.InstancedMesh(b0.geometry.clone().applyMatrix4((b0.updateMatrix(),b0.matrix)),b0.material,n),all=[...sets.flatMap(q=>[q.body,q.hull]),sh,hit];
  for(const m of all){m.frustumCulled=false;m.userData.noInk=true}hit.visible=false;hit.userData.kind='friend';L.live.add(...all);
  const C={n,sets,M0,LAY,hit,sh,A0,list:[...Array(n)].map((_,i)=>({i,on:false})),...CROWD};C.clear();return C}
const _cm=new THREE.Matrix4(),_cq=new THREE.Quaternion(),_cs=new V3(),_cp=new V3(),_cy=new V3(0,1,0),_cc=new THREE.Color();
const CROWD={
 clear(){for(const p of this.list)p.on=false;this.used=0},
 // put one person down. o: st ('stand','walk','cower','flee'), x, z, yaw, route [[x,z]...], v, and what they look like
 add(o){if(this.used>=this.n)return null;const p=this.list[this.used++],r=Math.random,i=p.i;Object.assign(p,{on:true,st:'stand',x:0,y:0,z:0,yaw:0,ty:null,ph:r()*6.28,spd:0,c:0,h:0,arm:r()<.3?1:0,hd:0,v:1.1+r()*.5,route:null,ri:0,dir:1,off:[0,0],k:.93+r()*.12,t:r()*6,wait:0,gone:false,eye:null,vendor:false,bend:0},o);if(p.ty==null)p.ty=p.yaw;p.yaw0=p.yaw;
   const A0=this.A0,w=p.wear||{};_cc.setHex(w.coat??COATS[r()*COATS.length|0]).convertSRGBToLinear();A0.aC.setXYZ(i,_cc.r,_cc.g,_cc.b);_cc.setHex(w.trouser??TROUS[r()*TROUS.length|0]).convertSRGBToLinear();A0.aT.setXYZ(i,_cc.r,_cc.g,_cc.b);p.skin=w.skin??r();p.hair=w.hair??(r()<.12?1:r()*.55);
   A0.aO.setXYZW(i,w.cap??(r()<.2?1:r()<.42?-1:0),w.apron??0,w.long??(r()<.3?1:0),w.eye?1:w.bag??(r()<.3?-1:0));if(p.st==='cower'){p.c=1;p.h=1}return p},
 near(x,z,r){let n=0;for(const p of this.list)if(p.on&&!p.vendor&&!p.eye&&Math.hypot(p.x-x,p.z-z)<r)n++;return n},
 // a loud noise: whoever is close gets down, or runs a few steps and then gets down
 scare(x,z,r){for(const p of this.list)if(p.on&&p.st!=='cower'&&p.st!=='flee'&&!p.fear&&Math.hypot(p.x-x,p.z-z)<r){p.fear=.05+Math.random()*.5;p.from=[x,z]}},
 duck(p){p.st='cower';p.fear=0},
 hurt(i){const p=this.list[i];if(p)this.duck(p)},
 step(m,dt){const M=this.M0,X0=this.A0.aX,Y0=this.A0.aP,px=P.pos.x,pz=P.pos.z,py=P.pos.y;
  for(const p of this.list){if(!p.on){_cm.makeScale(0,0,0).setPosition(0,-60,0);M.array.set(_cm.elements,p.i*16);this.hit.setMatrixAt(p.i,_cm);this.sh.setMatrixAt(p.i,_cm);continue}
   p.t+=dt;let v=0;
   if(p.fear>0&&(p.fear-=dt)<=0){p.fear=0;if(p.vendor||p.st==='stand'&&Math.random()<.5)this.duck(p);else{const dx=p.x-p.from[0],dz=p.z-p.from[1],a=Math.atan2(dx,dz)+rnd(-.7,.7),q=rnd(1.4,3.6);p.st='flee';p.route=[[p.x+Math.sin(a)*q,p.z+Math.cos(a)*q]];p.ri=0;p.end='cower';p.solid=true;p.v=4.2}}
   if(p.st==='walk'||p.st==='flee'){if(p.wait>0){p.wait-=dt}else{const q=p.route[p.ri],tx=q[0]+p.off[0]-p.x,tz=q[1]+p.off[1]-p.z,d=Math.hypot(tx,tz);v=p.v*(p.lag||1);
      // step round whoever is in the way
      let sx=tx/(d||1),sz=tz/(d||1);const bx=px-p.x,bz=pz-p.z,bd=Math.hypot(bx,bz);if(bd<1.5&&py<1&&(bx*sx+bz*sz)>0&&p.st==='walk'){const rx=-sz,rz=sx,c=bx*rx+bz*rz>0?-.8:.8;sx+=rx*c;sz+=rz*c;v*=.75}
      const s=Math.min(d,Math.max(.4,p.spd)*dt),nx=p.x+sx*s,nz=p.z+sz*s;if(p.st==='walk'||!p.solid||spotFree(nx,p.y,nz)){p.x=nx;p.z=nz}else p.stuck=(p.stuck||0)+dt;p.ty=Math.atan2(-sx,-sz);
      if(d<.35||p.stuck>.4){p.stuck=0;p.ri+=p.dir;if(p.ri>=p.route.length||p.ri<0){if(p.st==='flee'){if(p.end==='cower')this.duck(p);else p.on=false;continue}if(p.loop)p.ri=0;else{p.dir*=-1;p.ri+=p.dir*2;if(p.route.length<2)p.ri=0}}if(p.stop&&Math.random()<p.stop)p.wait=rnd(1.5,4)}}}
   const low=p.st==='cower'?1:0,run=p.st==='flee'?1:0;p.c+=(low-p.c)*Math.min(1,dt*8);p.h+=((low||(run?.35:0))-p.h)*Math.min(1,dt*7);p.spd+=(v-p.spd)*Math.min(1,dt*7);p.ph+=p.spd*dt*(run?2.5:3.3);
   p.yaw+=angD(p.ty,p.yaw)*Math.min(1,dt*(run?10:5));
   // make room for the player, and the player for them
   if(Math.abs(p.y-py)<1){const dx=p.x-px,dz=p.z-pz,d=Math.hypot(dx,dz);if(d<.62&&d>.01&&!p.vendor){const o=.62-d;if(p.st!=='cower'&&!p.eye){const nx=p.x+dx/d*o*.6,nz=p.z+dz/d*o*.6;if(spotFree(nx,p.y,nz)){p.x=nx;p.z=nz}}const k=Math.min(o*.5,dt*2.6),q=P.pos.clone();q.x-=dx/d*k;q.z-=dz/d*k;if(!blocked(q,P.h)){P.pos.x=q.x;P.pos.z=q.z}}}
   const nod=p.st==='stand'?Math.sin(p.t*.7+p.i)*.55:p.st==='walk'?Math.sin(p.t*.5+p.i*2)*.3:0;p.hd+=((p.look??nod)-p.hd)*Math.min(1,dt*4);
   const w=low?Math.sin(p.t*31)*.006:0;_cq.setFromAxisAngle(_cy,p.yaw+(p.st==='stand'?Math.sin(p.t*.43+p.i)*.07:0));_cm.compose(_cp.set(p.x+w,p.y,p.z),_cq,_cs.setScalar(p.k));M.array.set(_cm.elements,p.i*16);this.sh.setMatrixAt(p.i,_cm);
   this.hit.setMatrixAt(p.i,_cm.compose(_cp.set(p.x,p.y,p.z),_cq,_cs.set(p.k,1.7-.62*p.c,p.k*(1+.5*p.c))));
   X0.setXYZW(p.i,p.skin,p.hair,p.hd,p.st==='flee'?0:p.arm*(1-p.h));Y0.setXYZW(p.i,p.ph,Math.min(1.25,p.spd/1.5),p.c,p.h)}
  this.hit.instanceMatrix.needsUpdate=this.sh.instanceMatrix.needsUpdate=true;this.pack()},
 // sort them into the near and the far mesh and leave out whoever is behind the camera
 pack(){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),l=this.vis||(this.vis=[]);l.length=0;for(const p of this.list)if(p.on){const dx=p.x-P.pos.x,dz=p.z-P.pos.z;if(dx*fx+dz*fz>-1.4){p.d2=dx*dx+dz*dz;l.push(p)}}l.sort((a,b)=>a.d2-b.d2);
  const c=[0,0],A0=this.A0,M=this.M0.array;for(const p of l){const s=p.d2<CROWD_LOD&&c[0]<this.sets[0].N?0:1,q=this.sets[s],j=c[s]++,B=q.body.instanceMatrix.array;for(let k=0;k<16;k++)B[j*16+k]=M[p.i*16+k];for(const[n,z]of this.LAY){const u=A0[n].array,v=q.at[n].array;for(let k=0;k<z;k++)v[j*z+k]=u[p.i*z+k]}}
  this.sets.forEach((q,s)=>{q.body.count=q.hull.count=c[s];q.body.visible=q.hull.visible=c[s]>0;q.body.instanceMatrix.needsUpdate=true;for(const[n]of this.LAY)q.at[n].needsUpdate=true})}};
