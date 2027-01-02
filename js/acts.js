// Firing Line: what every mission with scenes has in common: the people in them, smoke, flying pieces, and the order things are set up in.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* A mission gets scenes through def.sc:
   cast:  who is needed, by name (see LOOK in actors.js)
   make(w,L): builds what only the scenes need, once; w is the world of the mission
   set(m,i,w): the state of all that at the start of stage i
   step(m,dt,w): every frame
   open, end: the scene before the first stage, and the one after the last, before the result
   Scenes in the middle are started by the stages themselves with ACTS.play. */
const _kv=new V3(),_kw=new V3();
const ACTS={ac:{},
 actor(id){return this.ac[id]||(this.ac[id]=new Actor(id))},
 load(def,w){const q=def.sc,L=w.L;if(!w.sm){const few=w.few=['min','low'].includes(gfxLevel());w.bits=[];w.sm=new Smoke(L.live,few?75:170);if(q.make)q.make(w,L);L.root.updateMatrixWorld(true)}for(const id of q.cast)this.actor(id)},
 set(m,i){const w=m.def.w,q=m.def.sc;w.sm.clear();for(const b of w.bits)b.clear();SCN.cast={};for(const id of q.cast){const a=this.actor(id);if(a.root.parent!==scene)scene.add(a.root);a.noSh=false;a.hide().set({mood:'calm',gest:'idle',look:null,mode:'stand',crouch:0,lean:0,rest:null,dirt:0,turn:true});if(id!=='kestrel')SCN.cast[id]=a}w.ember=0;if(q.set)q.set(m,i,w)},
 step(m,dt,w){const q=m.def.sc;w.glow=null;if(q.step)q.step(m,dt,w);if(!w.glow&&SCN.hold)this.key(m,w);flashLight.color.setHex(w.glow&&w.glow[3]?w.glow[3]:0xffb060);if(w.glow){flashLight.position.copy(w.glow[0]);flashLight.distance=w.glow[2]||26;flashLight.intensity=Math.max(flashLight.intensity,w.glow[1]*(w.glow[3]?1:.8+.2*Math.sin(clock*11)*Math.sin(clock*7.3)));flashOwn=0}else if(flashLight.distance!==9&&flashLight.intensity<.3){flashLight.distance=9;flashLight.intensity=0;flashOwn=1}w.sm.step(dt);for(const b of w.bits)b.step(dt)},
 // whoever talks to you close by gets a little light in the face, as on a film set
 key(m,w){let b=null,bd=7;for(const a of[...Object.values(SCN.cast),SCN.me]){if(!a||!a.root.visible)continue;const d=a.root.getWorldPosition(_kw).distanceTo(cam.position);if(d<bd){bd=d;b=a}}const k=w.keyK=(w.keyK||0)+((b?1:0)-(w.keyK||0))*.12;if(!b)return;_kv.set(1,0,0).applyQuaternion(cam.quaternion);const p=b.root.getWorldPosition(_kw);_kv.multiplyScalar(-.9).addScaledVector(cam.position,.55).addScaledVector(p,.45);_kv.y=cam.position.y+.35;w.glow=[_kv,(m.def.sc.key??1.7)*k,8,0xffe4cc]},
 // somebody stands on a thing that moves
 on(a,obj){obj.add(a.root);return a},
 // a scene in the middle. After a retry it is over at once: what it changes is changed, what it shows has been seen
 play(m,name,o={}){const q=m.def.sc;if(SCN.hold)return;const again=m.seen.has(name);m.seen.add(name);SCN.play(m,q[name],{def:q,...o});if(again)SCN.finish()},
 // an actor takes the place of somebody you are looking after, until back() is called
 as(c,id){const a=this.actor(id);a.put(c.pos.x,c.pos.y,c.pos.z,c.yaw);c.root.visible=false;return{a,back(){c.pos.copy(a.pos);c.yaw=c.ty=a.yaw;c.root.visible=true;a.hide();a.set({look:null,mode:'stand',gest:'idle',mood:'calm'});c.ci=null}}},
 // a word in passing: the player goes on walking
 bark(m,who,lines,o){if(SCN.hold)return;SCN.play(m,function*(s){for(const t of lines)yield s.line(who,t,o)},{free:true})},
 // an enemy who does as the scene says until it is over: walks along points, looks where told
 extra(m,t,x,y,z,yaw){const e=mkFoe(m.L.ox+x,z,yaw,m.zones[0],t);e.off=true;e.pos.y=y;e.st=-1;e.pts=[];e.v=1.35;e.act=(q,dt)=>{const p=q.pts[0];q.want=0;if(p){const dx=p[0]-q.pos.x,dz=p[1]-q.pos.z,d=Math.hypot(dx,dz);if(d<.08){q.pts.shift();if(p[2]!=null)q.ty=p[2]}else{q.want=q.v;q.ty=Math.atan2(-dx,-dz);const s=Math.min(d,Math.max(.4,q.spd)*dt);q.pos.x+=dx/d*s;q.pos.z+=dz/d*s}}q.spd+=(q.want-q.spd)*Math.min(1,dt*8);q.ph+=q.spd*dt*2.9;q.yaw+=angD(q.ty,q.yaw)*Math.min(1,dt*7);q.ready=0;poseFoe(q,dt)};poseFoe(e,0);return e},
 // takes somebody made by extra() away again
 gone(e){const i=foes.indexOf(e);if(i<0)return;foes.splice(i,1);scene.remove(e.root);if(e.beam)scene.remove(e.beam);e.mat.dispose()},
 // broken stone in a heap between two points: for liveG
 heap(g,x1,z1,x2,z2,w,h,n,cols){for(let i=0;i<n;i++){const u=(i+.5)/n,a=rnd(-1,1),s=rnd(.5,1.5),t=1-Math.abs(a);bm(s*rnd(.8,1.5),s*rnd(.35,.7),s*rnd(.7,1.2),mt(cols[i%cols.length]),x1+(x2-x1)*u+a*w,Math.max(.1,t*h*rnd(.3,.9)*(.55+.45*Math.sin(u*9))),z1+(z2-z1)*u+rnd(-.5,.5),g,rnd(-.5,.5),rnd(0,3),rnd(-.5,.5))}},
 // a big one: light, noise, shaking, fire and smoke. k: size
 bang(m,w,p,k=1,o={}){at(p,()=>{sfx.boom(Math.min(1.6,k));sfx.charge(1)},30);w.sm.blast(p,k,o);emit(worldFx,T.star,p,_s0,{s0:k,s1:9*k,life:.14});flashLight.position.copy(p).y+=1.5;flashLight.distance=34*k;flashLight.intensity=12*FLASH_K;flashOwn=.4;m.shake=Math.max(m.shake,.03*k);for(let i=0;i<8*k;i++)emit(worldFx,T.chip,p,new V3(rnd(-8,8),rnd(2,10),rnd(-8,8)),{s0:rnd(.06,.24),life:rnd(.7,1.5),g:11,c:i%3?0x3a3450:0xffb060,spin:rnd(-12,12)})},
 // the light at sea that is on no map, blinking as it always does (KEEPER in home.js). Returns the two sprites; blink() sets them
 light(par,x,y,z,k=1){const gt=ctex(64,64,(g,a)=>{const q=g.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.18,'rgba(255,240,200,.9)');q.addColorStop(.45,'rgba(255,200,120,.22)');q.addColorStop(1,'rgba(255,180,90,0)');g.fillStyle=q;g.fillRect(0,0,a,a)});
  const l=[[8,8,0],[2.6,11,-6.4]].map(([a,b,d])=>{const q=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,opacity:0}));q.scale.set(a*k,b*k,1);q.position.set(x,y+d*k,z);par.add(q);return q});return{l,k:0,t:0,beat:0,on:0}},
 blink(q,dt){q.t+=dt;let u=q.t%KEEPER.reduce((a,e)=>a+e,0),n=0;while(u>KEEPER[n]){u-=KEEPER[n];n++}q.beat=n;q.k+=((n%2?0:1)-q.k)*Math.min(1,dt*16);q.v=(q.v||0)+(q.on-(q.v||0))*Math.min(1,dt*1.5);q.l[0].material.opacity=q.k*q.v;q.l[1].material.opacity=q.k*q.v*.4},
 // burning or smoking on: k puffs a second
 plume(w,key,dt,rate,fn){w.pl=w.pl||{};w.pl[key]=(w.pl[key]||0)-dt*rate*(w.few?.5:1);if(w.pl[key]<0){w.pl[key]=rnd(.6,1.4);fn()}}};

