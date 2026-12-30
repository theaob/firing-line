// Firing Line: cel shading, ink lines and level baking.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- anime look: cel shading + ink lines ---------- */
const grad=new THREE.DataTexture(new Uint8Array([105,105,105,255,190,190,190,255,255,255,255,255]),3,1,THREE.RGBAFormat);grad.minFilter=grad.magFilter=THREE.NearestFilter;grad.generateMipmaps=false;grad.needsUpdate=true;
// lit = part of the world (lamp map and shadows); the gun and arms have lights of their own
function toonify(root,lit=true){const k=lit?'__t':'__v';root.traverse(o=>{if(!o.isMesh)return;const f=m=>m&&m.isMeshStandardMaterial?(m[k]||(m[k]=(lit?toonLit:toonGun)({color:m.color.clone().convertSRGBToLinear(),map:m.map,side:m.side}))):m;o.material=Array.isArray(o.material)?o.material.map(f):f(o.material);
  if(lit&&(Array.isArray(o.material)?o.material:[o.material]).some(m=>m.isMeshToonMaterial))o.receiveShadow=true})}
const lineMat=new THREE.LineBasicMaterial({color:0x2a2645,transparent:true,opacity:.75});
// all ink lines of a level as one object, in world space
function inkLevel(root,list){const pts=[];for(const m of list){m.updateWorldMatrix(true,false);const a=new THREE.EdgesGeometry(m.geometry,30).applyMatrix4(m.matrixWorld).attributes.position.array;for(let i=0;i<a.length;i++)pts.push(a[i])}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));root.add(new THREE.LineSegments(g,lineMat))}
inkLevel(scene,statics);
// draw the level from merged copies; the originals stay as invisible bullet-collision shapes
const rangeMs=mergeInto(scene,statics.map(m=>{const c=m.clone();scene.add(c);m.visible=false;return c}));
for(const m of gongs.map(g=>g.d).concat([startBoard]))m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry,30),lineMat));
const tInk=new THREE.LineBasicMaterial({color:0x1d1a30});
for(const t of targets.concat(CT))for(const m of[t.body,t.head])m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry,40),tInk));
toonify(scene);toonify(vmScene,false);depthFirst(scene,rangeMs);
for(const m of[inkMat,inkF,lineMat,tInk])m.color.convertSRGBToLinear();
dress('field');


/* ---------- light the range ---------- */
const RANGE_LIGHT={lamps:bakeLamps(LAMPS,colliders,-XW-.5,ZB-1,AX+14.5,ZC+.5),casters:[casterFrom(statics,b=>b.min.y<2.2&&b.max.y-b.min.y>.02&&b.max.y>.05)],dir:new V3(.32,1,.5).normalize()};
for(const t of targets.concat(CT))casts(t.g);for(const g of gongs)casts(g.pv);
vmLights=vmScene.children.filter(l=>l.isLight&&l!==vmFlash).map(l=>({l,i:l.intensity,c:l.color.clone()}));
lightWorld(RANGE_LIGHT);vmLevel=.72;
