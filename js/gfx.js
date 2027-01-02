// Firing Line: graphics effects. Twelve switches; with all of them off the picture is drawn the old way, at the old cost.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
const FXL=[['noise','Procedural noise','Stains, grain and drips on every surface'],['normal','Normal mapping','Relief from each texture, lit by the nearest lamp'],['rough','Roughness map','Polished and scuffed patches catch light differently'],
 ['ao','Ambient occlusion','Corners and contact points darken'],['soft','Soft directional shadows','Edges blur with distance from what casts them'],['sss','Subsurface scattering','Light glows through leaves and skin'],
 ['planar','Planar reflection','Wet floors and water mirror the scene'],['caustic','Water caustics','Rippling light on and around water'],['rim','Fresnel rim light','Edges of people and guns pick up nearby light'],
 ['fog','Volumetric fog','Mist that lamps and moonlight shine through'],['bloom','Emissive bloom','Lamps, windows and flashes glow'],['aces','ACES filmic tone mapping','Film-like contrast and highlights']];
const FXK=FXL.map(f=>f[0]),PASSK=['ao','fog','bloom','aces'];
// presets; phones start on the middle one, which leaves out the three that cost most
const GXP={low:[],mid:FXK.filter(k=>!['ao','planar','fog'].includes(k)),high:FXK};
const GX={on:Object.fromEntries(FXK.map(k=>[k,false])),key:'',defs:'',lite:IS_TOUCH,gl2:renderer.capabilities.isWebGL2,post:false};

/* ---------- drawn-by-code textures: tiling noise, relief, caustic net ---------- */
const GXN=256;
function gxTex(D,w,h){const t=new THREE.DataTexture(D,w,h,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());t.needsUpdate=true;return t}
const gxRand=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// value noise that repeats: octaves of random lattices, smoothly joined
function gxFbm(seed,fx,fy,oct,gain=.5){const n=GXN,F=new Float32Array(n*n),R=gxRand(seed);let a=1,sum=0;for(let o=0;o<oct;o++,fx*=2,fy*=2,a*=gain){const L=new Float32Array(fx*fy).map(R);sum+=a;for(let y=0;y<n;y++){const v=y/n*fy,j=v|0,q=v-j,w=q*q*(3-2*q),r0=j%fy*fx,r1=(j+1)%fy*fx;for(let x=0;x<n;x++){const u=x/n*fx,i=u|0,p=u-i,s=p*p*(3-2*p),i1=(i+1)%fx,A=L[r0+i%fx],B=L[r1+i%fx];F[y*n+x]+=a*((A+(L[r0+i1]-A)*s)*(1-w)+(B+(L[r1+i1]-B)*s)*w)}}}
  let lo=1e9,hi=-1e9;for(const v of F){lo=Math.min(lo,v);hi=Math.max(hi,v)}for(let i=0;i<F.length;i++)F[i]=(F[i]-lo)/(hi-lo);return F}
// distance to the border between scattered cells, repeating
function gxCells(seed,c){const n=GXN,R=gxRand(seed),P0=Array.from({length:c*c},()=>[R(),R()]),F=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*c,v=y/n*c,i=u|0,j=v|0;let a=9,b=9;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const k=P0[(j+q+c)%c*c+(i+p+c)%c],dx=i+p+k[0]-u,dy=j+q+k[1]-v,d=Math.sqrt(dx*dx+dy*dy);if(d<a){b=a;a=d}else if(d<b)b=d}F[y*n+x]=b-a}return F}
// relief from heights
function gxNormal(H,w,h,k){const D=new Uint8Array(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const l=y*w,r=(x+1)%w,q=(x+w-1)%w,u=(y+1)%h*w,d=(y+h-1)%h*w,X=(H[l+q]-H[l+r])*k,Y=(H[d+x]-H[u+x])*k,s=1/Math.hypot(X,Y,1),o=(l+x)*4;D[o]=(X*s*.5+.5)*255;D[o+1]=(Y*s*.5+.5)*255;D[o+2]=(s*.5+.5)*255;D[o+3]=255}return gxTex(D,w,h)}
const gxBlack=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1,THREE.RGBAFormat);gxBlack.needsUpdate=true;
const GU={gxNz:{value:gxBlack},gxNd:{value:gxBlack},gxCa:{value:gxBlack},gxRT:{value:gxBlack},gxRM:{value:new THREE.Matrix4()},gxRY:{value:-99},gxWet:{value:.3},gxTm:{value:0},gxVL:{value:new THREE.Color(.3,.35,.5)},
 gxCR:{value:new THREE.Vector4(0,0,1,1)},gxCS:{value:2.5},gxCY:{value:0},gxCK:{value:0},gxSky:{value:new THREE.Color()},gxMoon:{value:new V3(0,1,0)}};
let gxMade=false;
function gxMake(){if(gxMade)return;gxMade=true;const n=GXN,A=gxFbm(11,4,4,6),B=gxFbm(23,48,48,2,.7),C=gxFbm(37,5,5,5,.55),S=gxFbm(51,22,2,3,.6),D=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++){D[i*4]=A[i]*255;D[i*4+1]=B[i]*255;D[i*4+2]=C[i]*255;D[i*4+3]=S[i]*255}GU.gxNz.value=gxTex(D,n,n);
  const g=gxCells(7,9),H=new Float32Array(n*n);for(let i=0;i<n*n;i++)H[i]=A[i]*1.5+B[i]*.13+Math.min(.1,g[i])*.45;GU.gxNd.value=gxNormal(H,n,n,3.2);
  const c1=gxCells(3,6),c2=gxCells(19,8),E=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++){E[i*4]=Math.exp(-c1[i]*4.2)*255;E[i*4+1]=Math.exp(-c2[i]*4.2)*255;E[i*4+3]=255}GU.gxCa.value=gxTex(E,n,n)}
// what a drawn texture is made of: g = how much it can shine, s = how much light passes through, n = depth of its relief
const SURF=new WeakMap(),surf=(t,o)=>{SURF.set(t.image,o);return t},gxNm=new WeakMap();
function gxNormalOf(t){const im=t&&t.image;if(!im||!im.getContext)return gxBlack;if(!gxNm.has(im)){const w=Math.min(256,im.width),h=Math.min(256,im.height),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(im,0,0,w,h);const d=g.getImageData(0,0,w,h).data,H=new Float32Array(w*h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const o=(y*w+x)*4;H[(h-1-y)*w+x]=(d[o]*.3+d[o+1]*.59+d[o+2]*.11)/255} // canvas rows run down, texture rows up
    gxNm.set(im,gxNormal(H,w,h,3.4))}return gxNm.get(im)}

/* ---------- surface shading: added to every world material (light.js) ---------- */
function gxUniforms(m,sh){Object.assign(sh.uniforms,GU);const s=m.map&&SURF.get(m.map.image)||{};sh.uniforms.gxNm={value:GX.on.normal?gxNormalOf(m.map):gxBlack};sh.uniforms.gxMat={value:new V3(s.g??1,s.s??0,s.n??1)}}
const gxVert=`
  #ifdef GX_SURF
  vNP=transformed;vNN=objectNormal;vSS=gxs;
  #endif`;
