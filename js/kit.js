// Firing Line: building blocks for mission levels (baking, vehicles, furniture, doors, sea, sky, rain).
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
const _mt=new Map(),_mb=new Map();
const mt=c=>{if(!_mt.has(c))_mt.set(c,new THREE.MeshStandardMaterial({color:c}));return _mt.get(c)};
const mb=c=>{if(!_mb.has(c))_mb.set(c,new THREE.MeshBasicMaterial({color:new THREE.Color(c).convertSRGBToLinear()}));return _mb.get(c)}; // unlit: lamps, screens

// Runs fn with a set of building tools whose x coordinates are shifted by ox, then bakes the result.
// Every surface with a plain colour ends up in one draw call, every lamp in another, plus one per texture.
function buildLevel(ox,fn){
  const keep=[colliders,statics,buildRoot],L={ox,root:new THREE.Group(),cols:[],statics:[],deco:[],live:new THREE.Group(),doors:{},items:[]};
  colliders=L.cols;statics=L.statics;buildRoot=L.root;
  const X=x=>x+ox,B={L,X,
    // solid box you can see, bump into and shoot
    b:(x1,y1,z1,x2,y2,z2,m,o={})=>box(X(x1),y1,z1,X(x2),y2,z2,typeof m==='number'?mt(m):m,{kind:'metal',...o}),
    // the same without collision; hit:false also lets rounds through (paint, rails)
    d:(x1,y1,z1,x2,y2,z2,m,o={})=>{const q=box(X(x1),y1,z1,X(x2),y2,z2,typeof m==='number'?mt(m):m,{kind:'metal',collide:false,...o});if(o.hit===false){L.deco.push(q);if(y2-y1<.06)q.userData.noInk=true}return q},
    // invisible blocker
    solid:(x1,y1,z1,x2,y2,z2,o={})=>{colliders.push({min:new V3(X(x1),y1,z1),max:new V3(X(x2),y2,z2),...o})},
    // a small model made with the ext/bm/cz helpers
    model:(x,y,z,ry,make,kind='metal')=>{const g=new THREE.Group();g.position.set(X(x),y,z);g.rotation.y=ry;make(g);L.root.add(g);g.updateMatrixWorld(true);g.traverse(o=>{if(o.isMesh){o.userData.kind=o.userData.kind||kind;(o.userData.noHit?L.deco:statics).push(o)}});return g},
    sign:(t,x,y,z,ry,w,h,fg,bg)=>sign(t,X(x),y,z,ry,w,h,fg,bg),
    shade:(x,y,z,w,d)=>L.root.add(shadowBlob(X(x),y,z,w,d)),
    rail:(x1,z1,x2,z2,y,o={})=>{const len=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(len/1.6)),t=.03,c=o.c||0xe9edf7,ax=x1===x2;
      for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n,z=z1+(z2-z1)*i/n;B.d(x-t,y,z-t,x+t,y+1.05,z+t,c,{hit:false})}
      for(const h of[.45,.75,1.05])B.d(Math.min(x1,x2)-(ax?t:0),y+h-.025,Math.min(z1,z2)-(ax?0:t),Math.max(x1,x2)+(ax?t:0),y+h+.025,Math.max(z1,z2)+(ax?0:t),c,{hit:false});
      if(o.block!==false)B.solid(Math.min(x1,x2)-.05,y,Math.min(z1,z2)-.05,Math.max(x1,x2)+.05,y+(o.top||3.4),Math.max(z1,z2)+.05,o.see?{clear:true,rail:true}:{})},
    // sliding door: not baked, its collider comes and goes
    door:(id,x1,y1,z1,x2,y2,z2,slide,c=0xc8503a)=>{const g=new THREE.Group(),w=x2-x1,h=y2-y1,dp=z2-z1,thin=w<dp;g.position.set(X((x1+x2)/2),(y1+y2)/2,(z1+z2)/2);
      const p=(a,b,e,x,y,z,m)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(a,b,e),m);q.position.set(x,y,z);q.userData.kind='metal';g.add(q);q.add(new THREE.LineSegments(new THREE.EdgesGeometry(q.geometry),lineMat));return q};
      const t=.12,parts=[thin?p(t,h,dp,0,0,0,mt(c)):p(w,h,t,0,0,0,mt(c))];
      for(const s of[-1,1]){thin?p(.03,.5,dp*.5,s*.075,h*.22,0,(B.lit?mt:mb)(0x27346b)):p(w*.5,.5,.03,0,h*.22,s*.075,(B.lit?mt:mb)(0x27346b));thin?p(.06,.05,.3,s*.09,-.1,dp*.28,mt(0xe9edf7)):p(.3,.05,.06,w*.28,-.1,s*.09,mt(0xe9edf7))}
      fuse(g);toonify(g);casts(g);L.live.add(g);const D={id,g,parts,slide,home:g.position.clone(),k:0,open:false,col:{min:new V3(X(x1),y1,z1),max:new V3(X(x2),y2,z2)}};L.doors[id]=D;return D}};
  fn(B);
  bakeLevel(L);L.root.add(L.live);L.root.visible=false;scene.add(L.root);
  [colliders,statics,buildRoot]=keep;return L}
