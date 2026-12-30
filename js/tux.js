// Firing Line: evening dress. You in a tuxedo (for mirrors), your bare hands doing small things, and casino security.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
const SU={night:sm(0x1d1f33),night2:sm(0x15172a),satin:sm(0x32344e),white:sm(0xf3efe8),cream:sm(0xe9ddc4),cream2:sm(0xcdbf9f),tie:sm(0x8c2438),black:sm(0x14131f),black2:sm(0x22222f),wine:sm(0x6a1f34),wine2:sm(0x521626),gold:sm(0xe8b04a),shoe:sm(0x0f0e18),
  skin:skinM(0xcf9672),skin2:skinM(0x8a5a40),skin3:skinM(0xe0b090),hair:sm(0x2b1f28),hair2:sm(0x3f2a22),grey:sm(0x9aa0b4),gun:sm(0x2d3044),gun2:sm(0x4c526e),wood:sm(0x7a4a30),lens:sm(0x0c0c16),eye:sm(0x1c1826),wire:sm(0xd8dcea)};
// a flat shape seen from the front: points are (x, y), d is its thickness
function fr(pts,d,m,x,y,z,g,rx=0,b=.002){const q=new THREE.Mesh(new THREE.ExtrudeGeometry(shp(pts),{depth:d,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:1,curveSegments:6}).translate(0,0,-d),m);q.position.set(x,y,z);q.rotation.x=rx;g.add(q);return q}
// o: jacket, jacket2 (sleeves), lapel, tie (colour) or bow, vest (no jacket: waistcoat over shirt sleeves), k width of the body
function suitTorso(o){return bakePart(g=>{const k=o.k||1,j=o.jacket,ls=(p,m,z=.74)=>{const q=new THREE.Mesh(new THREE.LatheGeometry(p.map(([r,y])=>new THREE.Vector2(r*k,y)),20),m);q.scale.z=z;g.add(q)};ell(.146*k,.1,.108*k,o.pants||SU.black,0,-.01,0,g);
  // the jacket in one piece, from the hem over the waist to the collar
  ls(o.vest?[[.15,-.03],[.152,.02],[.146,.1],[.158,.22],[.166,.32],[.15,.4],[.1,.45],[.05,.47]]:[[.176,-.1],[.172,-.02],[.152,.09],[.162,.2],[.174,.31],[.162,.4],[.11,.452],[.05,.475]],j);for(const s of[-1,1])ell(.072*k,.062*k,.07*k,o.jacket2||j,s*.168*k,.408,0,g);
  const f=y=>-(y<.31?.152+(y-.09)*.1:.174-(y-.31)*.16)*k*.74,z0=f(.24)-.004,tilt=.03;
  fr([[-.008,0],[.008,0],[.056*k,.2],[-.056*k,.2]],.02,SU.white,0,.24,z0+.012,g,tilt);
  for(const s of[-1,1]){fr([[0,-.01],[s*.05*k,.1],[s*.078*k,.098],[s*.066*k,.15],[s*.046*k,.205],[s*.034*k,.2]],.02,o.lapel||SU.satin,s*.003,.24,z0+.007,g,tilt)}
  if(!o.vest)for(const s of(o.k?[-1,1]:[0]))ell(.0085,.0085,.006,o.lapel||SU.satin,s*.03+.004,.2,f(.2)-.003,g);
  if(o.bow){for(const s of[-1,1])fr([[0,.007],[s*.043,.025],[s*.043,-.023],[0,-.007]],.014,o.bow,0,.436,z0-.004,g);bm(.016,.02,.02,o.bow,0,.436,z0-.012,g)}else{fr([[-.012,0],[.012,0],[.019,-.14],[0,-.165],[-.019,-.14]],.007,o.tie||SU.black,0,.428,z0-.006,g,tilt);bm(.027,.024,.018,o.tie||SU.black,0,.43,z0-.01,g)}
  if(o.square)fr([[0,0],[.036,.004],[.032,.024],[.02,.014],[.011,.028],[.002,.02]],.012,SU.white,-.118*k,.325,f(.33)+.022,g);
  if(o.vest){for(const y of[.09,.14,.19])ell(.0075,.0075,.006,SU.gold,.004,y,f(y)-.002,g);for(const s of[-1,1])seg(P3(s*.115*k,.42,.05),P3(s*.13*k,.2,.03),.012,.012,SU.black2,g);bm(.05,.13,.07,SU.black2,-.17*k,.25,.0,g)}
  for(const s of[-1,1])seg(P3(s*.04,.452,-.06),P3(s*.048,.474,.03),.017,.017,SU.white,g);seg(P3(0,.42,0),P3(0,.51,0),.05*k,.048*k,o.skin,g)})}