const gxHead=()=>GX.defs+`
#ifdef GX_SURF
varying vec3 vNP;varying vec3 vNN;varying float vSS;
#endif
`;
const gxFragHead=`
#ifdef GX_SURF
uniform sampler2D gxNz;uniform sampler2D gxNd;uniform sampler2D gxNm;uniform sampler2D gxCa;uniform sampler2D gxRT;uniform mat4 gxRM;uniform float gxRY;uniform float gxWet;uniform float gxTm;uniform vec4 gxCR;uniform float gxCS;uniform float gxCY;uniform float gxCK;uniform vec3 gxMat;
float gxCaus(vec2 p){float a=texture2D(gxCa,p*.19+vec2(gxTm*.021,gxTm*.013)).r,b=texture2D(gxCa,p*.16+vec2(-gxTm*.017,gxTm*.019)+.4).g;return min(a,b);}
#endif
`;
// before lighting: stains on the paint, relief on the normal, polish in gxG
const gxPre=`
  #if defined(GX_SURF)&&!defined(RIM)
  vec3 gN=normalize(vLN)*faceDirection,gP=gN,gA=abs(vNN),gT=vec3(1.,0.,0.),gB=vec3(0.,1.,0.);vec2 gu=vNP.xy;
  if(gA.y>=gA.x&&gA.y>=gA.z){gB=vec3(0.,0.,1.);gu=vNP.xz;}else if(gA.x>gA.z){gT=vec3(0.,0.,1.);gu=vNP.zy;}
  float gK=gxMat.x*step(-.5,vSS),gFl=smoothstep(.75,.95,gN.y),gxG=.5*gK*mix(.55,gxWet,gFl);
  #if defined(GX_NOISE)||defined(GX_ROUGH)
  vec4 gn1=texture2D(gxNz,gu*.071),gn2=texture2D(gxNz,gu*.37+.31);
  #endif
  #ifdef GX_ROUGH
  {float pol=smoothstep(.36,.60,gn1.b*.68+gn2.b*.32);gxG=gK*mix(.10+.62*pol,gxWet*(.12+1.05*pol),gFl)*(1.-.35*smoothstep(.5,.62,gn2.a));diffuseColor.rgb*=1.-.26*gFl*min(1.,gxG);}
  #endif
  #ifdef GX_NOISE
  {float w=gn1.r*.6+gn2.r*.4,dr=texture2D(gxNz,vec2(gu.x*.21,gu.y*.05)).a;
  diffuseColor.rgb*=(.78+.17*smoothstep(.40,.45,w)+.11*smoothstep(.52,.57,w))*(1.+(gn2.g-.5)*.2)*(1.-.24*smoothstep(.60,.68,dr)*(1.-gA.y));}
  #endif
  #ifdef GX_NORMAL
  {vec2 dn=(texture2D(gxNd,gu*.55).xy*2.-1.)*mix(.36,.16,gFl*gxG);gP+=gT*dn.x+gB*dn.y;
  #ifdef USE_MAP
  vec3 q0=dFdx(vLP),q1=dFdy(vLP);vec2 s0=dFdx(vUv),s1=dFdy(vUv);vec3 q1p=cross(q1,gN),q0p=cross(gN,q0),tt=q1p*s0.x+q0p*s1.x,bb=q1p*s0.y+q0p*s1.y;float dt=max(dot(tt,tt),dot(bb,bb));
  vec3 mn=texture2D(gxNm,vUv).xyz*2.-1.;gP+=(tt*mn.x+bb*mn.y)*(dt==0.?0.:inversesqrt(dt))*2.1*gxMat.z;
  #endif
  gP=normalize(gP);normal=normalize((viewMatrix*vec4(gP,0.)).xyz);}
  #endif
  #endif`;
// with the lamps: lc = lamp light here, lm its map entry, uv its place in the map, ln the plain normal
const gxLamp=`
  float gRel=1.;vec3 gV=normalize(cameraPosition-vLP),gL=vec3(0.,1.,0.);
  #if defined(GX_NORMAL)||defined(GX_ROUGH)||defined(GX_SSS)
  {vec2 e=vec2(.8,.8)/ltRect.zw;e.y*=.5;float l0=dot(lm.rgb,vec3(1.));gL=normalize(vec3(dot(texture2D(ltMap,uv+vec2(e.x,0.)).rgb,vec3(1.))-l0,.22+l0*.22,dot(texture2D(ltMap,uv+vec2(0.,e.y)).rgb,vec3(1.))-l0)+ln*(1.-abs(ln.y))*.35);}
  #endif
  #ifndef RIM
  #ifdef GX_NORMAL
  gRel=clamp(1.+(dot(gP,gL)-dot(gN,gL))*2.6,.15,2.2);
  #endif
  #ifdef GX_ROUGH
  {float pw=mix(9.,170.,gxG*gxG),s=pow(max(dot(gP,normalize(gL+gV)),0.),pw)*(.1+gxG);s=mix(s,smoothstep(.22,.34,s)*.55,.6);reflectedLight.directDiffuse+=lc*s*.75;
  float sp=pow(max(dot(normal,normalize(directLight.direction+geometry.viewDir)),0.),pw)*(.08+gxG);reflectedLight.directDiffuse+=directLight.color*smoothstep(.18,.5,sp)*mix(.5*smoothstep(9.5,6.,vLP.y),.16,gFl);
  // a wet floor shows the pools of the lamps further on
  if(gFl>.5){vec3 r=reflect(-gV,normalize(mix(gN,gP,.35)));vec2 far=r.xz/max(r.y,.04)*2.7;far*=min(1.,11./max(length(far),.01));vec2 u2=clamp((vLP.xz+far-ltRect.xy)/ltRect.zw,.004,.996);u2.y=(u2.y+step(ltSplit,vLP.y))*.5;vec4 l2=texture2D(ltMap,u2);reflectedLight.directDiffuse+=l2.rgb*mix(1.,ltK,l2.a)*gxG*(.06+.85*pow(1.-max(gV.y,0.),3.));}}
  #endif
  #ifdef GX_PLANAR
  if(gFl>.5&&abs(vLP.y-gxRY)<.07){vec4 rc=gxRM*vec4(vLP,1.);vec2 ru=rc.xy/rc.w+gP.xz*.035;vec3 rf=texture2D(gxRT,ru).rgb;rf=pow(rf,vec3(2.2));float fr=min(.9,(.07+.9*pow(1.-max(gV.y,0.),3.2))*gxG*1.25);
  reflectedLight.directDiffuse=mix(reflectedLight.directDiffuse,rf,fr);reflectedLight.indirectDiffuse*=1.-fr;}
  #endif
  #ifdef GX_CAUSTIC
  if(gxCK>0.){float h=vLP.y-gxCY;vec2 q=abs(vLP.xz-gxCR.xy)-gxCR.zw;float near=1.-smoothstep(0.,gxCS,length(max(q,0.)));if(near>0.&&h<2.8&&h>-3.){vec2 p=gA.y>.7?vLP.xz:vec2(gA.x>gA.z?vLP.z:vLP.x,vLP.y*.55-gxTm*.05);
  float up=h>.02?exp(-h*.75)*(1.-smoothstep(.3,.8,ln.y)*.85):1.;float c=gxCaus(p*2.3);reflectedLight.directDiffuse+=(diffuseColor.rgb*.6+.05)*vec3(.35,.72,1.)*(smoothstep(.3,.95,c)*.75+smoothstep(.62,.9,c)*.45)*near*up*gxCK;}}
  #endif
  #endif
  #ifdef GX_SSS
  {float ss=max(vSS,gxMat.y);if(ss>0.){bool leaf=diffuseColor.g>diffuseColor.r;vec3 tint=leaf?diffuseColor.rgb*vec3(1.7,1.35,.4)+vec3(.0,.012,.0):diffuseColor.rgb*vec3(1.35,.36,.2);
  float nl=dot(ln,gL),band=smoothstep(-1.,.15,nl)*(1.-smoothstep(.2,.95,nl)),thru=pow(max(dot(-gV,gL)*.5+.5,0.),2.);
  vec3 sl=directionalLights[0].color;float ns=dot(normal,directionalLights[0].direction),bs=smoothstep(-1.,0.,ns)*(1.-smoothstep(0.,.7,ns)),ts=pow(max(dot(-geometry.viewDir,directionalLights[0].direction)*.6+.4,0.),3.);
  reflectedLight.directDiffuse+=tint*ss*(lc*mix(1.,ltK,lm.a)*(leaf?.55+1.7*thru:1.15*band)+sl*ltDim.y*3.*(leaf?.3*bs+1.4*ts:.8*bs));}}
  #endif
  #if defined(GX_RIM)&&defined(RIM)
  {float f=1.-max(dot(normal,geometry.viewDir),0.);
  #if RIM==2
  f=.34*smoothstep(.55,.9,f)+.4*pow(f,4.); // people seen from close by: a thin edge, so that an arm held out does not turn white
  #else
  f=.75*smoothstep(.34,.74,f)+.7*pow(f,2.5);
  #endif
  vec3 up=mix(vec3(.07,.12,.3),directionalLights[0].color*.75,.35+.35*ln.y);reflectedLight.directDiffuse+=f*(up*.65+lc*.9);}
  #endif`;