// a moving object made of plain parts is drawn as one painted mesh, one lit mesh and one set of lines; the parts stay as bullet shapes
let fuseM=null,fuseB=null;
function fuse(root){fuseM=fuseM||toonLit({vertexColors:true});fuseB=fuseB||new THREE.MeshBasicMaterial({vertexColors:true});root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),A=[[],[],[]],Z=[[],[],[]],E=[],gone=[];
  root.traverse(o=>{const m=o.material;if(o.isLineSegments&&m===lineMat){const a=o.geometry.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)).attributes.position.array;for(const q of a)E.push(q);gone.push(o);return}
    if(!o.isMesh||Array.isArray(m)||m.map||m.transparent||m===inkMat||!(m.isMeshStandardMaterial||m.isMeshBasicMaterial))return;const[P0,N0,C0]=m.isMeshBasicMaterial?Z:A,g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(inv.clone().multiply(o.matrixWorld)).attributes,c=m.isMeshBasicMaterial?m.color:m.color.clone().convertSRGBToLinear();
    for(let i=0;i<g.position.count;i++){P0.push(g.position.getX(i),g.position.getY(i),g.position.getZ(i));N0.push(g.normal.getX(i),g.normal.getY(i),g.normal.getZ(i));C0.push(c.r,c.g,c.b)}gone.push(o)});
  for(const o of gone)o.isMesh?o.material=NODRAW:o.parent.remove(o);
  const mk=(P0,at)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));for(const[k,v]of at)g.setAttribute(k,new THREE.Float32BufferAttribute(v,3));return g};
  for(const[[P0,N0,C0],m]of[[A,fuseM],[Z,fuseB]])if(P0.length){const q=new THREE.Mesh(mk(P0,[['normal',N0],['color',C0]]),m);q.userData.noInk=true;root.add(q)}
  if(E.length)root.add(new THREE.LineSegments(mk(E,[]),lineMat))}
