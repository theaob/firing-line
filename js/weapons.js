// Firing Line: first-person guns, arms, reloads, dropped magazines and brass.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- viewmodels (realistic profiles, cel-shaded with ink outlines) ---------- */
vmScene.add(new THREE.HemisphereLight(0xeef2ff,0x4a4258,.55));
const vmSun=new THREE.DirectionalLight(0xfff4e0,1.0);vmSun.position.set(-1,2.2,1.2);vmScene.add(vmSun);
const vmRim=new THREE.DirectionalLight(0xbfd4ff,.55);vmRim.position.set(1.5,1,-2);vmScene.add(vmRim);
const vmFlash=new THREE.PointLight(0xffb040,0,2,2);vmScene.add(vmFlash);
const sm=(c)=>new THREE.MeshStandardMaterial({color:c});
const M={hi:sm(0x66718f),org:sm(0xff7a2a),brass:sm(0xc98f3a),blk:sm(0x3b4258),blk2:sm(0x22263a),steel:sm(0x8a93aa),fde:sm(0xcfa877),fde2:sm(0xa98253),poly:sm(0x2e3346),
 glove:sm(0x3a4056),glove2:sm(0x565f7c),sleeve:sm(0x3b5ea6),cuff:sm(0xeef0f5),glass:new THREE.MeshBasicMaterial({color:0x9fd8ff,transparent:true,opacity:.12,depthWrite:false,side:THREE.DoubleSide})};
const _bore=new THREE.MeshBasicMaterial({color:0x0c0a18}),inkM0=()=>_bore;
function shp(pts){const s=new THREE.Shape();s.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i];p.length===4?s.quadraticCurveTo(p[0],p[1],p[2],p[3]):s.lineTo(p[0],p[1])}s.closePath();return s}
// side profile in (u forward, v up), extruded sideways to width w; forward is -z
function ext(pts,w,mat,p,b=.003,holes){const s=shp(pts);if(holes)holes.forEach(h=>s.holes.push(shp(h)));const d=Math.max(.001,w-2*b);
  const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:10});g.rotateY(Math.PI/2);g.translate(-d/2,0,0);
  const m=new THREE.Mesh(g,mat);p.add(m);return m}
function bm(w,h,d,mat,x,y,z,p,rx=0,ry=0,rz=0){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);p.add(m);return m}
function cz(r1,r2,len,mat,u0,v,p,x=0,seg=16,open=false){const g=new THREE.CylinderGeometry(r2,r1,len,seg,1,open);g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,mat);m.position.set(x,v,-(u0+len/2));p.add(m);return m}
function ell(rx,ry,rz,mat,x,y,z,p,ax=0,ay=0,az=0){const m=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),mat);m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.rotation.set(ax,ay,az);p.add(m);return m}
function limb(r1,r2,len,mat,from,dir,p){const g=new THREE.CylinderGeometry(r1,r2,len,14);g.translate(0,-len/2,0);const m=new THREE.Mesh(g,mat);m.position.copy(from);m.quaternion.setFromUnitVectors(new V3(0,-1,0),dir.clone().normalize());p.add(m);return m}
function flashMesh(p,y,z,s){const g=new THREE.Group();const mk=t=>new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,side:THREE.DoubleSide});const front=mk(T.flash[0]),side=mk(T.jet[0]);
  const a=new THREE.Mesh(new THREE.PlaneGeometry(s,s),front);a.position.z=-s*.12;g.add(a);
  for(const r of[0,Math.PI/2]){const b=new THREE.Mesh(new THREE.PlaneGeometry(s*1.5,s*.62).translate(s*.75,0,0),side);b.rotation.order='ZYX';b.rotation.set(0,Math.PI/2,r);g.add(b)}
  g.userData={front,side};g.position.set(0,y,z);g.visible=false;g.traverse(o=>o.userData.noInk=true);p.add(g);return g}
function rail(u0,u1,v,w,p){ext([[u0,v],[u1,v],[u1,v+.006],[u0,v+.006]],w,M.blk2,p,.001);for(let u=u0+.006;u<u1-.004;u+=.0105)bm(w+.004,.005,.0055,M.blk2,0,v+.0085,-u,p)}

