// Firing Line: enemy types. Each has its own body and gun, and numbers that change how it fights.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
const skinM=c=>{const m=sm(c);m.userData.ss=1;return m},G2={skin:skinM(0xc98f6c),skin2:skinM(0xa06a4c),steel:sm(0x565d7c),dark:sm(0x232436),plate:sm(0x6b7596),plate2:sm(0x474f6c),orange:sm(0xff7a2a),glow:sm(0xff5a3a),rain:sm(0xd9a62e),rain2:sm(0xb07f22),band:sm(0xf3efe8),red:sm(0xb5382f),jean:sm(0x3a4a78),jean2:sm(0x2e3a62),coat:sm(0x7f9160),coat2:sm(0x647448),lens:sm(0x5fe0ff),knit:sm(0x7a3a4a),wood:sm(0x8a5636)};
// arms holding a gun at the shoulder: upper and lower sleeve, glove; k thickens them
const holdArms=(g,c1,c2,gl,k,gun)=>{seg(P3(.185,0,0),P3(.245,-.21,.07),.062*k,.05*k,c1,g);seg(P3(.245,-.21,.07),P3(.06,-.1,.24),.048*k,.038*k,c2,g);seg(P3(.075,-.11,.225),P3(.045,-.075,.27),.043,.04,gl,g);
  seg(P3(-.185,0,0),P3(-.215,-.19,.17),.062*k,.05*k,c1,g);seg(P3(-.215,-.19,.17),P3(0,-.075,.43),.048*k,.036*k,c2,g);seg(P3(-.01,-.08,.42),P3(.03,-.055,.475),.04,.038,gl,g);const q=new THREE.Group();q.position.x=.045;g.add(q);gun(q)};
const legParts=(c1,c2,boot,k,extra)=>({thigh:bakePart(g=>{seg(P3(0,-.02,0),P3(0,-LEG+.03,0),.088*k,.064*k,c1,g);extra&&extra(g)}),
  shin:bakePart(g=>{seg(P3(0,0,0),P3(0,-LEG+.08,0),.063*k,.05*k,c2,g);seg(P3(0,-LEG+.2,0),P3(0,-LEG+.05,0),.06*k,.058*k,boot,g);ext([[-.075,-LEG],[.155,-LEG],[.16,-LEG+.045],[.06,-LEG+.095],[-.07,-LEG+.095]],.09*k,boot,g,.014)})});

// heavy: slab armour, closed helmet with a lit slit, pump shotgun
const FP_HEAVY={
 torso:bakePart(g=>{ell(.18,.12,.14,G2.plate2,0,0,0,g);seg(P3(0,.03,0),P3(0,.32,.01),.155,.18,G2.dark,g);
  for(const s of[-1,1]){ell(.125,.095,.13,G2.orange,s*.22,.435,0,g);bm(.13,.035,.19,G2.plate2,s*.235,.49,0,g,0,0,s*-.35)}
  ext([[-.16,.08],[.165,.08],[.2,.27],[.16,.46],[-.13,.48],[-.18,.3]],.38,G2.plate,g,.03);bm(.3,.16,.05,G2.plate2,0,.33,-.2,g,-.12);bm(.32,.07,.05,G2.orange,0,.19,-.19,g);
  for(const s of[-1,1])bm(.1,.13,.07,G2.plate2,s*.11,.08,-.17,g);ext([[-.1,.44],[.1,.44],[.12,.53],[-.12,.55]],.27,G2.plate2,g,.02);bm(.3,.34,.13,G2.plate2,0,.28,.2,g);for(const s of[-1,1])cz(.045,.045,.3,G2.steel,0,0,g,0,12).position.set(s*.08,.3,.29);
  bm(.42,.07,.32,G2.dark,0,.02,0,g);bm(.2,.18,.03,G2.plate,0,-.1,-.15,g,.12)}),
 head:bakePart(g=>{ell(.125,.14,.14,G2.plate,0,.11,0,g);ext([[.02,-.03],[.12,-.01],[.15,.06],[.145,.16],[.05,.2]],.19,G2.plate2,g,.02);bm(.16,.024,.02,G2.glow,0,.115,-.158,g);for(const s of[-1,1]){bm(.02,.12,.12,G2.plate2,s*.128,.09,0,g);bm(.02,.03,.02,G2.steel,s*.045,.03,-.15,g)}bm(.05,.03,.2,G2.orange,0,.245,.02,g);seg(P3(0,-.05,0),P3(0,.02,0),.1,.1,G2.dark,g)},.008),
 arms:bakePart(g=>{holdArms(g,G2.dark,G2.plate,G2.dark,1.3,q=>{ext([[-.02,-.035],[.3,-.035],[.3,.035],[-.02,.03]],.065,G2.dark,q,.008);cz(.024,.024,.42,G2.steel,.28,.012,q,0,12);cz(.018,.018,.36,G2.dark,.28,-.026,q,0,10);ext([[.33,-.055],[.5,-.055],[.5,-.005],[.33,-.005]],.062,G2.wood,q,.01);ext([[-.02,.02],[-.2,-.01],[-.21,-.08],[-.02,-.03]],.05,G2.wood,q,.008);bm(.012,.05,.02,G2.orange,0,.045,-.68,q)});for(const s of[-1,1])ell(.06,.05,.06,G2.plate2,s*.235,-.2,.0,g)},.0085),
 ...legParts(G2.dark,G2.plate2,G2.dark,1.2,g=>{bm(.13,.2,.05,G2.plate,0,-.2,-.085,g)})};