const NODRAW=new THREE.MeshBasicMaterial({transparent:true,visible:false});
// surfaces drawn from the same picture at different scales share one material: the scale moves into the mesh
function shareTex(list){const by=new Map();for(const m of list){const a=m.material,t=!Array.isArray(a)&&a.map;if(!t||!t.image||!m.geometry.attributes.uv||Object.prototype.hasOwnProperty.call(a,'customProgramCacheKey')||!(a.isMeshStandardMaterial||a.isMeshBasicMaterial))continue;
    if(!by.has(t.image))by.set(t.image,[]);const L=by.get(t.image);let q=L.find(({a:b,t:s})=>b.type===a.type&&b.side===a.side&&b.transparent===a.transparent&&b.opacity===a.opacity&&b.alphaTest===a.alphaTest&&b.depthWrite===a.depthWrite&&b.blending===a.blending&&b.polygonOffset===a.polygonOffset&&b.fog===a.fog&&b.color.equals(a.color)&&s.wrapS===t.wrapS&&s.wrapT===t.wrapT&&s.magFilter===t.magFilter&&s.minFilter===t.minFilter&&s.encoding===t.encoding);
    if(!q){const c=t.clone();c.repeat.set(1,1);c.offset.set(0,0);c.rotation=0;c.needsUpdate=true;const b=a.clone();b.map=c;L.push(q={a,t,b})}
    t.updateMatrix();m.geometry=m.geometry.clone();m.geometry.attributes.uv.applyMatrix3(t.matrix);m.material=q.b}}
const MATTE=new Set([0x8c3444,0x7a2c3c]); // carpet: takes no polish
function bakeLevel(L){L.root.updateMatrixWorld(true);
  const all=L.statics.concat(L.deco);inkLevel(L.root,all.filter(m=>!m.userData.noInk));
  const plain=[[],[],[],[]],lit=[[],[],[]],tex=[],own=new Map((L.sepM||[]).map(q=>[q,[[],[],[]]])); // sepM: lamps that change colour later
  for(const m of all){if(Array.isArray(m.material)||m.material.map){const c=m.clone(false);c.matrix.copy(m.matrixWorld);c.matrix.decompose(c.position,c.quaternion,c.scale);L.root.add(c);tex.push(c);continue}
    const ss=m.userData.ss??(m.userData.kind==='mat'||MATTE.has(m.material.color.getHex())?-1:0);const[P0,N0,C0,S0]=own.get(m.material)||(m.material.isMeshBasicMaterial?lit:plain),g=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(m.matrixWorld),a=g.attributes,c=m.material.isMeshBasicMaterial?m.material.color:m.material.color.clone().convertSRGBToLinear();
    for(let i=0;i<a.position.count;i++){P0.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));N0.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));C0.push(c.r,c.g,c.b);if(S0)S0.push(ss)}}
  for(const[[P0,N0,C0,S0],mat]of[[plain,toonLit({vertexColors:true})],[lit,new THREE.MeshBasicMaterial({vertexColors:true})],...[...own].map(([q,a])=>[a,q])]){if(!P0.length)continue;const g=new THREE.BufferGeometry();
    for(const[k,v]of[['position',P0],['normal',N0],['color',C0]])g.setAttribute(k,new THREE.Float32BufferAttribute(v,3));if(S0)g.setAttribute('gxs',new THREE.Float32BufferAttribute(S0,1));L.root.add(new THREE.Mesh(g,mat))}
  L.shapes=all;
  // originals leave the scene but keep their world matrix, which is all the bullet raycasts need
  for(const m of all){let r=m;while(r.parent&&r.parent!==L.root)r=r.parent;if(r.parent)L.root.remove(r)}
  shareTex(tex);mergeInto(L.root,tex);{const s=L.root.children.filter(o=>o.isMesh&&o.material===shadowM);if(s.length>1)mergeInto(L.root,s)}toonify(L.root);shadowy(L.root);depthFirst(L.root,L.root.children.filter(o=>o!==L.live&&(o.material&&(o.material.isMeshToonMaterial||o.material.vertexColors))))}

