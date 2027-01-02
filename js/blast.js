// Firing Line: buildings that come down. Charges run up the floors, the front goes, everything above drops into a wall of dust.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
Object.assign(sfx,{
 // one charge: a hard crack with a thump under it
 charge(k=1){if(!AC)return;const t=AC.currentTime;nz(t,.16,'highpass',1900,.6,1.1*k,.09);nz(t,.5,'lowpass',700,.7,1.3*k,.4);osc(t,'sine',120,34,1.1*k,.4)},
 // a house falling: a long low roar full of stones
 fall(len=5){if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseB;s.loop=true;f.type='lowpass';f.frequency.setValueAtTime(150,t);f.frequency.linearRampToValueAtTime(620,t+1.5);f.frequency.exponentialRampToValueAtTime(90,t+len);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(1.9,t+.5);g.gain.setValueAtTime(1.9,t+len*.35);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(f).connect(g).connect(master);s.start(t);s.stop(t+len+.1);
   osc(t+.2,'sine',46,21,1.3,len*.7);for(let i=0;i<34;i++){const u=.15+Math.pow(Math.random(),.8)*len*.7;nz(t+u,rnd(.05,.22),i%3?'bandpass':'lowpass',rnd(260,1700),1.4,rnd(.12,.5)*(1-u/len),rnd(.04,.16))}},
 // what is left in your ears
 ears(len=7){if(!AC)return;const t=AC.currentTime,end=AC.destination;for(const[f,a]of[[3890,.05],[5230,.018]]){const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.25);g.gain.exponentialRampToValueAtTime(.0004,t+len);o.connect(g).connect(end);o.start(t);o.stop(t+len+.1)}},
 rubble(k=1){if(!AC)return;const t=AC.currentTime;for(let i=0;i<7;i++)nz(t+i*rnd(.03,.09),rnd(.04,.12),'bandpass',rnd(300,1500),1.6,rnd(.1,.3)*k,rnd(.03,.1))},
 knock(n=3){if(!AC)return;const t=AC.currentTime;for(let i=0;i<n;i++){osc(t+i*.27,'sine',196,120,.55,.1);nz(t+i*.27,.03,'bandpass',900,2,.4,.03)}},
 fireBell(){if(!AC)return;const t=AC.currentTime;for(let i=0;i<16;i++)for(const f of[2350,3120])osc(t+i*.062,'square',f,f,.045,.055)}});

