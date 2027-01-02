// Firing Line: lighting. One key light with real shadows, plus lamp pools baked into a small top-down map.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
// The lamp map is looked up by world position, so any number of lamps costs one texture read per pixel.
const LAMPS=[]; // [x, z, storey (0 or 1), radius, colour, strength, switchable]
const LT={ltMap:{value:null},ltRect:{value:new THREE.Vector4(0,0,1,1)},ltSplit:{value:1e9},ltK:{value:1},ltEm:{value:new THREE.Color(0,0,0)},
  ltDim:{value:new V3(.22,.3,.5)},
  // hand lamps: yours and the two nearest others. xyz + reach, direction + cosine of the edge, colour
  flN:{value:0},flP:{value:[0,1,2].map(()=>new THREE.Vector4(0,0,0,1))},flD:{value:[0,1,2].map(()=>new THREE.Vector4(0,0,-1,.9))},flC:{value:[0,1,2].map(()=>new V3())}}; // how much gets through of: sky and bounce, the key light, the lamps
// shade begins exactly where a surface turns away from the light, so it matches the cast shadows
const wGrad=new THREE.DataTexture(new Uint8Array([0,0,0,255,0,0,0,255,150,150,150,255,255,255,255,255]),4,1,THREE.RGBAFormat);wGrad.minFilter=wGrad.magFilter=THREE.NearestFilter;wGrad.generateMipmaps=false;wGrad.needsUpdate=true;
function litShader(sh){Object.assign(sh.uniforms,LT);gxUniforms(this,sh);
  sh.vertexShader=gxHead()+(GX.key?'attribute float gxs;':'')+'varying vec3 vLP;varying vec3 vLN;\n'+sh.vertexShader.replace('#include <fog_vertex>',`#include <fog_vertex>
  {vec4 lq=vec4(transformed,1.);vec3 ln=objectNormal;
  #ifdef USE_INSTANCING
  lq=instanceMatrix*lq;ln=mat3(instanceMatrix)*ln;
  #endif
  vLP=(modelMatrix*lq).xyz;vLN=mat3(modelMatrix)*ln;}`+gxVert);
  sh.fragmentShader=gxHead()+'varying vec3 vLP;varying vec3 vLN;uniform sampler2D ltMap;uniform vec4 ltRect;uniform float ltSplit;uniform float ltK;uniform vec3 ltEm;uniform vec3 ltDim;uniform float flN;uniform vec4 flP[3];uniform vec4 flD[3];uniform vec3 flC[3];\n'+gxFragHead+sh.fragmentShader.replace('#include <shadowmap_pars_fragment>',gxSoft()).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>'+gxPre).replace('#include <lights_fragment_begin>',gxSunOnly).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
  #ifdef RIM
  #if RIM==2
  reflectedLight.indirectDiffuse*=1.55; // faces stay readable with the light behind them
  #endif
  reflectedLight.indirectDiffuse*=ltDim.x*2.;reflectedLight.directDiffuse*=ltDim.y*2.;
  #ifndef GX_RIM
  {float rm=1.-abs(dot(normal,normalize(vViewPosition)));reflectedLight.directDiffuse+=smoothstep(.5,.74,rm)*vec3(.085,.105,.19);}
  #endif
  #else
  reflectedLight.indirectDiffuse*=ltDim.x;reflectedLight.directDiffuse*=ltDim.y;
  #endif
  {vec3 ln=normalize(vLN);vec2 uv=clamp((vLP.xz+ln.xz*.45-ltRect.xy)/ltRect.zw,.004,.996);uv.y=(uv.y+step(ltSplit,vLP.y))*.5;
  vec4 lm=texture2D(ltMap,uv);vec3 lc=lm.rgb*1.5*ltDim.z;float lw=ln.y>0.?mix(.7,1.,ln.y):mix(.7,.13,-ln.y);
  #ifdef GX_SURF${gxLamp}
  #else
  float gRel=1.;
  #endif
  reflectedLight.directDiffuse+=diffuseColor.rgb*lw*gRel*(lc*mix(1.,ltK,lm.a)+ltEm*lm.a*dot(lc,vec3(.4)));
  if(flN>.5){vec3 fs=vec3(0.);for(int i=0;i<3;i++){vec3 fv=vLP-flP[i].xyz;float fd=length(fv);fv/=max(fd,.001);float fw=flD[i].w,fa=(dot(fv,flD[i].xyz)-fw)/(1.-fw);
    fs+=flC[i]*(smoothstep(0.,.2,fa)*.5+smoothstep(.5,.66,fa)*.5)*(.08+.92*smoothstep(-.02,.55,dot(ln,-fv)))*(1.-smoothstep(flP[i].w*.55,flP[i].w,fd))/(1.+fd*fd*.018)*mix(.45,1.,smoothstep(0.,5.,fd));}
    fs/=1.+.32*max(fs.r,fs.b);reflectedLight.directDiffuse+=diffuseColor.rgb*fs;}}`)}
const toonLit=o=>{const m=new THREE.MeshToonMaterial({gradientMap:wGrad,...o});m.onBeforeCompile=litShader;m.customProgramCacheKey=()=>'lit'+GX.key;return m};

const sstep=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
// walls (anything tall) stop lamp light; probe = the heights at which each storey is tested
function bakeLamps(lamps,cols,x0,z0,x1,z1,split=1e9,probe=[1.9,7.95]){const R=5,w=Math.ceil((x1-x0)*R),h=Math.ceil((z1-z0)*R),F=new Float32Array(w*h*2*4),D=new Uint8Array(w*h*2*4);
  const tall=probe.map(y=>cols.filter(b=>b.min.y<y&&b.max.y>y&&b.max.y-b.min.y>1.6)),c=new THREE.Color();
  for(const[lx,lz,st,r,hex,str,sw]of lamps){c.setHex(hex).convertSRGBToLinear();const near=tall[st].filter(b=>b.max.x>lx-r&&b.min.x<lx+r&&b.max.z>lz-r&&b.min.z<lz+r&&!(lx>b.min.x&&lx<b.max.x&&lz>b.min.z&&lz<b.max.z));
    for(let j=Math.max(0,Math.floor((lz-r-z0)*R));j<Math.min(h,(lz+r-z0)*R);j++)for(let i=Math.max(0,Math.floor((lx-r-x0)*R));i<Math.min(w,(lx+r-x0)*R);i++){const x=x0+(i+.5)/R,z=z0+(j+.5)/R,dx=x-lx,dz=z-lz,q=1-(dx*dx+dz*dz)/(r*r);if(q<=0)continue;
      let hid=false;for(const b of near){if(x>b.min.x&&x<b.max.x&&z>b.min.z&&z<b.max.z)continue;let u=(b.min.x-lx)/(dx||1e-9),v=(b.max.x-lx)/(dx||1e-9),t0=Math.min(u,v),t1=Math.max(u,v);u=(b.min.z-lz)/(dz||1e-9);v=(b.max.z-lz)/(dz||1e-9);t0=Math.max(t0,Math.min(u,v),0);t1=Math.min(t1,Math.max(u,v),1);if(t0<t1){hid=true;break}}
      if(hid)continue;const k=q*q*str,o=((st*h+j)*w+i)*4;F[o]+=c.r*k;F[o+1]+=c.g*k;F[o+2]+=c.b*k;if(sw)F[o+3]+=k*(c.r+c.g+c.b)}}
  // pools with drawn edges: mostly stepped, a little smooth
  for(let o=0;o<F.length;o+=4){const s=F[o]+F[o+1]+F[o+2],l=s/2.4,b=(sstep(.1,.16,l)+sstep(.32,.39,l)+sstep(.62,.7,l))/3,k=l>0?(b*.6+Math.min(1,l)*.4)/l:0;for(let i=0;i<3;i++)D[o+i]=Math.min(255,F[o+i]*k*170);D[o+3]=s>0?Math.min(255,F[o+3]/s*255):0}
  const t=new THREE.DataTexture(D,w,h*2,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;return{t,D,w,h,R,x0,z0,rect:[x0,z0,w/R,h/R],split}}

/* ---------- shadows ---------- */
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
const SH={half:IS_TOUCH?17:23,size:IS_TOUCH?1024:2048};
sun.castShadow=true;sun.shadow.mapSize.set(SH.size,SH.size);sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;scene.add(sun.target);
function shArea(half,size){SH.half=half;SH.size=size;const c=sun.shadow.camera;c.left=c.bottom=-half;c.right=c.top=half;c.near=1;c.far=90;c.updateProjectionMatrix();if(sun.shadow.mapSize.x!==size){sun.shadow.mapSize.set(size,size);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}}
shArea(SH.half,SH.size);
// everything still in a level casts from one positions-only copy, which leaves out ceilings and what hangs from them
const castM=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false,depthFunc:THREE.NeverDepth});
function casterFrom(list,keep){const p=[],bb=new THREE.Box3(),v=new V3();for(const m of list){m.updateWorldMatrix(true,false);bb.setFromObject(m);if(!keep(bb))continue;const g=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(m.matrixWorld).attributes.position;for(let i=0;i<g.count;i++)p.push(g.getX(i),g.getY(i),g.getZ(i))}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const m=new THREE.Mesh(g,castM);m.castShadow=true;m.frustumCulled=false;m.visible=false;scene.add(m);return m}
const shadowy=root=>root.traverse(o=>{if(o.isMesh&&o.material.isMeshToonMaterial)o.receiveShadow=true});
const casts=root=>root.traverse(o=>{if(o.isMesh&&o.material!==inkMat&&!o.material.transparent)o.castShadow=true});

/* ---------- the world being lit: {lamps, casters:[lower, upper], dir} ---------- */
let LW=null;const _sx=new V3(),_sy=new V3(),_sc=new V3(),lampHere=new THREE.Color();
function lightWorld(w){if(LW)for(const c of LW.casters)c.visible=false;LW=w;LT.ltMap.value=w.lamps.t;LT.ltRect.value.set(...w.lamps.rect);LT.ltSplit.value=w.lamps.split;LT.ltK.value=1;LT.ltEm.value.setRGB(0,0,0)}
function lampAt(x,y,z,out){const L=LW.lamps,i=Math.max(0,Math.min(L.w-1,Math.floor((x-L.x0)*L.R))),j=Math.max(0,Math.min(L.h-1,Math.floor((z-L.z0)*L.R))),o=((y>=L.split?L.h:0)+j)*L.w*4+i*4,D=L.D,a=D[o+3]/255,k=(1-a+a*LT.ltK.value)/170,s=(D[o]+D[o+1]+D[o+2])/170*.4*a,e=LT.ltEm.value;return out.setRGB(D[o]*k+e.r*s,D[o+1]*k+e.g*s,D[o+2]*k+e.b*s)}
const vmTint=new THREE.Color(1,1,1),_lc=new THREE.Color();let vmLevel=1; // vmLevel: how much of the area's light reaches the hands
let EYEP=null; // looking through something else than your own eyes: {pos, yaw} of that (see cctv.js)
function updateLight(dt){if(!LW)return;const E=EYEP||P,up=E.pos.y>=LW.lamps.split-.3&&LW.casters[1];LW.casters.forEach((c,i)=>c.visible=LW.casters[1]?i===(up?1:0):true);
  // follow the player in whole shadow-map texels, reaching further ahead than behind
  const off=SH.half*.5,d=LW.dir,tx=SH.half*2/SH.size;_sc.set(E.pos.x-Math.sin(E.yaw)*off,E.pos.y,E.pos.z-Math.cos(E.yaw)*off);
  _sx.set(0,1,0).cross(d).normalize();_sy.crossVectors(d,_sx);const a=_sc.dot(_sx),b=_sc.dot(_sy);_sc.addScaledVector(_sx,Math.round(a/tx)*tx-a).addScaledVector(_sy,Math.round(b/tx)*tx-b);
  sun.target.position.copy(_sc);sun.position.copy(_sc).addScaledVector(d,45);
  // the gun and arms take on the lamp you are standing under
  lampAt(P.pos.x,P.pos.y+.5,P.pos.z,lampHere);const f=Math.min(1,dt*7),l=lampHere.r*.35+lampHere.g*.45+lampHere.b*.2,m=Math.max(lampHere.r,lampHere.g,lampHere.b,.001);
  _lc.setRGB(1,1,1).lerp(_lc.clone().setRGB(lampHere.r/m,lampHere.g/m,lampHere.b/m),Math.min(.65,l*1.2));vmTint.lerp(_lc,f);
  const k=vmLevel*(.3+.5*Math.min(1,l));for(const v of vmLights){v.l.intensity+=(v.i*k-v.l.intensity)*f;v.l.color.copy(v.c).multiply(vmTint)}}
let vmLights=[];
// a hanging or wall-mounted flood: a soft visible beam
function beams(list){const p=[],c=[],g0=new THREE.CylinderGeometry(.12,1.7,3.7,18,1,true).toNonIndexed(),m=new THREE.Matrix4(),q=new THREE.Quaternion();
  for(const[x,y,z,ax,az,hex]of list){const col=new THREE.Color(hex).convertSRGBToLinear(),g=g0.clone().translate(0,-1.85,0);q.setFromEuler(new THREE.Euler(ax,0,az));g.applyMatrix4(m.compose(new V3(x,y,z),q,new V3(1,1,1)));const a=g.attributes.position,b=g0.attributes.position;for(let i=0;i<a.count;i++){p.push(a.getX(i),a.getY(i),a.getZ(i));const k=b.getY(i)>0?.06:0;c.push(col.r*k,col.g*k,col.b*k)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}))}
