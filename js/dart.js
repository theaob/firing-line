// Firing Line: the dart gun. Model, hands, working the bolt by hand, darts that stay stuck, and guards who fall asleep instead of dying.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
const dartM=new THREE.Group(),dBolt=new THREE.Group(),dMag=new THREE.Group(),dLeft=new THREE.Group(),dRight=new THREE.Group();dartM.add(dBolt,dMag,dLeft,dRight);
const DC={body:sm(0x41647a),body2:sm(0x2f4a5e),tube:sm(0x2a2e42),ring:sm(0x8fa0bb),gas:sm(0xc9d2e2),fin:sm(0xff7a2a),glow:sm(0x8ff0e0),gas2:sm(0x46b88a)};
const DART_V=.047,DB=.019,DPULL=.046; // sight line, bore, how far the bolt comes back
// one dart: needle, glass body, orange tuft; points along -z
function dartModel(g,k=1){cz(.0009*k,.0006*k,.016*k,M.steel,.014*k,0,g,0,6);cz(.0032*k,.0032*k,.02*k,DC.gas,-.006*k,0,g,0,10);cz(.0034*k,.0034*k,.005*k,M.blk2,-.009*k,0,g,0,10);cz(.0074*k,.0022*k,.014*k,DC.fin,-.022*k,0,g,0,7);return g}
{const G=dartM;
// receiver: a flat-sided box with a bevelled top and a window in the side
ext([[-.098,.002],[-.094,.03],[-.086,.035],[.052,.035],[.062,.028],[.062,-.004],[.05,-.012],[-.06,-.014],[-.094,-.01]],.0265,DC.body,G,.003);
for(const x of[-1,1]){bm(.0014,.0135,.05,DC.body2,x*.0141,.016,.012,G).userData.noInk=true;for(let i=0;i<5;i++)bm(.0016,.014,.0026,M.blk2,x*.0143,.016,.062+i*.006,G,-.2).userData.noInk=true;bm(.0014,.0024,.12,DC.ring,x*.0142,.0295,.018,G).userData.noInk=true}
bm(.0016,.0062,.034,DC.fin,.0146,.018,.012,G).userData.noInk=true;bm(.0016,.0062,.034,DC.fin,-.0146,.018,.012,G).userData.noInk=true;decal('CTRL-T6',.03,.0075,-.0149,.0035,.016,-1,G,'#cfe6ea');
// the long fat barrel, with rings, and an orange band at the mouth
cz(.0135,.0135,.012,DC.ring,.058,DB,G,0,20);cz(.0158,.0158,.15,DC.tube,.068,DB,G,0,22);for(let i=0;i<7;i++)cz(.0164,.0164,.0036,M.blk,.082+i*.0115,DB,G,0,22);cz(.0166,.0166,.008,DC.fin,.196,DB,G,0,22).userData.noInk=true;cz(.0158,.0128,.01,DC.tube,.2175,DB,G,0,22);cz(.0062,.0062,.0016,_bore,.2266,DB,G,0,14).userData.noInk=true;
// gas bottle slung underneath, in two clamps
cz(.0098,.0098,.088,DC.gas,.046,-.0145,G,0,18);ell(.0098,.0098,.0115,DC.gas,0,-.0145,-.134,G);cz(.0102,.0102,.012,DC.gas2,.112,-.0145,G,0,18).userData.noInk=true;for(const u of[.06,.1])bm(.024,.0225,.006,M.blk2,0,-.0045,-u,G);cz(.0066,.0066,.01,M.blk2,.036,-.0145,G,0,12);
// sights: a notch and a post, with dots that glow in the dark
bm(.021,.006,.011,M.blk2,0,.0375,.078,G);for(const s of[-1,1]){bm(.0062,.0085,.008,M.blk2,s*.0068,DART_V-.0045,.078,G);bm(.0025,.0025,.001,DC.glow,s*.0068,DART_V-.0015,.0825,G).userData.noInk=true}
bm(.006,.014,.012,M.blk2,0,DB+.0155,-.19,G);bm(.0034,.007,.005,M.blk2,0,DART_V-.004,-.19,G);bm(.0027,.0027,.001,DC.glow,0,DART_V-.0013,-.1866,G).userData.noInk=true;
// trigger guard and trigger, then the same grip as the pistol so the hands fit
ext([[-.034,-.01],[.034,-.01],[.035,-.044],[.03,-.049],[-.032,-.049]],.012,DC.body2,G,.0012,[[[-.027,-.016],[.027,-.016],[.028,-.042],[-.027,-.043]]]);ext([[-.004,-.012],[.002,-.012],[0,-.032],[-.008,-.039],[-.004,-.026]],.0055,M.org,G,0);
ext([[-.096,-.008],[-.05,-.012],[-.056,-.03],[-.06,-.05],[-.068,-.062],[-.076,-.116],[-.12,-.112],[-.108,-.034],[-.116,-.012]],.03,M.blk,G,.0045);for(let i=0;i<7;i++)bm(.0318,.0022,.028,M.blk2,0,-.04-i*.0095,.0835+i*.0022,G,-.1).userData.noInk=true;
// bolt: a rod out of the back with a fat ribbed knob
cz(.0052,.0052,.024,M.steel,-.116,DB,dBolt,0,12);cz(.0112,.0112,.017,M.blk2,-.134,DB,dBolt,0,18);for(let i=0;i<3;i++)cz(.0118,.0118,.0022,M.blk,-.131+i*.0048,DB,dBolt,0,18);cz(.0034,.0034,.0012,DC.glow,-.1352,DB,dBolt,0,12).userData.noInk=true;
// magazine: darts with orange tufts seen through the slots
ext([[-.068,-.022],[-.098,-.02],[-.116,-.11],[-.086,-.112]],.022,DC.gas,dMag,.002);for(let i=0;i<4;i++)pin(.003,.0228,DC.fin,0,-.045-i*.016,-.0885-i*.0035,dMag,8).userData.noInk=true;{const q=dartModel(new THREE.Group());q.position.set(0,-.017,.092);dMag.add(q)}
ext([[-.076,-.11],[-.122,-.107],[-.127,-.121],[-.076,-.126]],.0325,DC.body2,dMag,.002);bm(.0335,.0035,.03,DC.fin,0,-.1165,.1,dMag,.04).userData.noInk=true;
{const w=gripHand(dRight,-.058,-.03,-.076,-.116,.03,[-.02,-.041,-.062,-.081]);forearm(w,new V3(.3,-.9,.8),.27,dRight)}
plate([[-.115,-.018],[-.06,-.02],[-.075,-.105],[-.112,-.1]],-.032,.022,M.glove,dLeft);
for(let i=0;i<4;i++){const v=-.047-i*.02,u=-.058-.018*((-.03-v)/.086),r=[.009,.009,.0085,.0074][i];finger([P3(-.036,v,u-.024),P3(-.03,v-.003,u+.01),P3(.0,v-.005,u+.03),P3(.03,v-.005,u+.022)],r,dLeft)}
finger([P3(-.034,-.03,-.075),P3(-.028,-.01,-.04),P3(-.024,-.004,-.008)],.0096,dLeft);forearm(P3(-.036,-.065,-.112),new V3(-.5,-.75,1),.3,dLeft,true)}
const dartFlash=flashMesh(dartM,DB,-.24,.02);
ink(dartM,.0012);{const roots=[dBolt,dMag,dLeft,dRight,dartM];for(const r of roots){const list=[];(function walk(o){for(const c of o.children){if(roots.includes(c))continue;if(c.isMesh&&!c.material.transparent)list.push(c);walk(c)}})(r);mergeInto(r,list)}}
vmRoot.add(dartM);
const dPool=makeDropPool(dMag,40);
// after every shot the left hand leaves the grip, takes the knob, pulls and pushes
const DK1=[.012,.082,.088,-.16],DKb=[.012,.082,.088+DPULL,-.16],DG1=[.1,-.2,.14,-.03,.01,.015],DG2=[.13,-.22,.17,-.03,.012,.035];
const DART_BT={dur:.92,ev:{back:.4,home:.66},mag:[[0,[0,1]]],right:[[0,R0]],
 gun:[[0,Z6],[.1,[.02,0,0,0,0,0]],[.3,DG1],[.42,DG2],[.52,DG2],[.66,[.08,-.19,.13,-.03,.008,0]],[.78,DG1],[1,Z6]],
 left:[[0,L0],[.1,L0],[.2,[-.03,.02,.05,-.05]],[.31,DK1],[.43,DKb],[.5,DKb],[.65,DK1],[.72,DK1],[.82,[-.03,.02,.05,-.05]],[1,L0]],
 bolt:[[0,[0,0]],[.31,[0,0]],[.43,[0,DPULL]],[.5,[0,DPULL]],[.65,[0,0]],[1,[0,0]]]};
