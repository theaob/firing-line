// Firing Line: a maze of mirrors. Every pane traces the maze it stands in, shows you and whoever else is there, and breaks.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
// The maze is a square grid. Each edge between two cells is open (0), a mirror (1), a painted board (2) or a mirror that does not show you (3).
const MZU={mzT:{value:null},mzR:{value:new THREE.Vector4(0,0,1,3)},mzN:{value:new THREE.Vector2(1,1)},mzK:{value:1},mzA:{value:null},mzB:{value:new THREE.Vector4()},mzC:{value:new THREE.Vector2()}};
// (the eye comes from modelViewMatrix, because three.js gives cameraPosition to lit materials only, and the mesh itself is never moved)
// a ray that leaves a pane is followed from cell to cell, turning at mirrors, until it meets the floor, the ceiling, a post or a board
function mazeMat(){const m=new THREE.MeshBasicMaterial();m.customProgramCacheKey=()=>'maze'+(GX.min?'s':'')+GX.key;m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,MZU);
  sh.vertexShader='varying vec3 mzP;varying vec3 mzO;varying vec3 mzE;\nmat3 transpose3(mat3 m){return mat3(m[0].x,m[1].x,m[2].x,m[0].y,m[1].y,m[2].y,m[0].z,m[1].z,m[2].z);}\n'+sh.vertexShader.replace('#include <fog_vertex>',`#include <fog_vertex>
  {vec4 q=vec4(transformed,1.);vec3 n=normal;
  #ifdef USE_INSTANCING
  q=instanceMatrix*q;n=mat3(instanceMatrix)*n;
  #endif
  mzP=(modelMatrix*q).xyz;mzO=mat3(modelMatrix)*n;mat4 v=modelViewMatrix;mzE=-(transpose3(mat3(v))*v[3].xyz);}`);
  sh.fragmentShader=`varying vec3 mzP;varying vec3 mzO;varying vec3 mzE;uniform sampler2D mzT;uniform vec4 mzR;uniform vec2 mzN;uniform float mzK;uniform sampler2D mzA;uniform vec4 mzB;uniform vec2 mzC;
  vec3 mzLook(vec3 P,vec3 D,vec3 N){vec2 n=abs(N.x)>.5?vec2(sign(N.x),0.):vec2(0.,sign(N.z));float al=n.x!=0.?P.z:P.x,G=mzR.z,ry=D.y,y=P.y,T=0.,k=.86;
   vec2 r=D.xz/G;if(n.x!=0.)r.x=abs(r.x)*n.x;else r.y=abs(r.y)*n.y;
   vec2 u=(P.xz-mzR.xy)/G,c=floor(u+n*.06),s=sign(r),iv=1./max(abs(r),vec2(1e-5)),tm=max((s*(c-u)+step(0.,s))*iv,vec2(0.));vec3 col=vec3(0.);float lit=.22+.78*mzK;
   for(int i=0;i<${GX.min?7:12};i++){bool X=tm.x<tm.y;float t=X?tm.x:tm.y,ty=ry<0.?-y/min(ry,-1e-5):(mzR.w-y)/max(ry,1e-5);
    if(ty<t){vec2 h=u+r*ty,q=floor(h*4.),f=min(fract(h),1.-fract(h))*G;T+=ty;float l=(.34+.9*exp(-length(f)*1.25))*exp(-T*.045);
     col+=k*l*lit*(ry<0.?mix(vec3(.05,.036,.032),vec3(.2,.145,.095),mod(q.x+q.y,2.)):mix(vec3(.05,.01,.014),vec3(.075,.052,.034),step(.5,fract(h.x*2.)))*.8);k=0.;break;}
    u+=r*t;y+=ry*t;T+=t;vec2 e=X?vec2(c.x+step(0.,s.x),c.y):vec2(c.x,c.y+step(0.,s.y));if(c.x<0.||c.y<0.||c.x>=mzN.x||c.y>=mzN.y)break;
    vec4 w=texture2D(mzT,(e+.5)/(mzN+1.))*255.;float v=X?w.r:w.g,a=fract(X?u.y:u.x),p=min(a,1.-a)*G,fd=exp(-T*.045);
    if(p<.085||v>.5&&y>2.56){float q=p<.085?fract(y/.4)-.5:fract(a*6.5)-.5,o=length(p<.085?vec2(p*.9,q*.4):vec2(q*.4,y-2.66));
     col+=k*(vec3(.17,.085,.028)*(.5+.5*lit)*fd+mzK*fd*(vec3(1.5,.92,.42)*smoothstep(.05,.03,o)+vec3(.5,.24,.08)*exp(-o*16.)));k=0.;break;}
    if(v<.5){if(X){c.x+=s.x;tm.y-=t;tm.x=iv.x;}else{c.y+=s.y;tm.x-=t;tm.y=iv.y;}}
    else if(v>1.5&&v<2.5){float q=(X?s.x<0.:s.y>0.)?1.-a:a;vec3 b=texture2D(mzA,vec2(mzB.x+mod(e.x+e.y*3.,4.)*mzB.z+(.01+.98*q)*mzC.x,mzB.y+(.005+.99*clamp(y/2.58,0.,1.))*mzC.y)).rgb;col+=k*fd*lit*b*b*.62*(.5+.5*smoothstep(0.,2.,y));k=0.;break;}
    else{k*=.76;col+=k*vec3(.005,.008,.015);if(X){s.x=-s.x;r.x=-r.x;tm.y-=t;tm.x=iv.x;}else{s.y=-s.y;r.y=-r.y;tm.x-=t;tm.y=iv.y;}}}
   col+=k*vec3(.008,.01,.022);float g=fract((al*.8+P.y*.62)*.42);
   return col+vec3(.03,.042,.06)*(.3+.7*mzK)*(smoothstep(.05,.03,abs(g-.3))+.6*smoothstep(.016,.006,abs(g-.38)));}
  `+sh.fragmentShader.replace('#include <map_fragment>',`{vec3 N=normalize(mzO);diffuseColor.rgb=abs(N.y)>.5?vec3(.05,.03,.02):mzLook(mzP,normalize(mzP-mzE),N);}`)};return m}