/* ---------- vehicles: length runs along z, the front points to -z ---------- */
const GLASS=0x27346b,TYRE=0x23243a;
function wheels(g,us,hw,r=.33){for(const u of us)for(const s of[-1,1]){for(const[rr,w,c,o]of[[r*1.16,.03,0x1d1f38,-.012],[r,.2,TYRE,-.09],[r*.56,.03,0xc9d0e4,.015]]){const m=new THREE.Mesh(new THREE.CylinderGeometry(rr,rr,w,18).rotateZ(Math.PI/2),mt(c));m.position.set(s*(hw+o),r,-u);m.userData.noInk=rr!==r;g.add(m)}}}
function car(B,x,z,flip,c){B.model(x,0,z,flip?Math.PI:0,g=>{
    ext([[-2.08,.34],[2.04,.34],[2.1,.58],[1.98,.8],[1.02,.9],[-1.55,.93],[-2.08,.86]],1.76,mt(c),g,.05);
    ext([[1.0,.88],[.42,1.36],[-1.02,1.38],[-1.62,.9]],1.5,mt(GLASS),g,.03);
    ext([[.44,1.36],[.36,1.43],[-1.0,1.44],[-1.1,1.37]],1.46,mt(c),g,.02);
    for(const k of[-1,1]){bm(.05,.52,.07,mt(c),k*.735,1.14,.32,g);bm(.05,.09,1.1,mt(0xf3efe8),k*.885,.62,.1,g)}
    bm(1.7,.14,.1,mt(0x3a3f5c),0,.42,-2.1,g);bm(1.7,.14,.1,mt(0x3a3f5c),0,.42,2.1,g);
    for(const k of[-1,1]){bm(.34,.13,.05,mb(0xfff0c0),k*.62,.68,-2.09,g);bm(.3,.13,.05,mb(0xe0483a),k*.66,.72,2.1,g)}bm(.44,.12,.03,mt(0xf3efe8),0,.6,2.12,g);
    wheels(g,[1.3,-1.28],.84)});
  B.solid(x-.88,0,z-2.1,x+.88,.93,z+2.1);B.solid(x-.76,.93,z-(flip?1.3:.75),x+.76,1.43,z+(flip?.75:1.3));B.shade(x,.012,z,2.3,5)}
function van(B,x,z,flip,c){B.model(x,0,z,flip?Math.PI:0,g=>{
    ext([[-2.48,.38],[2.4,.38],[2.48,.66],[2.4,1.02],[1.66,1.14],[1.16,1.92],[-2.42,1.97],[-2.48,1.86]],1.94,mt(c),g,.05);
    ext([[1.72,1.14],[1.24,1.87],[1.14,1.87],[1.6,1.12]],1.66,mt(GLASS),g,.01);
    for(const k of[-1,1]){bm(.03,.46,.7,mt(GLASS),k*.975,1.5,-.72,g);bm(.03,.3,2.5,mt(0xff7a2a),k*.975,.86,.75,g);bm(.03,1.2,.03,mt(0x3a3f5c),k*.98,1.1,.0,g);bm(.36,.14,.05,mb(0xfff0c0),k*.68,.72,-2.47,g);bm(.14,.34,.05,mb(0xe0483a),k*.86,.9,2.48,g)}
    bm(1.86,.16,.12,mt(0x3a3f5c),0,.42,-2.46,g);bm(1.86,.16,.12,mt(0x3a3f5c),0,.42,2.48,g);bm(.03,1.35,.03,mt(0x3a3f5c),0,1.2,2.49,g);
    for(const z2 of[-.4,.7,1.8])bm(1.7,.05,.06,mt(0xe9edf7),0,2.0,z2,g);wheels(g,[1.55,-1.55],.92,.35)});
  const f=flip?1:-1;B.solid(x-.97,0,z-(flip?2.5:1.5),x+.97,2.0,z+(flip?1.5:2.5));B.solid(x-.97,0,Math.min(z+f*1.5,z+f*2.5),x+.97,1.13,Math.max(z+f*1.5,z+f*2.5));B.shade(x,.012,z,2.6,5.8)}