function suitHead(o){return bakePart(g=>{const k=o.hk||1;ell(.092*k,.118*k,.105*k,o.skin,0,.1,-.005,g);ell(.012,.016,.019,o.skin,0,.075,-.112*k,g);ell(.04*k,.028,.035,o.skin,0,.02,-.062*k,g);for(const s of[-1,1])ell(.014,.026,.018,o.skin,s*.094*k,.092,.004,g);
  if(o.hair){ell(.102*k,.094*k,.106*k,o.hair,0,.148,.02,g);ell(.09*k,.07,.05,o.hair,0,.09,.075*k,g);if(o.part){ext([[-.03,.17],[.095,.15],[.108,.185],[.02,.228],[-.06,.21]],.15,o.hair,g,.018);for(const s of[-1,1])bm(.014,.06,.03,o.hair,s*.094,.115,-.03,g)}}
  for(const s of[-1,1])bm(.036,.008,.012,o.hair||SU.eye,s*.037,.137,-.1*k,g,0,0,s*-.14);bm(.03,.006,.008,SU.eye,0,.04,-.098*k,g);
  if(o.shades){for(const s of[-1,1])fr([[-.028,.013],[.028,.015],[.024,-.016],[-.018,-.016]],.012,SU.lens,s*.036,.106,-.103*k,g);bm(.02,.006,.008,SU.lens,0,.114,-.112*k,g);for(const s of[-1,1])bm(.006,.008,.1,SU.lens,s*.094*k,.114,-.05,g)}else for(const s of[-1,1]){ell(.0135,.0165,.008,SU.white,s*.036,.102,-.1*k,g);ell(.008,.0125,.006,SU.eye,s*.035,.102,-.107*k,g)}
  if(o.beard){ell(.07,.045,.05,o.beard,0,.028,-.058*k,g);bm(.05,.012,.012,o.beard,0,.058,-.105*k,g)}
  // the earpiece and its curly wire
  if(o.ear){ell(.011,.013,.011,SU.wire,.1*k,.088,-.008,g);for(let i=0;i<6;i++)seg(P3(.1*k+Math.sin(i*2.6)*.007,.075-i*.02,-.004-i*.007),P3(.1*k+Math.sin(i*2.6+2.6)*.007,.055-i*.02,-.011-i*.007),.004,.004,SU.wire,g)}},.0065)}