const DART_RL={tac:{...PISTOL_RL.tac,dur:1.75},empty:{...PISTOL_RL.tac,dur:1.75}};
// only: this gun is in your hands where a mission gives it to you and nowhere else
WEP.dart={name:'Dart gun',mag:6,res:18,rate:.3,auto:false,reload:1.75,draw:.45,speed:6.1,base:.001,move:.026,air:.07,rs:.002,recover:9,pat:[...Array(5)].map((_,i)=>[0,Math.min(i*.5,1.5)*DEG]),model:dartM,flash:dartFlash,pos:new V3(.1,-.118,-.38),rot:[0,.1,0],ads:new V3(0,-DART_V*.85,-.28),adsFov:56,
 magM:dMag,left:dLeft,right:dRight,bolt:dBolt,pool:dPool,RL:DART_RL,SL:null,BT:DART_BT,silM:null,magAxis:new V3(0,-.98,.205).normalize(),brass:null,port:null,kick:.028,snd:'dart',ammo:6,reserve:18,recoil:0,cool:0,rl:0,last:-9,sil:false,silT:0,cyc:0,dmg:[0,0,0],crate:12,least:12,loud:4.5,dart:true,only:true};

/* ---------- darts that stay where they land ---------- */
const dartGeo=(()=>{const g=new THREE.Group();dartModel(g,2.3);ink(g,.0016);return g})(),stuck=[];
function stickDart(o,p,dir){let q=stuck.length>=14?stuck.shift():null;if(q)q.parent&&q.parent.remove(q);else{q=dartGeo.clone();toonify(q)}
  o.add(q);o.updateWorldMatrix(true,false);const w=p.clone().addScaledVector(dir,-.012),l=o.worldToLocal(w.clone()),f=o.worldToLocal(w.add(dir));q.position.copy(l);q.up.set(0,1,0);q.rotation.set(0,0,0);q.quaternion.setFromUnitVectors(new V3(0,0,-1),f.sub(l).normalize());const s=o.getWorldScale(new V3());q.scale.set(1/s.x,1/s.y,1/s.z);stuck.push(q)}