const truckT=(a,c)=>ctex(512,256,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.fillStyle='rgba(20,20,60,.16)';for(let i=0;i<w;i+=32)g.fillRect(i,0,5,h);g.fillStyle='#f6f0e2';g.fillRect(0,178,w,20);g.font='700 88px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillText(a,w/2,132,w-60)});
function truck(B,x,z,flip,name,c,hex){const t=new THREE.MeshStandardMaterial({map:truckT(name,c)});B.model(x,0,z,flip?Math.PI:0,g=>{
    for(const k of[-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(5.0,2.4),t);p.position.set(k*1.205,2.1,1.0);p.rotation.y=k*Math.PI/2;p.userData.noInk=true;g.add(p)}
    bm(2.4,2.44,5.04,mt(hex),0,2.1,1.0,g);bm(2.1,.3,6.7,mt(0x3a3f5c),0,.7,.05,g);bm(2.2,.16,.1,mt(0x3a3f5c),0,.55,3.5,g);bm(.04,2.3,.04,mt(0x3a3f5c),0,2.1,3.53,g);
    ext([[1.62,.5],[3.4,.5],[3.5,.9],[3.44,1.5],[3.1,2.45],[1.62,2.55]],2.2,mt(0xf0e9dc),g,.06);ext([[3.5,1.5],[3.16,2.34],[3.06,2.34],[3.38,1.48]],1.9,mt(GLASS),g,.01);
    for(const k of[-1,1]){bm(.03,.62,.8,mt(GLASS),k*1.11,1.9,-2.4,g);bm(.4,.2,.06,mb(0xfff0c0),k*.75,.95,-3.5,g);bm(.16,.3,.06,mb(0xe0483a),k*1.0,.75,3.52,g);bm(.05,.5,.9,mt(0x3a3f5c),k*1.12,.5,.9,g)}
    wheels(g,[2.5,-1.5,-2.5],1.04,.46)});
  B.solid(x-1.2,0,z-(flip?3.55:1.55),x+1.2,3.32,z+(flip?1.55:3.55));B.solid(x-1.1,0,flip?z+1.55:z-3.5,x+1.1,2.55,flip?z+3.5:z-1.55);B.shade(x,.012,z,3,8)}

/* ---------- furniture ---------- */
// back-to-back row of n seats along x; chest-high when you crouch behind it
function seatRow(B,x,y,z,n,c=0x2f7d85){const w=n*.62;B.model(x,y,z,0,g=>{for(let i=0;i<n;i++){const u=(i-(n-1)/2)*.62;for(const s of[-1,1]){bm(.56,.7,.1,mt(c),u,.82,s*.09,g,s*.1);bm(.4,.16,.04,mt(0xf3efe8),u,1.06,s*.165,g,s*.1);bm(.54,.1,.46,mt(c),u,.47,s*.33,g)}}
    bm(w,.05,.1,mt(0x3a3f5c),0,.38,.3,g);bm(w,.05,.1,mt(0x3a3f5c),0,.38,-.3,g);bm(w+.06,.06,.3,mt(0xe9edf7),0,1.2,0,g);for(const s of[-1,1])bm(.07,.4,.7,mt(0x3a3f5c),s*(w/2-.1),.2,0,g);for(const s of[-1,1])bm(.06,.78,.5,mt(0x3a3f5c),s*(w/2+.02),.78,0,g)},'mat');
  B.solid(x-w/2-.05,y,z-.56,x+w/2+.05,y+1.2,z+.56);B.shade(x,y+.012,z,w*1.4,1.9);return[x-w/2-.05,z-.56,x+w/2+.05,z+.56]}

/* ---------- pickups ---------- */
function pickup(B,type,x,y,z,stage){const k=new THREE.Group();k.position.set(B.X(x),y,z);k.add(shadowBlob(0,.012,0,.8,.7));
  const a=(w,h,d,m,y1,x1=0,z1=0)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt(m));q.position.set(x1,y1,z1);k.add(q);q.add(new THREE.LineSegments(new THREE.EdgesGeometry(q.geometry),lineMat))};
  if(type==='flash'){a(.44,.2,.3,0x3a4170,.3);a(.46,.04,.32,0xff7a2a,.4);for(const s of[-1,1]){const g=nadeModel(new THREE.Group(),2.2);g.position.set(s*.1,.5,0);k.add(g)}}
  else{a(.5,.26,.3,0x5f8f5a,.33);a(.53,.05,.33,0x47704a,.47);a(.51,.07,.31,0xff7a2a,.33);for(const s of[-1,0,1])a(.05,.05,.16,0xd9a441,.52,s*.12)}
  fuse(k);toonify(k);casts(k);B.L.live.add(k);const it={type,g:k,pos:k.position,stage};B.L.items.push(it);return it}