// runner: yellow oilskin, knit cap, red scarf over the face, short gun with a long magazine
const FP_RUNNER={
 torso:bakePart(g=>{{const cy=(r1,r2,h,y,m)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,16),m);q.position.y=y;q.scale.z=.86;g.add(q)};cy(.142,.196,.24,-.03,G2.rain);cy(.187,.194,.03,-.1,G2.band);cy(.158,.156,.035,.23,G2.band)}seg(P3(0,.06,0),P3(0,.32,.01),.135,.145,G2.rain,g);for(const s of[-1,1])ell(.072,.068,.075,G2.rain,s*.17,.415,0,g);ext([[-.1,.26],[.11,.26],[.11,.42],[-.09,.45]],.28,G2.rain,g,.03);
  bm(.025,.46,.02,G2.rain2,0,.12,-.148,g,-.03);ell(.12,.07,.09,G2.rain2,0,.45,.1,g);bm(.09,.1,.05,G2.dark,-.12,.02,-.14,g);seg(P3(-.13,.42,-.11),P3(.12,.08,-.15),.014,.014,G2.dark,g);seg(P3(0,.42,0),P3(0,.52,0),.052,.05,G2.skin2,g)}),
 head:bakePart(g=>{ell(.09,.118,.104,G2.skin,0,.1,0,g);ext([[.02,-.03],[.09,-.01],[.115,.055],[.1,.085],[.02,.075]],.13,G2.red,g,.014);seg(P3(0,-.01,0),P3(0,.03,0),.088,.095,G2.red,g);ell(.03,.05,.02,G2.red,.03,-.03,.11,g);ell(.103,.09,.114,G2.knit,0,.165,.008,g);seg(P3(0,.14,0),P3(0,.175,0),.108,.108,G2.jean2,g);ell(.03,.03,.03,G2.band,0,.262,.01,g);for(const s of[-1,1]){ell(.016,.018,.008,G2.band,s*.035,.112,-.102,g);ell(.008,.012,.006,G2.dark,s*.034,.112,-.109,g);bm(.034,.008,.01,G2.dark,s*.036,.136,-.103,g,0,0,s*-.25)}},.007),
 arms:bakePart(g=>{holdArms(g,G2.rain,G2.rain2,G2.skin,1,q=>{ext([[-.02,-.028],[.24,-.028],[.24,.03],[-.02,.03]],.05,G2.dark,q,.006);cz(.012,.012,.12,G2.steel,.24,.004,q,0,10);cz(.02,.02,.1,G2.dark,.3,.004,q,0,12);ext([[.12,-.02],[.165,-.02],[.19,-.23],[.145,-.235]],.03,G2.steel,q,.003);ext([[.24,-.02],[.28,-.02],[.27,-.1],[.24,-.1]],.03,G2.dark,q,.004);ext([[0,-.02],[.045,-.02],[.02,-.11],[-.03,-.105]],.032,G2.dark,q,.004);cz(.007,.007,.17,G2.steel,-.18,.012,q,0,6);bm(.02,.1,.02,G2.steel,0,-.02,.18,q)});seg(P3(-.205,-.12,.1),P3(-.212,-.15,.13),.06,.058,G2.band,g)},.007),
 ...legParts(G2.jean,G2.jean2,G2.rain2,.92)};