// soft shadow edges: find how far the caster is, then blur by that much
const gxSoft=()=>THREE.ShaderChunk.shadowmap_pars_fragment.replace('float getShadow(',`
#ifdef GX_SOFT
  float gxShadow(sampler2D m,vec2 size,vec4 c){vec2 tx=1./size;float a=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float cs=cos(a),sn=sin(a);mat2 r=mat2(cs,sn,-sn,cs);float hit=0.,sum=0.;
    vec3 dx=dFdx(c.xyz),dy=dFdy(c.xyz);float dt=dx.x*dy.y-dx.y*dy.x;vec2 g=abs(dt)<1e-12?vec2(0.):vec2(dx.z*dy.y-dy.z*dx.y,dy.z*dx.x-dx.z*dy.x)/dt; // the receiver's own slope, so wide blurs do not shade it
    for(int i=0;i<GX_TAPS;i++){float k=(float(i)+.5)/float(GX_TAPS);float t=float(i)*2.39996;vec2 o=r*vec2(cos(t),sin(t))*sqrt(k)*10.*tx;float d=unpackRGBAToDepth(texture2D(m,c.xy+o));if(d<c.z+clamp(dot(g,o),-.003,.003)-.0003){hit+=1.;sum+=d;}}
    if(hit<.5)return 1.;if(hit>float(GX_TAPS)-.5)return 0.;float w=clamp((c.z-sum/hit)*89.*.1/GX_TEXEL,1.,10.),lit=0.;
    for(int i=0;i<GX_TAPS;i++){float k=(float(i)+.5)/float(GX_TAPS);float t=float(i)*2.39996+1.3;vec2 o=r*vec2(cos(t),sin(t))*sqrt(k)*w*tx;lit+=step(c.z+clamp(dot(g,o),-.003,.003)-.0001,unpackRGBAToDepth(texture2D(m,c.xy+o)));}
    return lit/float(GX_TAPS);}
#endif
  float getShadow(`).replace('#if defined( SHADOWMAP_TYPE_PCF )',`#ifdef GX_SOFT
			shadow=gxShadow(shadowMap,shadowMapSize,shadowCoord);
		#elif defined( GX_MIN )
			shadow=texture2DCompare(shadowMap,shadowCoord.xy,shadowCoord.z);
		#elif defined( SHADOWMAP_TYPE_PCF )`).replace('float dx2 = dx0 / 2.0;',`// the four corners and the middle first: where they agree there is no edge here, and the other twelve would agree too
			float q0=texture2DCompare(shadowMap,shadowCoord.xy+vec2(dx0,dy0),shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+vec2(dx1,dy0),shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+vec2(dx0,dy1),shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+vec2(dx1,dy1),shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy,shadowCoord.z);
			if(q0<.5)return 0.;if(q0>4.5)return 1.;
			float dx2 = dx0 / 2.0;`);
// a surface turned away from the key light is dark whatever the shadow map says, so it is not looked up
const gxSunOnly=THREE.ShaderChunk.lights_fragment_begin.replace('all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap','receiveShadow ? dot( geometry.normal, directLight.direction ) <= 0.0 ? 0.0 : getShadow( directionalShadowMap');

