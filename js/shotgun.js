// Firing Line: the pump shotgun. Model, hands, pump cycle, shell-by-shell loading and pellets.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
const shotM=new THREE.Group(),gPump=new THREE.Group(),gShell=new THREE.Group(),gLeft=new THREE.Group(),gRight=new THREE.Group();shotM.add(gPump,gShell,gLeft,gRight);
const GHOST_V=.079,PUMP_BACK=.078;
{const G=shotM,B=.036,red=sm(0xb8372f),org=M.org;
// receiver: one slab with a rounded back, ejection port on the right, loading gate underneath
ext([[-.115,.046],[-.09,.056],[.135,.056],[.14,.05],[.14,-.016],[.13,-.021],[-.06,-.021],[-.1,-.012],[-.118,.01]],.041,M.blk,G,.005);
bm(.003,.017,.072,M.blk2,.0202,B+.002,-.045,G);bm(.0014,.012,.06,M.steel,.0216,B+.002,-.045,G).userData.noInk=true;bm(.026,.003,.072,M.blk2,0,-.0215,-.075,G).userData.noInk=true;
for(const x of[-1,1]){bm(.0016,.0016,.2,M.hi,x*.0165,.0565,-.02,G,0,0,x*-.7).userData.noInk=true;for(const u of[-.075,-.03])pin(.0036,.0445,M.steel,0,-.008,u,G,8)}
decal('FL-8 PUMP',.05,.0095,-.0212,.03,.06,-1,G);rail(-.085,.1,.056,.021,G);
// five spare shells in a carrier on the left side
bm(.006,.03,.118,M.blk2,-.0245,.001,-.03,G);for(let i=0;i<5;i++){const u=-.018+i*.024;for(const[r,a,l,m]of[[.0092,-.03,.05,red],[.0096,.018,.012,M.brass]]){const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,12),m);q.position.set(-.034,a+.002,-u);G.add(q)}}
// barrel over the magazine tube, clamp, brake
cz(.0128,.0118,.47,M.blk,.135,B,G,0,18);cz(.0136,.0136,.012,M.blk2,.592,B,G,0,18);cz(.0138,.0138,.05,M.blk2,.604,B,G,0,18);for(const x of[-1,1])for(const u of[.616,.632])bm(.003,.012,.007,M.hi,x*.0122,B,-u,G).userData.noInk=true;cz(.0098,.0098,.002,_bore,.6545,B,G).userData.noInk=true;
cz(.0135,.0135,.4,M.blk2,.13,.004,G,0,16);cz(.0148,.0148,.022,M.blk,.525,.004,G,0,16);cz(.006,.006,.012,M.steel,.547,.004,G,0,10);prism([[-.0165,.0],[.0165,.0],[.0165,.036],[.012,.05],[-.012,.05],[-.0165,.036]],.5,.018,M.blk2,G);
// heat shield over the barrel
prism([[-.0165,B+.002],[-.0165,B+.009],[-.009,B+.0165],[.009,B+.0165],[.0165,B+.009],[.0165,B+.002],[.0145,B+.002],[.0145,B+.008],[.008,B+.0145],[-.008,B+.0145],[-.0145,B+.008],[-.0145,B+.002]],.15,.3,M.blk,G,.0006);for(let i=0;i<7;i++)bm(.012,.0012,.022,M.blk2,0,B+.0168,-.175-i*.04,G).userData.noInk=true;
// ghost ring at the back, bright post at the front
{const q=new THREE.Mesh(new THREE.TorusGeometry(.0088,.0017,8,24),M.blk2);q.position.set(0,GHOST_V,.068);q.userData.noInk=true;G.add(q);bm(.02,.007,.012,M.blk2,0,GHOST_V-.0125,.068,G);for(const s of[-1,1])bm(.0025,.018,.012,M.blk2,s*.0118,GHOST_V-.004,.068,G)}
bm(.012,.022,.02,M.blk2,0,GHOST_V-.019,-.585,G);bm(.0032,.013,.006,M.blk2,0,GHOST_V-.0058,-.588,G);bm(.0034,.0034,.002,org,0,GHOST_V-.001,-.5845,G).userData.noInk=true;
// trigger group, grip and stock
ext([[-.066,-.02],[.03,-.02],[.03,-.053],[-.066,-.053]],.011,M.blk,G,.001,[[[-.059,-.025],[.024,-.025],[.024,-.047],[-.059,-.047]]]);ext([[-.006,-.02],[.002,-.02],[0,-.035],[-.01,-.043],[-.004,-.031]],.006,org,G,0);
ext([[-.085,-.014],[-.045,-.014],[-.055,-.032],[-.058,-.055],[-.066,-.07],[-.075,-.125],[-.087,-.137,-.108,-.13],[-.12,-.122],[-.1,-.03]],.032,M.fde,G,.005);for(let i=0;i<5;i++)bm(.0345,.0026,.026,M.fde2,0,-.055-i*.013,.081+i*.0042,G,-.2).userData.noInk=true;
ext([[-.11,.034],[-.2,.024],[-.36,.018],[-.368,.01],[-.372,-.088],[-.35,-.098],[-.24,-.04],[-.12,-.006]],.034,M.fde,G,.006);ext([[-.19,.022],[-.33,.018],[-.33,.031],[-.21,.036]],.026,M.fde2,G,.005);ext([[-.368,.02],[-.386,.016],[-.388,-.094],[-.37,-.1]],.037,M.blk2,G,.002);for(let i=0;i<5;i++)bm(.038,.003,.004,M.blk,0,.0-i*.02,.388,G).userData.noInk=true;pin(.006,.044,M.steel,0,-.03,-.29,G,10);
// the pump: ribbed forend on two action bars
{const p=gPump;prism([[-.022,-.012],[-.013,-.021],[.013,-.021],[.022,-.012],[.0235,.008],[.019,.021],[-.019,.021],[-.0235,.008]],.29,.165,M.fde,p,.002);for(let i=0;i<8;i++)for(const x of[-1,1])bm(.003,.026,.006,M.fde2,x*.0228,-.001,-.312-i*.0175,p).userData.noInk=true;for(const u of[.288,.449])prism([[-.023,-.013],[-.0135,-.022],[.0135,-.022],[.023,-.013],[.0245,.008],[.0195,.022],[-.0195,.022],[-.0245,.008]],u,.008,M.blk2,p,.001);for(const x of[-1,1])bm(.003,.007,.17,M.steel,x*.017,.004,-.215,p)}
// a shell in the fingers
{const s=gShell;cz(.0094,.0094,.05,red,.005,-.004,s,0,14);cz(.0099,.0099,.013,M.brass,-.008,-.004,s,0,14);cz(.0082,.0094,.004,sm(0x8a2620),.055,-.004,s,0,14)}
{const w=gripHand(gRight,-.055,-.032,-.075,-.125,.032);forearm(w,new V3(.35,-1,.7),.27,gRight)}
{const hc=-.002,R=.024;plate([[.318,hc-.03],[.4,hc-.03],[.405,hc+.014],[.325,hc+.018]],-R-.012,.022,M.glove,gLeft);
 for(let i=0;i<4;i++){const u=.328+i*.019+(i===3?.002:0),r=[.0086,.0088,.0082,.0072][i];finger([P3(-R-.008,hc-.026,u),P3(-R+.004,hc-R-.01,u+.002),P3(.012,hc-R-.01,u+.004),P3(R+.008,hc-.012,u+.004),P3(R+.007,hc+.006,u+.003)],r,gLeft)}
 finger([P3(-R-.008,hc+.012,.335),P3(-R-.006,hc+.024,.37),P3(-R+.002,hc+.03,.405)],.0098,gLeft);
 plate([[.333,hc-.034],[.388,hc-.034],[.388,hc-.02],[.333,hc-.02]],-R-.02,.009,M.glove2,gLeft).userData.inkF=true;forearm(P3(-R-.014,hc-.012,.318),new V3(-.62,-.42,1),.42,gLeft,true)}
}
const shotFlash=flashMesh(shotM,.036,-.7,.42);
ink(shotM,.0015);{const roots=[gPump,gShell,gLeft,gRight,shotM];for(const r of roots){const list=[];(function walk(o){for(const c of o.children){if(roots.includes(c))continue;if(c.isMesh&&!c.material.transparent)list.push(c);walk(c)}})(r);mergeInto(r,list)}}
vmRoot.add(shotM);
// spent shells: red hulls with a brass head
const gBrass=(()=>{const g=new THREE.Group(),r=sm(0xb8372f),b=sm(0xcf9238);cz(.0094,.0094,.05,r,0,0,g,0,10);cz(.0099,.0099,.013,b,-.013,0,g,0,10);const m=makeDropPool(g,90);m.r=.011;m.snd='tink';return m})();
const PG0=[.05,.05,-.05,-.01,.0,.03],LG=[.16,.1,-.5,-.02,.07,.03],LGb=[.19,.1,-.5,-.02,.085,.03],GPORT=[.045,-.085,.36,.25];
const SHOT_BT={dur:.62,ev:{back:.3,home:.66},mag:[[0,[0,0]]],
 gun:[[0,Z6],[.22,PG0],[.42,[.11,.05,-.07,-.01,.012,.05]],[.62,[.0,.05,-.05,-.01,.004,.0]],[1,Z6]],
 left:[[0,L0],[.22,L0],[.4,[0,0,PUMP_BACK,0]],[.48,[0,0,PUMP_BACK,0]],[.66,L0],[1,L0]],
 bolt:[[0,[0,0]],[.22,[0,0]],[.4,[0,PUMP_BACK]],[.48,[0,PUMP_BACK]],[.66,[0,0]],[1,[0,0]]]};