/* ---------- smoke, dust and fire: lumps that are lit in three steps and crumble away ---------- */
const smokeU={sk:{value:new V3(-.35,.75,.5).normalize()},s1:{value:new THREE.Color(0x615852).convertSRGBToLinear()},s2:{value:new THREE.Color(0x3c3742).convertSRGBToLinear()},s3:{value:new THREE.Color(0x231f34).convertSRGBToLinear()},sg:{value:new THREE.Color(0xff9c48).convertSRGBToLinear().multiplyScalar(.075)}};
// round bumps with sharp folds between them, twice, the second time smaller
const SMOKE_L=`float lump(vec3 q,vec2 a){q=q*1.25+a.y*17.;q+=.35*sin(q.yzx*1.3+a.x*1.4);vec3 u=abs(sin(q*1.9+a.x*.8)),v=abs(sin(q.zxy*3.9+u*.6));return(u.x+u.y+u.z)*.42+(v.x+v.y+v.z)*.17-1.1;}
`;
const SMOKE_V=`attribute vec4 ag;varying vec4 vAg;varying vec3 vSP;varying vec3 vSN;varying vec3 vSV;varying vec3 vSW;varying float vLu;
`+SMOKE_L;
function smokeMat(fine){const m=new THREE.MeshBasicMaterial({color:0xffffff});m.defines={FINE:fine?1:0};m.customProgramCacheKey=()=>'smoke'+(fine?1:0);m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,smokeU);
  sh.vertexShader=SMOKE_V+sh.vertexShader.replace('#include <begin_vertex>',`vec3 sq=normalize(position),s_1=normalize(cross(sq,vec3(.31,1.,.17))),s_2=cross(sq,s_1);float l0=lump(sq,ag.xy),l1=lump(sq+s_1*.16,ag.xy),l2=lump(sq+s_2*.16,ag.xy);
   vec3 transformed=sq*(1.+.34*l0);vAg=ag;vSP=sq;vLu=l0;mat3 im=mat3(instanceMatrix);vSN=im*(sq-(s_1*(l1-l0)+s_2*(l2-l0))*1.5);vSW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;vSV=cameraPosition-vSW;`);
  sh.fragmentShader='uniform vec3 sk,s1,s2,s3,sg;varying vec4 vAg;varying vec3 vSP;varying vec3 vSN;varying vec3 vSV;varying vec3 vSW;varying float vLu;\n'+SMOKE_L+sh.fragmentShader.replace('#include <color_fragment>',`
   {vec3 q=normalize(vSP),N=normalize(vSN);float lu=vLu;
   #if FINE==1
   vec3 a1=normalize(cross(q,vec3(.31,1.,.17))),a2=cross(q,a1);lu=lump(q,vAg.xy);float g1=lump(q+a1*.05,vAg.xy)-lu,g2=lump(q+a2*.05,vAg.xy)-lu;float cs=cos(vAg.y*0.),yy=0.;N=normalize(mix(N,normalize(N-(a1*g1+a2*g2)*6.),.55));
   #endif
   float n=sin(vSP.x*8.1+sin(vSP.y*6.9+vAg.y*9.))*sin(vSP.y*10.7+vSP.x*3.)*.5+sin(vSP.z*9.4+sin(vSP.x*6.)*1.3)*.5;n=n*.5+.5;
   float gn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),vd=length(vSV),ed=abs(dot(normalize(vSN),vSV/vd));
   float al=smoothstep(.0,.5,ed+(n-.5)*.3)*(1.-smoothstep(.35,1.,vAg.x+(n-.5)*.2))*smoothstep(.5,5.,vd);if(vAg.z>.5)al=1.-smoothstep(.7,1.,vAg.x+(n-.5)*.3);if(al<gn*.96+.02)discard;
   float k=dot(N,sk)*.5+.5+lu*.12;vec3 c=mix(s3,s2,smoothstep(.34,.46,k));c=mix(c,s1,smoothstep(.62,.78,k));c*=mix(.16,1.,vAg.w);
   // street lamps and fires from below
   c+=sg*(1.-vAg.z)*mix(.35,1.,vAg.w)*smoothstep(6.5,.5,vSW.y)*smoothstep(-.3,.9,-N.y*.6+N.z*.5+lu*.3);
   // fire sits in the folds and goes out from the outside in
   float h=vAg.z*(1.32-vAg.x*1.75)-lu*.3*vAg.z+(n-.5)*.2;if(vAg.z>.01){c=mix(c,vec3(.62,.05,.02),smoothstep(.32,.36,h));c=mix(c,vec3(1.,.27,.03),smoothstep(.5,.54,h));c=mix(c,vec3(1.,.68,.18),smoothstep(.7,.74,h));c=mix(c,vec3(1.,.95,.72),smoothstep(.88,.92,h));}
   diffuseColor.rgb=c;}`).replace('float cs=cos(vAg.y*0.),yy=0.;','')};return m}