// cross-section (x,v) pushed along the bore from u0, for parts whose shape shows from behind
function prism(sec,u0,len,mat,p,b=.0012){const d=Math.max(.001,len-2*b),g=new THREE.ExtrudeGeometry(shp(sec),{depth:d,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:1,curveSegments:6});g.translate(0,0,-u0-len+b);const m=new THREE.Mesh(g,mat);p.add(m);return m}
const cham=(w,v0,v1,c,c2=0)=>[[-w/2+c2,v0],[w/2-c2,v0],[w/2,v0+c2],[w/2,v1-c],[w/2-c,v1],[-w/2+c,v1],[-w/2,v1-c],[-w/2,v0+c2]].filter((q,i,a)=>!i||q[0]!==a[i-1][0]||q[1]!==a[i-1][1]);
// pin / knob lying across the gun
function pin(r,w,mat,x,v,u,p,seg=10){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,w,seg).rotateZ(Math.PI/2),mat);m.position.set(x,v,-u);p.add(m);return m}
function decal(text,w,h,x,v,u,side,p,fg='#e9edf7',size=.62){const W2=Math.round(w*6000),H2=Math.round(h*6000),t=ctex(W2,H2,g=>{g.fillStyle=fg;g.font=`700 ${H2*size}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(text,W2/2,H2/2,W2*.95)});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.position.set(x,v,-u);m.rotation.y=side*Math.PI/2;m.userData.noInk=true;p.add(m);return m}

// --- rifle: generic modern carbine with a tube red-dot sight
const rifleM=new THREE.Group();
prism(cham(.05,0,.05,.011),-.1,.275,M.blk,rifleM);                                                      // upper receiver
for(const x of[-1,1])bm(.0016,.0016,.26,M.hi,x*.0205,.0462,-.04,rifleM,0,0,x*-.78).userData.noInk=true;  // machined top edges catch the light
ext([[-0.1,.012],[.16,.012],[.15,.0165],[-.092,.0165]],.0535,M.blk,rifleM,.001);                        // forged step along both sides
ext([[-0.128,.038],[-0.10,.038],[-0.10,.05],[-0.128,.05]],.03,M.blk2,rifleM,.002);                      // charging handle
for(const x of[-1,1])ext([[-.13,.039],[-.116,.039],[-.112,.049],[-.13,.049]],.012,M.hi,rifleM,.001).position.x=x*.02;
bm(.0022,.0165,.056,M.blk2,.0256,.028,-.05,rifleM);bm(.0014,.0105,.046,M.steel,.0268,.028,-.05,rifleM).userData.noInk=true; // port and bolt
bm(.004,.0035,.056,M.blk2,.0275,.0175,-.05,rifleM);cz(.008,.0072,.03,M.blk2,-.085,.034,rifleM,.029,10);  // dust cover, forward assist
// lower receiver, flared magwell, trigger group
ext([[-0.10,0],[0.12,0],[0.12,-.012],[0.103,-.014],[0.1,-.05],[0.028,-.05],[0.03,-.02],[-0.06,-.02],[-0.085,-.012],[-0.10,-.012]],.046,M.blk,rifleM);
ext([[.024,-.044],[.104,-.044],[.107,-.055],[.021,-.055]],.052,M.blk2,rifleM,.0015);
for(const x of[-1,1])for(let i=0;i<3;i++)bm(.0014,.003,.05,M.blk2,x*.0236,-.021-i*.007,-.066,rifleM).userData.noInk=true;
ext([[-0.066,-.02],[0.03,-.02],[0.03,-.054],[-0.066,-.054]],.011,M.blk,rifleM,.001,[[[-0.059,-.025],[0.024,-.025],[0.024,-.048],[-0.059,-.048]]]);
ext([[-0.006,-.02],[0.002,-.02],[0.0,-.036],[-0.01,-.044],[-0.004,-.03]],.006,M.org,rifleM,0);
for(const[u,v]of[[-.088,-.004],[.108,-.004],[-.012,-.008],[-.036,-.008]])pin(.0032,.05,M.steel,0,v,u,rifleM);
pin(.0068,.0515,M.blk2,0,-.008,-.06,rifleM);bm(.003,.005,.02,M.hi,-.0265,-.006,-.052,rifleM,.35);        // selector and its lever
bm(.003,.02,.008,M.blk2,-.0255,-.004,-.016,rifleM);bm(.004,.007,.01,M.hi,-.0258,.007,-.018,rifleM);     // bolt catch
bm(.006,.012,.012,M.blk2,.026,-.006,-.02,rifleM);
decal('FL-4 CARBINE',.052,.0095,-.0268,.0235,.085,-1,rifleM);decal('5.56',.016,.0075,-.0268,.0075,.075,-1,rifleM,'#ff9a55');
// angled grip with finger swell and side panels
ext([[-0.085,-.012],[-0.045,-.012],[-0.055,-.03],[-.058,-.055],[-.066,-.07],[-0.075,-.125],[-0.087,-.137,-0.108,-.13],[-0.12,-.122],[-0.10,-.035]],.032,M.fde,rifleM,.005);
for(let i=0;i<5;i++)bm(.0345,.0026,.026,M.fde2,0,-.055-i*.013,.081+i*.0042,rifleM,-.2).userData.noInk=true;
// curved magazine: ribs, witness window with rounds, orange pull tab
const rMag=new THREE.Group();rifleM.add(rMag);
ext([[0.038,-.045],[0.092,-.045],[0.10,-.12,0.125,-.205],[0.068,-.214],[0.052,-.13,0.038,-.045]],.026,M.fde,rMag,.003);
for(let i=0;i<4;i++){const v=-.1-i*.026,u=.075+i*i*.0022+i*.004;bm(.0285,.005,.048,M.fde2,0,v,-u,rMag,.14+i*.05)}
for(const x of[-1,1])for(let i=0;i<5;i++)bm(.0012,.0052,.017,M.brass,x*.0135,-.068-i*.0085,-.071-i*.0014,rMag,.1).userData.noInk=true;
ext([[0.064,-.205],[0.132,-.195],[0.135,-.212],[0.066,-.224]],.031,M.blk2,rMag,.002);
ext([[0.118,-.2],[0.138,-.197],[0.141,-.209],[0.12,-.212]],.018,M.org,rMag,.002);
// buffer tube and stock: cheek riser, lightening cut, butt pad, sling loop
cz(.0165,.0165,.03,M.blk2,-.13,.03,rifleM);cz(.0142,.0142,.15,M.blk,-0.27,.03,rifleM);
for(let i=0;i<4;i++)bm(.006,.004,.009,M.blk2,0,.0145,.145+i*.016,rifleM);
ext([[-0.18,.049],[-0.33,.052],[-0.346,.044],[-0.352,-.074],[-0.332,-.086],[-0.29,-.03],[-0.2,.004],[-0.18,.01]],.04,M.fde,rifleM,.005,[[[-.3,.004],[-.33,-.002],[-.336,-.056],[-.328,-.058]]]);
ext([[-.195,.044],[-.325,.047],[-.318,.061],[-.21,.058]],.031,M.fde2,rifleM,.005);
ext([[-0.352,.05],[-0.364,.048],[-0.366,-.082],[-0.354,-.086]],.043,M.blk2,rifleM,.002);
for(let i=0;i<6;i++)bm(.044,.003,.004,M.blk,0,.036-i*.02,.366,rifleM).userData.noInk=true;
pin(.0055,.046,M.steel,0,.026,-.215,rifleM);
// free-float handguard: faceted, slotted, tan side covers behind the support hand
{const hs=[[-.013,.001],[.013,.001],[.0255,.015],[.0255,.041],[.017,.054],[-.017,.054],[-.0255,.041],[-.0255,.015]];prism(hs,.175,.345,M.blk,rifleM,.0014);prism(hs.map(([x,v])=>[x*1.06,(v-.028)*1.06+.028]),.172,.014,M.blk2,rifleM);prism(hs.map(([x,v])=>[x*1.05,(v-.028)*1.05+.028]),.506,.012,M.blk2,rifleM)}
for(const x of[-1,1]){bm(.0045,.017,.078,M.fde,x*.0262,.028,-.236,rifleM);for(let i=0;i<4;i++)bm(.0012,.012,.004,M.fde2,x*.0288,.028,-.21-i*.0175,rifleM).userData.noInk=true;
  for(const u of[.31,.355,.4,.445,.485])bm(.002,.0095,.03,M.blk2,x*.0256,.028,-u,rifleM).userData.noInk=true;
  for(const u of[.21,.26,.31,.36,.41,.46])bm(.0014,.006,.022,M.blk2,x*.0195,.0085,-u,rifleM,0,0,x*.85).userData.noInk=true;
  bm(.0016,.0016,.32,M.hi,x*.0212,.0478,-.345,rifleM,0,0,x*-.6).userData.noInk=true}
rail(-0.095,.517,.05,.026,rifleM);
// folded back-up sights
ext([[-.09,.06],[-.055,.06],[-.055,.068],[-.086,.071]],.024,M.blk2,rifleM,.0015);pin(.0035,.03,M.steel,0,.064,-.085,rifleM);
ext([[.455,.06],[.495,.06],[.49,.066],[.46,.064]],.022,M.blk2,rifleM,.0015);pin(.0035,.028,M.steel,0,.062,.488,rifleM);
// barrel, gas block, three-port brake
cz(.0095,.0088,.1,M.steel,.51,.028,rifleM);cz(.0125,.0125,.012,M.blk2,.585,.028,rifleM);
cz(.0105,.0128,.06,M.blk2,.6,.028,rifleM);cz(.0128,.0115,.012,M.blk2,.66,.028,rifleM);cz(.0062,.0062,.002,inkM0(),.6715,.028,rifleM).userData.noInk=true;
for(const x of[-1,1])for(let i=0;i<3;i++)bm(.003,.0085,.0075,M.hi,x*.0112,.028,-.616-i*.0155,rifleM,.25).userData.noInk=true;
// optic: clamped mount, belled tube, capped turrets, amber objective ring
const SIGHT_V=.098;
prism([[-.017,.058],[.017,.058],[.017,.066],[.009,.072],[.009,.08],[-.009,.08],[-.009,.072],[-.017,.066]],.045,.06,M.blk2,rifleM);
for(const u of[.058,.092])pin(.0038,.042,M.steel,0,.063,u,rifleM,6);
{const tm=M.blk.clone();tm.side=THREE.DoubleSide;cz(.0208,.0208,.088,tm,.032,SIGHT_V,rifleM,0,28,true);cz(.0235,.0208,.014,tm,.026,SIGHT_V,rifleM,0,28,true);cz(.0208,.0245,.018,tm,.106,SIGHT_V,rifleM,0,28,true)}
for(const[u,r,m]of[[.026,.0236,M.blk2],[.124,.0246,M.blk2]]){const q=new THREE.Mesh(new THREE.TorusGeometry(r-.0012,.0021,8,28),m);q.position.set(0,SIGHT_V,-u);rifleM.add(q)}
for(const u of[.058,.092])cz(.0226,.0226,.007,M.blk2,u-.0035,SIGHT_V,rifleM,0,28,true);
{const q=new THREE.Mesh(new THREE.TorusGeometry(.0205,.0012,6,28),M.org);q.position.set(0,SIGHT_V,-.1235);q.userData.noInk=true;rifleM.add(q)}
{const k=new THREE.Mesh(new THREE.CylinderGeometry(.0088,.0095,.013,12),M.blk2);k.position.set(0,SIGHT_V+.0265,-.075);rifleM.add(k);const c=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.0145,12),M.hi);c.position.copy(k.position);c.userData.noInk=true;rifleM.add(c)}
pin(.0088,.013,M.blk2,.0265,SIGHT_V,.075,rifleM,12);pin(.0058,.0145,M.hi,.0265,SIGHT_V,.075,rifleM,12).userData.noInk=true;
const dotTex=ctex(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,14);r.addColorStop(0,'rgba(255,90,90,1)');r.addColorStop(.3,'rgba(255,40,60,.95)');r.addColorStop(1,'rgba(255,0,40,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
const reticle=new THREE.Mesh(new THREE.PlaneGeometry(.04,.04),new THREE.MeshBasicMaterial({map:dotTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
reticle.position.set(0,SIGHT_V,-.112);reticle.userData.noInk=true;rifleM.add(reticle);
// lens: faint tint with two hard-edged glints
{const t=ctex(128,128,g=>{g.fillStyle='rgba(150,215,255,.10)';g.fillRect(0,0,128,128);g.fillStyle='rgba(235,250,255,.30)';for(const[x,w]of[[18,13],[38,5]]){g.beginPath();g.moveTo(x,54);g.lineTo(x+36,8);g.lineTo(x+36+w,8);g.lineTo(x+w,54);g.fill()}});
 const l=new THREE.Mesh(new THREE.CircleGeometry(.0205,28),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));l.position.set(0,SIGHT_V,-.116);l.userData.noInk=true;rifleM.add(l)}
// ---- arms: tactical gloves (flat wide hands, knuckle guards, velcro cuffs), creased sleeves, real proportions
const P3=(x,v,u)=>new V3(x,v,-u);
function seg(a,b,r1,r2,mat,p){const d=b.clone().sub(a),L=d.length(),pts=[];
  for(let i=0;i<=5;i++){const t=i/5*Math.PI/2;pts.push(new THREE.Vector2(Math.sin(t)*r1+1e-4,-Math.cos(t)*r1))}
  for(let i=0;i<=5;i++){const t=i/5*Math.PI/2;pts.push(new THREE.Vector2(Math.cos(t)*r2+1e-4,L+Math.sin(t)*r2))}
  const m=new THREE.Mesh(new THREE.LatheGeometry(pts,12),mat);m.position.copy(a);m.quaternion.setFromUnitVectors(new V3(0,1,0),d.normalize());p.add(m);return m}
// finger: segments taper toward the tip; a dark crease ring sits at each knuckle joint
function finger(pts,r,p){for(let i=0;i<pts.length-1;i++){seg(pts[i],pts[i+1],r*(1-i*.08),r*(1-(i+1)*.08),M.glove,p);
  if(i>0){const c=seg(pts[i].clone().lerp(pts[i-1],.08),pts[i].clone().lerp(pts[i+1],.08),r*(1-i*.08)*1.06,r*(1-i*.08)*1.06,M.pad,p);c.userData.noInk=true}}}
// flat plate following a side profile (u,v) at side offset x: used for the back of the hand / palm
function plate(pts,x,th,mat,p){const m=ext(pts,th,mat,p,Math.min(.008,th*.4));m.position.x=x;return m}
// sleeve is one lathe with irregular folds so the silhouette creases, plus trim, a shoulder-to-cuff stripe and an optional watch
const ARMS=[]; // open ends of the sleeves, which must stay off screen in every pose
// len is the creased part, more a plain length beyond it that is only there to reach past the edge of the screen
function forearm(wrist,dir,len,p,watch,more=.5){ARMS.push({g:p,end:wrist.clone().addScaledVector(dir.clone().normalize(),len+more),from:wrist.clone(),len:len+more});const d=dir.clone().normalize(),at=t=>wrist.clone().addScaledVector(d,t),q=new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),d);
  const up=new V3(0,1,0).addScaledVector(d,-d.y).normalize(),side=new V3().crossVectors(d,up);
  seg(at(0),at(.055),.026,.03,M.glove,p);seg(at(.012),at(.032),.0312,.0318,M.pad,p);
  {const tab=new THREE.Mesh(new THREE.BoxGeometry(.018,.005,.018),M.stripe2);tab.userData.noInk=true;tab.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(side,up,d));tab.position.copy(at(.022)).addScaledVector(up,.0325);if(!watch)p.add(tab)}
  if(watch){const m=new THREE.Matrix4().makeBasis(side,up,side.clone().cross(up)),f=new THREE.Group();f.quaternion.setFromRotationMatrix(m);f.position.copy(at(.024)).addScaledVector(up,.034);p.add(f);
    bm(.03,.009,.03,M.blk2,0,0,0,f);const t=ctex(64,64,g=>{g.fillStyle='#10233a';g.fillRect(0,0,64,64);g.fillStyle='#7df0ff';g.font='700 30px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillText('12:45',32,36,56);g.fillStyle='#ff7a2a';g.fillRect(8,46,34,6)});
    const face=new THREE.Mesh(new THREE.PlaneGeometry(.024,.024),new THREE.MeshBasicMaterial({map:t}));face.rotation.x=-Math.PI/2;face.rotation.z=Math.PI;face.position.y=.0056;face.userData.noInk=true;f.add(face)}
  const rAt=t=>.0335+.0155*Math.min(1,t/.3),fold=[0,.0022,-.0006,.003,-.0012,.0012,.0004,.0016,-.0004,.002,-.001,.0008,.0002,.0026,-.0012,.0022,-.0006,.0014,0,0],pts=[new THREE.Vector2(1e-4,0)];
  const n=fold.length;for(let i=0;i<n;i++){const t=.052+(len-.052)*i/(n-1);pts.push(new THREE.Vector2(rAt(t-.05)+fold[i],t))}pts.push(new THREE.Vector2(rAt(len),len+more),new THREE.Vector2(1e-4,len+more));
  const sl=new THREE.Mesh(new THREE.LatheGeometry(pts,18),M.sleeve);sl.position.copy(wrist);sl.quaternion.copy(q);p.add(sl);
  {const c=new THREE.Mesh(new THREE.CylinderGeometry(.0385,.0375,.016,18),M.cuffB);c.userData.inkF=true;c.position.copy(at(.058));c.quaternion.copy(q);p.add(c)}
  // evening dress, seen only when it is worn: shirt cuff, the hem of the jacket sleeve with its buttons, a cuff link
  {const ring=(t,l,r1,r2,m)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,l,18),m);c.position.copy(at(t));c.quaternion.copy(q);c.userData.noInk=true;p.add(c)},knob=(t,a,r,h,rr,m)=>{const n=up.clone().multiplyScalar(Math.cos(a)).addScaledVector(side,Math.sin(a)),c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,12),m);c.position.copy(at(t)).addScaledVector(n,rr);c.quaternion.setFromUnitVectors(new V3(0,1,0),n);c.userData.noInk=true;p.add(c)};
   ring(.031,.026,.0325,.0345,M.shirt);ring(.0185,.0022,.0332,.0332,M.satin);ring(.058,.034,.039,.0405,M.satin);for(const s of[-1,1])knob(.031,s*1.25,.0052,.0036,.0345,M.link);for(let i=0;i<3;i++)for(const s of[-1,1])knob(.05+i*.0105,s*1.95,.0036,.003,.0402,M.button)}
  for(const[t,l,dr]of[[.084,.004,.0012],[.112,.005,.0014],[len*.62,.006,.0018],[len*.74,.005,.0016],[len*.84,.006,.0018]]){const c=new THREE.Mesh(new THREE.CylinderGeometry(rAt(t-.05)+dr,rAt(t-.05)+dr,l,18,1,true),M.sleeve2);c.position.copy(at(t));c.quaternion.copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(.16*Math.sin(t*90),0,.16*Math.cos(t*70))));c.userData.noInk=true;p.add(c)}
  const up2=(t,h)=>at(t).addScaledVector(up,rAt(t-.05)+h),ts=[.066,.15,.24,.34,Math.max(.36,len+more)]; // stripe, in pieces that follow the taper
  for(let i=0;i<4;i++){const a=up2(ts[i],.0042),b=up2(ts[i+1],.0042),L=a.distanceTo(b),z=b.clone().sub(a).normalize(),y=new V3().crossVectors(z,side).normalize();if(y.dot(up)<0)y.negate();
   for(const[w,h,m]of[[.017,.0026,M.stripe],[.0085,.0036,M.stripe2]]){const st=new THREE.Mesh(new THREE.BoxGeometry(w,h,L+.002),m);st.position.copy(a).lerp(b,.5);st.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(side,y,new V3().crossVectors(side,y)));st.userData.noInk=true;p.add(st)}}
}
// firing hand: web high under the receiver, back of hand flat on the right side, fingers fan round the grip front
function gripHand(p,uTop,vTop,uBot,vBot,w,fingers=[-.02,-.043,-.066,-.088]){
  const uf=v=>uTop+(uBot-uTop)*((vTop-v)/(vTop-vBot)),hw=w/2;
  fingers.forEach((dv,i)=>{const v=vTop+dv,u=uf(v),r=[.0088,.0089,.0083,.0072][i],fan=(i-1.5)*.002;
    finger([P3(hw+.016,v+.006,u-.03),P3(hw+.01,v+fan,u+.004),P3(.003,v-.002+fan,u+.016),P3(-hw-.003,v-.004+fan*2,u+.006)],r,p)});
  finger([P3(hw+.016,vTop+.01,uTop-.036),P3(hw+.008,vTop+.014,uTop+.014),P3(hw+.005,vTop+.012,uTop+.044)],.0084,p);   // trigger finger straight on the frame
  finger([P3(-hw-.004,vTop-.05,uTop-.06),P3(-hw-.012,vTop-.016,uTop-.046),P3(-hw-.008,vTop+.004,uTop-.02)],.0098,p); // thumb wraps over the left side
  plate([[uTop-.066,vTop+.016],[uTop-.026,vTop+.012],[uBot-.024,vBot+.026],[uBot-.05,vBot+.018],[uBot-.072,vBot+.04]],hw+.012,.022,M.glove,p); // back of hand
  plate([[uTop-.074,vTop+.012],[uTop-.05,vTop+.012],[uBot-.05,vBot+.03],[uBot-.07,vBot+.035]],0,w+.012,M.glove,p);  // web + heel behind the grip
  plate([[uTop-.04,vTop+.006],[uTop-.026,vTop+.004],[uBot-.026,vBot+.034],[uBot-.04,vBot+.034]],hw+.026,.009,M.glove2,p).userData.inkF=true; // hard knuckle guard
  for(let i=0;i<3;i++)bm(.003,.002,.03,M.pad,hw+.0235,vTop-.03-i*.02,-(uf(vTop-.03-i*.02)-.05),p).userData.noInk=true; // glove creases
  return P3(hw+.004,(vTop+vBot)/2+.01,uBot-.07)}
const MP={pad:sm(0x191c27),cuffB:sm(0x2f4372),sleeve2:sm(0x3a578f),stripe:sm(0xeef0f5),stripe2:sm(0xff7a2a),shirt:sm(0xf4f1ee),satin:sm(0x141520),link:sm(0xe8b04a),button:sm(0x4a4c60)};Object.assign(M,MP);M.sleeve.color.setHex(0x44639f);
// what the arms wear: working clothes, or evening dress with bare hands. Every pair of arms shares these materials, so one call changes them all
const OUTFIT={field:{sleeve:0x44639f,sleeve2:0x3a578f,glove:0x3a4056,pad:0x191c27},tux:{sleeve:0x24263a,sleeve2:0x191a29,glove:0xcf9672,pad:0xb27a5a}},FIELD_ONLY=['cuffB','stripe','stripe2','glove2'],TUX_ONLY=['shirt','satin','link','button'];let outfit='';
function dress(k){if(k===outfit)return;outfit=k;for(const n in OUTFIT[k]){const m=M[n];m.color.setHex(OUTFIT[k][n]);if(m.__v)m.__v.color.copy(m.color).convertSRGBToLinear()}for(const[l,on]of[[FIELD_ONLY,k==='field'],[TUX_ONLY,k==='tux']])for(const n of l){M[n].visible=on;if(M[n].__v)M[n].__v.visible=on}inkF.visible=k==='field'}
// rifle firing hand; elbow drops down and out so only a short stretch of forearm shows
{const w=gripHand(rifleM,-0.055,-.03,-0.075,-.125,.032);forearm(w,new V3(.35,-1,.7),.27,rifleM)}
// support hand: C-clamp, palm on the left of the handguard, thumb over the top, fingers under and up the right side
const rLeft=new THREE.Group();rifleM.add(rLeft);
{const hc=.028,R=.027;
 plate([[.292,hc-.03],[.37,hc-.03],[.375,hc+.014],[.3,hc+.018]],-R-.012,.022,M.glove,rLeft);             // palm on the left side
 for(let i=0;i<4;i++){const u=.3+i*.019+(i===3?.002:0),r=[.0086,.0088,.0082,.0072][i];
   finger([P3(-R-.008,hc-.024,u),P3(-R+.004,hc-R-.006,u+.002),P3(.012,hc-R-.004,u+.004),P3(R+.006,hc-.01,u+.004),P3(R+.004,hc+.008,u+.003)],r,rLeft)}
 finger([P3(-R-.006,hc+.014,.31),P3(-.018,hc+R+.004,.345),P3(-.008,hc+R+.008,.38)],.0098,rLeft);          // thumb over the top, pointing at the target
 plate([[.305,hc-.034],[.36,hc-.034],[.36,hc-.02],[.305,hc-.02]],-R-.02,.009,M.glove2,rLeft).userData.inkF=true;               // knuckle guard
 forearm(P3(-R-.014,hc-.012,.29),new V3(-.62,-.42,1),.42,rLeft,true)}                                        // nearly straight arm
const rifleFlash=flashMesh(rifleM,.028,-.72,.24);

// --- pistol: generic polymer striker pistol
const pistolM=new THREE.Group();
const pSlide=new THREE.Group();pistolM.add(pSlide);
{const sec=cham(.0262,0,.0302,.0055);prism(sec,-.095,.181,M.blk,pSlide,.0012);                          // chamfered slide
 for(const x of[-1,1]){bm(.0012,.0012,.17,M.hi,x*.0106,.0277,.005,pSlide,0,0,x*-.78).userData.noInk=true;
  for(let i=0;i<6;i++)bm(.0014,.0165,.0024,M.blk2,x*.0132,.012,.089-i*.0062,pSlide,-.22).userData.noInk=true;
  for(let i=0;i<4;i++)bm(.0014,.0165,.0024,M.blk2,x*.0132,.012,-.056-i*.0062,pSlide,-.22).userData.noInk=true;
  bm(.0012,.0035,.036,M.org,x*.0133,.0035,-.012,pSlide).userData.noInk=true}}
bm(.0165,.0022,.036,M.steel,.0012,.0303,-.008,pSlide);bm(.0012,.012,.036,M.steel,.0134,.0245,-.008,pSlide); // barrel hood in the ejection port
bm(.0085,.0024,.006,M.blk2,0,.0305,.0135,pSlide);bm(.02,.021,.0014,M.blk2,0,.012,.0957,pSlide);bm(.006,.0035,.001,M.org,0,.0125,.0967,pSlide).userData.noInk=true; // extractor, back plate
cz(.0072,.0068,.0085,M.steel,.083,.0155,pSlide,0,14);cz(.0046,.0046,.001,inkM0(),.0912,.0155,pSlide).userData.noInk=true;cz(.0036,.0036,.004,M.blk2,.0838,.005,pSlide,0,10); // muzzle, guide rod
decal('FL-9',.02,.008,-.0135,.0165,.03,-1,pSlide);
bm(.0215,.0038,.0095,M.blk2,0,.0312,.085,pSlide);for(const s of[-1,1])bm(.006,.008,.008,M.blk2,s*.0065,.034,.085,pSlide); // rear sight
for(const s of[-1,1])bm(.0024,.0024,.001,M.cuff,s*.0065,.035,.0892,pSlide).userData.noInk=true;
bm(.0035,.007,.006,M.blk2,0,.0335,-.078,pSlide);bm(.0026,.0026,.001,M.org,0,.035,-.0748,pSlide).userData.noInk=true;                        // front post + dot
// tan polymer frame: beavertail, accessory rail, squared guard, controls
ext([[-0.09,0],[0.083,0],[0.083,-.0145],[0.034,-.0165],[0.018,-.02],[-0.06,-.02],[-.094,-.013],[-0.113,-.008],[-.114,-.003]],.024,M.fde,pistolM,.002);
for(let i=0;i<3;i++)bm(.0215,.0035,.0055,M.fde2,0,-.0165,-.047-i*.0125,pistolM);
ext([[-0.034,-.016],[0.034,-.016],[0.035,-.044],[.03,-.049],[-0.032,-.049]],.012,M.fde,pistolM,.0012,[[[-0.027,-.02],[0.027,-.02],[0.028,-.042],[-0.027,-.043]]]);
ext([[-0.004,-.018],[0.002,-.018],[0.0,-.032],[-0.008,-.039],[-0.004,-.026]],.0055,M.org,pistolM,0);
for(const[u,v]of[[-.044,-.008],[.008,-.008]])pin(.0024,.0252,M.steel,0,v,u,pistolM);
bm(.0028,.0045,.026,M.blk2,-.0132,-.0035,.012,pistolM,.06);bm(.0028,.0045,.01,M.blk2,-.0132,-.006,-.028,pistolM);
ext([[-0.096,-.01],[-0.05,-.016],[-0.056,-.03],[-.06,-.05],[-.068,-.062],[-0.076,-.116],[-0.12,-.112],[-0.108,-.034],[-0.116,-.012]],.03,M.fde,pistolM,.0045);
for(let i=0;i<7;i++)bm(.0318,.0022,.028,M.fde2,0,-.04-i*.0095,.0835+i*.0022,pistolM,-.1).userData.noInk=true;
const pMag=new THREE.Group();pistolM.add(pMag);
ext([[-0.068,-.022],[-0.098,-.02],[-0.116,-.11],[-0.086,-.112]],.022,M.steel,pMag,.002);
for(let i=0;i<4;i++)pin(.0022,.0226,M.brass,0,-.045-i*.016,-.0885-i*.0035,pMag,8).userData.noInk=true;
cz(.0042,.003,.016,M.brass,-.088,-.0185,pMag,0,8);
ext([[-0.076,-.11],[-0.122,-.107],[-0.127,-.121],[-0.076,-.126]],.0325,M.blk2,pMag,.002);bm(.0335,.0035,.03,M.org,0,-.1165,.1,pMag,.04).userData.noInk=true;
// pistol: firing hand on the grip, support hand filling the left side and wrapping over it, thumbs forward
const pLeft=new THREE.Group();pistolM.add(pLeft);
{const w=gripHand(pistolM,-0.058,-.03,-0.076,-.116,.03,[-.02,-.041,-.062,-.081]);forearm(w,new V3(.3,-.9,.8),.27,pistolM);
 plate([[-0.115,-.018],[-0.06,-.02],[-0.075,-.105],[-0.112,-.1]],-.032,.022,M.glove,pLeft);            // support palm on the left
 for(let i=0;i<4;i++){const v=-.047-i*.02,u=-0.058-.018*((-.03-v)/.086),r=[.009,.009,.0085,.0074][i];
   finger([P3(-.036,v,u-.024),P3(-.03,v-.003,u+.01),P3(.0,v-.005,u+.03),P3(.03,v-.005,u+.022)],r,pLeft)}
 finger([P3(-.034,-.03,-.075),P3(-.028,-.01,-.04),P3(-.024,-.004,-.008)],.0096,pLeft);                  // thumb forward along the frame
 forearm(P3(-.036,-.065,-.112),new V3(-.5,-.75,1),.3,pLeft,true)}
const pistolFlash=flashMesh(pistolM,.012,-.1,.17);

// silencers: a can for each muzzle, moved and turned by the fitting animation
const rSil=new THREE.Group(),pSil=new THREE.Group();rifleM.add(rSil);pistolM.add(pSil);
for(const[p,u,v,r,L]of[[rSil,.612,.028,.0185,.19],[pSil,.088,.0155,.0138,.125]]){p.userData.v=v;cz(r*.8,r,.012,M.blk2,u,v,p,0,20);cz(r,r,L,M.blk,u+.012,v,p,0,20);for(let i=0;i<4;i++)cz(r*1.045,r*1.045,.005,M.blk2,u+.03+i*.014,v,p,0,20);cz(r*1.03,r*1.03,.006,M.org,u+L-.012,v,p,0,20).userData.noInk=true;cz(r,r*.82,.01,M.blk2,u+L+.012,v,p,0,20);cz(r*.42,r*.42,.002,_bore,u+L+.0215,v,p,0,14).userData.noInk=true}
// ink outlines: back-face hulls grown slightly around each part
const inkMat=new THREE.MeshBasicMaterial({color:0x151225,side:THREE.BackSide}),inkF=inkMat.clone(); // inkF: outlines of the parts only the working clothes have
function ink(root,t){const list=[];root.traverse(o=>{if(o.isMesh&&!o.userData.noInk)list.push(o)});
  for(const o of list){o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox,sz=bb.getSize(new V3()),c=bb.getCenter(new V3()),ws=o.scale;
    const s=new V3(1+2*t/Math.max(sz.x*ws.x,1e-3),1+2*t/Math.max(sz.y*ws.y,1e-3),1+2*t/Math.max(sz.z*ws.z,1e-3));
    const h=new THREE.Mesh(o.geometry,o.userData.inkF?inkF:inkMat);h.userData.noInk=true;h.scale.copy(s);h.position.set(c.x*(1-s.x),c.y*(1-s.y),c.z*(1-s.z));o.add(h)}}
ink(rifleM,.0015);ink(pistolM,.0012);
// bake each independently moving part down to one mesh per material
{const roots=[rMag,rLeft,rSil,pMag,pLeft,pSlide,pSil,rifleM,pistolM];for(const r of roots){const list=[];(function walk(o){for(const c of o.children){if(roots.includes(c))continue;if(c.isMesh&&!c.material.transparent)list.push(c);walk(c)}})(r);mergeInto(r,list)}}

/* ---------- dropped magazines: instanced so hundreds can lie on the floor cheaply ---------- */
const pools=[];
function makeDropPool(g,cap){
  g.updateWorldMatrix(true,true);const inv=g.matrixWorld.clone().invert(),parts=[],bb=new THREE.Box3();
  g.traverse(o=>{if(o.isMesh&&o.material!==inkMat)parts.push(o)});
  const geos=parts.map(o=>{const gg=o.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));gg.computeBoundingBox();bb.union(gg.boundingBox);return[gg,o.material]});
  const c=bb.getCenter(new V3()),size=bb.getSize(new V3()),meshes=[];
  for(const[gg,mat]of geos){gg.translate(-c.x,-c.y,-c.z);gg.computeBoundingBox();
    const hb=gg.boundingBox,hs=hb.getSize(new V3()),hc=hb.getCenter(new V3()),t=.0018;
    const hg=gg.clone().translate(-hc.x,-hc.y,-hc.z).scale(1+2*t/Math.max(hs.x,1e-3),1+2*t/Math.max(hs.y,1e-3),1+2*t/Math.max(hs.z,1e-3)).translate(hc.x,hc.y,hc.z);
    for(const[geo,m]of[[gg,mat],[hg,inkMat]]){const im=new THREE.InstancedMesh(geo,m,cap);im.count=0;im.frustumCulled=false;scene.add(im);meshes.push(im)}}
  const pool={g,meshes,items:[],cap,center:c,half:size.x/2,next:0,r:.035,snd:'clack'};pools.push(pool);return pool}
const rPool=makeDropPool(rMag,150),pPool=makeDropPool(pMag,150);
const _m4=new THREE.Matrix4(),_p3=new V3(),_q4=new THREE.Quaternion(),_s3=new V3(),_one=new V3(1,1,1),_ax=new V3(),_dq=new THREE.Quaternion();
const VM_K=Math.tan(74*DEG/2)/Math.tan(66*DEG/2); // match the viewmodel camera's projection when handing the mag to the world
function dropMag(pool,axis){
  pool.g.updateWorldMatrix(true,false);
  const cp=pool.center.clone().applyMatrix4(pool.g.matrixWorld);cp.x*=VM_K;cp.y*=VM_K;   // camera space
  pool.g.matrixWorld.decompose(_p3,_q4,_s3);
  const camQ=new THREE.Quaternion().setFromRotationMatrix(cam.matrixWorld);
  const it=pool.items.length<pool.cap?(pool.items.push({}),pool.items[pool.items.length-1]):pool.items[(pool.next=(pool.next+1)%pool.cap)];
  const dir=axis.clone().applyQuaternion(_q4).applyQuaternion(camQ);
  Object.assign(it,{p:cp.applyMatrix4(cam.matrixWorld),q:camQ.clone().multiply(_q4),v:P.vel.clone().addScaledVector(dir,1.6),...dropZone(),
    w:new V3((Math.random()-.5)*9,(Math.random()-.5)*5,(Math.random()-.5)*9),rest:false,settle:0,rq:null,gy:0,bounces:0});
  for(const m of pool.meshes)m.count=pool.items.length}
// spent brass: same pool physics as the magazines, thrown out of the ejection port
function brass(len,r){const g=new THREE.Group(),br=sm(0xcf9238),dk=sm(0x9a5f2a);cz(r,r,len*.78,br,0,0,g,0,10);cz(r,r*.72,len*.1,br,len*.78,0,g,0,10);cz(r*.72,r*.72,len*.12,dk,len*.88,0,g,0,10);cz(r*1.08,r*1.08,len*.06,dk,-len*.05,0,g,0,10);const m=makeDropPool(g,140);m.r=r*1.2;m.snd='tink';return m}
const rBrass=brass(.045,.0052),pBrass=brass(.021,.0052);
function ejectBrass(w){const pool=w.brass,cp=w.model.localToWorld(w.port.clone());cp.x*=VM_K;cp.y*=VM_K;const camQ=new THREE.Quaternion().setFromRotationMatrix(cam.matrixWorld);
  const it=pool.items.length<pool.cap?(pool.items.push({}),pool.items[pool.items.length-1]):pool.items[(pool.next=(pool.next+1)%pool.cap)];
  Object.assign(it,{p:cp.applyMatrix4(cam.matrixWorld),q:camQ.clone(),v:P.vel.clone().add(new V3(rnd(1.5,2.3),rnd(1.2,2),rnd(.1,.7)).applyQuaternion(camQ)),...dropZone(),w:new V3(rnd(-18,18),rnd(-25,25),rnd(-18,18)),rest:false,settle:0,rq:null,gy:0,bounces:0});
  for(const m of pool.meshes)m.count=pool.items.length}
function muzzleSmoke(w){const p=w.flash.getWorldPosition(new V3());emit(gunFx,T.puff,p,new V3(rnd(-.03,.03),rnd(.08,.16),-.25),{s0:.03,s1:rnd(.1,.16),life:rnd(.28,.42),drag:3,c:0xe4e6f4,a:.38*(1-ads*.6),spin:rnd(-2,2)})}
const dropZone=()=>A.mode==='mission'&&A.on?{x0:-1e4,x1:1e4,zmax:1e4}:A.on?{x0:AX-13.94,x1:AX+13.94,zmax:13.94}:{x0:-XW+.06,x1:XW-.06,zmax:P.pos.z>ZF?ZC-.06:ZF-.06};
function groundAt(x,z,y){let g=A.on&&A.mode==='mission'?-9:0;for(const b of colliders)if(x>b.min.x&&x<b.max.x&&z>b.min.z&&z<b.max.z&&b.max.y<=y&&b.max.y>g)g=b.max.y;return g}
function updateDrops(dt){for(const pool of pools){let dirty=false;
  pool.items.forEach((it,i)=>{if(it.rest&&it.settle>=1)return;dirty=true;
    if(!it.rest){it.v.y-=GRAV*dt;it.p.addScaledVector(it.v,dt);
      it.p.x=Math.max(it.x0,Math.min(it.x1,it.p.x));it.p.z=Math.min(it.zmax,it.p.z);
      const wl=it.w.length();if(wl>1e-4){_dq.setFromAxisAngle(_ax.copy(it.w).divideScalar(wl),wl*dt);it.q.premultiply(_dq)}
      it.gy=groundAt(it.p.x,it.p.z,it.p.y+.15);
      if(it.p.y-pool.r<it.gy&&it.v.y<0){it.p.y=it.gy+pool.r;
        if(-it.v.y>1.1&&it.bounces<3){it.bounces++;sfx[pool.snd](cam.position.distanceTo(it.p),-it.v.y);it.v.y*=-.3;it.v.x*=.5;it.v.z*=.5;it.w.multiplyScalar(.4)}
        else{it.rest=true;_ax.set(1,0,0).applyQuaternion(it.q);it.rq=new THREE.Quaternion().setFromUnitVectors(_ax.clone(),new V3(0,Math.sign(_ax.y)||1,0)).multiply(it.q);if(it.bounces===0)sfx[pool.snd](cam.position.distanceTo(it.p),1)}}}
    if(it.rest){it.settle=Math.min(1,it.settle+dt*7);it.q.slerp(it.rq,it.settle);it.p.y+=(it.gy+pool.half-it.p.y)*it.settle;it.v.set(0,0,0)}
    _m4.compose(it.p,it.q,_one);for(const m of pool.meshes)m.setMatrixAt(i,_m4)});
  if(dirty)for(const m of pool.meshes)m.instanceMatrix.needsUpdate=true}}

/* ---------- reload choreography: keyframed tracks for gun, support hand and magazine ---------- */
// gun: [rotX,rotY,rotZ,posX,posY,posZ] added to the viewmodel · left: [x,y,z,rotX] for the support hand · mag: [distance along the magwell, visible]
const ease=t=>t*t*(3-2*t);
function track(keys,t){if(t<=keys[0][0])return keys[0][1];for(let i=1;i<keys.length;i++)if(t<=keys[i][0]){const a=keys[i-1],b=keys[i],f=ease((t-a[0])/Math.max(1e-6,b[0]-a[0]));return a[1].map((v,j)=>v+(b[1][j]-v)*f)}return keys[keys.length-1][1]}
const Z6=[0,0,0,0,0,0],Z4=[0,0,0,0];
const RG=[.1,.05,-.42,-.01,.035,0],RGs=[.13,.05,-.42,-.01,.05,0],L0=Z4;
const RIFLE_RL={
 empty:{dur:2.5,ev:{out:.12,in:.72,bolt:.85},
  gun:[[0,Z6],[.1,RG],[.7,RG],[.72,RGs],[.76,RG],[.82,RG],[.86,[.12,.06,-.3,-.01,.03,0]],[.9,RG],[.96,[.03,.01,-.1,0,.01,0]],[1,Z6]],
  left:[[0,L0],[.1,L0],[.26,[-.05,-.32,.12,.3]],[.42,[-.05,-.34,.2,.3]],[.62,[-.02,-.17,.27,.1]],[.69,[-.01,-.115,.265,0]],[.72,[-.01,-.1,.265,0]],[.77,[-.01,-.13,.25,0]],[.84,[.035,-.035,.31,0]],[.87,[.04,-.03,.3,0]],[1,L0]],
  mag:[[0,[0,1]],[.12,[0,1]],[.121,[0,0]],[.45,[.36,0]],[.451,[.36,1]],[.62,[.13,1]],[.69,[.045,1]],[.72,[0,1]],[1,[0,1]]]},
 tac:{dur:2.1,ev:{out:.12,in:.72},
  gun:[[0,Z6],[.1,RG],[.7,RG],[.72,RGs],[.76,RG],[.85,[.03,.01,-.1,0,.01,0]],[1,Z6]],
  left:[[0,L0],[.1,L0],[.26,[-.05,-.32,.12,.3]],[.42,[-.05,-.34,.2,.3]],[.62,[-.02,-.17,.27,.1]],[.69,[-.01,-.115,.265,0]],[.72,[-.01,-.1,.265,0]],[.78,[-.01,-.13,.25,0]],[1,L0]],
  mag:[[0,[0,1]],[.12,[0,1]],[.121,[0,0]],[.45,[.36,0]],[.451,[.36,1]],[.62,[.13,1]],[.69,[.045,1]],[.72,[0,1]],[1,[0,1]]]}};
const PG=[.2,-.12,.28,-.01,.04,0],PGs=[.23,-.12,.28,-.01,.052,0];
const PISTOL_RL={
 empty:{dur:2.0,ev:{out:.1,in:.72,bolt:.82},
  gun:[[0,Z6],[.1,PG],[.7,PG],[.72,PGs],[.76,PG],[.84,PG],[.92,[.06,-.04,.08,0,.012,0]],[1,Z6]],
  left:[[0,L0],[.1,L0],[.25,[-.06,-.3,.06,.3]],[.42,[-.06,-.32,.07,.3]],[.6,[-.02,-.16,.035,.1]],[.69,[0,-.11,.02,0]],[.72,[0,-.1,.02,0]],[.79,[0,-.05,0,0]],[.83,[0,-.03,0,0]],[1,L0]],
  mag:[[0,[0,1]],[.1,[0,1]],[.101,[0,0]],[.45,[.3,0]],[.451,[.3,1]],[.6,[.14,1]],[.69,[.04,1]],[.72,[0,1]],[1,[0,1]]]},
 tac:{dur:1.7,ev:{out:.1,in:.72},
  gun:[[0,Z6],[.1,PG],[.7,PG],[.72,PGs],[.76,PG],[.86,[.06,-.04,.08,0,.012,0]],[1,Z6]],
  left:[[0,L0],[.1,L0],[.25,[-.06,-.3,.06,.3]],[.42,[-.06,-.32,.07,.3]],[.6,[-.02,-.16,.035,.1]],[.69,[0,-.11,.02,0]],[.72,[0,-.1,.02,0]],[1,L0]],
  mag:[[0,[0,1]],[.1,[0,1]],[.101,[0,0]],[.45,[.3,0]],[.451,[.3,1]],[.6,[.14,1]],[.69,[.04,1]],[.72,[0,1]],[1,[0,1]]]}};
// silencer: one track for fitting it; taking it off plays the same track backwards. F is the hand's place at the muzzle
const SIL_T=1.45,silTrack=(gun,F,grab)=>({F,ev:{bolt:9},mag:[[0,[0,1]]],gun:[[0,Z6],[.2,gun],[.8,gun],[1,Z6]],left:[[0,L0],[.1,L0],[.32,grab],[.38,grab],[.53,[F[0],F[1],F[2]-.07,0]],[.6,F],[.82,F],[1,L0]]});
const RIFLE_SL=silTrack([.06,.42,.1,-.05,.015,.09],[.01,0,-.36,0],[-.05,-.34,.12,.3]),PISTOL_SL=silTrack([.12,.35,.1,-.02,.03,.02],[.012,.05,-.2,0],[-.06,-.3,.06,.3]);
function rlEvents(w,ph){const plan=w.RL[w.rlEmpty?'empty':'tac'];
  for(const k in plan.ev)if(ph>=plan.ev[k]&&!w.rlEv[k]){w.rlEv[k]=1;
    if(k==='out'){sfx.magOut();dropMag(w.pool,w.magAxis)}
    if(k==='in')sfx.magIn();
    if(k==='bolt')sfx.bolt(w===WEP.pistol)}}
const vmRoot=new THREE.Group();vmRoot.scale.setScalar(.85);vmScene.add(vmRoot);vmRoot.add(rifleM,pistolM);

/* ---------- weapons ---------- */
const rifPat=[...Array(30)].map((_,i)=>{const up=i<10?i*.58:5.2+Math.sin(i*.55)*.35;let s;if(i<6)s=Math.sin(i*1.7)*.12;else if(i<15)s=-(i-5)*.3;else if(i<23)s=-2.7+(i-14)*.55;else s=1.7-(i-22)*.4;return[s*DEG,up*DEG]});
const pisPat=[...Array(13)].map((_,i)=>[Math.sin(i*2.3)*.35*DEG,Math.min(i*1.2,5)*DEG]);
const WEP={
 rifle:{name:'Rifle',mag:30,res:90,rate:.1,auto:true,reload:2.4,draw:.55,speed:5.7,base:.0008,move:.06,air:.15,rs:.0014,recover:22,pat:rifPat,model:rifleM,flash:rifleFlash,pos:new V3(.2,-.205,-.4),rot:[.05,.07,.02],ads:new V3(0,-SIGHT_V*.85,-.13),adsFov:50,magM:rMag,left:rLeft,pool:rPool,RL:RIFLE_RL,SL:RIFLE_SL,silM:rSil,magAxis:new V3(0,-1,-.12).normalize(),brass:rBrass,port:new V3(.034,.03,-.05),kick:.045,snd:'rifle'},
 pistol:{name:'Pistol',mag:12,res:36,rate:.15,auto:false,reload:2.1,draw:.4,speed:6.1,base:.0016,move:.032,air:.09,rs:.0035,recover:14,pat:pisPat,model:pistolM,flash:pistolFlash,pos:new V3(.1,-.115,-.4),rot:[.0,.1,.0],ads:new V3(0,-.0372*.85,-.3),adsFov:62,magM:pMag,left:pLeft,pool:pPool,RL:PISTOL_RL,SL:PISTOL_SL,silM:pSil,magAxis:new V3(0,-.98,.205).normalize(),slide:pSlide,brass:pBrass,port:new V3(.018,.03,-.01),kick:.06,snd:'pistol'}};
for(const w of Object.values(WEP)){w.ammo=w.mag;w.reserve=w.res;w.recoil=0;w.cool=0;w.rl=0;w.last=-9;w.sil=false;w.silT=0}
let cur=WEP.rifle,prev=WEP.pistol,drawT=0,ads=0,adsWant=false,slideKick=0;
const HIP_FOV=74;
const canAds=()=>!!cur.ads&&!(throwT>0)&&!(cur.rl>0)&&!(cur.silT>0)&&!(drawT>0)&&!(cur.cyc>.2&&cur.cyc<BOLT_T-.14&&!cur.shells);
function switchTo(w){if(w===cur||throwT>0)return;if(!hasGun(w)){if(!handsFree()&&!w.only)pop('No '+w.name.toLowerCase()+' yet');return}if(S.adsToggle)adsWant=false;cur.rl=0;cur.silT=0;cur.cyc=0;prev=cur;cur=w;drawT=w.draw;sfx.draw();hudAmmo()}
function startReload(){if(cur.rl>0||cur.ammo>=cur.mag||cur.reserve<=0||throwT>0||drawT>0||cur.silT>0||cur.cyc>0)return;cur.rlEmpty=cur.ammo===0;cur.rlEv={};cur.reload=cur.RL[cur.rlEmpty?'empty':'tac'].dur;cur.rl=cur.reload;cur.rlFrom=cur.ammo;if(S.adsToggle)adsWant=false;hudAmmo()}


// screw the silencer on, or back off again; swapping guns half way leaves it as it was
function toggleSil(){if(!cur.SL||!canSil()){if(!handsFree())pop(cur.SL?'No silencer with you':'No silencer for this gun');return}if(throwT>0||cur.rl>0||cur.silT>0||drawT>0)return;cur.silT=SIL_T;cur.silEv={};if(S.adsToggle)adsWant=false;sfx.draw()}
function stepSil(w,dt){if(!(w.silT>0))return;w.silT-=dt;const q=1-w.silT/SIL_T,p=w.sil?1-q:q;for(const[k,t]of[['a',.6],['b',.71],['c',.8]])if((w.sil?p<=t:p>=t)&&!w.silEv[k]){w.silEv[k]=1;sfx.twist()}if(w.silT<=0){w.silT=0;w.sil=!w.sil;hudAmmo()}}
