// Firing Line: enemy models, navigation, cover and behaviour.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- enemies ---------- */
// one draw call per body part: colours are baked into vertices, ink hulls into a second mesh
function bakePart(build,t=.009){const g=new THREE.Group();build(g);ink(g,t);const out=[];
  for(const hull of[false,true]){const P0=[],N0=[],C0=[],S0=[];g.updateMatrixWorld(true);g.traverse(o=>{if(!o.isMesh||(o.material===inkMat)!==hull)return;const q=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld),a=q.attributes,c=hull?null:o.material.color.clone().convertSRGBToLinear();
    for(let i=0;i<a.position.count;i++){P0.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));N0.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));if(c){C0.push(c.r,c.g,c.b);S0.push(o.material.userData.ss||0)}}});
    const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));q.setAttribute('normal',new THREE.Float32BufferAttribute(N0,3));if(!hull){q.setAttribute('color',new THREE.Float32BufferAttribute(C0,3));q.setAttribute('gxs',new THREE.Float32BufferAttribute(S0,1))}out.push(q)}return out}
const LEG=.45,FC={cloth:sm(0xa8433f),cloth2:sm(0x8a3638),vest:sm(0x2b2c40),pouch:sm(0x3b3d57),strap:sm(0x1c1c2c),pant:sm(0x4b5068),pant2:sm(0x3b4058),boot:sm(0x201f2e),hood:sm(0x4a2a36),mask:sm(0xe8e2ee),eye:sm(0xffb52e),acc:sm(0x2fc4b2),glove:sm(0x232434),gun:sm(0x2d3044),gun2:sm(0x4c526e)};
const FP={
 torso:bakePart(g=>{ell(.155,.105,.115,FC.pant2,0,.0,0,g);seg(P3(0,.04,0),P3(0,.3,.01),.128,.15,FC.cloth,g);
  for(const x of[-1,1]){ell(.075,.07,.08,FC.cloth,x*.175,.415,0,g);bm(.045,.2,.02,FC.strap,x*.09,.42,-.115,g,-.12)}
  ext([[-.125,.12],[.125,.12],[.15,.28],[.12,.43],[-.09,.45],[-.135,.3]],.3,FC.vest,g,.02);seg(P3(0,.42,-.005),P3(0,.5,0),.062,.055,FC.hood,g);
  for(const x of[-.09,0,.09])bm(.074,.11,.045,FC.pouch,x,.19,-.155,g);bm(.2,.03,.02,FC.acc,0,.335,-.152,g,-.15);
  bm(.24,.26,.09,FC.pouch,0,.29,.165,g);bm(.05,.13,.04,FC.strap,.1,.4,.17,g);cz(.004,.003,.16,FC.strap,0,0,g).position.set(.115,.5,.17);
  seg(P3(-.13,.035,.0),P3(.13,.035,0),.05,.05,FC.strap,g);bm(.06,.1,.08,FC.pouch,-.165,.0,-.02,g);bm(.05,.13,.09,FC.strap,.17,-.03,-.0,g)}),
 head:bakePart(g=>{ell(.102,.128,.118,FC.hood,0,.1,0,g);seg(P3(0,-.02,-.01),P3(0,.04,-.005),.075,.08,FC.hood,g);
  ext([[.04,-.015],[.1,.005],[.128,.05],[.118,.085],[.03,.085]],.135,FC.mask,g,.016);bm(.012,.05,.012,FC.acc,-.028,.035,-.137,g);bm(.012,.05,.012,FC.acc,.028,.035,-.137,g);
  seg(P3(-.048,.118,.092),P3(.048,.118,.092),.03,.03,FC.strap,g);for(const x of[-1,1])ell(.031,.02,.014,FC.eye,x*.038,.119,-.118,g);bm(.2,.026,.2,FC.strap,0,.12,.012,g)},.007),
 arms:bakePart(g=>{seg(P3(.185,.0,0),P3(.245,-.21,.07),.062,.05,FC.cloth,g);seg(P3(.245,-.21,.07),P3(.06,-.1,.24),.048,.038,FC.cloth2,g);seg(P3(.075,-.11,.225),P3(.045,-.075,.27),.043,.04,FC.glove,g);
  seg(P3(-.185,0,0),P3(-.215,-.19,.17),.062,.05,FC.cloth,g);seg(P3(-.215,-.19,.17),P3(-.0,-.075,.43),.048,.036,FC.cloth2,g);seg(P3(-.01,-.08,.42),P3(.03,-.055,.475),.04,.038,FC.glove,g);
  seg(P3(-.196,-.05,.045),P3(-.204,-.095,.085),.062,.06,FC.acc,g);
  const x=.045,q=new THREE.Group();q.position.x=x;g.add(q);ext([[-.02,-.03],[.4,-.03],[.4,.028],[-.02,.028]],.05,FC.gun,q,.006);ext([[.4,-.024],[.6,-.018],[.6,.02],[.4,.026]],.046,FC.gun2,q,.006);cz(.012,.012,.13,FC.gun,.6,0,q,0,10);cz(.018,.018,.05,FC.gun2,.71,0,q,0,10);
  ext([[.26,-.03],[.33,-.03],[.37,-.17],[.3,-.185]],.034,FC.gun2,q,.004);ext([[.13,-.03],[.18,-.03],[.16,-.12],[.11,-.115]],.034,FC.gun,q,.004);ext([[-.02,.022],[-.1,.024],[-.11,-.07],[-.08,-.075],[-.02,-.025]],.04,FC.gun2,q,.005);cz(.02,.02,.07,FC.gun,.16,.055,q,0,12)},.0075),
 thigh:bakePart(g=>{seg(P3(0,-.02,0),P3(0,-LEG+.03,0),.088,.064,FC.pant,g);bm(.05,.11,.1,FC.pant2,.075,-.2,0,g)}),
 shin:bakePart(g=>{seg(P3(0,.0,0),P3(0,-LEG+.08,0),.063,.05,FC.pant,g);ell(.055,.075,.035,FC.strap,0,-.01,-.052,g);seg(P3(0,-LEG+.16,0),P3(0,-LEG+.05,0),.058,.056,FC.boot,g);ext([[-.075,-LEG-.0],[.155,-LEG-.0],[.16,-LEG+.045],[.06,-LEG+.095],[-.07,-LEG+.095]],.09,FC.boot,g,.014)})};
