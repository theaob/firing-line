// Firing Line: the bolt-action sniper rifle. Model, hands, bolt cycle and scope.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
const sniperM=new THREE.Group(),sBolt=new THREE.Group(),sMag=new THREE.Group(),sLeft=new THREE.Group(),sRight=new THREE.Group();sniperM.add(sBolt,sMag,sLeft,sRight);
const SCOPE_V=.092,BOLT_T=1.15;
{const G=sniperM,B=.03;
// receiver: a long tube with a flat bottom and the ejection port on the right
cz(.0205,.0205,.245,M.blk,-.105,B,G,0,18);prism(cham(.043,-.004,.026,.004),-.105,.245,M.blk,G);
bm(.003,.014,.07,M.blk2,.0195,B+.004,-.045,G);bm(.0012,.009,.058,M.steel,.0212,B+.004,-.045,G).userData.noInk=true;
for(const x of[-1,1])bm(.0016,.0016,.22,M.hi,x*.0165,B+.0125,-.02,G,0,0,x*-.7).userData.noInk=true;
rail(-.1,.135,.05,.022,G);
// chassis: forend with cooling slots, magazine well, trigger guard
ext([[-.1,.004],[.46,.004],[.468,-.006],[.462,-.024],[.36,-.034],[.13,-.036],[.12,-.044],[.03,-.044],[.026,-.026],[-.06,-.026],[-.1,-.014]],.048,M.fde,G,.004);
for(const x of[-1,1]){for(const u of[.19,.245,.3,.355,.41])ext([[u-.018,-.008],[u+.014,-.008],[u+.018,-.018],[u-.014,-.018]],.002,M.blk2,G,0).position.x=x*.0245;bm(.0014,.0022,.5,M.fde2,x*.0246,-.0005,-.2,G).userData.noInk=true;pin(.0036,.05,M.steel,0,-.014,-.03,G,8);}
ext([[-.066,-.024],[.03,-.024],[.03,-.056],[-.066,-.056]],.011,M.blk,G,.001,[[[-.059,-.029],[.024,-.029],[.024,-.05],[-.059,-.05]]]);
ext([[-.006,-.024],[.002,-.024],[0,-.038],[-.01,-.046],[-.004,-.034]],.006,M.org,G,0);
decal('FL-12 LONG',.056,.0095,-.0262,-.0155,.07,-1,G,'#5a3a22');
// grip, thumbhole stock, cheek rest on two posts, butt pad, rear monopod
ext([[-.085,-.016],[-.045,-.016],[-.055,-.034],[-.058,-.056],[-.066,-.071],[-.075,-.125],[-.087,-.137,-.108,-.13],[-.12,-.122],[-.1,-.035]],.032,M.fde,G,.005);
for(let i=0;i<5;i++)bm(.0345,.0026,.026,M.fde2,0,-.055-i*.013,.081+i*.0042,G,-.2).userData.noInk=true;
ext([[-.095,.03],[-.36,.034],[-.372,.026],[-.376,-.09],[-.35,-.1],[-.28,-.05],[-.2,-.026],[-.1,-.02]],.036,M.fde,G,.005,[[[-.16,.012],[-.27,.012],[-.29,-.03],[-.21,-.012],[-.165,-.006]]]);
ext([[-.17,.05],[-.31,.053],[-.32,.063],[-.3,.072],[-.19,.07],[-.168,.062]],.036,M.fde2,G,.006);for(const u of[-.2,-.29])cz(.004,.004,.03,M.steel,0,0,G).position.set(0,.042,-u),G.children[G.children.length-1].rotation.x=Math.PI/2;
ext([[-.376,.034],[-.39,.031],[-.392,-.094],[-.378,-.1]],.041,M.blk2,G,.002);for(let i=0;i<6;i++)bm(.042,.003,.004,M.blk,0,.02-i*.02,.392,G).userData.noInk=true;
// heavy fluted barrel and a two-chamber brake
cz(.0165,.0145,.07,M.blk2,.14,B,G);cz(.0135,.0105,.5,M.blk,.2,B,G,0,18);for(let i=0;i<6;i++){const a=i/6*6.283+.5;const q=bm(.0022,.0022,.34,M.blk2,Math.cos(a)*.0116,B+Math.sin(a)*.0116,-.44,G);q.userData.noInk=true}
cz(.0135,.0135,.01,M.steel,.695,B,G);prism([[-.017,B-.009],[-.012,B-.0125],[.012,B-.0125],[.017,B-.009],[.017,B+.009],[.012,B+.0125],[-.012,B+.0125],[-.017,B+.009]],.705,.062,M.blk2,G);for(const x of[-1,1])for(const u of[.722,.748])bm(.003,.013,.011,M.hi,x*.0165,B,-u,G,0,x*.3).userData.noInk=true;cz(.0068,.0068,.002,_bore,.7665,B,G).userData.noInk=true;
// folded bipod under the forend
for(const x of[-1,1]){seg(P3(x*.016,-.04,.44),P3(x*.02,-.052,.2),.0052,.0046,M.blk2,G);ell(.0075,.0075,.012,M.blk,x*.02,-.052,-.195,G)}bm(.044,.014,.026,M.blk2,0,-.034,-.445,G);
// scope: rings, tube, bells, turrets
for(const u of[-.03,.085]){prism([[-.015,.056],[.015,.056],[.017,.07],[.0185,SCOPE_V],[.013,SCOPE_V+.0165],[-.013,SCOPE_V+.0165],[-.0185,SCOPE_V],[-.017,.07]],u-.009,.018,M.blk2,G);for(const x of[-1,1])pin(.0026,.004,M.steel,x*.0195,SCOPE_V,u,G,6)}
cz(.0152,.0152,.24,M.blk,-.08,SCOPE_V,G,0,22);cz(.0215,.0195,.055,M.blk,-.128,SCOPE_V,G,0,24);cz(.0195,.0152,.02,M.blk,-.074,SCOPE_V,G,0,24);cz(.0228,.0228,.012,M.blk2,-.112,SCOPE_V,G,0,24);
cz(.0152,.026,.045,M.blk,.15,SCOPE_V,G,0,24);cz(.026,.0265,.075,M.blk,.195,SCOPE_V,G,0,24);cz(.0272,.0272,.006,M.org,.262,SCOPE_V,G,0,24).userData.noInk=true;
for(const[x,y]of[[0,1],[1,0]]){const q=new THREE.Mesh(new THREE.CylinderGeometry(.0105,.0115,.02,14),M.blk2),c=new THREE.Mesh(new THREE.CylinderGeometry(.0085,.0085,.006,14),M.hi);q.position.set(x*.022,SCOPE_V+y*.022,-.028);c.position.set(x*.034,SCOPE_V+y*.034,-.028);if(x){q.rotation.z=c.rotation.z=-Math.PI/2}c.userData.noInk=true;G.add(q,c)}
for(const[u,r,s]of[[-.1275,.0185,1],[.2708,.0245,-1]]){const q=new THREE.Mesh(new THREE.CircleGeometry(r,26),new THREE.MeshBasicMaterial({color:s>0?0x101a36:0x5f86d8}));q.position.set(0,SCOPE_V,-u);if(s<0)q.rotation.y=Math.PI;q.userData.noInk=true;G.add(q);if(s>0){const e=new THREE.Mesh(new THREE.PlaneGeometry(.005,.026),new THREE.MeshBasicMaterial({color:0x4a68b0}));e.position.set(-.006,SCOPE_V+.002,-u+.0006);e.rotation.z=-.6;e.userData.noInk=true;G.add(e)}}
// bolt: turns up, comes back, goes home. It pivots on the bore, so the group sits on the bore line
sBolt.position.set(0,B,0);cz(.0098,.0098,.075,M.steel,-.165,0,sBolt,0,14);cz(.0128,.0128,.024,M.blk2,-.172,0,sBolt,0,14);cz(.0082,.0082,.12,M.steel,-.09,0,sBolt,0,12);seg(P3(.008,-.002,-.094),P3(.046,-.02,-.106),.0048,.0042,M.steel,sBolt);ell(.0105,.0105,.0105,M.blk2,.051,-.023,.108,sBolt);
// five-round box magazine
ext([[.034,-.036],[.112,-.036],[.114,-.094],[.036,-.09]],.03,M.blk,sMag,.003);for(const x of[-1,1])for(const u of[.055,.075,.095])bm(.0014,.04,.004,M.blk2,x*.0156,-.066,-u,sMag).userData.noInk=true;ext([[.03,-.088],[.118,-.093],[.119,-.102],[.031,-.097]],.034,M.fde2,sMag,.002);cz(.0052,.0034,.05,M.brass,.05,-.03,sMag,0,10);
// hands: the right one is its own part because it works the bolt
{const w=gripHand(sRight,-.055,-.034,-.075,-.125,.032);forearm(w,new V3(.35,-1,.7),.27,sRight)}
{const hc=-.014,R=.0265;plate([[.292,hc-.03],[.37,hc-.03],[.375,hc+.014],[.3,hc+.018]],-R-.012,.022,M.glove,sLeft);
 for(let i=0;i<4;i++){const u=.3+i*.019+(i===3?.002:0),r=[.0086,.0088,.0082,.0072][i];finger([P3(-R-.008,hc-.026,u),P3(-R+.002,hc-R-.01,u+.002),P3(.012,hc-R-.012,u+.004),P3(R+.008,hc-.012,u+.004),P3(R+.007,hc+.006,u+.003)],r,sLeft)}
 finger([P3(-R-.008,hc+.012,.31),P3(-R-.006,hc+.024,.345),P3(-R+.002,hc+.03,.38)],.0098,sLeft);
 plate([[.305,hc-.034],[.36,hc-.034],[.36,hc-.02],[.305,hc-.02]],-R-.02,.009,M.glove2,sLeft).userData.inkF=true;forearm(P3(-R-.014,hc-.012,.29),new V3(-.62,-.42,1),.42,sLeft,true)}
}
const sniperFlash=flashMesh(sniperM,.03,-.83,.36);
ink(sniperM,.0015);{const roots=[sBolt,sMag,sLeft,sRight,sniperM];for(const r of roots){const list=[];(function walk(o){for(const c of o.children){if(roots.includes(c))continue;if(c.isMesh&&!c.material.transparent)list.push(c);walk(c)}})(r);mergeInto(r,list)}}
vmRoot.add(sniperM);const sPool=makeDropPool(sMag,60),sBrass=brass(.068,.0068);
// working the bolt. gun as elsewhere; right: [x,y,z,rotX,rotZ] for the firing hand; bolt: [turn, back]
const R0=[0,0,0,0,0],RK=[.046,.078,.03,.1,.12],BG=[.1,.16,.2,-.1,.06,.0];
const SNIPER_BT={ev:{lift:.2,back:.33,home:.6,lock:.74},mag:[[0,[0,1]]],left:[[0,L0]],
 gun:[[0,Z6],[.16,BG],[.3,[.12,.17,.24,-.1,.065,.01]],[.42,[.13,.16,.2,-.1,.065,.025]],[.62,[.09,.16,.21,-.1,.06,-.005]],[.74,BG],[.92,Z6]],
 right:[[0,R0],[.17,RK],[.26,[.05,.105,.03,.1,.22]],[.4,[.05,.105,.105,.12,.22]],[.48,[.05,.105,.105,.12,.22]],[.62,[.05,.105,.03,.1,.22]],[.72,RK],[.92,R0]],
 bolt:[[0,[0,0]],[.17,[0,0]],[.26,[1.05,0]],[.4,[1.05,.078]],[.48,[1.05,.078]],[.62,[1.05,0]],[.72,[0,0]]]};