/* ---------- weather and horizon ---------- */
// falling streaks in a box that follows the camera; anything inside a roofed box is moved off screen
function makeRain(n,roofs){const S0=new V3(22,14,22),p=[],e=[];for(let i=0;i<n;i++){const v=[Math.random(),Math.random(),Math.random()];p.push(...v,...v);e.push(0,1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('e',new THREE.Float32BufferAttribute(e,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},c:{value:new V3()},lo:{value:roofs.map(r=>new V3(r[0],r[1],r[2]))},hi:{value:roofs.map(r=>new V3(r[3],r[4],r[5]))}},
    vertexShader:`attribute float e;uniform float t;uniform vec3 c;uniform vec3 lo[${roofs.length}];uniform vec3 hi[${roofs.length}];
      void main(){vec3 s=vec3(${S0.x}.,${S0.y}.,${S0.z}.);vec3 q=position*s;q.y-=t*17.*(.85+.3*fract(position.x*7.));q.z+=t*3.;q=mod(q-c,s)-s*.5+c;vec3 k=q;q+=e*vec3(0.,.55,-.1);
      gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);for(int i=0;i<${roofs.length};i++)if(all(greaterThan(k,lo[i]))&&all(lessThan(k,hi[i])))gl_Position=vec4(9.,9.,9.,1.);}`,
    fragmentShader:'void main(){gl_FragColor=vec4(.72,.8,1.,.34);}'});
  const l=new THREE.LineSegments(g,m);l.frustumCulled=false;return l}
const waveT=()=>ctex(256,256,(g,w,h)=>{g.fillStyle='#22306a';g.fillRect(0,0,w,h);g.lineCap='round';for(let i=0;i<46;i++){const x=Math.random()*w,y=Math.random()*h,l=12+Math.random()*30;for(const ox of[0,-w,w])for(const oy of[0,-h,h]){g.strokeStyle=i%4?'#2f4184':'#6f86cf';g.lineWidth=i%4?5:2.5;g.beginPath();g.moveTo(x+ox-l,y+oy);g.quadraticCurveTo(x+ox,y+oy-7,x+ox+l,y+oy);g.stroke()}}},1);
// night skyline on a curved strip, unlit and unfogged
const skylineT=()=>ctex(2048,256,(g,w,h)=>{const layer=(c,min,max,lit)=>{let x=0;while(x<w){const bw=18+Math.random()*46,bh=min+Math.random()*(max-min);g.fillStyle=c;g.fillRect(x,h-bh,bw+1,bh);if(Math.random()<.25)g.fillRect(x+bw/2-1.5,h-bh-18,3,18);if(lit)for(let yy=h-bh+8;yy<h-12;yy+=10)for(let xx=x+5;xx<x+bw-6;xx+=8)if(Math.random()<.42){g.fillStyle=Math.random()<.75?'#ffd98a':'#9fd0ff';g.fillRect(xx,yy,4,5)}x+=bw}};layer('#232e66',50,150,false);layer('#19214e',30,105,true);g.fillStyle='#ff5a4a';for(let i=0;i<9;i++)g.fillRect(Math.random()*w,h-120-Math.random()*20,4,4)});