/* ---------- images: whoever can be seen in a pane is drawn once more, just in front of the glass ---------- */
// The picture of somebody behind the glass is shrunk towards your eye until it lies on the pane: on screen nothing changes, and no wall behind the pane can hide it
const IMG_N=IS_TOUCH?5:8;
class MirImage{constructor(){const p=this.pl=[new THREE.Plane(),new THREE.Plane()];this.mat=toonLit({vertexColors:true,defines:{RIM:1}});this.mat.clippingPlanes=p;this.ink=inkMat.clone();this.ink.clippingPlanes=p;this.list=[];this.src=null;this.g=new THREE.Group();this.g.visible=false;this.M=new THREE.Matrix4();scene.add(this.g)}
  // the same meshes as the one it shows
  of(e){if(this.src===e)return;this.src=e;for(const q of this.list)this.g.remove(q);this.list=[];const inv=e.hit;e.up.parent.parent.traverse(o=>{if(!o.isMesh||inv.includes(o)||o.userData.noMir)return;const q=new THREE.Mesh(o.geometry,o.material===inkMat?this.ink:o===(e.pack||0)?o.material:this.mat);q.matrixAutoUpdate=false;q.frustumCulled=false;q.userData.o=o;this.list.push(q);this.g.add(q)})}
  put(e,w,eye){this.of(e);this.g.visible=true;const ax=w.ax,m=w.at,E=ax?eye.z:eye.x,C=ax?e.pos.z:e.pos.x,De=Math.abs(E-m),Dc=Math.abs(C-m),s=.985*De/(De+Dc+.5),M=this.M;
    // mirrored in the plane, then drawn towards the eye
    const kx=ax?s:-s,kz=ax?-s:s,tx=eye.x*(1-s)+(ax?0:2*m*s),ty=eye.y*(1-s),tz=eye.z*(1-s)+(ax?2*m*s:0);M.set(kx,0,0,tx, 0,s,0,ty, 0,0,kz,tz, 0,0,0,1);
    this.mat.emissive.copy(e.mat.emissive);e.root.updateMatrixWorld(true);for(const q of this.list){let o=q.userData.o,v=true;for(let r=o;r&&r!==e.root;r=r.parent)if(!r.visible){v=false;break}q.visible=v;if(v)q.matrix.multiplyMatrices(M,o.matrixWorld)}
    // nothing outside the two upright edges of the pane, as seen from the eye
    for(const[i,a]of[[0,w.a],[1,w.b]]){const px=ax?a:m,pz=ax?m:a,dx=px-eye.x,dz=pz-eye.z,n=new V3(dz,0,-dx).normalize(),c=ax?w.c-eye.x:m-eye.x,d=ax?m-eye.z:w.c-eye.z;if(n.x*c+n.z*d<0)n.negate();this.pl[i].set(n,-(n.x*eye.x+n.z*eye.z))}}
  off(){this.g.visible=false}}