/* ---------- the gun and arms (their own small scene) ---------- */
function gunShader(sh){gxUniforms(this,sh);
  sh.vertexShader=gxHead()+sh.vertexShader.replace('#include <fog_vertex>',`#include <fog_vertex>
  #ifdef GX_SURF
  vNP=transformed;vNN=objectNormal;vSS=0.;
  #endif`);
  sh.fragmentShader=gxHead()+'uniform vec3 gxVL;uniform sampler2D gxNz;uniform sampler2D gxNd;\n'+sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  #ifdef GX_SURF
  vec3 gA=abs(vNN);vec2 gu=(gA.y>=gA.x&&gA.y>=gA.z?vNP.xz:gA.x>gA.z?vNP.zy:vNP.xy);vec4 gn=texture2D(gxNz,gu*5.5),gm=texture2D(gxNz,gu*1.7+.2);
  #ifdef GX_NOISE
  diffuseColor.rgb*=(.88+.09*smoothstep(.42,.47,gn.r*.5+gm.r*.5)+.08*smoothstep(.55,.6,gn.r*.5+gm.r*.5))*(1.+(gn.g-.5)*.12);
  #endif
  #ifdef GX_NORMAL
  {vec2 dn=texture2D(gxNd,gu*9.).xy*2.-1.;normal=normalize(normal+vec3(dn,0.)*.16);}
  #endif
  #endif`).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
  #ifdef GX_ROUGH
  {float g=smoothstep(.35,.62,gn.b*.5+gm.b*.5),pw=mix(14.,90.,g);float s=pow(max(dot(normal,normalize(normalize(vec3(-.35,.85,.4))+geometry.viewDir)),0.),pw)*(.35+.9*g);reflectedLight.directDiffuse+=gxVL*(smoothstep(.25,.5,s)*.35+s*.15);}
  #endif
  #ifdef GX_RIM
  {float f=1.-max(dot(normal,geometry.viewDir),0.);f=.5*smoothstep(.45,.85,f)+.7*pow(f,3.);reflectedLight.directDiffuse+=f*(gxVL*.55+vec3(.012,.02,.05))*(.55+.45*normal.y);}
  #endif`)}
const toonGun=o=>{const m=new THREE.MeshToonMaterial({gradientMap:grad,...o});m.onBeforeCompile=gunShader;m.customProgramCacheKey=()=>'gun'+GX.key;return m};

/* ---------- water ---------- */
// the drawn waves stay; on top come a mirrored scene or sky, moon glitter and the caustic net near the shore
function seaMat(t,o={}){const m=new THREE.MeshBasicMaterial({map:t});m.customProgramCacheKey=()=>'sea'+GX.key;m.onBeforeCompile=function(sh){Object.assign(sh.uniforms,GU);
  sh.vertexShader=GX.defs+'varying vec3 vWP;\n'+sh.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\n  vWP=(modelMatrix*vec4(position,1.)).xyz;');
  sh.fragmentShader=GX.defs+'varying vec3 vWP;uniform vec3 gxSky;uniform vec3 gxMoon;'+gxFragHead.replace('uniform sampler2D gxNm;','').replace('uniform vec3 gxMat;','')+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  #if defined(GX_PLANAR)||defined(GX_CAUSTIC)
  {vec3 V=cameraPosition-vWP;float dist=length(V);V/=dist;vec2 p=vWP.xz;vec2 w=(texture2D(gxNd,p*.045+vec2(gxTm*.008,gxTm*.013)).xy+texture2D(gxNd,p*.11-vec2(gxTm*.013,gxTm*.006)).xy)-1.;
  #ifdef GX_PLANAR
  vec3 N=normalize(vec3(w.x*.7,1.,w.y*.7));float F=.05+.95*pow(1.-max(dot(N,V),0.),4.);vec3 rf=gxSky*1.6;if(abs(vWP.y-gxRY)<.3){vec4 rc=gxRM*vec4(vWP,1.);rf=pow(texture2D(gxRT,rc.xy/rc.w+w*.05*min(1.,6./dist+.25)).rgb,vec3(2.2));}
  float gl=pow(max(dot(reflect(-V,N),gxMoon),0.),160.);diffuseColor.rgb=mix(diffuseColor.rgb*.8,rf,min(.92,F))+vec3(.75,.85,1.)*smoothstep(.25,.6,gl)*.6;
  #endif
  #ifdef GX_CAUSTIC
  vec2 q=abs(p-gxCR.xy)-gxCR.zw;float near=1.-smoothstep(0.,9.,length(max(q,0.)));if(gxCK>0.&&near>0.)diffuseColor.rgb+=vec3(.3,.62,.8)*smoothstep(.3,.95,gxCaus(p*2.3+w*.8))*near*gxCK*.5*max(V.y*1.6,.15);
  #endif
  }
  #endif`)};return m}
// still water on top of the plain painted kind: basins and puddles, shown only while an effect draws them
const gxPools=[];let gxPoolM=null;
function pool(root,x,y,z,rx,rz,ry=0){if(!gxPoolM){gxPoolM=seaMat(waveT())}const g=new THREE.CircleGeometry(1,28).rotateX(-Math.PI/2).scale(rx,1,rz).rotateY(ry),u=g.attributes.uv,q=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,(q.getX(i)+x)/7,(q.getZ(i)+z)/7);const m=new THREE.Mesh(g,gxPoolM);m.position.set(x,y,z);m.visible=GX.on.planar||GX.on.caustic;root.add(m);gxPools.push(m)}

/* ---------- planar reflection ---------- */
const GR={cam:new THREE.PerspectiveCamera(),rt:null,pl:new THREE.Plane(),on:false},_gr1=new V3(),_gr2=new V3(),_gr3=new V3(),_gq=new THREE.Vector4(),_gc=new THREE.Vector4(),gxHide=[];
function gxReflect(w,h){const y=GU.gxRY.value;GR.on=false;if(!GX.on.planar||y<-50||cam.position.y<y+.05)return;
  const s=GX.lite?.35:.5,W2=Math.max(2,Math.round(w*s)),H2=Math.max(2,Math.round(h*s));if(!GR.rt){GR.rt=new THREE.WebGLRenderTarget(W2,H2,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false});GR.rt.texture.encoding=THREE.sRGBEncoding}else if(GR.rt.width!==W2||GR.rt.height!==H2)GR.rt.setSize(W2,H2);
  cam.updateMatrixWorld();const c=GR.cam;_gr1.setFromMatrixPosition(cam.matrixWorld);c.position.set(_gr1.x,2*y-_gr1.y,_gr1.z);_gr2.set(0,0,-1).applyQuaternion(cam.quaternion);_gr2.y*=-1;_gr3.set(0,1,0).applyQuaternion(cam.quaternion);_gr3.y*=-1;c.up.copy(_gr3);c.lookAt(_gr2.add(c.position));c.near=cam.near;c.far=cam.far;c.updateMatrixWorld();c.projectionMatrix.copy(cam.projectionMatrix);
  GU.gxRM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
  // cut away everything below the mirror (oblique near plane)
  GR.pl.set(_gr1.set(0,1,0),-(y+.03)).applyMatrix4(c.matrixWorldInverse);_gc.set(GR.pl.normal.x,GR.pl.normal.y,GR.pl.normal.z,GR.pl.constant);const e=c.projectionMatrix.elements;_gq.set((Math.sign(_gc.x)+e[8])/e[0],(Math.sign(_gc.y)+e[9])/e[5],-1,(1+e[10])/e[14]);_gc.multiplyScalar(2/_gc.dot(_gq));e[2]=_gc.x;e[6]=_gc.y;e[10]=_gc.z+1;e[14]=_gc.w;
  const au=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;GU.gxRT.value=gxBlack;gxHide.length=0;for(const o of[MS.def&&MS.def.w&&MS.def.w.rain,MS.def&&MS.def.w&&MS.def.w.snow&&MS.def.w.snow.P,...worldFx.list.map(q=>q.m)])if(o&&o.visible){o.visible=false;gxHide.push(o)}
  renderer.setRenderTarget(GR.rt);renderer.clear();renderer.render(scene,c);renderer.setRenderTarget(null);for(const o of gxHide)o.visible=true;renderer.shadowMap.autoUpdate=au;GU.gxRT.value=GR.rt.texture;GR.on=true}

/* ---------- screen passes: occlusion and mist at half size, glow, film curve ---------- */
const GQ={cam:new THREE.OrthographicCamera(-1,1,1,-1,0,1),sc:new THREE.Scene(),mesh:new THREE.Mesh(new THREE.PlaneGeometry(2,2),null)};GQ.mesh.frustumCulled=false;GQ.sc.add(GQ.mesh);
const gxVS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const gxPass=(frag,u,o={})=>new THREE.ShaderMaterial({vertexShader:gxVS,fragmentShader:'varying vec2 vUv;\n'+frag,uniforms:u,depthTest:false,depthWrite:false,...o});
function gxDraw(mat,rt){GQ.mesh.material=mat;renderer.setRenderTarget(rt);renderer.render(GQ.sc,GQ.cam)}
const gxLin='float lz(float d){return zn*zf/(zf-d*(zf-zn));}\n';
const GB={A:null,H:[],B:[],w:0,h:0,u:{tD:{value:null},tA:{value:null},zn:{value:.05},zf:{value:200},pv:{value:new THREE.Vector2()},px:{value:new THREE.Vector2()},fs:{value:new THREE.Vector2()},cw:{value:new THREE.Matrix4()},cp:{value:new V3()},ltMap:LT.ltMap,ltRect:LT.ltRect,ltSplit:LT.ltSplit,ltK:LT.ltK,ltEm:LT.ltEm,gxNz:GU.gxNz,gxTm:GU.gxTm,
  tS:{value:gxBlack},sM:{value:new THREE.Matrix4()},sC:{value:new THREE.Color()},sD:GU.gxMoon,fC:{value:new THREE.Color()},fY:{value:0},mist:{value:.5},aoK:{value:1},fogK:{value:1},emg:{value:0}}};
const gxVol=()=>gxPass(`uniform sampler2D tD;uniform float zn;uniform float zf;uniform vec2 pv;uniform vec2 px;uniform mat4 cw;uniform vec3 cp;uniform sampler2D ltMap;uniform vec4 ltRect;uniform float ltSplit;uniform float ltK;uniform vec3 ltEm;uniform sampler2D gxNz;uniform float gxTm;uniform sampler2D tS;uniform mat4 sM;uniform vec3 sC;uniform vec3 sD;uniform vec3 fC;uniform float fY;uniform float mist;uniform float aoK;uniform float fogK;
#include <packing>
uniform vec2 fs;${gxLin}vec3 vp(vec2 u){u=(floor(u*fs)+.5)/fs;float z=lz(texture2D(tD,u).x);return vec3((u*2.-1.)*pv*z,-z);}
void main(){float d=texture2D(tD,vUv).x,z=lz(d);vec3 P=vp(vUv);float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float ao=1.;
 if(aoK>0.&&d<.99999&&z<48.){vec3 a=vp(vUv+vec2(px.x,0.))-P,b=P-vp(vUv-vec2(px.x,0.)),c=vp(vUv+vec2(0.,px.y))-P,e=P-vp(vUv-vec2(0.,px.y));vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));
  vec2 rs=min(vec2(.6)/(pv*2.*z),vec2(.16));float s=0.;for(int i=0;i<${GX.lite?8:14};i++){float k=(float(i)+.5)/${GX.lite?'8.':'14.'},t=(float(i)*2.39996+n*6.2832);vec3 v=vp(vUv+vec2(cos(t),sin(t))*rs*k)-P;float q=dot(v,v);s+=max(0.,dot(v,N)-.012*z*.35-.004)/(q+.02)*smoothstep(.36,.04,q);}
  ao=max(0.,1.-s*${GX.lite?'.30':'.171'});ao=mix(1.,ao,aoK*(1.-smoothstep(26.,48.,z)));}
 vec3 L=vec3(0.);float T=1.;
 if(fogK>0.){vec3 rd=mat3(cw)*vec3((vUv*2.-1.)*pv,-1.);float rl=length(rd),far=min(z*rl,38.);rd/=rl;const int S=${GX.lite?14:26};float ds=far/float(S);
  float g=.55,c=dot(rd,sD),ph=(1.-g*g)/pow(1.+g*g-2.*g*c,1.5)*.3+.25;
  for(int i=0;i<S;i++){float t=(float(i)+n)*ds;vec3 p=cp+rd*t;float h=p.y-fY;float dn=mist*(.35+1.35*texture2D(gxNz,p.xz*.021+vec2(gxTm*.006,p.y*.05)).r*texture2D(gxNz,p.xz*.057+vec2(p.y*.09,-gxTm*.009)).r*2.2)*(.1+1.5*exp(-max(h,0.)*.65));
   vec2 uv=(p.xz-ltRect.xy)/ltRect.zw;vec3 lit=fC;if(all(greaterThan(uv,vec2(.004)))&&all(lessThan(uv,vec2(.996)))){uv.y=(uv.y+step(ltSplit,p.y))*.5;vec4 lm=texture2D(ltMap,uv);vec3 lc=lm.rgb;float pr=smoothstep(4.6,2.5,h)*(.45+.55*smoothstep(0.,2.6,h));lit+=(lc*mix(1.,ltK,lm.a)+ltEm*lm.a*dot(lc,vec3(.4)))*pr*1.7;}
   vec4 q=sM*vec4(p,1.);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&q.z<1.)lit+=sC*ph*step(q.z-.0012,unpackRGBAToDepth(texture2D(tS,q.xy)));
   float a=exp(-dn*.0125*ds);L+=T*(1.-a)*lit;T*=a;}}
 gl_FragColor=vec4(L,T*ao);}`,GB.u);
const gxBlur=()=>gxPass(`uniform sampler2D tA;uniform sampler2D tD;uniform float zn;uniform float zf;uniform vec2 px;uniform vec2 dir;${gxLin}
void main(){float z=lz(texture2D(tD,vUv).x);vec4 s=texture2D(tA,vUv)*.26;float w=.26;for(int i=1;i<4;i++){float g=i==1?.2:i==2?.12:.05;vec2 o=dir*px*float(i);for(int k=0;k<2;k++){vec2 u=k==0?vUv+o:vUv-o;float q=g*max(.0001,1.-abs(lz(texture2D(tD,u).x)-z)/(.08*z+.05));s+=texture2D(tA,u)*q;w+=q;}}gl_FragColor=s/w;}`,{...GB.u,tA:{value:null},dir:{value:new THREE.Vector2()}});
// laid over the world before the gun is drawn: picture * a + rgb
const gxLay=()=>gxPass(`uniform sampler2D tA;uniform sampler2D tD;uniform float zn;uniform float zf;uniform vec2 px;${gxLin}
void main(){float z=lz(texture2D(tD,vUv).x);vec2 c=vUv/px-.5,f=fract(c),b=(floor(c)+.5)*px;vec4 s=vec4(0.);float w=0.;for(int i=0;i<4;i++){vec2 o=vec2(i==1||i==3?1.:0.,i>1?1.:0.),u=b+o*px;float q=mix(1.-f.x,f.x,o.x)*mix(1.-f.y,f.y,o.y)*max(.002,1.-abs(lz(texture2D(tD,u).x)-z)/(.06*z+.05))+.00001;s+=texture2D(tA,u)*q;w+=q;}s/=w;
gl_FragColor=vec4(pow(max(s.rgb,0.),vec3(.62))*1.25,pow(max(s.a,0.),.4545));}`,GB.u,{blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneMinusDstColorFactor,blendDst:THREE.SrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor});
const gxDown=()=>gxPass(`uniform sampler2D tA;uniform vec2 px;uniform float first;void main(){vec3 s=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec2 o=vec2(i==1||i==3?1.:-1.,i>1?1.:-1.);vec3 c=texture2D(tA,vUv+o*px).rgb;if(first>.5){c=pow(max(c,0.),vec3(2.2));float m=max(c.r,max(c.g,c.b));c*=smoothstep(.42,.85,m);float k=1./(1.+m*.6);s+=c*k;w+=k;}else{s+=c;w+=1.;}}gl_FragColor=vec4(s/w,1.);}`,{tA:{value:null},px:{value:new THREE.Vector2()},first:{value:0}});
const gxUp=()=>gxPass('uniform sampler2D tA;uniform vec2 px;uniform float k;void main(){vec3 s=texture2D(tA,vUv).rgb*4.;for(int i=0;i<4;i++){vec2 o=vec2(i==1||i==3?1.:-1.,i>1?1.:-1.);s+=texture2D(tA,vUv+o*px).rgb+2.*texture2D(tA,vUv+(i==0?vec2(1.,0.):i==1?vec2(-1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.))*px).rgb;}gl_FragColor=vec4(s/16.*k,1.);}',{tA:{value:null},px:{value:new THREE.Vector2()},k:{value:1}},{blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor});
// film curve: the fitted ACES reference and output transforms (Stephen Hill's fit), between the sRGB and ACES colour spaces
const gxOut=()=>gxPass(`uniform sampler2D tA;uniform sampler2D tB;uniform float blK;uniform float aces;uniform float expo;
vec3 fit(vec3 c){c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);return mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c;}
void main(){vec3 e=texture2D(tA,vUv).rgb,c;if(blK<=0.&&aces<=0.){gl_FragColor=vec4(e,1.);return;}
 c=mix(e/12.92,pow((max(e,0.)+.055)/1.055,vec3(2.4)),step(.04045,e));c+=texture2D(tB,vUv).rgb*blK;
 if(aces>0.){float m=max(c.r,max(c.g,c.b));c*=1.+.2*smoothstep(.55,1.,m);c=mix(c*.82,fit(c*expo),smoothstep(0.,.13,m));} // the curve's own toe would sink rooms this dark into plain black
 c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
 gl_FragColor=vec4(c+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.,1.);}`,{tA:{value:null},tB:{value:gxBlack},blK:{value:0},aces:{value:0},expo:{value:1.42}});
let GM=null;const gxLayMesh=new THREE.Mesh(GQ.mesh.geometry,null);gxLayMesh.frustumCulled=false;gxLayMesh.renderOrder=-1e4;gxLayMesh.visible=false;gxLayMesh.userData.noInk=true;
function gxSize(w,h){if(!GM){GM={vol:gxVol(),blur:gxBlur(),lay:gxLay(),down:gxDown(),up:gxUp(),out:gxOut()};gxLayMesh.material=GM.lay;vmScene.add(gxLayMesh)}
  if(GB.A&&GB.w===w&&GB.h===h)return;for(const t of[GB.A,...GB.H,...GB.B])if(t){if(t.depthTexture)t.depthTexture.dispose();t.dispose()}GB.w=w;GB.h=h;
  const o={type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false,depthBuffer:false,stencilBuffer:false};
  const A=GB.A=new THREE.WebGLMultisampleRenderTarget(w,h,{...o,depthBuffer:true});A.samples=w*h>3.2e6?2:4;A.texture.encoding=THREE.sRGBEncoding;A.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);A.depthTexture.minFilter=A.depthTexture.magFilter=THREE.NearestFilter;
  const hw=Math.max(1,w>>1),hh=Math.max(1,h>>1);GB.H=[0,1].map(()=>new THREE.WebGLRenderTarget(hw,hh,o));GB.B=[];for(let i=1,a=hw,b=hh;i<=(GX.lite?5:6)&&a>3&&b>3;i++,a=a>>1,b=b>>1)GB.B.push(new THREE.WebGLRenderTarget(a,b,o))}

