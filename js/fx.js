// Firing Line: bullet marks, particles and tracers.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- decals & particles ---------- */
const holeGeo=new THREE.PlaneGeometry(1,1);
const decalMat=t=>new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
const paperMat=decalMat(T.hPaper),steelMat=decalMat(T.hSteel),DECAL_CAP=90;
const decalKinds={concrete:T.hConcrete,wood:T.hWood,metal:T.hSteel};
for(const k in decalKinds){const m=new THREE.InstancedMesh(holeGeo,decalMat(decalKinds[k]),DECAL_CAP);m.count=0;m.frustumCulled=false;scene.add(m);decalKinds[k]={m,i:0}}
const _dO=new THREE.Object3D();
function addDecal(point,normal,size,kind){const d=decalKinds[kind]||decalKinds.concrete;_dO.position.copy(point).addScaledVector(normal,.003);_dO.lookAt(_dO.position.clone().add(normal));if(kind!=='wood')_dO.rotateZ(Math.random()*6.28);_dO.scale.setScalar(size);_dO.updateMatrix();
  d.m.setMatrixAt(d.i,_dO.matrix);d.i=(d.i+1)%DECAL_CAP;d.m.count=Math.max(d.m.count,d.i||DECAL_CAP);d.m.instanceMatrix.needsUpdate=true}
// sprite particles: puffs grow and fade, chips and slivers tumble and fall, stars pop for a couple of frames
function spritePool(root,n){const list=[];for(let i=0;i<n;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:T.puff,transparent:true,depthWrite:false}));m.visible=false;root.add(m);list.push({m,v:new V3(),life:0})}return{list,i:0}}
const worldFx=spritePool(scene,64),gunFx=spritePool(vmScene,10);
function emit(pool,tex,p,v,o){const q=pool.list[pool.i];pool.i=(pool.i+1)%pool.list.length;q.v.copy(v);Object.assign(q,{s0:o.s0,s1:o.s1??o.s0,life:o.life,max:o.life,g:o.g||0,drag:o.drag||0,spin:o.spin||0,a:o.a??1});
  q.m.material.map=tex;q.m.material.color.setHex(o.c??0xffffff).convertSRGBToLinear();q.m.material.rotation=Math.random()*6.28;q.m.material.opacity=q.a;q.m.position.copy(p);q.m.scale.setScalar(q.s0);q.m.visible=true}
function updateFx(pool,dt){for(const q of pool.list){if(q.life<=0)continue;q.life-=dt;if(q.life<=0){q.m.visible=false;continue}
  const k=1-q.life/q.max;q.v.y-=q.g*dt;if(q.drag)q.v.multiplyScalar(Math.exp(-q.drag*dt));q.m.position.addScaledVector(q.v,dt);q.m.scale.setScalar(q.s0+(q.s1-q.s0)*(1-(1-k)*(1-k)));q.m.material.rotation+=q.spin*dt;q.m.material.opacity=q.a*(q.g?1:Math.min(1,(1-k)*1.6))}}
const rnd=(a,b)=>a+Math.random()*(b-a);
const spray=(n,sp)=>n.clone().multiplyScalar(sp*rnd(.4,1.2)).add(new V3(rnd(-.6,.6),rnd(-.2,.8),rnd(-.6,.6)).multiplyScalar(sp));
const FX={concrete:{puff:[0xf2e8dc,0xcfc6d6],chip:0xd8cdd2,n:5},wood:{puff:[0xe8c08a],chip:0xc98a4a,n:6,tex:'sliver'},mat:{puff:[0x9aa2c8],chip:0x5b6488,n:4},berm:{puff:[0x6a74a8],chip:0x323a66,n:4},paper:{puff:[],chip:0xfbf3df,n:5},steel:{puff:[0xe6ecfa],chip:0xffc04a,n:7,tex:'sliver',hot:1},start:{puff:[],chip:0x9fe0a8,n:5},metal:{puff:[0xd9dff0],chip:0xffc04a,n:5,tex:'sliver',hot:1},cloth:{puff:[0xe9e3f2],chip:0xc9bfd8,n:4}};
function impact(kind,p,n){if(WADE.hit(p))return;const f=FX[kind]||FX.concrete,o=p.clone().addScaledVector(n,.03);
  f.puff.forEach((c,i)=>emit(worldFx,T.puff,o,spray(n,.5),{s0:.06,s1:.26+i*.08,life:rnd(.35,.55),drag:4,c,a:.9,spin:rnd(-1,1)}));
  for(let i=0;i<f.n;i++)emit(worldFx,T[f.tex||'chip'],o,spray(n,f.hot?3:1.7),{s0:rnd(.025,.05)*(f.tex?1.8:1),life:rnd(.25,.5),g:8,c:f.chip,spin:rnd(-14,14)});
  emit(worldFx,T.star,o,new V3(),{s0:f.hot?.2:.12,s1:f.hot?.34:.18,life:f.hot?.09:.055})}
const tracers=[];
for(let i=0;i<10;i++){const geo=new THREE.BufferGeometry().setFromPoints([new V3(),new V3()]);const l=new THREE.Line(geo,new THREE.LineBasicMaterial({color:0xffd9a0,transparent:true,opacity:.0}));l.frustumCulled=false;scene.add(l);tracers.push({l,t:0})}
let trI=0;
function tracer(a,b){const tr=tracers[trI];trI=(trI+1)%tracers.length;const p=tr.l.geometry.attributes.position;const s=a.clone().lerp(b,.12);p.setXYZ(0,s.x,s.y,s.z);p.setXYZ(1,b.x,b.y,b.z);p.needsUpdate=true;tr.t=.05}