/* ---------- you, seen from outside: working clothes, and the gun you are holding ---------- */
let KES=null;
function kestrel(L){if(!KES){const C={coat:0x2c3c66,coat2:0x25335a,shirt:0x2f8f97,skin:0xcf9672,hair:0x2b1f28,trouser:0x2a2e48,style:'short'},F=CIV(C),c1=sm(C.coat),c2=sm(C.coat2),gl=sm(0x2b2f45),long=(len,m)=>bakePart(g=>holdArms(g,c1,c2,gl,1,q=>{ext([[-.02,-.03],[.4,-.03],[.4,.028],[-.02,.028]],.05,FC.gun,q,.006);ext([[.4,-.024],[.4+len,-.016],[.4+len,.018],[.4,.026]],.044,m,q,.006);cz(.012,.012,.14,FC.gun,.4+len,0,q,0,10);ext([[-.02,.022],[-.16,.02],[-.17,-.07],[-.02,-.03]],.04,FC.gun2,q,.005);ext([[.13,-.03],[.18,-.03],[.16,-.12],[.11,-.115]],.034,FC.gun,q,.004);cz(.02,.02,.1,FC.gun,.12,.056,q,0,12)}),.0075);
    KES={F,guns:{rifle:long(.2,FC.gun2),sniper:long(.42,sm(0xcfa877)),shotgun:long(.26,G2.wood),pistol:bakePart(g=>SUIT_GUNS.pistol(g,{jacket:c1,skin:gl}),.0072)}}}
  const c=mkFoe(L.ox,0,0,arenaZone,'raider',KES.F);c.armed={};for(const k in KES.guns){const g=new THREE.Group();g.add(new THREE.Mesh(KES.guns[k][0],c.mat),new THREE.Mesh(KES.guns[k][1],inkMat));g.position.y=.46;c.up.add(g);c.armed[k]=g}c.arms.visible=false;c.shadow.userData.noMir=true;c.root.visible=false;return c}
function poseYou(c){const v=Math.hypot(P.vel.x,P.vel.z);c.pos.copy(P.pos);c.yaw=c.ty=P.yaw;c.spd=v;c.ph=P.bob*1.7;c.c=Math.max(0,Math.min(1.1,(1.8-P.h)/.45));c.pit=P.pitch;c.ready=cur.rl>0?.6:0;poseFoe(c,0);const k=Object.keys(WEP).find(k=>WEP[k]===cur);for(const q in c.armed){c.armed[q].visible=q===(c.armed[k]?k:'rifle');c.armed[q].rotation.x=c.arms.rotation.x}}