/* ---------- per place: [wet floor, mist, moon through the mist] ---------- */
const GXL={out:[1,1.7,.9],car:[.62,.26,.35],lounge:[.4,.2,.2],dark:[.5,.4,.4],bridge:[.4,.25,.5],garden:[.85,1.4,1],hall:[.7,.16,.3],atrium:[.8,.24,.8],blackout:[.8,.45,.8],shore:[.9,2.2,1],yard:[1,2.2,1],ware:[.55,.4,.35],wdark:[.6,.7,.5],train:[.4,.16,.2],dawn:[.7,1.7,.7],shed:[.55,.3,.3],cabin:[.35,.15,.4],hush:[.6,.35,.1],plat:[.75,.55,.1],tube:[1,.8,.1],pump:[.8,.35,.1],ctrl:[.45,.18,.2],dusk:[.6,1.3,.6],pent:[.55,.2,.2],roofs:[.6,1.4,.6],storm:[1,2.1,.35],gates:[.62,.5,.2],tower:[.45,.18,.25],rails:[.45,1.5,.9],mail:[.3,.3,.35],salon:[.35,.2,.25],snow:[.05,1.6,.5],gust:[.05,1.2,.5],lodge:[.35,.2,.25],clear:[.05,1.2,.6],market:[1,1.2,.35],house:[.42,.3,.2],fish:[.8,.5,.2],canal:[.9,.95,.6],court:[1,1.1,.4],lobby:[.95,.2,.2],casino:[.3,.32,.2],private:[.3,.26,.2],count:[.85,.2,.2],qdark:[.45,.35,.3],hqout:[1,1.1,.4],foyer:[.95,.22,.25],ops:[.3,.22,.2],desks:[.3,.2,.2],files:[.6,.3,.1],lanes:[.55,.3,.1],rdark:[.55,.45,.1],cctv:[.6,.15,.2],nv:[.6,.15,.2],pier:[.95,1.7,.9],mirrors:[.08,.18,.1,0],arcade:[.4,.3,.15],ghost:[.5,.5,.1],fair:[.95,1.4,.6],wreck:[.9,1.7,.95],swell:[.9,1.8,.9],under:[0,.45,.5,0],dock:[.95,.5,.2],crewd:[.6,.25,.15],engine:[.8,.5,.1],ballr:[.3,.3,.2],helm:[.55,.25,.4],flares:[.5,.6,.1],sink:[.9,1.5,.95],founder:[.9,.9,1],homesea:[.9,1.5,.7],harbor:[.95,1.5,.6],morn:[.95,.45,.5],blaze:[.9,1.9,.3],ashes:[.85,2.2,.2],range:[.4,.16,.2]};
// floors that can be mirrored in each level
const GXF={ferry:[0,3.3,6,7.8],glass:[0,4.2],tide:[0,2.4,6],qual:[0,3],rail:[0,4.2,5.6],deep:[-3.2,0,4],wind:[0,3.9,4.8],flood:[-2.6,0,3.4],train:[0,3],snow:[0,8],market:[0,3.4],casino:[0,4],inside:[-3.6,0,3.6],pier:[-2.6,0],liner:[-5,1,7,11.4],home:[-1.2,0]};
const gxNow={wet:.4,mist:.35,moon:.2,world:null};
function gxPlace(){const mis=A.on&&A.mode==='mission'&&MS.def,k=mis?MS.mix||'out':'range',t=GXL[k]||GXL.range,f=gxNow.world===LW?.06:1;gxNow.world=LW;gxNow.wet+=(t[0]-gxNow.wet)*f;gxNow.mist+=(t[1]-gxNow.mist)*f;gxNow.moon+=(t[2]-gxNow.moon)*f;gxNow.ao=t[3]??1;
  GU.gxWet.value=gxNow.wet;GU.gxTm.value=clock%4000;GU.gxMoon.value.copy(LW.dir);GU.gxSky.value.copy(scene.background).convertSRGBToLinear();GU.gxVL.value.setRGB(.10+lampHere.r*.8,.12+lampHere.g*.8,.17+lampHere.b*.8).multiplyScalar(.45+vmLevel*.5);
  let ry=0,w=MS.def&&MS.def.w;if(mis){const F=GXF[MS.def.key]||[0];ry=F[0];for(const y of F)if(P.pos.y>=y-.3)ry=y;if(t[0]<.1)ry=-99}GU.gxCK.value=0;GU.gxCS.value=2.5;
  if(mis&&MS.def.key==='tide'&&w){const y=w.sea.position.y,o=w.L.ox;if(MS.i>=5&&P.pos.z>34)ry=y;GU.gxCK.value=.75;GU.gxCY.value=y;MS.i>=5?GU.gxCR.value.set(o,57,16.5,13.5):GU.gxCR.value.set(o,70,18,4.4)}
  if(mis&&MS.def.key==='deep'&&w){const z=P.pos.z,o=w.L.ox;if(P.pos.y<1&&z<14.5&&z>-62&&P.pos.x>o-9)ry=w.wy;GU.gxCK.value=.2;GU.gxCY.value=w.wy;z<-26?GU.gxCR.value.set(o+1.8,-44,3.4,18):GU.gxCR.value.set(o+2.5,-6,3.4,20)}
  if(mis&&MS.def.key==='glass'&&w){GU.gxCK.value=.5;GU.gxCY.value=.7;GU.gxCR.value.set(w.L.ox,30,.5,.5);GU.gxCS.value=.45} // only the column and the bowl above the water: on the outside it looked like a leak
  if(mis&&MS.def.key==='ferry'&&w){GU.gxCK.value=.6;GU.gxCY.value=-3.7;GU.gxCR.value.set(w.L.ox,20,10,60)}
  GU.gxRY.value=ry;GB.u.fY.value=mis?ry<0?0:ry:0}