// sleeves, a line of white cuff, hands, and what they hold
const suitArm=(g,o,s,sh,el,ha)=>{const a=P3(...sh),b=P3(...el),c=P3(...ha),k=o.k||1;seg(a,b,.06*k,.049*k,o.jacket2||o.jacket,g);seg(b,b.clone().lerp(c,.84),.047*k,.038*k,o.jacket2||o.jacket,g);const q=b.clone().lerp(c,.87),r=b.clone().lerp(c,.94);seg(q,r,.036*k,.034*k,SU.white,g);ell(.036*k,.04*k,.045*k,o.skin,c.x,c.y,c.z,g)};
const SUIT_GUNS={
 pistol:(g,o)=>{suitArm(g,o,1,[.18,0,0],[.225,-.17,.18],[.052,-.085,.44]);suitArm(g,o,-1,[-.18,0,0],[-.19,-.18,.22],[.024,-.092,.445]);const q=new THREE.Group();q.position.x=.045;g.add(q);ext([[.42,-.02],[.63,-.02],[.63,.022],[.42,.022]],.03,SU.gun,q,.004);ext([[.425,-.018],[.47,-.018],[.455,-.12],[.41,-.115]],.028,SU.gun2,q,.004);ext([[.47,-.02],[.53,-.02],[.525,-.05],[.47,-.05]],.01,SU.gun2,q,.002);cz(.007,.007,.02,SU.gun2,.63,.006,q,0,10)},
 smg:(g,o)=>{suitArm(g,o,1,[.18,0,0],[.245,-.21,.07],[.055,-.095,.24]);suitArm(g,o,-1,[-.18,0,0],[-.215,-.18,.17],[.01,-.075,.42]);const q=new THREE.Group();q.position.x=.045;g.add(q);ext([[-.02,-.03],[.34,-.03],[.34,.032],[-.02,.032]],.05,SU.gun,q,.006);cz(.012,.012,.13,SU.gun2,.34,.004,q,0,10);cz(.02,.02,.05,SU.gun,.41,.004,q,0,12);ext([[.2,-.02],[.245,-.02],[.27,-.22],[.225,-.225]],.032,SU.gun2,q,.003);ext([[.06,-.02],[.11,-.02],[.085,-.12],[.035,-.115]],.032,SU.gun,q,.004);cz(.008,.008,.17,SU.gun2,-.19,.012,q,0,6);bm(.02,.1,.02,SU.gun2,0,-.02,.19,q);ext([[.02,.03],[.16,.03],[.15,.055],[.03,.055]],.02,SU.gun2,q,.003)},
 pump:(g,o)=>{suitArm(g,o,1,[.21,0,0],[.27,-.21,.07],[.055,-.1,.24]);suitArm(g,o,-1,[-.21,0,0],[-.24,-.19,.17],[.012,-.075,.43]);const q=new THREE.Group();q.position.x=.045;g.add(q);ext([[-.02,-.035],[.27,-.035],[.27,.035],[-.02,.03]],.055,SU.gun,q,.008);cz(.02,.02,.5,SU.gun2,.25,.014,q,0,12);cz(.017,.017,.4,SU.gun,.25,-.024,q,0,10);ext([[.33,-.05],[.5,-.05],[.5,-.004],[.33,-.004]],.055,SU.wood,q,.01);ext([[-.02,.02],[-.2,-.01],[-.21,-.08],[-.02,-.03]],.046,SU.wood,q,.008)}};
const suitLegs=(o)=>{const c=o.pants||SU.black,k=o.k||1;return{thigh:bakePart(g=>{seg(P3(0,-.02,0),P3(0,-LEG+.03,0),.088*k,.066*k,c,g);if(o.stripe)for(const s of[-1,1])bm(.004,.38,.014,o.stripe,s*.078*k,-.21,0,g)}),shin:bakePart(g=>{seg(P3(0,0,0),P3(0,-LEG+.07,0),.064*k,.056*k,c,g);ext([[-.07,-LEG],[.15,-LEG],[.155,-LEG+.032],[.05,-LEG+.08],[-.065,-LEG+.08]],.085*k,SU.shoe,g,.012)})}};
const SUIT=o=>({torso:suitTorso(o),head:suitHead(o),arms:bakePart(g=>SUIT_GUNS[o.gun](g,o),.0072),...suitLegs(o)});
// three of them: dark suit and pistol, waistcoat and submachine gun, white dinner jacket and shotgun
FOE.suit={P:SUIT({jacket:SU.black2,tie:SU.tie,lapel:SU.black,skin:SU.skin3,hair:SU.hair2,part:1,shades:1,ear:1,gun:'pistol'}),hp:80,v:1.05,dmg:15,n:2,r:1,gap:.21,aim:.95,acc:1,size:1,push:.55,muz:.65,pitch:1.25};
FOE.vest={P:SUIT({jacket:SU.wine,jacket2:SU.white,lapel:SU.wine2,bow:SU.black,vest:1,skin:SU.skin2,hair:SU.hair,ear:1,gun:'smg'}),hp:75,v:1.25,dmg:8,n:4,r:3,gap:.08,aim:.85,acc:.85,size:.98,push:.9,muz:.48,pitch:1.45};
FOE.bouncer={P:SUIT({jacket:SU.cream,lapel:SU.cream2,bow:SU.black,k:1.24,hk:1.08,skin:SU.skin,beard:SU.hair,shades:1,ear:1,gun:'pump'}),hp:175,v:.74,dmg:20,n:1,r:0,gap:.7,aim:1.45,acc:1.15,near:9,size:1.1,push:.8,muz:.78,pitch:.62,pellets:4};