// bulwark: bone-white slabs from head to shin, a drum-fed gun, and the glowing cooling pack on its back that is the way in
G2.bone=sm(0xd9d4cc);G2.bone2=sm(0xa8a4ae);G2.cell=sm(0xff5a2a);
const FP_BULK={
 torso:bakePart(g=>{ell(.22,.13,.17,G2.dark,0,0,0,g);seg(P3(0,.03,0),P3(0,.32,.01),.18,.2,G2.dark,g);
  for(const s of[-1,1]){ell(.16,.12,.17,G2.bone,s*.26,.43,0,g);bm(.17,.04,.26,G2.bone2,s*.29,.5,0,g,0,0,s*-.3);bm(.05,.16,.2,G2.bone,s*.375,.33,0,g,0,0,s*.12);bm(.13,.16,.07,G2.bone2,s*.12,.05,-.19,g,.06)}
  ext([[-.18,.06],[.2,.06],[.25,.25],[.2,.47],[-.13,.5],[-.2,.3]],.46,G2.bone,g,.035);bm(.34,.13,.05,G2.bone2,0,.36,-.245,g,-.14);bm(.24,.05,.05,G2.red,0,.24,-.255,g);for(let i=0;i<3;i++)bm(.05,.012,.03,G2.dark,-.09+i*.09,.36,-.272,g);
  ext([[-.12,.46],[.14,.46],[.16,.6],[-.13,.62]],.36,G2.bone,g,.025);bm(.44,.44,.13,G2.dark,0,.28,.23,g);for(const s of[-1,1]){cz(.066,.066,.34,G2.cell,0,0,g,0,14).position.set(s*.1,.28,.32);for(const y of[.14,.28,.42])bm(.17,.03,.17,G2.steel,s*.1,y,.32,g)}bm(.06,.4,.06,G2.steel,0,.28,.36,g);for(const s of[-1,1])seg(P3(s*.1,.47,.3),P3(s*.16,.53,.1),.02,.02,G2.red,g);
  bm(.5,.09,.38,G2.dark,0,.02,0,g);bm(.24,.24,.04,G2.bone,0,-.12,-.18,g,.12);for(const s of[-1,1])bm(.04,.22,.22,G2.bone2,s*.24,-.09,0,g,0,0,s*.14)}),
 head:bakePart(g=>{ell(.14,.15,.155,G2.bone,0,.1,0,g);ext([[.02,-.05],[.15,-.02],[.185,.05],[.17,.17],[.05,.23]],.22,G2.bone2,g,.02);bm(.19,.02,.02,G2.glow,0,.115,-.19,g);bm(.03,.1,.02,G2.dark,0,.02,-.19,g);for(const s of[-1,1])cz(.036,.036,.05,G2.dark,0,0,g,0,12).position.set(s*.075,.01,-.17);for(const s of[-1,1])bm(.03,.17,.16,G2.bone,s*.15,.09,0,g);bm(.05,.035,.24,G2.red,0,.25,.02,g);seg(P3(0,-.06,0),P3(0,.03,0),.13,.13,G2.dark,g)},.008),
 arms:bakePart(g=>{holdArms(g,G2.dark,G2.bone2,G2.dark,1.55,q=>{ext([[-.04,-.05],[.36,-.05],[.36,.05],[-.04,.05]],.09,G2.dark,q,.01);cz(.03,.03,.46,G2.steel,.34,.01,q,0,12);for(let i=0;i<5;i++)cz(.042,.042,.018,G2.dark,.42+i*.065,.01,q,0,12);cz(.02,.034,.08,G2.dark,.78,.01,q,0,12);{const r=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.09,18).rotateZ(Math.PI/2),G2.bone2);r.position.set(0,-.13,-.12);q.add(r);bm(.1,.05,.12,G2.red,0,-.13,-.12,q)}bm(.02,.05,.16,G2.steel,0,.085,-.1,q);ext([[-.04,.03],[-.24,.01],[-.25,-.09],[-.04,-.04]],.06,G2.dark,q,.01)});for(const s of[-1,1])ell(.085,.07,.085,G2.bone,s*.25,-.2,0,g)},.0085),
 ...legParts(G2.dark,G2.bone2,G2.dark,1.4,g=>{bm(.16,.26,.06,G2.bone,0,-.2,-.1,g)})};