// stars, moon and city, hung on a group so a level can turn them
function nightSky(E){const st=[];for(let i=0;i<260;i++){const a=Math.random()*6.28,h=.18+Math.random()*1.1;st.push(Math.cos(a)*Math.cos(h)*185,Math.sin(h)*185,Math.sin(a)*Math.cos(h)*185)}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(st,3));E.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xdfe7ff,size:1.5,sizeAttenuation:false,fog:false})));
  const moon=new THREE.Mesh(new THREE.CircleGeometry(9,36),new THREE.MeshBasicMaterial({color:0xfff3d2,fog:false}));moon.position.set(95,78,-120);moon.lookAt(0,0,0);E.add(moon);
  const sk=new THREE.Mesh(new THREE.CylinderGeometry(178,178,30,48,1,true),new THREE.MeshBasicMaterial({map:skylineT(),transparent:true,side:THREE.BackSide,fog:false,depthWrite:false}));sk.material.map.repeat.set(2,1);sk.material.map.wrapS=THREE.RepeatWrapping;sk.position.y=10;E.add(sk);return{moon,sk}}

/* ---------- what the later levels share: lamps, crates, containers, a textured wall ---------- */
const corrT=c=>ctex(256,128,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle='rgba(12,14,50,.3)';g.fillRect(i*32,0,10,h);g.fillStyle='rgba(255,255,255,.13)';g.fillRect(i*32+18,0,5,h)}g.fillStyle='rgba(12,14,50,.35)';g.fillRect(0,0,w,5);g.fillRect(0,h-6,w,6);for(let i=0;i<14;i++){g.fillStyle='rgba(90,40,30,.28)';g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*5,8+Math.random()*24)}},1);
const brickT=(c,j,n=5)=>ctex(256,256,(g,w,h)=>{speckle(g,w,h,j,120,.04);const rh=16;for(let r=0;r<h/rh;r++)for(let x=-(r%2)*20;x<w;x+=40){const k=Math.random();g.fillStyle=c[Math.random()*c.length|0];g.fillRect(x+1,r*rh+1,38,rh-3);if(k<.12){g.fillStyle='rgba(20,18,50,.22)';g.fillRect(x+1,r*rh+1,38,rh-3)}}for(let i=0;i<n;i++){g.fillStyle='rgba(16,16,44,.16)';const x=Math.random()*w;g.fillRect(x,0,6+Math.random()*16,60+Math.random()*160)}},1);
const crateT2=()=>ctex(128,128,(g,w,h)=>{speckle(g,w,h,'#a9744e',90,.05);g.strokeStyle='#6a4030';g.lineWidth=11;g.strokeRect(5,5,w-10,h-10);g.lineWidth=5;for(const y of[42,84]){g.beginPath();g.moveTo(8,y);g.lineTo(w-8,y);g.stroke()}g.lineWidth=9;g.beginPath();g.moveTo(10,h-10);g.lineTo(w-10,10);g.stroke()},1);
const bagG=new THREE.SphereGeometry(1,8,5).scale(.31,.125,.23);
function levelTools(B){const{b,d,solid,model,sign,shade,L,X}=B,DKx=0x2b3054,K2={};L.lamps=[];L.beams=[];L.covers={TALL:[],LOW:[]};
  Object.assign(K2,{tx:(w,h,f)=>ctex(w,h,f,1),tm:(t,x,y)=>tmat(t,x,y),panes:[],
   glow:(x,z,st,r,c,s,sw)=>L.lamps.push([X(x),z,st,r,c,s,sw]),flood:(x,y,z,ax,az,c)=>L.beams.push([X(x),y,z,ax,az,c]),
   lampB:(x1,y1,z1,x2,y2,z2,c=0xffe2b0)=>{d(x1-.06,y1-.02,z1-.06,x2+.06,y2+.05,z2+.06,DKx,{hit:false});d(x1,y1-.05,z1,x2,y1,z2,mb(c),{hit:false})},
   // lamp on a pole at (x,z) leaning towards (ax,az)
   mast:(x,z,ax,az,o={})=>{const y=o.y||0,h=o.h||4.3,lx=x+ax*.7,lz=z+az*.7;b(x-.09,y,z-.09,x+.09,y+h,z+.09,DKx);d(x-.3,y,z-.3,x+.3,y+.16,z+.3,0x232a4c);d(Math.min(x,lx)-.05,y+h-.1,Math.min(z,lz)-.05,Math.max(x,lx)+.05,y+h+.02,Math.max(z,lz)+.05,DKx);K2.lampB(lx-.26,y+h-.24,lz-.26,lx+.26,y+h-.14,lz+.26,o.lc);K2.flood(lx,y+h-.25,lz,0,0,o.c||0xffd29a);K2.glow(lx,lz,o.st||0,o.r||5,o.c||0xffc27a,o.s||1.05,o.sw)},
   crate:(x1,z1,x2,z2,h=1.15,y=0,cov=true)=>{K2.crM=K2.crM||tmat(crateT2(),1,1);b(x1,y,z1,x2,y+h,z2,K2.crM,{kind:'wood'});shade((x1+x2)/2,y+.012,(z1+z2)/2,(x2-x1)*1.6,(z2-z1)*1.6);if(cov)L.covers.LOW.push([x1,z1,x2,z2])},
   drums:(x,z,y=0,n=3)=>{const at0=[[0,0,0x2f7d85],[.62,.1,0xff7a2a],[.24,.6,0x3f5a9c]].slice(0,n);model(x,y,z,0,g=>{for(const[a,e,c]of at0){const q=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.86,14),mt(c));q.position.set(a,.43,e);g.add(q);for(const yy of[.28,.58]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.295,.295,.04,14),mt(DKx));r.position.set(a,yy,e);g.add(r)}}});solid(x-.3,y,z-.3,x+(n>1?.92:.3),y+.86,z+(n>2?.9:.4));shade(x+.3,y+.012,z+.25,2,1.9)},
   pane:(x,y,z,w,h,dp)=>K2.panes.push({p:[X(x),y,z],s:[w,h,dp],col:{min:new V3(X(x-w/2),y-h/2,z-dp/2),max:new V3(X(x+w/2),y+h/2,z+dp/2),clear:true}}),
   // sandbags: a low wall along x or z
   bags:(x1,z1,x2,z2,y=0)=>{const ax=x2-x1>z2-z1,l=ax?x2-x1:z2-z1,n=Math.round(l/.55);model((x1+x2)/2,y,(z1+z2)/2,ax?0:Math.PI/2,g=>{for(let r=0;r<5;r++)for(let i=0;i<n-(r%2);i++){const q=new THREE.Mesh(bagG,mt([0x8f8468,0x857a60,0x7a7058][(i+r)%3]));q.position.set(-l/2+(i+.5+(r%2)*.5)*l/n,.11+r*.2,(i%2)*.03);q.userData.noInk=true;g.add(q)}},'berm');solid(x1,y,z1,x2,y+1.02,z2);shade((x1+x2)/2,y+.012,(z1+z2)/2,(x2-x1)*1.5+.4,(z2-z1)*1.5+.4);L.covers.LOW.push([x1,z1,x2,z2])},
   door3:(x1,z1,x2,z2)=>L.covers.TALL.push([x1,z1,x2,z2])});return K2}
// the two ends of something long are worth hiding behind, its middle is not
const endCovers=(list,x1,z1,x2,z2,k=1.3)=>{if(z2-z1>5)list.push([x1,z1,x2,z1+k],[x1,z2-k,x2,z2]);else if(x2-x1>5)list.push([x1,z1,x1+k,z2],[x2-k,z1,x2,z2]);else list.push([x1,z1,x2,z2])};