/* ---------- the maze ---------- */
// map: rows of text, north at the top: '+' posts, '--' or '|' mirrors, '==' or ':' boards, '**' or '!' the mirror that does not show you, '  ' open
function mkMaze(L,o){const{x0,z0,G,H=2.9}=o,rows=o.map,nx=(rows[0].length-1)/3,nz=(rows.length-1)/2,D=new Uint8Array((nx+1)*(nz+1)*4),wx=L.ox+x0,panes=[],K={'-':1,'|':1,'=':2,':':2,'*':3,'!':3};
  const tex=new THREE.DataTexture(D,nx+1,nz+1,THREE.RGBAFormat);tex.minFilter=tex.magFilter=THREE.NearestFilter;tex.generateMipmaps=false;const cell=(i,j)=>(j*(nx+1)+i)*4;
  // ax 0: a pane across x (between cells side by side), ax 1: across z
  const add=(ax,i,j,t)=>{if(!t)return;const out=ax?j===0||j===nz:i===0||i===nx,at=ax?z0+j*G:wx+i*G,a=(ax?wx+i*G:z0+j*G)+.07,b=a+G-.14,q={ax,i,j,t,t0:t,at,a,b,c:(a+b)/2,out,gone:false};q.col=ax?{min:new V3(a-.07,0,at-.05),max:new V3(b+.07,H,at+.05)}:{min:new V3(at-.05,0,a-.07),max:new V3(at+.05,H,b+.07)};panes.push(q)};
  for(let j=0;j<=nz;j++)for(let i=0;i<nx;i++)add(1,i,j,K[rows[j*2][i*3+1]]||0);for(let j=0;j<nz;j++)for(let i=0;i<=nx;i++)add(0,i,j,K[rows[j*2+1][i*3]]||0);
  const mir=panes.filter(q=>q.t!==2),mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(G-.14,2.5,.05),mazeMat(),mir.length),M=new THREE.Object3D();mesh.frustumCulled=false;mesh.userData={kind:'prop',noInk:true};L.root.add(mesh);mir.forEach((q,n)=>q.n=n);
  const set=(q,t)=>{q.t=t;q.gone=t===0||q.out&&t===2&&q.t0!==2;D[cell(q.i,q.j)+q.ax]=t;tex.needsUpdate=true;if(q.n==null)return;M.position.set(q.ax?q.c:q.at,q.gone?-900:1.33,q.ax?q.at:q.c);M.rotation.y=q.ax?0:Math.PI/2;M.updateMatrix();mesh.setMatrixAt(q.n,M.matrix);mesh.instanceMatrix.needsUpdate=true};
  const Z=o.zone,imgs=[],R={panes,mir,mesh,tex,you:kestrel(L),on:false,pick:[],pt:0,broken:0,
   cols:()=>panes.filter(q=>q.t).map(q=>q.col),
   rezone(){if(R.zone){const z=R.zone,n=mkZone(z.x0,z.z0,z.x0+z.w/2,z.z0+z.h/2,z.y,L.cols.concat(R.cols()));z.b=n.b}},
   reset(){R.broken=0;for(const q of panes)set(q,q.t0);R.rezone();R.hide()},
   hide(){R.on=false;R.pick=[];for(const m of imgs)m.off()},
   smash(q,p){if(q.gone||q.n==null)return;R.broken++;const d=q.t===3;set(q,q.out&&!d?2:0);const at0=new V3(q.ax?q.c:q.at,1.3,q.ax?q.at:q.c);at(at0,()=>sfx.shatter(),10);
    for(let i=0;i<22;i++){const u=rnd(-.5,.5)*G*.9,v=new V3(at0.x+(q.ax?u:0),rnd(.2,2.5),at0.z+(q.ax?0:u));emit(worldFx,T.chip,v,new V3(rnd(-1,1),rnd(-.5,1.2),rnd(-1,1)),{s0:rnd(.06,.2),life:rnd(.5,1.1),g:9,c:i%3?0xbcd6f4:0xffe2b0,spin:rnd(-9,9)})}
    MS.cols();R.rezone();R.pt=0;if(d&&o.found)o.found()},
   // who shows in which pane: near ones first
   choose(E){const who=R.solo?[R.you]:[R.you,...foes.filter(e=>e.state!=='dead'||e.dead<1).filter(e=>Math.abs(e.pos.x-E.x)<12&&Math.abs(e.pos.z-E.z)<12&&e.pos.z>z0-1&&e.pos.z<z0+nz*G+1)],l=[];
    for(const w of mir){if(w.gone)continue;const e0=(w.ax?E.z:E.x)-w.at,De=Math.abs(e0);if(De>9||De<.04)continue;const lo=w.ax?E.x:E.z;if(lo<w.a-11||lo>w.b+11)continue;
      for(const c of who){if(c===R.you&&w.t===3)continue;const c0=(w.ax?c.pos.z:c.pos.x)-w.at;if(c0*e0<=0)continue;const Dc=Math.abs(c0),ca=w.ax?c.pos.x:c.pos.z,k=De/(De+Dc),h=lo+(ca-lo)*k,mg=.55*k;if(h<w.a-mg||h>w.b+mg)continue;
        const d=Math.hypot(ca-lo,De+Dc);if(d>17)continue;const hc=Math.max(w.a,Math.min(w.b,h)),sg=Math.sign(e0)*.07,hx=w.ax?hc:w.at+sg,hz=w.ax?w.at+sg:hc;
        if(Math.sin(P.yaw)*(hx-E.x)+Math.cos(P.yaw)*(hz-E.z)>.35)continue;
        if(!losClear(E.x,1.5,E.z,hx,1.5,hz)||c!==R.you&&!losClear(c.pos.x,1.5,c.pos.z,hx,1.5,hz))continue;l.push([d-(c===R.you?0:3),c,w])}}
    l.sort((a,b)=>a[0]-b[0]);return l.slice(0,IMG_N).map(q=>[q[1],q[2]])},
   step(dt,on){if(!on){if(R.on)R.hide();return}R.on=true;poseYou(R.you);const E=cam.position.clone();E.x=P.pos.x;E.z=P.pos.z;E.y=P.pos.y+P.h-.14+P.eye;if((R.pt-=dt)<=0){R.pt=.08;R.pick=R.choose(E)}
    // somebody already in a pane keeps the same set of meshes
    const free=imgs.slice(),todo=[];for(const q of R.pick){if(q[1].gone||q[0].state==='dead'&&q[0].dead>=1&&!q[0].root.parent)continue;const i=free.findIndex(m=>m.src===q[0]);if(i>=0){free.splice(i,1)[0].put(q[0],q[1],E)}else todo.push(q)}
    for(const q of todo){let m=free.pop();if(!m){if(imgs.length>=IMG_N)break;imgs.push(m=new MirImage())}m.put(q[0],q[1],E)}for(const m of free)m.off()}};
  mesh.userData.prop={shot(h){R.smash(mir[h.instanceId],h.point)}};(L.props=L.props||[]).push({hit:[mesh],get gone(){return!R.on}});
  renderer.localClippingEnabled=true;MZU.mzT.value=tex;MZU.mzR.value.set(wx,z0,G,H);MZU.mzN.value.set(nx,nz);for(const q of panes)set(q,q.t0);return R}