const FOE_EM=0x05060b; // a touch of their own light, so they never melt into a dark corner
const hitM=new THREE.MeshBasicMaterial(),HG={head:new THREE.BoxGeometry(.24,.3,.27),torso:new THREE.BoxGeometry(.44,.58,.34),leg:new THREE.BoxGeometry(.19,.5,.2)};
const bangT=ctex(64,64,g=>{g.font='700 60px "Barlow Condensed",sans-serif';g.textAlign='center';g.lineWidth=9;g.strokeStyle='#1d1a30';g.strokeText('!',32,53);g.fillStyle='#ffcf3e';g.fillText('!',32,53)});
// the glowing cells on the back of the armoured kind
const packG=(()=>{const p=[];for(const s of[-1,1])for(const y of[-.075,.075]){const g=new THREE.CylinderGeometry(.069,.069,.105,12,1,true).toNonIndexed();g.translate(s*.1,y,0);p.push(...g.attributes.position.array)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));return g})();
function mkFoe(x,z,yaw,zone=arenaZone,kind='raider',FPx){const Kd=FOE[kind];FPx=FPx||Kd.P;const root=new THREE.Group(),mat=toonLit({vertexColors:true,defines:{RIM:1}}),hit=[],e={root,mat,hit,K:Kd,kind};scene.add(root);root.scale.setScalar(FPx===Kd.P?Kd.size:1);mat.emissive.setHex(FOE_EM);
  const part=(k,par)=>{const g=new THREE.Group();const q=new THREE.Mesh(FPx[k][0],mat);q.castShadow=q.receiveShadow=true;g.add(q,new THREE.Mesh(FPx[k][1],inkMat));par.add(g);return g},hb=(k,zone,par,y,z0=0)=>{const m=new THREE.Mesh(HG[k],hitM);m.visible=false;m.position.set(0,y,z0);m.userData={kind:'enemy',zone,e};par.add(m);hit.push(m)};
  root.rotation.order='YXZ';e.body=new THREE.Group();root.add(e.body);e.hips=new THREE.Group();e.body.add(e.hips);e.up=part('torso',e.hips);e.head=part('head',e.up);e.head.position.y=.51;e.arms=part('arms',e.up);e.arms.position.y=.46;
  e.legs=[-1,1].map(sd=>{const th=part('thigh',e.hips);th.position.x=sd*.095;const sh=part('shin',th);sh.position.y=-LEG;hb('leg','leg',th,-.24);hb('leg','leg',sh,-.24);return{th,sh,sd}});
  if(Kd.armour&&FPx===Kd.P){e.pack=new THREE.Mesh(packG,new THREE.MeshBasicMaterial({color:0xff6a2a}));e.pack.position.set(0,.28,.32);e.pack.userData.noInk=true;e.up.add(e.pack)}
  hb('torso','body',e.up,.22);hb('head','head',e.head,.1);
  e.shadow=shadowBlob(0,.012,0,.6,.6);root.add(e.shadow);e.bang=new THREE.Sprite(new THREE.SpriteMaterial({map:bangT,depthTest:false}));e.bangM=e.bang.material;e.bang.scale.set(.42,.42,1);e.bang.position.y=2.15;e.bang.visible=false;root.add(e.bang);
  Object.assign(e,{z:zone,pos:new V3(x,zone.y,z),yaw,ty:yaw,hp:Kd.hp,state:'patrol',t:0,c:0,ct:0,ph:0,spd:0,pit:0,ready:0,path:null,pi:0,cv:null,burst:0,shotT:0,aimT:0,mag:4,peeks:0,flinch:0,sus:0,see:false,seeT:Math.random()*.1,lost:0,dead:0,fall:1,stepT:0});
  poseFoe(e,0);if(FPx===Kd.P)foes.push(e);return e}
function poseFoe(e,dt){const H=.9-.42*e.c,mv=Math.min(1,e.spd/3.2),lean=.1+.16*mv+.28*e.c;
  e.root.position.copy(e.pos);e.root.rotation.y=e.yaw;
  e.hips.position.y=H+Math.abs(Math.sin(e.ph))*.035*mv;
  for(const L of e.legs){const a=e.ph+(L.sd>0?Math.PI:0),f=Math.sin(a)*.34*mv+(1-mv)*(L.sd*-.09-(L.sd>0?.12*e.c:-.16*e.c)),lift=Math.max(0,Math.cos(a))*.16*mv,dy=e.hips.position.y-.012-lift,D=Math.min(LEG*2-.004,Math.hypot(f,dy)),th=Math.atan2(f,dy),k=Math.acos(Math.min(1,D/(2*LEG)));
    L.th.rotation.x=th+k;L.sh.rotation.x=-2*k;L.th.rotation.z=L.sd*.05*(1+e.c)}
  e.up.rotation.x=-lean+e.flinch*.5;e.up.rotation.y=Math.sin(e.ph)*.09*mv+e.flinch*.3;
  e.arms.rotation.x=lean+e.pit*(1-e.ready*.0)-e.ready*.62+(e.kick||0)*.08;e.head.rotation.x=lean*.85+e.pit*.7;
  if(e.state==='blind'){const q=clock*7+e.sway;e.arms.rotation.x+=.95+Math.sin(q)*.1;e.head.rotation.x-=.75;e.up.rotation.z=Math.sin(q*.45)*.16;e.up.rotation.x-=.22}else e.up.rotation.z=0}