const _sO=new THREE.Object3D();
// all smoke of a level is one draw call; the oldest lump makes room for the newest
class Smoke{constructor(root,n){const g=new THREE.IcosahedronGeometry(1,n>100?5:3),m=this.mesh=new THREE.InstancedMesh(g,smokeMat(n>100),n);this.ag=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4);this.ag.setUsage(THREE.DynamicDrawUsage);m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);g.setAttribute('ag',this.ag);m.frustumCulled=false;m.userData.noInk=true;m.count=0;m.visible=false;root.add(m);this.q=[];this.n=n;this.i=0;this.fires=[]}
 // o: s0, s1 size, life, heat 0..1, t dust 0 (soot) .. 1 (pale), g rises (+) or sinks, drag, floor
 add(p,v,o){const e={p:p.clone(),v:v.clone(),t:0,s0:1,s1:3,life:3,heat:0,tint:1,g:0,drag:1,floor:-99,sd:Math.random(),ry:rnd(0,6),w:rnd(-.3,.3),...o};if(this.q.length<this.n)this.q.push(e);else{this.q[this.i%this.n]=e;this.i++}return e}
 fire(x,y,z,k=1){const f={p:new V3(x,y,z),k,t:rnd(0,.2)};this.fires.push(f);return f}
 clear(){this.q.length=0;this.fires.length=0;this.mesh.count=0;this.mesh.visible=false}
 step(dt){for(const f of this.fires){if((f.t-=dt)>0)continue;f.t=rnd(.07,.12)*(this.n>100?1:1.7);const k=f.k,p=f.p.clone().add(new V3(rnd(-.28,.28)*k,0,rnd(-.28,.28)*k));this.add(p,new V3(rnd(-.12,.12),rnd(.7,1.2)*k,rnd(-.12,.12)),{s0:rnd(.2,.34)*k,s1:.07*k,life:rnd(.5,.95),heat:rnd(.72,.9),tint:0,g:1.2,tall:rnd(1.5,2.1)});if(Math.random()<.22)this.add(p.setY(p.y+.8*k),new V3(rnd(-.1,.1),rnd(.8,1.2),rnd(-.1,.1)),{s0:.22*k,s1:.85*k,life:rnd(2.2,3.4),tint:.05,g:.15,drag:.2})}
  let n=0;const Q=this.q;for(let i=Q.length;i--;){const e=Q[i];e.t+=dt;if(e.t>=e.life){Q.splice(i,1)}}
  for(const e of Q){const a=e.t/e.life,f=Math.exp(-e.drag*dt);e.v.multiplyScalar(f);e.v.y+=e.g*dt;e.p.addScaledVector(e.v,dt);const s=e.s0+(e.s1-e.s0)*(1-Math.pow(1-a,2.2));if(e.p.y<e.floor+s*.35){e.p.y=e.floor+s*.35}
    _sO.position.copy(e.p);_sO.rotation.set(0,e.ry+e.t*e.w,0);_sO.scale.set(s,s*(e.tall||.92),s);_sO.updateMatrix();this.mesh.setMatrixAt(n,_sO.matrix);this.ag.setXYZW(n,a,e.sd,e.heat,e.tint);n++}
  this.mesh.count=n;this.mesh.visible=n>0;if(n){this.mesh.instanceMatrix.needsUpdate=true;this.ag.needsUpdate=true}}
 // a fireball with black smoke rolling out of it
 blast(p,k=1,o={}){const few=this.n>100?1:.55,N0=Math.round(9*few*(o.n||1));for(let i=0;i<N0;i++){const a=rnd(0,6.28),u=rnd(-.2,1);this.add(p,new V3(Math.cos(a)*rnd(1,5),u*5,Math.sin(a)*rnd(1,5)).multiplyScalar(k).add(o.v||_s0),{s0:.4*k,s1:rnd(1.1,1.9)*k,life:rnd(.9,1.7),heat:1,tint:.05,drag:2.6,g:1.2})}}}