/* ---------- you, as the mirror sees you ---------- */
let TUX_P=null;
function tuxMan(L){const o={jacket:SU.night,jacket2:SU.night,lapel:SU.satin,bow:SU.black,square:1,skin:SU.skin,hair:SU.hair,part:1,pants:SU.night2,stripe:SU.satin};
  if(!TUX_P)TUX_P={torso:suitTorso(o),head:suitHead(o),arms:bakePart(g=>{for(const s of[-1,1])suitArm(g,o,s,[s*.18,0,0],[s*.225,-.215,.03],[s*.205,-.37,.17])},.0065),armed:bakePart(g=>SUIT_GUNS.pistol(g,o),.0065),...suitLegs(o)};
  const c=mkFoe(L.ox,0,0,arenaZone,'raider',TUX_P);c.gun=new THREE.Group();c.gun.add(new THREE.Mesh(TUX_P.armed[0],c.mat),new THREE.Mesh(TUX_P.armed[1],inkMat));c.gun.position.y=.46;c.up.add(c.gun);c.gun.visible=false;c.root.visible=false;return c}
// reflected in an upright mirror standing at x = mx: the same place on the far side, turned the other way
function mirrorYou(c,mx,armed){const v=Math.hypot(P.vel.x,P.vel.z);c.pos.set(2*mx-P.pos.x,P.pos.y,P.pos.z);c.yaw=c.ty=-P.yaw;c.spd=v;c.ph=P.bob*1.7;c.c=Math.max(0,Math.min(1.1,(1.8-P.h)/.45));c.pit=armed?P.pitch:0;c.ready=armed?0:0;poseFoe(c,0);c.head.rotation.x+=P.pitch*.6;c.arms.visible=!armed;c.gun.visible=armed;if(armed){c.gun.rotation.x=c.arms.rotation.x}else c.arms.rotation.x+=Math.sin(c.ph)*.35*Math.min(1,v/3)}

/* ---------- first person: bare hands ---------- */
// one hand in its own space: wrist at the origin, fingers towards -z, palm down. curl: 0 straight to 1 closed, for each finger; th: thumb points
function hand(g,s,curl,th,watch){ext([[-.012,-.02],[.03,-.024],[.088,-.017],[.092,.008],[.05,.018],[-.012,.019]],.074,M.glove,g,.009);
  for(let i=0;i<4;i++){const x=s*(-.029+i*.0195),c=curl[i],r=[.0092,.0096,.0092,.008][i],l=[.041,.045,.042,.033][i];let a=.1,u=.082,v=-.004;const pts=[P3(x*.9,.002,.055),P3(x,v,u)];for(const[k,f]of[[1.25,1],[1.65,.72],[1.0,.58]]){a+=k*c;u+=Math.cos(a)*l*f;v-=Math.sin(a)*l*f;pts.push(P3(x*(1+.12*(1-c)),v,u))}finger(pts.slice(1),r,g);seg(pts[0],pts[1],r*1.15,r*1.02,M.glove,g).userData.noInk=true}
  finger(th.map(p=>P3(-s*p[0],p[1],p[2])),.0105,g);forearm(P3(0,0,-.012),new V3(0,-.02,1),.3,g,watch,.35)}