/* -- navigation: one zone per floor, a half-metre grid, A*, then straightened -- */
function mkZone(x0,z0,x1,z1,y,cols,holes=[]){const Z={x0,z0,y,w:Math.round((x1-x0)*2),h:Math.round((z1-z0)*2),covers:[]},near=cols.filter(b=>b.max.x>x0-1&&b.min.x<x1+1&&b.max.z>z0-1&&b.min.z<z1+1&&b.max.y>y+.3&&b.min.y<y+1.8);
  Z.b=new Uint8Array(Z.w*Z.h);for(let j=0;j<Z.h;j++)for(let i=0;i<Z.w;i++){const x=x0+i*.5+.25,z=z0+j*.5+.25;Z.b[j*Z.w+i]=near.some(b=>x>b.min.x-.36&&x<b.max.x+.36&&z>b.min.z-.36&&z<b.max.z+.36)||holes.some(q=>x>q[0]-.3&&x<q[2]+.3&&z>q[1]-.3&&z<q[3]+.3)?1:0}
  return Z}
// standing points round an obstacle: low ones are fired over, tall ones are leaned round
function addCover(Z,x1,z1,x2,z2,low){const add=(x,z,sx,sz)=>{GN=Z;if(x>Z.x0&&z>Z.z0&&x<Z.x0+Z.w/2&&z<Z.z0+Z.h/2&&!Z.b[cellOf(x,z)])Z.covers.push({p:new V3(x,Z.y,z),low,sx,sz,by:null})},cx=(x1+x2)/2,cz=(z1+z2)/2,wide=x2-x1>z2-z1;
  if(!low){add(cx,z1-.55,0,-1);add(cx,z2+.55,0,1);add(x1-.55,cz,-1,0);add(x2+.55,cz,1,0);return}
  const n=l=>l>3?[.17,.5,.83]:[.25,.75];for(const f of wide?n(x2-x1):[.5])for(const sd of[-1,1])add(x1+(x2-x1)*f,sd<0?z1-.55:z2+.55,0,sd);for(const f of wide?[.5]:n(z2-z1))for(const sd of[-1,1])add(sd<0?x1-.55:x2+.55,z1+(z2-z1)*f,sd,0)}