/* ---------- one picture ---------- */
const _gs=new THREE.Vector2();
function draw(){renderer.getDrawingBufferSize(_gs);const w=_gs.x,h=_gs.y;if(GX.min)renderer.shadowMap.needsUpdate=(GX.fr=(GX.fr||0)+1)%2===0||!sun.shadow.map;else if(GX.key)gxPlace();gxReflect(w,h);
  if(!GX.post){renderer.clear();renderer.render(scene,cam);renderer.clearDepth();renderer.render(vmScene,vmCam);return}
  gxSize(w,h);const U=GB.u,half=GX.on.ao||GX.on.fog,Q=GB.A;renderer.setRenderTarget(Q);renderer.clear();renderer.render(scene,cam);
  gxLayMesh.visible=half;if(half){const t=Math.tan(cam.fov*Math.PI/360);U.tD.value=Q.depthTexture;U.zn.value=cam.near;U.zf.value=cam.far;U.pv.value.set(t*cam.aspect,t);U.px.value.set(1/GB.H[0].width,1/GB.H[0].height);U.fs.value.set(w,h);U.cw.value.copy(cam.matrixWorld);U.cp.value.setFromMatrixPosition(cam.matrixWorld);
    U.aoK.value=GX.on.ao?gxNow.ao??1:0;U.fogK.value=GX.on.fog?1:0;U.mist.value=gxNow.mist;U.fC.value.copy(scene.fog.color).multiplyScalar(.15);U.sC.value.copy(sun.color).multiplyScalar(sun.intensity*gxNow.moon*.4);const sm=sun.shadow.map;U.tS.value=sm?sm.texture:gxBlack;U.sM.value.copy(sun.shadow.matrix);
    gxDraw(GM.vol,GB.H[0]);const b=GM.blur.uniforms;b.tA.value=GB.H[0].texture;b.dir.value.set(1,0);gxDraw(GM.blur,GB.H[1]);b.tA.value=GB.H[1].texture;b.dir.value.set(0,1);gxDraw(GM.blur,GB.H[0]);U.tA.value=GB.H[0].texture}
  renderer.setRenderTarget(Q);renderer.clearDepth();renderer.render(vmScene,vmCam);gxLayMesh.visible=false;
  const O=GM.out.uniforms;O.blK.value=0;if(GX.on.bloom){const B=GB.B,d=GM.down.uniforms,u=GM.up.uniforms;for(let i=0;i<B.length;i++){const s=i?B[i-1]:Q;d.tA.value=s.texture;d.px.value.set(.5/s.width*(i?1:2)*.5,.5/s.height*(i?1:2)*.5).multiplyScalar(1.5);d.first.value=i?0:1;gxDraw(GM.down,B[i])}
    for(let i=B.length-1;i>0;i--){u.tA.value=B[i].texture;u.px.value.set(1/B[i].width,1/B[i].height);u.k.value=.92;gxDraw(GM.up,B[i-1])}O.tB.value=B[0].texture;O.blK.value=.17}
  O.tA.value=Q.texture;O.aces.value=GX.on.aces?1:0;gxDraw(GM.out,null)}