// one shell: hand down to the belt, up to the gate, push. "empty" is the first of a load, with the gun coming up
const shellTrack=(d,a)=>({dur:d,ev:{in:.78},gun:[[0,LG],[.72,LG],[.8,LGb],[1,LG]],left:[[0,a],[.34,[-.04,-.34,.3,.35]],[.42,[-.04,-.34,.3,.35]],[.72,[GPORT[0],GPORT[1]-.045,GPORT[2],.25]],[.82,GPORT],[1,[GPORT[0]-.01,GPORT[1]-.03,GPORT[2],.25]]],mag:[[0,[.4,0]],[.42,[.36,0]],[.421,[.33,1]],[.72,[.05,1]],[.82,[0,1]],[.821,[0,0]],[1,[0,0]]]});
const SHOT_RL={empty:shellTrack(.86,L0),tac:shellTrack(.54,[GPORT[0]-.01,GPORT[1]-.03,GPORT[2],.25])};
WEP.shotgun={name:'Shotgun',mag:7,res:28,rate:.66,auto:false,reload:.54,draw:.65,speed:5.5,base:.046,move:.022,air:.05,rs:.002,recover:7,pat:[...Array(5)].map((_,i)=>[Math.sin(i*1.9)*.5*DEG,Math.min(i*2.6,6)*DEG]),model:shotM,flash:shotFlash,pos:new V3(.195,-.195,-.39),rot:[.05,.07,.02],ads:new V3(0,-GHOST_V*.85,-.2),adsFov:60,adsT:.28,pellets:9,shells:true,soft:true,
 magM:gShell,left:gLeft,right:gRight,bolt:gPump,pool:null,RL:SHOT_RL,SL:null,BT:SHOT_BT,silM:null,magAxis:new V3(0,-1,.1).normalize(),brass:gBrass,port:new V3(.03,.036,-.045),kick:.1,snd:'shotgun',ammo:7,reserve:28,recoil:0,cool:0,rl:0,last:-9,sil:false,silT:0,cyc:0,dmg:[30,21,13],crate:14,least:14,loud:26};