let GN; // the zone the current enemy is thinking in
const cellOf=(x,z)=>{const i=Math.max(0,Math.min(GN.w-1,Math.floor((x-GN.x0)*2))),j=Math.max(0,Math.min(GN.h-1,Math.floor((z-GN.z0)*2)));return j*GN.w+i};
function freeCell(c){if(!GN.b[c])return c;const ci=c%GN.w,cj=c/GN.w|0;for(let r=1;r<32;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const x=ci+i,y=cj+j;if(x>=0&&y>=0&&x<GN.w&&y<GN.h&&!GN.b[y*GN.w+x])return y*GN.w+x}return c}
const cellPos=c=>new V3(GN.x0+(c%GN.w)*.5+.25,GN.y,GN.z0+(c/GN.w|0)*.5+.25);
function walkable(a,b){const L=Math.hypot(b.x-a.x,b.z-a.z),n=Math.ceil(L/.15);for(let i=0;i<=n;i++){const t=n?i/n:0;if(GN.b[cellOf(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t)])return false}return true}
function navPath(from,to){const s0=freeCell(cellOf(from.x,from.z)),g0=freeCell(cellOf(to.x,to.z)),N=GN.w*GN.h,G=new Float32Array(N).fill(1e9),par=new Int32Array(N).fill(-1),done=new Uint8Array(N),heap=[];
  const gx=g0%GN.w,gz=g0/GN.w|0,hh=c=>{const a=Math.abs(c%GN.w-gx),b=Math.abs((c/GN.w|0)-gz);return a+b-.586*Math.min(a,b)};
  const push=(f,c)=>{let i=heap.push([f,c])-1;while(i){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}},pop=()=>{const r=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let i=0;for(;;){let m=i,a=2*i+1;if(a<heap.length&&heap[a][0]<heap[m][0])m=a;if(a+1<heap.length&&heap[a+1][0]<heap[m][0])m=a+1;if(m===i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return r};
  G[s0]=0;push(hh(s0),s0);while(heap.length){const c=pop()[1];if(done[c])continue;done[c]=1;if(c===g0)break;const x=c%GN.w,z=c/GN.w|0;
    for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){if(!i&&!j)continue;const nx=x+i,nz=z+j;if(nx<0||nz<0||nx>=GN.w||nz>=GN.h)continue;const n=nz*GN.w+nx;if(GN.b[n]||(i&&j&&(GN.b[z*GN.w+nx]||GN.b[nz*GN.w+x])))continue;const g=G[c]+(i&&j?1.414:1);if(g<G[n]){G[n]=g;par[n]=c;push(g+hh(n),n)}}}
  if(s0!==g0&&par[g0]<0)return null;const pts=[];for(let c=g0;c>=0&&c!==s0;c=par[c])pts.push(cellPos(c));pts.reverse();if(!GN.b[cellOf(to.x,to.z)]){pts.pop();pts.push(new V3(to.x,GN.y,to.z))}
  const out=[];let a=from;for(let i=0;i<pts.length;){let k=i;for(let q=pts.length-1;q>i;q--)if(walkable(a,pts[q])){k=q;break}out.push(pts[k]);a=pts[k];i=k+1}return out}
// segment against the room's solid boxes
function losClear(ax,ay,az,bx,by,bz){const dx=bx-ax||1e-9,dy=by-ay||1e-9,dz=bz-az||1e-9;for(let i=0;i<colliders.length;i++){if(colliders[i].clear)continue;const l=colliders[i].min,h=colliders[i].max;
  let u=(l.x-ax)/dx,v=(h.x-ax)/dx,t0=u<v?u:v,t1=u<v?v:u;u=(l.y-ay)/dy;v=(h.y-ay)/dy;t0=Math.max(t0,u<v?u:v);t1=Math.min(t1,u<v?v:u);if(t0>=t1)continue;u=(l.z-az)/dz;v=(h.z-az)/dz;t0=Math.max(t0,u<v?u:v,0);t1=Math.min(t1,u<v?v:u,1);if(t0<t1)return false}return true}
const arenaZone=mkZone(AX-14,ANZ,AX+14,AZ,0,colliders.filter(b=>b.min.x>=AX-14.5));
for(const c of LOWC)addCover(arenaZone,AX+c[0],c[1],AX+c[2],c[3],true);for(const c of PILL)addCover(arenaZone,AX+c[0],c[1],AX+c[2],c[3],false);
arenaZone.covers=arenaZone.covers.filter(c=>c.p.z>-17);
const eyeY=()=>P.pos.y+P.h-.14;
function peekSpot(cv){if(cv.low)return losClear(cv.p.x,cv.p.y+1.5,cv.p.z,P.pos.x,P.pos.y+1.5,P.pos.z)?cv.p:null;
  for(const s of Math.random()<.5?[1,-1]:[-1,1]){const q=new V3(cv.p.x+(cv.sx?0:s*1.05),cv.p.y,cv.p.z+(cv.sx?s*1.05:0));if(!GN.b[cellOf(q.x,q.z)]&&losClear(q.x,q.y+1.5,q.z,P.pos.x,P.pos.y+1.5,P.pos.z))return q}return null}
function pickCover(e,closer){let best=null,bs=1e9;for(const cv of e.z.covers){if(cv.by&&cv.by!==e||cv===e.cv)continue;const d=Math.hypot(cv.p.x-P.pos.x,cv.p.z-P.pos.z);if(d<4.5||d>24)continue;
  if(losClear(P.pos.x,P.pos.y+1.6,P.pos.z,cv.p.x,cv.p.y+(cv.low?.85:1.4),cv.p.z)||!peekSpot(cv))continue;const s=Math.abs(d-(closer?7:11))*.7+Math.hypot(cv.p.x-e.pos.x,cv.p.z-e.pos.z)*.45+Math.random()*4;if(s<bs){bs=s;best=cv}}return best}
/* -- sound placed in the room -- */
function at(pos,fn,ref=7){if(!AC)return;const dx=pos.x-P.pos.x,dz=pos.z-P.pos.z,d=Math.hypot(dx,dz)||1,side=(dx*Math.cos(P.yaw)-dz*Math.sin(P.yaw))/d,g=AC.createGain();g.gain.value=Math.min(1,ref/(ref+d));let o=g;if(AC.createStereoPanner){o=AC.createStereoPanner();o.pan.value=side*.75;g.connect(o)}o.connect(master);sfxOut=g;try{fn()}finally{sfxOut=null}}
Object.assign(sfx,{foeShot(p=1){const t=AC.currentTime;nz(t,.22,'lowpass',2700*p,.8,.75,.13/Math.sqrt(p));osc(t,'triangle',190*p,50,.55,.1/p);nz(t,.5,'bandpass',520,.8,.18,.45)},whizz(){if(!AC)return;const t=AC.currentTime;nz(t,.12,'bandpass',3200+Math.random()*1200,5,.35,.09)},hurt(){if(!AC)return;const t=AC.currentTime;nz(t,.14,'lowpass',700,1,.6,.11);osc(t,'sine',150,60,.4,.14)},alert(){const t=AC.currentTime;osc(t,'square',520,780,.12,.09);osc(t+.1,'square',780,700,.1,.12)},heart(){if(!AC)return;const t=AC.currentTime;osc(t,'sine',62,40,.9,.13);osc(t+.17,'sine',54,34,.6,.15)},breath(){if(!AC)return;const t=AC.currentTime;nz(t,.7,'bandpass',900,1.1,.16,.6)},body(){const t=AC.currentTime;nz(t,.2,'lowpass',260,1,.8,.16);nz(t+.06,.1,'bandpass',900,1,.2,.08)}});
/* -- behaviour -- */
const setState=(e,s,t=0)=>{e.state=s;e.t=t};
const claim=(e,cv)=>{if(e.cv)e.cv.by=null;e.cv=cv;if(cv)cv.by=e};
function goTo(e,p){if(e.z)GN=e.z;e.path=navPath(e.pos,p);e.pi=0;return e.path}
function wake(e,delay=0){if(e.state!=='patrol')return;setState(e,'react',.32+delay);e.inv=null;e.bang.material=e.bangM;e.bang.visible=delay<.05;if(delay<.05)at(e.pos,()=>sfx.alert())}
function alertAll(src){if(A.mode==='mission')MS.f.loud=1;wake(src);let k=0;const r=A.mode==='mission'&&MS.def.veil?27*storm():1e9;for(const o of foes)if(o!==src&&o.state==='patrol'&&!o.off&&o.pos.distanceTo(src.pos)<r&&!(A.mode==='mission'&&MS.def.apart&&MS.def.apart(src,o)))wake(o,.35+.25*k++)}
// wounded without a bang: the others only hear about it if he lives long enough to shout
function hurtQuietly(e){wake(e);e.shout=.9}
// a silenced round landing close by makes a guard look round
function whiz(p){for(const e of foes)if(e.state==='patrol'&&!e.off&&e.pos.distanceTo(p)<(sneaking()?5:3.2)){if(sneaking()){curious(e,p);continue}e.sus+=.45;e.path=null;e.wait=1.6;facePlayer(e)}}
function noise(r){if(A.mode==='mission'&&MS.def.onNoise)MS.def.onNoise(r);r*=storm();for(const e of foes)if(e.state==='patrol'&&!e.off&&e.pos.distanceTo(P.pos)<r){alertAll(e);break}}
// are you somewhere this one can walk to?
const inMyArea=e=>{const z=e.z;return!z||P.pos.x>z.x0-.5&&P.pos.x<z.x0+z.w/2+.5&&P.pos.z>z.z0-.5&&P.pos.z<z.z0+z.h/2+.5&&Math.abs(P.pos.y-z.y)<2.6};
function relocate(e,closer){if(e.z)GN=e.z;if(e.K.armour){claim(e,null);e.path=null;setState(e,'stalk',0);e.aimT=rnd(.5,.9);e.burst=0;return}const cv=pickCover(e,closer);if(cv){claim(e,cv);if(goTo(e,cv.p)){setState(e,'move',9);return}}claim(e,null);if(e.mag<=0){setState(e,'reload',1.9);at(e.pos,()=>sfx.magOut());return}
  // nobody in sight and nowhere better to stand: hold the spot with the gun up, or go and look. Never stand in a gunfight with a wall
  if(!e.see&&e.lost>1.4){const go=inMyArea(e)&&Math.random()<e.K.push*.6;setState(e,go?'push':'cover',go?0:rnd(1.6,3.4));return}
  // in the open with others already shooting: wait for a turn
  if(e.see&&A.mode==='mission'&&e.z&&!e.K.boss&&shooters()>=(S.diff==='hard'?3:2)){setState(e,'cover',rnd(.5,1.1));e.exp=0;return}
  setState(e,'duel',0);e.aimT=rnd(.3,.5);e.burst=0}
// how many are shooting, or about to: those who have lost sight of you do not keep the others waiting
const shooters=()=>foes.filter(e=>(e.state==='peek'||e.state==='duel')&&(e.see||e.lost<1)).length;
// what a round from m towards p meets first, if anything (within len metres)
function foeRay(m,p,len){ray.set(m,p.clone().sub(m).normalize());ray.far=len;return ray.intersectObjects(statics,false)[0]}
function foeFire(e){e.shots=(e.shots||0)+1;e.root.updateMatrixWorld(true);const kd=e.K,m=e.arms.localToWorld(new V3(.045,0,-kd.muz)),k=Math.random()*3|0;emit(worldFx,T.flash[k],m,new V3(),{s0:.34,s1:.42,life:.05});at(e.pos,()=>sfx.foeShot(kd.pitch),9);e.kick=1;if(flashLight.intensity<1.5){flashLight.position.copy(m);flashLight.intensity=4*FLASH_K;flashOwn=0}
  if(e.tg){ESC.fire(e,e.tg,m);return}
  const d=e.pos.distanceTo(P.pos),spd=Math.hypot(P.vel.x,P.vel.z),chest=new V3(P.pos.x,P.pos.y+P.h*.62,P.pos.z),eye=new V3(P.pos.x,eyeY(),P.pos.z);
  const sy=e.pos.y+1.55-.62*e.c,seeC=losClear(e.pos.x,sy,e.pos.z,chest.x,chest.y,chest.z),seeH=losClear(e.pos.x,sy,e.pos.z,eye.x,eye.y,eye.z);
  const far=kd.near?Math.max(.12,Math.min(1,1.5-d/kd.near*.75)):1;let pr=kd.acc*Math.max(.2,.86-d*(kd.laser?.008:.022))*(e.first?.45:1)*(1-.5*Math.min(1,spd/5))*(P.h<1.6?.8:1)*(P.ground?1:.6)*(seeC?1:.45)*DF.acc;e.first=false;
  const tgt=(seeC?chest:eye).clone();
  if(A.mode==='mission'&&MS.L.glass){ray.set(m,tgt.clone().sub(m).normalize());ray.far=m.distanceTo(tgt);const g=ray.intersectObject(MS.L.glass.mesh)[0];if(g)MS.L.glass.hit(g.instanceId)}
  // a round only reaches you if nothing you can see is in its way: the same things that stop yours
  let h=null,end;if((seeC||seeH)&&A.state==='fight'&&Math.random()<pr*(FL.has()?.6+.4*lit:1)){h=foeRay(m,tgt,m.distanceTo(tgt));if(!h){tracer(m,tgt);hurtPlayer(kd.dmg*DF.dmg*far*rnd(.8,1.2)*(A.mode==='mission'?.6:1),e.pos);return}end=h.point}
  if(!h){const off=new V3(rnd(-1,1),rnd(-.35,.8),rnd(-1,1)).normalize().multiplyScalar(rnd(.4,.9)),aim=tgt.add(off);h=foeRay(m,aim,60);end=h?h.point:m.clone().addScaledVector(aim.sub(m).normalize(),40)}tracer(m,end);
  if(h){const n=h.face.normal.clone().transformDirection(h.object.matrixWorld);addDecal(h.point,n,.12,h.object.userData.kind);impact(h.object.userData.kind,h.point,n)}if(seeC||seeH)sfx.whizz();
  for(let i=1;i<(kd.pellets||0);i++){const q=end.clone().add(new V3(rnd(-1,1),rnd(-.6,.6),rnd(-1,1)).multiplyScalar(d*.07)),g=foeRay(m,q,60);tracer(m,g?g.point:q)}}
function hurtPlayer(d,from){if(A.state!=='fight')return;if(A.mode==='mission')MS.dmg+=d;const was=A.hp;A.hp=Math.max(0,A.hp-d);A.calm=0;if(was>=35&&A.hp<35&&A.hp>0&&!A.told){A.told=1;pop('Get to cover',true)}A.hurtA=Math.min(1,A.hurtA+.5);A.flinch=.012;sfx.hurt();
  const a=Math.atan2(from.x-P.pos.x,-(from.z-P.pos.z))+P.yaw,el=$('dmg').children[A.di=((A.di||0)+1)%4];el.style.transform=`rotate(${a}rad)`;el.style.transition='none';el.style.opacity=1;void el.offsetWidth;el.style.transition='opacity 1.1s ease-in';el.style.opacity=0;if(A.hp<=0)arenaOver(false)}
function downFoe(e,dir,text,head){claim(e,null);setState(e,'dead');laser(e,false);e.dead=0;e.bang.visible=false;if(e.pack)e.pack.material.color.setHex(0x3a2430);const f=-Math.sin(e.yaw)*dir.x-Math.cos(e.yaw)*dir.z;e.fall=f<0?1:-1;e.side=rnd(-.35,.35);pop(text,head);hudFoes();if(A.mode==='mission')MS.foeDown(e)}
function hurtFoe(e,zone,dir,dist,d0){if(e.state==='dead')return;// silenced rounds are weaker, except on someone who has not raised the alarm; a head shot on him always drops him
  const unaware=e.state==='patrol'||e.shout>0;let d=zone==='head'?(unaware?999:cur.dmg[0]):(zone==='leg'?cur.dmg[2]:cur.dmg[1])*(cur.sil&&!unaware?.85:1);if(d0!=null)d=unaware&&zone==='head'?999:d0;
  // slab armour turns most of it from the front; the pack on the back does not
  if(e.K.armour){const back=-Math.sin(e.yaw)*dir.x-Math.cos(e.yaw)*dir.z>.3;d=Math.min(d,300)*(back&&zone!=='leg'?1.7:zone==='head'?.6:zone==='leg'?.6:.42);if(back)sfx.hiss(.5);else{sfx.clank();if(!e.told&&A.mode==='mission'){e.told=1;MS.tip('Armour. Aim for the head, or get behind it')}}}A.hits++;if(zone==='head')A.heads++;e.hp-=d;e.flinch=1;e.mat.emissive.setHex(0x553344);e.flash=.07;sfx.thunk(dist);sfx.tick(zone==='head');flashHit(zone==='head');
  if(e.hp<=0&&e.K.boss){e.hp=1;MS.def.yield(MS,e);return} // gives up instead
  if(e.hp<=0){A.kills++;downFoe(e,dir,zone==='head'?'Headshot':'Down',zone==='head');return}
  if(e.state==='patrol'){cur.sil?hurtQuietly(e):alertAll(e)}else if((e.state==='peek'||e.state==='duel')&&Math.random()<.45&&e.cv)setState(e,'back')}
function walk(e,dt,v){v*=e.K.v;const w=e.path&&e.path[e.pi];if(!w){e.want=0;return true}const dx=w.x-e.pos.x,dz=w.z-e.pos.z,d=Math.hypot(dx,dz);if(d<.12+v*dt){e.pi++;if(e.pi>=e.path.length){e.path=null;return true}return false}e.want=v;e.ty=Math.atan2(-dx,-dz);const s=Math.min(d,e.spd*dt);e.pos.x+=dx/d*s;e.pos.z+=dz/d*s;return false}
function facePlayer(e){const q=e.tg?e.tg.pos:P.pos;e.ty=Math.atan2(-(q.x-e.pos.x),-(q.z-e.pos.z))}
const angD=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
function gunfight(e,dt){if(e.K.laser&&e.aimT<e.K.aim*.35&&e.burst<=0)e.aimT=Math.max(e.aimT,e.steady?0:e.K.aim*.35),e.steady=1;facePlayer(e);e.ready0=0;const m=1.45;if(e.see)e.lost=0;else e.lost+=dt;
  if(e.burst>0){e.shotT-=dt;if(e.shotT<=0&&Math.abs(angD(e.ty,e.yaw))<.25){foeFire(e);e.burst--;e.shotT=e.K.gap;if(!e.burst){e.mag--;e.pick=Math.random();e.aimT=rnd(.35,.7)*e.K.aim;e.vol--;return e.vol<=0}}return false}
  if(e.see&&Math.abs(angD(e.ty,e.yaw))<.2)e.aimT-=dt/DF.aim;if(e.aimT<=0&&e.lost<.6){e.steady=0;e.burst=e.K.n+(Math.random()*(e.K.r+.999)|0);e.shotT=0;e.first=true}return e.lost>1.4}
function think(e,dt){GN=e.z;e.seeT-=dt;if(e.seeT<=0){e.seeT=.1;const y=e.pos.y+1.55-.62*e.c;e.seeC=losClear(e.pos.x,y,e.pos.z,P.pos.x,P.pos.y+P.h*.6,P.pos.z);e.see=e.seeC||losClear(e.pos.x,y,e.pos.z,P.pos.x,eyeY(),P.pos.z);{const far=A.mode==='mission'&&MS.def.sight?MS.def.sight():0;if(far&&e.pos.distanceTo(P.pos)>far)e.see=e.seeC=false}
    // somebody you are looking after makes a target too: when they are closer, when you cannot be seen, or by chance
    const w=ESC.who();e.tg=null;if(w&&e.state!=='patrol'&&!w.there&&(w.mode==='follow'||w.mode==='wait'||w.mode==='run')&&losClear(e.pos.x,y,e.pos.z,w.pos.x,w.pos.y+1.1-.5*w.c,w.pos.z)&&(!e.see||w.pos.distanceTo(e.pos)+5<e.pos.distanceTo(P.pos)||e.pick>.6)){e.tg=w;e.see=e.seeC=true}
    // coming across a body
    if(e.state==='patrol'&&!e.off){let b=false;for(const o of foes)if(o.state==='dead'&&o.dead>=1&&o.z===e.z&&!(o.asleep&&e.inv&&e.inv.wake)){const dx=o.pos.x-e.pos.x,dz=o.pos.z-e.pos.z,q=Math.hypot(dx,dz);if(q<13&&Math.abs(angD(Math.atan2(-dx,-dz),e.yaw))<.85&&losClear(e.pos.x,y,e.pos.z,o.pos.x,o.pos.y+.35,o.pos.z)){b=o;break}}e.found=b?(e.found||0)+.1:0;if(e.found>.6)b.asleep?findSleeper(e,b):alertAll(e)}
    if(ALLY.list.length&&e.state!=='patrol'){const q=ALLY.mark(e,y);if(q){e.tg=q;e.see=e.seeC=true}}}
  e.t-=dt;e.want=0;e.ct=0;e.ready0=1;const d=e.pos.distanceTo(P.pos),over=A.state!=='fight';
  switch(e.state){
  case'patrol':{if(e.inv)investigate(e,dt);else if(e.route&&!e.path){if(e.wait>0){e.wait-=dt;e.ty=(e.look??Math.PI)+Math.sin(A.t*1.3+e.ri*2)*.5}else{e.ri=(e.ri+1)%e.route.length;goTo(e,e.route[e.ri]);e.wait=rnd(1.6,2.8)}}if(e.path&&!e.inv)walk(e,dt,1.35);if(e.off)break;
    const toP=Math.atan2(-(P.pos.x-e.pos.x),-(P.pos.z-e.pos.z)),cone=Math.abs(angD(toP,e.yaw))<.95,loud=P.ground&&Math.hypot(P.vel.x,P.vel.z)>3.6&&d<6*storm();e.sus=Math.max(0,e.sus+(e.see&&cone?dt*DF.see*(A.mode==='mission'?(d<8?3:d<16?1.2:.55)*(P.h<1.6?.6:1)*seenK():d<9?3:1.5):loud?dt*2:-dt*(sneaking()?.28:.5)));if(sneaking()&&e.sus>.4&&(e.see&&cone||loud))curious(e,P.pos);if(e.sus>1&&!over)alertAll(e);break}
  case'react':facePlayer(e);if(e.t<=0){e.bang.visible=false;relocate(e)}break;
  case'move':if(walk(e,dt,3.6)){setState(e,'cover',rnd(.35,.9))}else if(e.see&&d<5.5&&e.mag>0&&!over){e.path=null;setState(e,'duel');e.aimT=.35;e.burst=0;e.vol=2;e.lost=0}else if(e.t<0)relocate(e);break;
  case'cover':facePlayer(e);e.ct=e.cv&&e.cv.low?1:0;if(over)break;
    if(e.mag<=0){setState(e,'reload',1.9);at(e.pos,()=>sfx.magOut());break}
    e.exp=e.see?(e.exp||0)+dt:0;if(e.exp>.45&&e.c>.7||e.exp>.45&&!e.ct){e.exp=0;if(shooters()<(A.mode==='mission'?2:3)){setState(e,'duel');e.aimT=.3;e.burst=0;e.vol=1;e.lost=0}else relocate(e);break}
    if(e.t<=0){if(e.peeks>=2&&Math.random()<.55){e.peeks=0;relocate(e,Math.random()<e.K.push);break}if(shooters()>=2){e.t=.35;break}const q=e.cv&&peekSpot(e.cv);if(!q){relocate(e,true);break}e.peeks++;setState(e,'peek');e.path=q===e.cv.p?null:[q];e.pi=0;e.aimT=rnd(.3,.55);e.burst=0;e.vol=Math.random()<.35?2:1;e.lost=0}break;
  case'peek':if(e.path){walk(e,dt,2.4);facePlayer(e);e.ready0=0;break}if(over){setState(e,'back');break}if(gunfight(e,dt))setState(e,'back');break;
  case'back':facePlayer(e);if(!e.cv){relocate(e);break}if(e.cv.low){setState(e,'cover',rnd(.9,2.1));break}if(!e.path){e.path=[e.cv.p];e.pi=0}if(walk(e,dt,2.8)){setState(e,'cover',rnd(.9,2.1))}else facePlayer(e);break;
  case'duel':if(over)break;if(e.mag<=0){relocate(e);break}if(gunfight(e,dt)){e.vol=1;relocate(e,true)}break;
  case'push':if(over){e.path=null;break}if(e.seeC&&d<16||e.see&&d<3){e.path=null;setState(e,'duel');e.aimT=rnd(.3,.45);e.burst=0;e.vol=2;e.lost=0;break}
    if(e.mag<=0){relocate(e,true);break}if(e.t<=0||!e.path){e.t=1;goTo(e,P.pos)}if(e.path&&walk(e,dt,2.9)&&!e.see){facePlayer(e);// as close as they can get: no crowding against the wall, back to a good place to wait
      e.idle=(e.idle||0)+dt;if(e.idle>1.6&&!inMyArea(e)){e.idle=0;e.lost=9;relocate(e)}}else if(e.see)e.idle=0;break;
  // blinded by a flashbang: gun down, stumbling, no idea where you are
  case'blind':e.ty+=Math.sin(clock*2.3+e.sway)*dt*2.4;e.ct=.35;if(e.t<=0){if(over){setState(e,'cover',1);break}relocate(e);if(A.mode==='mission')MS.f.loud=1}break;
  // the armoured kind takes no cover: walks at you, fires long bursts, then has to let the gun cool
  case'stalk':{if(over)break;e.pack.material.color.setHex(e.cool>0&&clock%.24<.12?0xffd08a:0xff6a2a);if(e.cool>0){e.cool-=dt;e.ct=.55;e.burst=0;if(Math.random()<dt*14){e.root.updateMatrixWorld();emit(worldFx,T.puff,e.arms.localToWorld(new V3(.045,.05,-.75)),new V3(rnd(-.2,.2),rnd(.5,1.1),rnd(-.2,.2)),{s0:.08,s1:rnd(.25,.45),life:rnd(.5,.9),drag:1,c:0xd8dcee,a:.4})}if(e.cool<=0)e.mag=4;break}
    if(e.see||e.lost<.8){e.ready0=0;if(gunfight(e,dt))e.vol=2;if(e.mag<=2&&e.burst<=0){e.cool=2.9;e.path=null;at(e.pos,()=>sfx.hiss(),10);break}}else e.lost+=dt;if(e.see)e.lost=0;
    if(e.t<=0){e.t=.7;if(d>4.5||!e.see)goTo(e,P.pos);else e.path=null}if(e.path&&(d>4.5||!e.see)){walk(e,dt,e.burst>0?1.7:2.9);if(e.see)facePlayer(e)}break}
  // running along a set way into another zone, over steps the grid knows nothing about
  case'cross':{const v=4.3*e.K.v*(e.K.v<1?1.15:1),w=e.way[0];if(!w||e.t<0){e.z=e.z2;e.pos.y=e.z.y;relocate(e,true);break}const dx=w.x-e.pos.x,dz=w.z-e.pos.z,q=Math.hypot(dx,dz),s=Math.max(e.spd,1)*dt;e.want=v;e.ty=Math.atan2(-dx,-dz);if(q<.12+s){e.way.shift();break}e.pos.x+=dx/q*s;e.pos.z+=dz/q*s;e.pos.y+=(w.y-e.pos.y)*Math.min(1,s/q*1.15);if(e.pos.y>e.z2.y-.35)e.z=e.z2;break}
  // running for the alarm panel
  case'ring':ringing(e,dt);break;
  // coming down a rope
  case'rope':facePlayer(e);e.pos.y-=dt*4.6;if(e.pos.y<=e.z.y){e.pos.y=e.z.y;at(e.pos,()=>sfx.body());setState(e,'react',rnd(.1,.35))}break;
  case'reload':facePlayer(e);e.ct=e.cv&&e.cv.low?1:0;if(e.t<=0){e.mag=4;at(e.pos,()=>sfx.magIn());setState(e,'cover',.4)}break}
  // keep apart from each other and the player
  for(const o of foes)if(o!==e&&o.state!=='dead'){const dx=e.pos.x-o.pos.x,dz=e.pos.z-o.pos.z,q=Math.hypot(dx,dz);if(q<.7&&q>1e-3)nudge(e,dx/q*(.7-q)*.5,dz/q*(.7-q)*.5)}
  {const dx=e.pos.x-P.pos.x,dz=e.pos.z-P.pos.z,q=Math.hypot(dx,dz);if(q<.75&&q>1e-3)nudge(e,dx/q*(.75-q),dz/q*(.75-q))}
  const acc=e.want>e.spd?11:14;e.spd+=Math.sign(e.want-e.spd)*Math.min(Math.abs(e.want-e.spd),acc*dt);e.ph+=e.spd*dt*2.9;
  e.yaw+=angD(e.ty,e.yaw)*Math.min(1,dt*(e.state==='patrol'?5:11));e.c+=(e.ct-e.c)*Math.min(1,dt*8);e.ready+=(e.ready0-e.ready)*Math.min(1,dt*10);
  const tp=e.ready0?0:Math.atan2(P.pos.y+P.h*.62-1.4-e.pos.y,Math.max(.5,d));e.pit+=(tp-e.pit)*Math.min(1,dt*10);
  if(e.spd>2){e.stepT-=e.spd*dt;if(e.stepT<=0){e.stepT=e.K.armour?1.15:1.5;at(e.pos,()=>e.K.armour?sfx.stomp():sfx.step(),e.K.armour?11:3)}}}
function nudge(e,x,z){if(!GN.b[cellOf(e.pos.x+x,e.pos.z)])e.pos.x+=x;if(!GN.b[cellOf(e.pos.x,e.pos.z+z)])e.pos.z+=z}
// while a scene is on, patrols go on walking and everybody else holds still: nobody sees, shoots or is shot at
function standBy(e,dt){if(e.act){e.act(e,dt);return}if(e.state==='dead'&&e.dead<1||e.state==='patrol'){e.seeT=1;e.see=e.seeC=false;e.sus=0;updateFoe(e,dt);e.see=e.seeC=false;e.sus=0;return}if(e.state==='dead')return;e.burst=0;e.want=0;e.spd*=Math.pow(.01,dt);if(e.beam)laser(e,false);poseFoe(e,dt)}
function updateFoe(e,dt){if(e.flash>0){e.flash-=dt;if(e.flash<=0)e.mat.emissive.setHex(FOE_EM)}e.flinch=Math.max(0,e.flinch-dt*5);e.kick=Math.max(0,(e.kick||0)-dt*12);
  if(e.doze>0)stepDoze(e,dt);if(e.asleep)dreams(e,dt);if(e.state==='dead'){if(e.pos.y>e.z.y){e.vy=(e.vy||0)+18*dt;e.pos.y=Math.max(e.z.y,e.pos.y-e.vy*dt);e.root.position.y=e.pos.y}if(e.dead>=1)return;const was=e.dead;e.dead=Math.min(1,e.dead+dt*1.9);const k=e.dead,f=k*k*(2.2-1.2*k);if(was<.75&&k>=.75)at(e.pos,()=>sfx.body());e.spd*=.9;e.c+=(.25-e.c)*Math.min(1,dt*6);poseFoe(e,dt);
    e.body.rotation.x=e.fall*f*(Math.PI/2-.06);e.body.rotation.z=e.side*f;e.body.position.y=.13*f;e.arms.rotation.x-=.7*f;e.head.rotation.x+=e.fall*.3*f;e.shadow.scale.set(.6+.3*f,1,.6+1.2*f);e.shadow.position.z=e.fall*.75*f;return}
  if(e.shout>0&&(e.shout-=dt)<=0)alertAll(e);
  think(e,dt);poseFoe(e,dt);laser(e,(e.state==='peek'||e.state==='duel')&&!e.path&&e.burst<=0&&e.see&&A.state==='fight')}