const _s0=new V3();
// loose pieces that fly, bounce and come to rest: all of one kind in one draw call
// make: what one piece looks like, about one unit big; o.glass: clear splinters; o.floor: height of the ground, or a function of x and z; -99 is open water
// o.streak: water, drawn out in the direction it flies
const _bUp=new V3(0,1,0),_bV=new V3();
class Bits{constructor(root,n,make,o={}){this.n=n;this.q=[];this.i=0;this.o=o;this.floor=o.floor??0;let g,h;
  if(make)[g,h]=bakePart(make,o.ink??.03);else{g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,-.4,0,.6,-.3,0,-.1,.6,0],3));g.computeVertexNormals()}
  const mk=(a,m)=>{const q=new THREE.InstancedMesh(a,m,n);q.frustumCulled=false;q.userData.noInk=true;q.visible=false;q.count=0;root.add(q);return q};
  this.m=mk(g,make?o.flat?new THREE.MeshBasicMaterial({vertexColors:true}):toonLit({vertexColors:true}):new THREE.MeshBasicMaterial({color:new THREE.Color(o.c||0xcfe8ff).convertSRGBToLinear(),side:THREE.DoubleSide,transparent:true,opacity:o.a??.8,depthWrite:false}));this.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);this.all=[this.m];if(h&&o.ink!==0){const q=mk(h,inkMat);q.instanceMatrix=this.m.instanceMatrix;this.all.push(q)}}
 add(p,v,s=1,o={}){const e={p:p.clone(),v:v.clone(),r:[rnd(0,6),rnd(0,6),rnd(0,6)],w:[rnd(-7,7),rnd(-7,7),rnd(-7,7)],s:Array.isArray(s)?s:[s*rnd(.6,1.3),s*rnd(.6,1.3),s*rnd(.6,1.3)],b:0,t:0,life:99,g:12,drag:.05,bounce:.3,...o};if(this.q.length<this.n)this.q.push(e);else this.q[this.i++%this.n]=e;return e}
 clear(){this.q.length=0;this.i=0;for(const m of this.all){m.count=0;m.visible=false}this.still=false}
 step(dt){const Q=this.q;if(!Q.length)return;let n=0,move=false;const gone=[];for(const e of Q){e.t+=dt;if(e.t>e.life)gone.push(e);if(!e.rest){move=true;e.v.y-=e.g*dt;e.v.multiplyScalar(Math.exp(-e.drag*dt));e.p.addScaledVector(e.v,dt);for(let i=0;i<3;i++)e.r[i]+=e.w[i]*dt;
     const f=typeof this.floor==='function'?this.floor(e.p.x,e.p.z):this.floor;if(e.p.y<f+.04&&e.v.y<0){if(e.sink||f===-99){if(e.p.y<f-4)e.t=e.life}else{e.p.y=f+.04;e.v.y*=-e.bounce;e.v.x*=.6;e.v.z*=.6;for(let i=0;i<3;i++)e.w[i]*=.5;if(++e.b>3||Math.abs(e.v.y)<.5){e.rest=true;if(this.o.glass)e.r[0]=1.5708+rnd(-.06,.06)}}}}
   const k=e.life<90?Math.min(1,(e.life-e.t)*2):1;_sO.position.copy(e.p);_sO.rotation.set(...e.r);_sO.scale.set(e.s[0]*k,e.s[1]*k,e.s[2]*k);if(this.o.streak){const u=e.v.length();_sO.quaternion.setFromUnitVectors(_bUp,_bV.copy(e.v).multiplyScalar(1/Math.max(.01,u)));_sO.scale.set(.3*e.s[0]*k,e.s[1]*(.5+u*.16)*k,.3*e.s[2]*k)}_sO.updateMatrix();this.m.setMatrixAt(n++,_sO.matrix)}
  if(gone.length)this.q=Q.filter(e=>!gone.includes(e));for(const m of this.all){m.count=n;m.visible=n>0}if(move||gone.length)this.m.instanceMatrix.needsUpdate=true}}
// ash and dust in the air, around the camera
function makeAsh(n){const S0=new V3(16,8,16),p=[];for(let i=0;i<n;i++)p.push(Math.random(),Math.random(),Math.random());const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},c:{value:new V3()},a:{value:0}},vertexShader:`uniform float t;uniform vec3 c;varying float q;void main(){vec3 s=vec3(${S0.x}.,${S0.y}.,${S0.z}.),p=position*s;float h=fract(position.x*37.);p.y-=t*(.25+.35*h);p.x+=sin(t*.7+h*40.)*.5;p.z+=cos(t*.5+h*23.)*.5-t*.15;p=mod(p-c,s)-s*.5+c;vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp((14.+30.*h)/max(.4,-v.z),1.2,9.);q=(.35+.65*step(.3,h))*smoothstep(8.,5.,length(v.xyz));}`,fragmentShader:'uniform float a;varying float q;void main(){vec2 d=abs(gl_PointCoord-.5);if(d.x+d.y>.5)discard;gl_FragColor=vec4(.62,.57,.6,a*q);}'});
  const o=new THREE.Points(g,m);o.frustumCulled=false;o.visible=false;return o}