// how much of a pellet is left after d metres
const pelletK=d=>d<7?1:Math.max(.22,1-(d-7)*.052);
// every pellet flies by itself; what they do to one person is added up and counts as one hit
function firePellets(w,eye,yaw,pitch,sp,list,muzzle){const by=new Map(),done=new Set();
  for(let i=0;i<w.pellets;i++){const r=i?Math.sqrt((i-.35)/w.pellets)*sp:0,a=i*2.4+clock*3,y=yaw+Math.cos(a)*r+rnd(-.004,.004),p=pitch+Math.sin(a)*r+rnd(-.004,.004),dir=new V3(-Math.sin(y)*Math.cos(p),Math.sin(p),-Math.cos(y)*Math.cos(p));
    ray.set(eye,dir);ray.far=90;const h=rayGlass(list),end=h?h.point:eye.clone().addScaledVector(dir,60);if(i%2===0)tracer(muzzle,end);if(!h)continue;const u=h.object.userData;
    if(u.kind==='enemy'){const q=by.get(u.e)||{d:0,head:0,n:0,h,dir};q.d+=w.dmg[u.zone==='head'?0:u.zone==='leg'?2:1]*pelletK(h.distance);if(u.zone==='head')q.head++;q.n++;by.set(u.e,q);if(q.n<4)impact('cloth',h.point,dir.clone().negate());continue}
    if(u.kind==='target'||u.kind==='steel'||u.kind==='start'||u.kind==='friend'||u.kind==='cam'){const k=u.kind==='friend'?'friend':h.object;if(done.has(k))continue;done.add(k)}
    landed(h,dir,w,i>4)}
  let first=true;for(const[e,q]of by){if(e.state==='dead')continue;const was=A.hits;hurtFoe(e,q.head>=3?'head':'body',q.dir,q.h.distance,q.d);if(!first)A.hits=was;first=false}}