/* ---------- a part of a level that can come loose ---------- */
// takes every painted triangle and line that in(x,y,z) says yes to out of the finished level, and hangs it on a group of its own that turns about the point at
function cutOut(L,at,inside){const G=new THREE.Group(),a=new V3(),b=new V3(),c=new V3();G.position.copy(at);
  for(const q of[...L.root.children]){if(q===L.live||!q.geometry||q.isInstancedMesh||Array.isArray(q.material)||q.material.type==='ShaderMaterial')continue;q.updateMatrixWorld(true);const g=q.geometry,p=g.attributes.position,M=q.matrixWorld;
    if(g.index){if(p.count>8)continue;a.set(0,0,0);for(let i=0;i<p.count;i++)a.add(b.fromBufferAttribute(p,i).applyMatrix4(M));a.multiplyScalar(1/p.count);if(inside(a.x-L.ox,a.y,a.z)){q.position.sub(at);G.add(q)}continue}
    const k=q.isLineSegments?2:3,yes=[],no=[];for(let i=0;i<p.count;i+=k){a.fromBufferAttribute(p,i);a.add(b.fromBufferAttribute(p,i+1));if(k===3)a.add(c.fromBufferAttribute(p,i+2));a.multiplyScalar(1/k).applyMatrix4(M);(inside(a.x-L.ox,a.y,a.z)?yes:no).push(i)}
    if(!yes.length)continue;const part=(l,move)=>{const h=new THREE.BufferGeometry();for(const n in g.attributes){const s=g.attributes[n],z=s.itemSize,o=new s.array.constructor(l.length*k*z);let w=0;for(const i of l)for(let j=i*z;j<(i+k)*z;j++)o[w++]=s.array[j];h.setAttribute(n,new THREE.BufferAttribute(o,z,s.normalized))}if(move){h.applyMatrix4(M);h.translate(-at.x,-at.y,-at.z)}return h};
    const n=q.isLineSegments?new THREE.LineSegments(part(yes,1),q.material):new THREE.Mesh(part(yes,1),q.material);n.renderOrder=q.renderOrder;n.castShadow=q.castShadow;n.receiveShadow=q.receiveShadow;n.userData={...q.userData};n.onBeforeRender=q.onBeforeRender;G.add(n);if(no.length){q.geometry=part(no);g.dispose()}else L.root.remove(q)}
  L.live.add(G);return G}