function clearDarts(){for(const q of stuck)q.parent&&q.parent.remove(q);stuck.length=0}

/* ---------- asleep, not dead ---------- */
const zzzT=ctex(64,64,g=>{g.font='700 56px "Barlow Condensed",sans-serif';g.textAlign='center';g.lineWidth=8;g.strokeStyle='#1d1a30';g.strokeText('z',32,46);g.fillStyle='#cfe6ff';g.fillText('z',32,46)});
function sleepFoe(e,dir,text='Asleep'){if(e.state==='dead')return;e.doze=0;e.shout=0;e.inv=null;e.path=null;laser(e,false);downFoe(e,dir||new V3(Math.sin(e.yaw),0,Math.cos(e.yaw)),text);e.asleep=1;e.zt=.8;if(A.mode==='mission')MS.slept=(MS.slept||0)+1}
// a dart: the head of someone who has not seen you drops them at once, anything else takes a moment
function dartHit(e,zone,dir,dist){if(e.state==='dead')return;const calm=e.state==='patrol';A.hits++;if(zone==='head')A.heads++;e.flinch=1;e.mat.emissive.setHex(0x335566);e.flash=.07;sfx.thunk(dist);sfx.tick(zone==='head');flashHit(zone==='head');
  if(e.K.armour||e.K.boss){pop('The dart does not get through',true);if(calm)alertAll(e);return}
  if(calm&&zone==='head'){sleepFoe(e,dir);return}
  const t=calm?(zone==='leg'?2.1:1.4):zone==='head'?.25:zone==='leg'?2.1:1.25;e.doze=e.doze>0?Math.min(e.doze*.4,t):t;e.dozeD=dir.clone();
  if(calm){e.path=null;e.wait=9;e.inv=null;e.sus=0;e.bang.material=askM;e.bang.visible=true;at(e.pos,()=>sfx.huh())}else if(e.state!=='rope'){claim(e,null);laser(e,false);e.bang.visible=false;e.path=null;e.burst=0;setState(e,'blind',9);e.sway=rnd(0,6)}}