// marksman: long coat with a cape collar, peaked hood, one round lens, scoped rifle
const FP_MARKS={
 torso:bakePart(g=>{seg(P3(0,-.02,0),P3(0,.3,.01),.145,.14,G2.coat,g);for(const s of[-1,1]){ell(.07,.065,.075,G2.coat,s*.17,.415,0,g);bm(.13,.42,.03,G2.coat2,s*.08,-.19,.15,g,.18,0,s*.05);bm(.03,.34,.2,G2.coat2,s*.185,-.14,.04,g,.05,0,s*.16)}
  ext([[-.1,.24],[.1,.24],[.11,.42],[-.1,.45]],.29,G2.coat,g,.03);ell(.21,.1,.17,G2.coat2,0,.43,.01,g);bm(.05,.3,.02,G2.coat2,0,.12,-.142,g);seg(P3(-.14,.03,0),P3(.14,.03,0),.052,.052,G2.dark,g);bm(.06,.05,.02,G2.steel,0,.03,-.15,g);for(let i=0;i<6;i++)cz(.011,.008,.05,G2.orange,0,0,g,0,8).position.set(-.11+i*.042,.33-i*.045,-.155);seg(P3(0,.42,0),P3(0,.52,0),.055,.05,G2.dark,g)}),
 head:bakePart(g=>{ell(.106,.13,.122,G2.coat,0,.105,.008,g);ext([[-.12,.2],[.13,.17],[.15,.185],[.02,.255],[-.1,.26]],.15,G2.coat2,g,.02);ext([[.05,-.02],[.105,0],[.12,.08],[.05,.09]],.13,G2.dark,g,.014);cz(.034,.03,.035,G2.dark,.1,.118,g,.036,16);cz(.026,.026,.004,G2.lens,.135,.118,g,.036,16);bm(.05,.02,.02,G2.dark,-.04,.118,-.116,g);bm(.04,.008,.008,G2.lens,-.04,.118,-.127,g);seg(P3(0,-.03,0),P3(0,.02,0),.08,.085,G2.red,g)},.007),
 arms:bakePart(g=>{holdArms(g,G2.coat,G2.coat2,G2.dark,1.05,q=>{ext([[-.02,-.03],[.34,-.026],[.52,-.018],[.52,.014],[-.02,.026]],.05,G2.wood,q,.006);cz(.012,.01,.5,G2.steel,.42,.016,q,0,10);cz(.017,.017,.08,G2.dark,.9,.016,q,0,10);cz(.02,.02,.2,G2.dark,.06,.064,q,0,14);cz(.028,.022,.05,G2.dark,.25,.064,q,0,14);cz(.024,.024,.004,G2.lens,.3,.064,q,0,14);ext([[-.02,.02],[-.2,.0],[-.21,-.085],[-.02,-.035]],.046,G2.wood,q,.007);ext([[.16,-.03],[.24,-.03],[.235,-.075],[.165,-.075]],.03,G2.dark,q,.003);for(const s of[-1,1])bm(.008,.008,.17,G2.steel,s*.012,-.035,-.52,q)})},.0075),
 ...legParts(G2.coat2,G2.dark,G2.dark,.95)};

// v speed, dmg per hit, n+r shots per burst, gap between them, aim pause, acc accuracy, wide hitbox/size, push chance to close in, muzzle distance
const FOE={
 raider:{P:FP,hp:100,v:1,dmg:12.5,n:3,r:3,gap:.115,aim:1,acc:1,size:1,push:.5,muz:.8,pitch:1},
 heavy:{P:FP_HEAVY,hp:190,v:.68,dmg:21,n:1,r:0,gap:.7,aim:1.5,acc:1.15,near:9,size:1.09,push:.8,muz:.76,pitch:.6,pellets:4},
 runner:{P:FP_RUNNER,hp:70,v:1.32,dmg:8,n:4,r:4,gap:.075,aim:.8,acc:.8,size:.97,push:.95,muz:.45,pitch:1.5},
 marksman:{P:FP_MARKS,hp:85,v:.9,dmg:30,n:1,r:0,gap:.2,aim:2.6,acc:1.3,size:1.02,push:.1,muz:1.0,pitch:.75,laser:1},
 bulwark:{P:FP_BULK,hp:520,v:.56,dmg:8.5,n:12,r:4,gap:.095,aim:1.7,acc:.6,size:1.17,push:1,muz:.98,pitch:.55,armour:1}};
// the marksman's sight line: thin while he steadies, bright just before the shot
const laserG=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,0,0,-1],3));
function laser(e,on){if(!e.K.laser)return;if(!e.beam){e.beam=new THREE.Line(laserG,new THREE.LineBasicMaterial({color:0xff3326,transparent:true,fog:false}));e.beam.frustumCulled=false;scene.add(e.beam)}
  e.beam.visible=on;if(!on)return;e.root.updateMatrixWorld(true);const m=e.arms.localToWorld(new V3(.045,.05,-e.K.muz)),t=new V3(P.pos.x,P.pos.y+P.h*.66,P.pos.z),d=t.clone().sub(m),L=d.length();ray.set(m,d.divideScalar(L));ray.far=L;const h=ray.intersectObjects(statics,false)[0];e.beam.position.copy(m);e.beam.scale.set(1,1,h?h.distance:L-.25);e.beam.lookAt(m.clone().sub(d));e.beam.material.opacity=e.aimT<.4?.95:.35}