/* ---------- switches ---------- */
// turning a surface effect on or off rebuilds the shaders, so this happens in menus, not in play
function gxSet(on){for(const k of FXK)GX.on[k]=!!on[k]&&GX.gl2;const O=GX.on,sf=FXK.filter(k=>O[k]&&!PASSK.includes(k)),lite=IS_TOUCH||gfxLevel()==='mid',mn=gfxLevel()==='min'&&!FXK.some(k=>O[k]),key=sf.length?sf.join('')+(lite?'l':''):mn?'min':'';GX.lite=lite;GX.post=PASSK.some(k=>O[k]);for(const m of gxPools)m.visible=O.planar||O.caustic;if(sf.length||GX.post)gxMake();shArea(IS_TOUCH||mn?17:23,IS_TOUCH||mn?1024:2048);renderer.shadowMap.autoUpdate=!mn;GX.min=mn;if(key===GX.key)return;GX.key=key;
  GX.defs=mn&&!sf.length?'#define GX_MIN\n':sf.length?'#define GX_SURF\n'+sf.map(k=>'#define GX_'+k.toUpperCase()+'\n').join('')+`#define GX_TAPS ${GX.lite?9:16}\n#define GX_TEXEL ${(SH.half*2/SH.size).toFixed(4)}\n`:'';
  const f=m=>{if(m&&(m.isMeshToonMaterial||m.isMeshBasicMaterial&&m.customProgramCacheKey!==THREE.Material.prototype.customProgramCacheKey))m.needsUpdate=true};for(const r of[scene,vmScene])r.traverse(o=>{if(o.isMesh)Array.isArray(o.material)?o.material.forEach(f):f(o.material)})}