function stepDoze(e,dt){if(!(e.doze>0))return;e.sus=0;e.shout=0;e.wait=9;e.doze-=dt;if(e.doze<=0)sleepFoe(e,e.dozeD)}
// what rises from a sleeper, while you are near enough to see it
function dreams(e,dt){if(!e.took&&cur===WEP.dart&&WEP.dart.reserve<WEP.dart.res&&Math.hypot(e.pos.x+Math.sin(e.yaw)*.6-P.pos.x,e.pos.z+Math.cos(e.yaw)*.6-P.pos.z)<1.3&&Math.abs(e.pos.y-P.pos.y)<1){e.took=1;WEP.dart.reserve=Math.min(WEP.dart.res,WEP.dart.reserve+3);sfx.magOut();pop('Three darts back');hudAmmo()}
 if((e.zt-=dt)>0)return;const d=e.pos.distanceTo((EYEP||P).pos);e.zt=rnd(1.1,1.5);if(d>16)return;const f=.95*e.fall,p=new V3(e.pos.x+Math.sin(e.yaw)*f,e.pos.y+.42,e.pos.z+Math.cos(e.yaw)*f);e.zn=((e.zn||0)+1)%3;emit(worldFx,zzzT,p,new V3(rnd(-.05,.12),.34,0),{s0:.1,s1:.24,life:1.5,drag:.4,a:.9});if(!e.zn&&d<7)at(e.pos,()=>sfx.snore(),2.5)}
// somebody shook them awake
function rouse(o){o.asleep=0;o.dead=0;o.hp=o.K.hp;o.state='patrol';o.t=0;o.doze=0;o.sus=0;o.inv=null;o.path=null;o.wait=1.2;o.found=0;o.c=.8;o.ct=0;o.body.rotation.set(0,0,0);o.body.position.y=0;o.shadow.scale.set(.6,1,.6);o.shadow.position.z=0;o.spd=0;if(!o.route)o.route=[o.pos.clone()];poseFoe(o,0)}
// one of them has come across a sleeper: walk over, wake them, and now everybody is on their toes
function findSleeper(e,o){if(e.inv&&e.inv.wake)return;e.home=e.home||e.pos.clone();e.inv={p:o.pos.clone(),t:0,st:'look',wake:o};e.path=null;e.found=0;e.bang.material=askM;at(e.pos,()=>sfx.huh())}
function wakeSleeper(e,o){if(o.asleep&&o.state==='dead'){rouse(o);at(o.pos,()=>sfx.huh());if(MS.def&&MS.def.onWake)MS.def.onWake(MS,e,o)}}
// where a dart ends: in somebody, or standing in whatever it hit
function dartLands(h,dir,w){const u=h.object.userData,k=u.kind;if(k==='enemy'){dartHit(u.e,u.zone,dir,h.distance);stickDart(h.object.parent,h.point,dir);return}
  if(['friend','cam','prop','target','start','steel'].includes(k)){landed(h,dir,w);return}stickDart(scene,h.point,dir);at(h.point,()=>sfx.stick(h.distance),5)}