const SNIPER_RL={tac:{...RIFLE_RL.tac,dur:2.3},empty:{...RIFLE_RL.tac,dur:2.3}};
const snPat=[...Array(6)].map((_,i)=>[Math.sin(i*2.1)*.5*DEG,Math.min(i*2.2,6)*DEG]);
WEP.sniper={name:'Sniper rifle',mag:5,res:20,rate:1.25,auto:false,reload:2.3,draw:.8,speed:5.1,base:.03,move:.09,air:.2,rs:.004,recover:5,pat:snPat,model:sniperM,flash:sniperFlash,pos:new V3(.2,-.2,-.38),rot:[.05,.07,.02],ads:new V3(0,-SCOPE_V*.85,-.16),adsFov:17,scope:true,magM:sMag,left:sLeft,right:sRight,bolt:sBolt,pool:sPool,RL:SNIPER_RL,SL:null,BT:SNIPER_BT,silM:null,magAxis:new V3(0,-1,-.05).normalize(),brass:sBrass,port:new V3(.03,.034,-.045),kick:.11,snd:'sniper',ammo:5,reserve:20,recoil:0,cool:0,rl:0,last:-9,sil:false,silT:0};
// damage [head, body, leg], what a crate gives, the least you restart a checkpoint with, how far a shot carries
Object.assign(WEP.rifle,{dmg:[120,36,25],crate:60,least:60,loud:24});Object.assign(WEP.pistol,{dmg:[120,28,20],crate:24,least:24,loud:24});Object.assign(WEP.sniper,{dmg:[500,130,75],crate:10,least:10,loud:42});
for(const w of Object.values(WEP))w.cyc=0;
// ready to look through the scope: not while the bolt is being worked
const scoped=()=>!!cur.scope&&ads>.82;
const cycT=w=>w.BT.dur||BOLT_T;
function startBolt(w){w.cyc=cycT(w);w.cycEv={}}
function stepBolt(w,dt){if(!(w.cyc>0))return;w.cyc-=dt;const q=1-w.cyc/cycT(w);for(const k in w.BT.ev)if(q>=w.BT.ev[k]&&!w.cycEv[k]){w.cycEv[k]=1;if(k==='back'&&!w.cycQuiet&&w.brass)ejectBrass(w);sfx.sbolt(k)}if(w.cyc<=0){w.cyc=0;w.cycQuiet=false}}
// the scope wanders as you breathe; Shift holds it still for a while, and crouching halves it
let breath=1,winded=false;const swayV=new THREE.Vector2();
function stepScope(dt){const on=scoped(),hold=on&&!!(K.ShiftLeft||K.ShiftRight)&&!winded;if(hold){breath-=dt/4;if(breath<=0){breath=0;winded=true;sfx.breath()}}else{breath=Math.min(1,breath+dt/3.5);if(breath>.5)winded=false}
  const k=on?(hold?.1:winded?1.5:1)*(P.h<1.6?.45:1)*(1+Math.min(2,Math.hypot(P.vel.x,P.vel.z)*.9)):0,x=(Math.sin(clock*.83)*.6+Math.sin(clock*1.9+1)*.35)*.0042*k,y=(Math.sin(clock*1.21+2)*.7+Math.sin(clock*2.3)*.3)*.0034*k,f=Math.min(1,dt*6);swayV.x+=(x-swayV.x)*f;swayV.y+=(y-swayV.y)*f;
  const e=$('scope'),v=on&&!(A.on&&A.state==='dead');if(v!==stepScope.v){stepScope.v=v;e.style.display=v?'block':'none';document.body.classList.toggle('scoped',v)}
  if(v){const m=1+Math.min(.05,Math.hypot(P.vel.x,P.vel.z)*.01);e.style.transform=`scale(${(m+kick*.12).toFixed(3)})`;$('hold').style.opacity=winded?.35:1;$('holdb').style.width=(breath*100).toFixed(0)+'%'}}
// one key or button for the next gun along
function nextGun(d=1){if(CCTV.on)return CCTV.go(CCTV.i+d);const l=Object.values(WEP).filter(hasGun);if(l.length<2)return;switchTo(l[(l.indexOf(cur)+d+l.length)%l.length])}