/* ---------- the Graphics setting ---------- */
// S.gfx: q = a level or 'own' once somebody chooses; until then lv holds the one this device settled on. own = the effects picked one by one, rs = how sharp (1 = full)
const GXT={min:'For weak computers: fewer pixels and hard shadows.',low:'The plain drawn look.',mid:'Textured surfaces, soft shadows, glow and film colours.',high:'All twelve effects. Needs a strong graphics card.',own:'Your own mix of effects.'};
function gfxOn(){const q=gfxLevel();return q==='own'?Object.fromEntries(FXK.map(k=>[k,!!(S.gfx.own&&S.gfx.own[k])])):Object.fromEntries(FXK.map(k=>[k,(GXP[q]||[]).includes(k)]))}
function gfxApply(){const on=gfxOn(),q=gfxLevel();gxSet(on);if(Math.abs(renderer.getPixelRatio()-gfxRes())>.001){renderer.setPixelRatio(gfxRes())}for(const r of $('gfxs').querySelectorAll('input[type=radio]'))r.checked=r.value===(S.gfx.q||'auto');for(const k of FXK)$('fx-'+k).checked=on[k];
  const nm={min:'Lowest',low:'Low',mid:'Medium',high:'High'};$('gfxp').textContent=(S.gfx.q?GXT[q]:`Now on ${nm[q]}, and changes by itself to keep the game smooth.`)+(NO_GPU?' Your browser is not using a graphics chip. Turn on hardware acceleration in its settings for a much faster game.':'')}
{const f=$('gfxs');f.innerHTML='<legend>Graphics</legend><div class="seg">'+[['auto','Auto'],['min','Lowest'],['low','Low'],['mid','Medium'],['high','High']].filter(v=>GX.gl2||!['mid','high'].includes(v[0])).map(([v,n])=>`<label><input type="radio" name="gfxq" value="${v}"><span>${n}</span></label>`).join('')+'</div><p id="gfxp"></p><details class="fxl"><summary>Choose effects one by one</summary>'+FXL.map(([k,n,t])=>`<label class="chk"><input id="fx-${k}" type="checkbox"><span>${n}<small>${t}</small></span></label>`).join('')+'</details>';
  f.addEventListener('change',e=>{S.gfx.rs=1;gfxWatch.reset();if(e.target.name==='gfxq'){const v=e.target.value;if(v==='auto'){delete S.gfx.q;S.gfx.lv=gfxGuess()}else S.gfx.q=v}else{const own=gfxOn();own[e.target.id.slice(3)]=e.target.checked;S.gfx.own=own;S.gfx.q='own'}gfxApply();save()})}
// keeps play smooth. On Auto a slow device goes down the levels, then draws fewer pixels; on a level somebody chose only the pixels change
const GW={},GRS=[1,.85,.7,.6,.5];
function gfxDown(){const g=S.gfx,q=gfxLevel(),i=GRS.findIndex(r=>r<=(g.rs||1)+.001);
  if(!g.q&&(q==='high'||q==='mid'))g.lv=q==='high'?'mid':'low';else if(!g.q&&q==='low'&&i>=1){g.lv='min';g.rs=.85}else if(i<GRS.length-1)g.rs=GRS[i+1];else return false;return true}
function gfxWatch(ms){if(!locked||document.hidden){GW.n=GW.t=GW.top=0;GW.rest=Math.max(GW.rest,1200);return}if(ms>3000)return;if(GW.rest>0){GW.rest-=ms;return}
  GW.n++;GW.t+=ms;GW.top=Math.max(GW.top,ms);if(GW.t<1200||GW.n<4)return;const avg=(GW.t-GW.top)/(GW.n-1);GW.n=GW.t=GW.top=0; // one hitch does not count
  if(avg<=25){GW.slow=0;GW.flat=0;if(GW.up&&GW.good>=5)GW.up=false;if(avg<18.5&&(S.gfx.rs||1)<1&&!GW.cap){if(++GW.good>=8){GW.good=0;GW.up=true;S.gfx.rs=GRS[Math.max(0,GRS.findIndex(r=>r<=S.gfx.rs+.001)-1)];gfxApply();GW.rest=1200}}else GW.good=0;return}
  GW.good=0;if(GW.off||++GW.slow<2&&avg<45)return;GW.slow=0;
  if(GW.up){GW.up=false;GW.cap=true;S.gfx.rs=GRS[Math.min(GRS.length-1,GRS.findIndex(r=>r<=S.gfx.rs+.001)+1)];gfxApply();save();GW.rest=1200;return} // sharper was too much for it: back, and do not try again
  // a screen or battery saver that holds the game at 30 a second gains nothing from a plainer picture: put it back
  if(GW.was&&avg>31&&avg<36&&avg>GW.was.avg*.94&&GW.was.avg<36){if(++GW.flat>=2){Object.assign(S.gfx,{lv:GW.first.lv,rs:GW.first.rs});GW.off=true;gfxApply();save();return}}else GW.flat=0;
  if(!GW.first)GW.first={lv:S.gfx.lv,rs:S.gfx.rs||1};GW.was={avg};let done=false;for(let k=avg>90?4:avg>45?2:1;k>0;k--)done=gfxDown()||done;if(done){gfxApply();save();GW.rest=1200}}
gfxWatch.reset=()=>Object.assign(GW,{n:0,t:0,top:0,slow:0,good:0,flat:0,rest:2500,first:null,was:null,up:false,cap:false,off:false});gfxWatch.reset();