/* ---------- the building ---------- */
// a room with the light on, as you see it from the street
const roomT=()=>ctex(128,128,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#c99a5c');q.addColorStop(.3,'#d6ab6c');q.addColorStop(1,'#8a6244');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#f6dca0';g.fillRect(44,8,40,5);g.fillStyle='#6a4a3c';g.fillRect(8,70,38,58);g.fillRect(84,86,40,42);g.fillStyle='#4a3434';g.fillRect(10,54,14,16);g.fillRect(30,58,10,12);g.fillRect(96,68,18,18);g.fillStyle='rgba(60,40,50,.55)';for(let y=0;y<34;y+=6)g.fillRect(0,y,w,2);g.fillStyle='#1d2238';g.fillRect(61,0,6,h);g.fillRect(0,0,w,4);g.fillRect(0,h-5,w,5);g.fillRect(0,0,4,h);g.fillRect(w-4,0,4,h)});
// made of a few kinds of pieces, each kind drawn in one go; at rest it simply stands there
// T: {x1,x2,zb,zf, g: height of the ground floor, h: floor height, n: floors above it, bays:[[x,w,'win'|'wall'|'shop']...], lit: fn(floor,bay), cols}
class Tower{constructor(L,TW){this.L=L;this.T=TW;this.g=new THREE.Group();L.live.add(this.g);this.P=[];this.K={};this.t=-1;this.sm=null;const C=TW.cols,o=L.ox;
  const W0=(g,glass,sill)=>{bm(1,1,.3,mt(C.wall),0,0,0,g);bm(.5,.68,.04,mt(glass),0,.02,.15,g);bm(.56,.05,.1,mt(sill),0,-.345,.17,g);bm(1,.035,.03,mt(C.joint),0,-.48,.15,g)};
  const B0={win:g=>W0(g,C.glass,C.sill),lit:g=>W0(g,C.glass,C.sill),wall:g=>{bm(1,1,.3,mt(C.wall),0,0,0,g);bm(1,.035,.03,mt(C.joint),0,-.48,.15,g);bm(1,.02,.03,mt(C.joint),0,.02,.15,g)},slab:g=>{bm(1,.24,1,mt(C.slab),0,0,0,g)},par:g=>{bm(1,1,.3,mt(C.par),0,0,0,g);bm(1.02,.16,.42,mt(C.sill),0,.46,0,g)},shop:g=>{bm(1,.28,.3,mt(C.fascia),0,.36,0,g);bm(.04,.72,.16,mt(C.frame),-.48,-.14,0,g);bm(1,.06,.2,mt(C.frame),0,-.47,0,g)},
   junk:g=>{bm(1,.08,.55,mt(C.wood),0,.34,0,g);bm(.08,.7,.5,mt(C.wood),-.42,0,0,g);bm(.3,.66,.5,mt(C.metal),.3,0,0,g)}};
  const put=(k,x,y,z,sx,sy,sz,ry=0,own)=>{this.P.push({k,x:o+x,y,z,s:[sx,sy,sz],ry,c:(x-(TW.x1+TW.x2)/2)/((TW.x2-TW.x1)/2),i:0,own})};
  const X0=TW.x1,X1=TW.x2,Y=f=>TW.g+TW.h*(f+.5),D=TW.zf-TW.zb,nz0=Math.round(D/2.8),dz=D/nz0;
  for(let f=0;f<TW.n;f++){TW.bays.forEach(([x,w,kd],i)=>put(kd==='shop'||kd==='win'?TW.lit(f,i)?'lit':'win':'wall',x+w/2,Y(f),TW.zf-.15,w,TW.h,1));
   for(const s of[0,1])for(let i=0;i<nz0;i++)put(i%2&&!(f%3===2&&i===1)?'win':'wall',s?X1-.15:X0+.15,Y(f),TW.zb+dz*(i+.5),dz,TW.h,1,s?Math.PI/2:-Math.PI/2);
   for(let i=0;i<5;i++)put('wall',X0+(X1-X0)*(i+.5)/5,Y(f),TW.zb+.15,(X1-X0)/5,TW.h,1,Math.PI)}
  for(let f=0;f<=TW.n;f++){const nx=f===TW.n?9:7;for(let i=0;i<nx;i++)for(const q of[0,1])put('slab',X0+.3+(X1-X0-.6)*(i+.5)/nx,TW.g+TW.h*f-.12,TW.zb+.3+(D-.6)*(q+.5)/2,(X1-X0-.6)/nx,1,(D-.6)/2)}
  for(let i=0;i<46;i++)put('junk',rnd(X0+2,X1-2),TW.g+TW.h*(i%TW.n)+.35,rnd(TW.zb+2,TW.zf-1.4),rnd(.9,1.5),1,rnd(.9,1.3),rnd(0,6));
  TW.bays.forEach(([x,w,kd])=>put(kd==='shop'?'shop':'wall',x+w/2,TW.g/2,TW.zf-.15,w,TW.g,1));for(const s of[0,1])for(let i=0;i<nz0;i++)put('wall',s?X1-.15:X0+.15,TW.g/2,TW.zb+dz*(i+.5),dz,TW.g,1,s?Math.PI/2:-Math.PI/2);for(let i=0;i<5;i++)put('wall',X0+(X1-X0)*(i+.5)/5,TW.g/2,TW.zb+.15,(X1-X0)/5,TW.g,1,Math.PI);
  const top=TW.g+TW.h*TW.n;this.top=top;for(let i=0;i<9;i++)put('par',X0+(X1-X0)*(i+.5)/9,top+.42,TW.zf-.15,(X1-X0)/9,.9,1);for(const s of[0,1])for(let i=0;i<5;i++)put('par',s?X1-.15:X0+.15,top+.42,TW.zb+D*(i+.5)/5,D/5,.9,1,s?Math.PI/2:-Math.PI/2);
  for(const k in B0){const list=this.P.filter(p=>p.k===k),[ga,gh]=bakePart(B0[k],.03),mk=(g,m)=>{const q=new THREE.InstancedMesh(g,m,list.length);q.frustumCulled=false;q.userData.noInk=true;this.g.add(q);return q},A0=mk(ga,toonLit({vertexColors:true})),B1=mk(gh,inkMat),col=new THREE.Color();A0.receiveShadow=true;A0.instanceMatrix.setUsage(THREE.DynamicDrawUsage);B1.instanceMatrix=A0.instanceMatrix;list.forEach((p,i)=>{p.i=i;const v=k==='junk'?rnd(.7,1.1):rnd(.9,1.06);A0.setColorAt(i,col.setRGB(v,v,v*rnd(.98,1.03)))});
   const extra=[];if(k==='lit'&&list.length){const q=new THREE.InstancedMesh(new THREE.BoxGeometry(.5,.68,.05).translate(0,.02,.152),this.lamp=new THREE.MeshBasicMaterial({map:roomT()}),list.length);q.instanceMatrix=A0.instanceMatrix;q.frustumCulled=false;q.userData.noInk=true;this.g.add(q);extra.push(q)}this.K[k]={m:A0,all:[A0,B1,...extra]}}
  this.g.visible=false;this.reset()}
 reset(){this.t=-1;this.done=false;for(const p of this.P){p.st=0;p.d=0;p.r=[0,0,0];this.write(p,p.x,p.y,p.z,0,p.ry,0)}this.flush();if(this.lamp)this.lamp.color.setRGB(1,1,1)}
 write(p,x,y,z,a,b,c,k=1){_sO.rotation.order='YXZ';_sO.position.set(x,y,z);_sO.rotation.set(a,b,c);_sO.scale.set(p.s[0]*k,p.s[1]*k,p.s[2]*k);_sO.updateMatrix();_sO.rotation.order='XYZ';this.K[p.k].m.setMatrixAt(p.i,_sO.matrix)}
 flush(){for(const k in this.K)this.K[k].m.instanceMatrix.needsUpdate=true}
 show(v){this.g.visible=v}
 // the charges: a run of flashes up two lines of windows, then another
 arm(sm){this.sm=sm;const TW=this.T,q=this.ch=[];for(let r=0;r<2;r++)for(let f=-1;f<TW.n;f++)for(const s of[-1,1])q.push({t:r*.34+(f+1)*.085+(s>0?.03:0),x:(TW.x1+TW.x2)/2+s*(r?8.6:3.3),y:f<0?TW.g*.45:TW.g+TW.h*(f+.5),f});q.sort((a,b)=>a.t-b.t);this.armT=0}
 // returns true while the charges are still going
 charges(dt){if(!this.ch||!this.ch.length)return false;this.armT+=dt;while(this.ch.length&&this.ch[0].t<=this.armT){const c=this.ch.shift(),p=new V3(this.L.ox+c.x,c.y,this.T.zf+.25);this.sm.blast(p,c.f<0?1.25:.72,{v:new V3(0,0,c.f<0?7:4.5),n:c.f<0?1.2:.62});emit(worldFx,T.star,p,_s0,{s0:1,s1:c.f<0?6:3.4,life:.12});at(p,()=>sfx.charge(c.f<0?1:.6),30);for(let i=0;i<3;i++)emit(worldFx,T.chip,p,new V3(rnd(-4,4),rnd(1,6),rnd(5,12)),{s0:rnd(.1,.26),life:rnd(.9,1.6),g:10,c:i?0x5a5068:0xffc070,spin:rnd(-12,12)});flashLight.position.copy(p).z+=3;flashLight.intensity=7*FLASH_K;flashOwn=.5;MS.shake=Math.max(MS.shake,c.f<0?.03:.014)}return this.ch.length>0}
 fall(){this.t=0;for(const p of this.P){p.st=0;p.dl=Math.abs(p.c)*.62+rnd(0,.1)+(p.c>0?.1:0);p.j=[rnd(-1,1),rnd(-1,1),rnd(-1,1)];p.v=null}if(this.lamp)this.lamp.color.setRGB(.01,.012,.03)}
 // heap under the middle, flat at the sides
 heap(c){return Math.min(2.6,this.t*.9)*(1-.55*c*c)}
 step(dt){if(this.t<0||this.done)return;const TW=this.T,o=this.L.ox,sm=this.sm,t=this.t+=dt,few=sm.n>100?1:.5;let busy=false,dust=0;
  for(const p of this.P){if(p.st===2)continue;
   if(p.st===0){const u=t-p.dl;if(u<=0){busy=true;continue}busy=true;const d=u<2.5?3.1*u*u:15.5*u-19.4,y=p.y-d,br=Math.min(1,d/7),H=this.heap(p.c);
     if(y>H+.5){const fr=p.z>TW.zf-.6?1:0;this.write(p,p.x+p.j[0]*br*.45,y+p.j[1]*br*.25,p.z+p.j[2]*br*.4+fr*d*.06,br*(fr*.16+p.j[0]*.2),p.ry+p.j[1]*br*.14,br*p.j[2]*.16-p.c*br*.08);continue}
     // down at the heap: thrown out, or buried
     p.st=1;const far=Math.random();p.q=[p.x+p.j[0]*.4,H+.5,p.z,p.j[0]*.3,p.ry,p.j[2]*.3];const fw=p.z>TW.zf-5;p.v=far<(fw?.5:.18)?new V3(rnd(-3,3)+p.c*3,rnd(2,7.5),fw?rnd(3,12):rnd(-2,3)):new V3(rnd(-1.4,1.4),rnd(0,1.6),rnd(-1,2));p.w=[rnd(-5,5),rnd(-3,3),rnd(-5,5)];p.k1=p.k==='slab'?rnd(.35,.8):rnd(.4,.95);p.b=0;
     if(Math.random()<.5*few){dust++;const a=new V3(p.x,H+rnd(0,2),Math.min(TW.zf-1,p.z+rnd(0,6))),side=Math.abs(p.c)>.72;sm.add(a,new V3((side?Math.sign(p.c)*rnd(3,9):rnd(-3,3)),rnd(.5,4.5),rnd(3,11)),{s0:1.4,s1:rnd(3.2,5.6),life:rnd(4.5,7.5),drag:.95,g:.12,floor:0})}}
   // loose pieces tumble and come to lie
   const q=p.q,v=p.v;v.y-=12.5*dt;q[0]+=v.x*dt;q[1]+=v.y*dt;q[2]+=v.z*dt;for(let i=0;i<3;i++)q[3+i]+=p.w[i]*dt;const low=q[2]<TW.zf?this.heap(p.c)*rnd(.8,1)*.7:.14;if(q[1]<low&&v.y<0){q[1]=low;v.y*=-.28;v.x*=.55;v.z*=.55;for(let i=0;i<3;i++)p.w[i]*=.45;if(++p.b>3||t>7){p.st=2}}busy=busy||p.st===1;this.write(p,q[0],q[1],q[2],q[3],q[4],q[5],p.k1)}
  // the whole body pushes air and dust out in front of it
  if(t>.35&&t<3.6){this.pf=(this.pf||0)+dt*26*few;while(this.pf>1){this.pf--;const c=rnd(-1,1),y=rnd(0,Math.max(1,(this.top-3.1*t*t)*.8));sm.add(new V3(o+(TW.x1+TW.x2)/2+c*13.6,y,TW.zf-rnd(-.3,1)),new V3(c*3+rnd(-1,1),rnd(-1,1.5),rnd(2.5,8)),{s0:.9,s1:rnd(2.4,4.4),life:rnd(3.6,6),drag:1.05,g:.1,floor:0})}}
  this.flush();if(!busy&&t>5)this.done=true}}
// the front of the cloud, low and fast along the ground. from: [x,z], spread in x
function dustFront(sm,x,z,w,k=1){const n=Math.round(30*(sm.n>100?1:.55)*k);for(let i=0;i<n;i++){const c=rnd(-1,1);sm.add(new V3(x+c*w,rnd(.4,2.4),z-rnd(0,3)),new V3(c*6+rnd(-1,1),rnd(.2,1.6),rnd(12,21)*(1-.25*c*c)),{s0:1.6,s1:rnd(3.6,6),life:rnd(5,8),drag:.62,g:.1,floor:0})}}