const HV={};
function handsVM(){if(HV.cuffs)return HV;const mk=f=>{const g=new THREE.Group();f(g);ink(g,.0016);toonify(g,false);g.visible=false;vmScene.add(g);return g};
  // straightening the cuffs: the left arm across the body, the right hand at its sleeve
  HV.l=new THREE.Group();HV.r=new THREE.Group();hand(HV.l,-1,[.55,.6,.65,.7],[[.03,-.008,.03],[.05,-.016,.06],[.044,-.03,.088]],true);hand(HV.r,1,[.62,.7,.8,.85],[[.03,-.01,.028],[.046,-.03,.056],[.03,-.052,.074]]);HV.cuffs=mk(g=>g.add(HV.l,HV.r));
  // a glass of something cold: the bowl between the fingers and the thumb
  HV.arm=new THREE.Group();hand(HV.arm,1,[.86,.9,.94,.98],[[.034,-.012,.03],[.04,-.034,.05],[.031,-.049,.074]]);
  HV.glass=mk(g=>{g.add(HV.arm);HV.arm.rotation.set(.1,.62,-1.36);HV.arm.position.copy(new V3(0,-.031,-.09).applyEuler(HV.arm.rotation).negate());HV.arm.position.y-=.052;const lathe=(pts,m)=>{const q=new THREE.Mesh(new THREE.LatheGeometry(pts.map(([a,b])=>new THREE.Vector2(a,b)),20),m);q.userData.noInk=true;g.add(q);return q};
    HV.wine=lathe([[.0005,-.012],[.011,-.002],[.0185,.03],[.021,.072],[.0005,.072]],new THREE.MeshBasicMaterial({color:0xb98630,transparent:true,opacity:.8,depthWrite:false}));const gm=new THREE.MeshBasicMaterial({color:0x9fb4d4,transparent:true,opacity:.16,depthWrite:false,side:THREE.DoubleSide}),gl=new THREE.MeshBasicMaterial({color:0xaebcd6,transparent:true,opacity:.6,depthWrite:false});
    lathe([[.0025,-.02],[.0125,-.007],[.0205,.03],[.0235,.075],[.0218,.118]],gm);lathe([[.0211,.117],[.0227,.117],[.0227,.1192],[.0211,.1192]],gl);lathe([[.0026,-.15],[.0026,-.02]],gl);lathe([[.0005,-.156],[.027,-.155],[.027,-.153],[.003,-.148]],gl);const h=new THREE.Mesh(new THREE.PlaneGeometry(.0035,.085),gl);h.position.set(-.012,.06,.0195);h.userData.noInk=true;g.add(h)});
  return HV}
// k 0..1 through the cuff straightening, or null
function poseHands(o,dt){const H=handsVM(),s=Math.hypot(P.vel.x,P.vel.z)/3.4,bx=Math.sin(P.bob)*.012*s+vmS.x*.2,by=-Math.abs(Math.cos(P.bob))*.012*s;
  H.cuffs.visible=o.cuffs!=null;if(H.cuffs.visible){const k=o.cuffs,up=sstep(0,.16,k)*(1-sstep(.84,1,k)),one=sstep(.5,.6,k),tug=(Math.sin(sstep(.2,.34,k)*Math.PI)+.7*Math.sin(sstep(.34,.46,k)*Math.PI))*(1-one)+one*Math.sin(sstep(.64,.8,k)*Math.PI),y=-.34*(1-up);H.cuffs.position.set(bx,by+y,0);
    // first the left sleeve, then the right
    const L1=[-.045,-.1,-.41,.3,-.8,-.5],L2=[-.03,-.15,-.335,.32,-1.12,-.75],R1=[.03,-.15,-.335,.32,1.12,.75],R2=[.045,-.1,-.41,.3,.8,.5],mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),l=mix(L1,L2,one),r=mix(R1,R2,one);
    H.l.position.set(l[0]+tug*.012*(1-one)-tug*.0*one,l[1],l[2]);H.l.rotation.set(l[3],l[4],l[5],'YXZ');H.r.position.set(r[0]-tug*.014*(1-one)-tug*.012*one,r[1]-.006*Math.sin(k*40)*0,r[2]);H.r.rotation.set(r[3],r[4],r[5],'YXZ')}
  const gk=H.gk=(H.gk||0)+((o.glass?1:0)-(H.gk||0))*Math.min(1,dt*7);H.glass.visible=gk>.02;if(H.glass.visible){const q=o.sip||0,t=Math.sin(Math.PI*Math.min(1,q));H.glass.position.set(.17+bx-.12*t,-.125+by-(1-gk)*.3+.045*t,-.4+.09*t);H.glass.rotation.set(.05+.62*t,0,.05-.05*t+Math.sin(P.bob)*.02*s);const f=Math.max(.02,o.fill??1);H.wine.scale.set(.6+.4*f,f,.6+.4*f);H.wine.position.y=-.012*(1-f)}}
function hideHands(){if(HV.cuffs){HV.cuffs.visible=HV.glass.visible=false;HV.gk=0}}
