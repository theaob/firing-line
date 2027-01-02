// Firing Line: the scenes of chapter one, "Spring Tide". How a scene is written: scene.js. What def.sc holds: acts.js.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
const _cv=new V3();
/* ---------- Night Ferry ---------- */
FERRY.sc={cast:['kestrel','marr'],
 make(w,L){const o=L.ox;
  // lit portholes along the hull and a wake: only seen from outside
  w.out=liveG(L,g=>{for(const s of[-1,1]){for(let i=0;i<22;i++)if(i%7!==4)bm(.05,.42,.6,mb(i%5===2?0x4a5078:0xffd08a),s*9.63,2.6,43-i*4.4,g);for(let i=0;i<9;i++)bm(.05,.3,.3,mb(0xffe2b0),s*9.63,.9,40-i*10,g)}bm(.3,.3,.3,mb(0xff4a3a),-9.8,9.6,-54,g);bm(.3,.3,.3,mb(0x5affa0),9.8,9.6,-54,g)});
  w.wake=new THREE.Mesh(new THREE.PlaneGeometry(26,70).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:ctex(128,256,(g,a,h)=>{for(let i=0;i<420;i++){const v=Math.pow(Math.random(),1.2),s=Math.random()<.5?-1:1,x=a/2+s*(20+v*40+(Math.random()-.5)*16*v);g.fillStyle=`rgba(190,204,250,${.5*(1-v)*Math.random()})`;g.beginPath();g.ellipse(x,v*h,2+v*4,1+v*2,0,0,7);g.fill()}for(let i=0;i<160;i++){const v=Math.random();g.fillStyle=`rgba(170,186,240,${.3*(1-v)})`;g.fillRect(a/2+(Math.random()-.5)*50,v*h,6,1.5)}}),transparent:true,depthWrite:false}));w.wake.position.set(o,-3.55,114);w.wake.userData.noInk=true;L.live.add(w.wake);
  // what the blast leaves across the stairs
  w.jam=liveG(L,g=>{const q=(a,b,c,x,y,z,rx,ry,rz,m)=>bm(a,b,c,mt(m),x,y,z,g,rx,ry,rz);q(3.3,.16,.16,0,1.5,.1,0,.1,.34,0x5a6296);q(3.2,.14,.2,.1,1.1,-.25,.2,-.12,-.3,0x4a5284);q(1.7,.06,1.2,-.6,.72,.2,.7,.2,.1,0x8f98ba);q(1.3,.06,.9,.8,.5,-.1,-.5,.5,.2,0xc8503a);q(.12,.12,2.4,.5,1,.3,.5,.4,0,0xb04a3a);q(.1,2,.1,-1.2,.7,.5,.3,0,.4,0x3a4170);q(.9,.5,.6,-.3,.25,.3,.2,.6,.1,0x3a3f5c)},-7.3,4.9,7.3);
  // a phone taped to the valves of the fuel truck
  w.phone=liveG(L,g=>{bm(.11,.2,.03,mt(0x14121f),0,0,0,g);bm(.19,.03,.035,mt(0xc9d1e4),0,.05,-.002,g);bm(.19,.03,.035,mt(0xc9d1e4),0,-.06,-.002,g)},6.75,1.34,44.28);w.screen=new THREE.Mesh(new THREE.PlaneGeometry(.09,.165),new THREE.MeshBasicMaterial({color:0x10182a}));w.screen.position.set(o+6.75,1.34,44.3);w.screen.userData.noInk=true;L.live.add(w.screen);
  w.scrap=new Bits(L.live,w.few?30:70,g=>{bm(1,.16,.7,mt(0x7a82a8),0,0,0,g);bm(.3,.3,.3,mt(0xc8503a),.3,.1,.1,g)},{floor:0});w.bits.push(w.scrap);
  L.dyn=()=>w.jam.visible?[boxC(o-9,3,6.7,o-5.6,9,7.9)]:[];w.far=ACTS.light(w.env,-88,9,-25)},
 set(m,i,w){const on=i>2;w.burnt=on;w.jam.visible=on;w.phone.visible=w.screen.visible=false;w.out.visible=w.wake.visible=false;w.far.on=w.far.v=0;if(on)this.fires(m,w);m.cols()},
 fires(m,w){const o=m.L.ox;for(const[x,y,z,k]of[[6.5,.4,41,2],[3,.1,44,1.3],[-3.4,.3,40.6,1.2]])w.sm.fire(o+x,y,z,k)},
 step(m,dt,w){const o=m.L.ox,c=SCN.cut,far=!!c&&!!c.sea;w.out.visible=w.wake.visible=far;w.wake.material.map.offset.y=0;ACTS.blink(w.far,dt);
  // the stern goes on burning: a column of smoke you can see from the outer deck, and a little of it up the stairs
  const see=SCN.on||P.pos.z<-11&&P.pos.x-o>6||P.pos.z<-45;for(const f of w.sm.fires)if(!SCN.cut)f.t=Math.max(f.t,.2);
  if(w.burnt){if(see)ACTS.plume(w,'a',dt,2.4,()=>{const p=new V3(o+rnd(-2,5),6.4,47+rnd(-2,3));w.sm.add(p,new V3(rnd(-.4,.9),rnd(2.6,3.8),rnd(1,2.4)),{s0:1.4,s1:rnd(4.4,6.6),life:rnd(6,9),heat:rnd(0,.5),tint:.08,drag:.08,g:.1})});
   if(m.i===3&&P.pos.z>-6)ACTS.plume(w,'b',dt,1.5,()=>w.sm.add(new V3(o-7.3+rnd(-1.2,1.2),4.6,7.6),new V3(rnd(-.15,.15),rnd(.5,.9),rnd(-.5,-.15)),{s0:.3,s1:rnd(.9,1.5),life:rnd(2.4,3.6),tint:.3,drag:.3,heat:Math.random()<.2?.5:0}));
   if(c&&c.fire)w.glow=[_cv.set(o+2,3.4,c.fire),9,44];else if(m.i===3&&P.pos.z>1)w.glow=[_cv.set(o-7.3,4.8,7.9),2.2,7]}
  if(w.ring){w.ring+=dt;const b=w.ring%1<.5;w.screen.material.color.setHex(b?0xbfeaff:0x28405a)}},
 *open(s,m){const w=m.def.w,o=m.L.ox,k=s.me=w.ac0=ACTS.actor('kestrel');s.fk=1;s.fade(0,1.6);
  s.shot({from:[-27,17,108],to:[-21,13,95],look:[1,3,42],lookTo:[1,2,46],fov:44,d:8,sky:'sea',sea:1,me:false});yield 1.2;s.title('Night Ferry','Chapter one. Half past eleven at night.');yield 2.2;
  yield s.line('wren','Kestrel, this is Wren. I am the voice in your ear from now on. You will get used to it.');
  s.shot({from:[-7.4,2.5,61],to:[-6,2.3,58.6],look:[1.6,1.2,50],fov:40,d:7,sky:'out',me:false});yield s.line('wren','Sixty passengers, forty cars and one captain. Black Tide took all of them twenty minutes ago.');yield s.line('wren','They have not asked for money. They have not asked for anything. That is the part I do not like.');
  k.put(o+3,-1.5,80.62,0).set({gest:'pull',mode:'stand'});k.up0=1;s.also(function*(){for(let i=0;i<46;i++){k.pos.y+=.036;k.ph+=.16;k.spd=.4;yield .06}k.go([[o+2.5,79],[o+1.4,77.4]],1.3,-.25);k.gesture('idle')});
  s.shot({from:[6.3,.5,84.6],to:[5.6,1.5,83.4],look:k,fov:38,d:6,sky:'out'});yield s.line('wren','One ladder, one launch, one of you. Everybody else is still looking for their shoes.');yield 1.1;
  yield s.fade(1,.25);s.first();s.fade(0,.5)},
 // on the stairs, and below them a telephone rings
 *blast(s,m){const w=m.def.w,o=m.L.ox,k=s.me=ACTS.actor('kestrel');s.face([-7.3,8.6,4],.7);yield s.line('wren','Good climb. The lounge is right ahead, and... wait.');
  yield s.line('wren','Kestrel, somebody has just switched on a telephone. Below you, on the car deck. On the fuel truck.',{gap:.1});w.phone.visible=w.screen.visible=true;w.ring=.01;
  if(!s.ff){for(const e of foes)if(e.z===m.Z.deck)e.root.visible=false;s.shot({from:[5.3,1.62,45.5],to:[6.2,1.42,45.15],look:[6.75,1.33,44.28],fov:36,d:2.6,sky:'car',me:false});sfx.ringS();yield 1;s.also(function*(){yield s.line('wren','Get away from those stairs!',{gap:0})});yield .9;sfx.ringS();yield .75;
   s.shot({from:[.2,2.3,16.5],to:[.2,2.1,14.2],look:[3.4,1.5,42],fov:50,d:3,sky:'car',me:false});yield .34;s.rate=.45;s.cut.sky='burn';m.mix=null;w.burnt=true;s.cut.fire=39;ACTS.bang(m,w,_cv.set(o+6.5,2,40.5),1.9,{n:1.5});this.fires(m,w);for(let i=0;i<(w.few?16:40);i++)w.scrap.add(new V3(o+rnd(3,8.4),rnd(.5,3),rnd(37,44)),new V3(rnd(-7,3),rnd(1,8),rnd(-22,-6)),rnd(.2,.8),{life:9});
   s.also(function*(){for(let i=0;i<12;i++){const z=38-i*2.1;w.sm.blast(new V3(o+rnd(-5,6),rnd(.8,3.4),z),.9,{v:new V3(0,1,-9),n:.45});m.shake=.03;yield .07}});yield .8;s.rate=1;
   s.shot({from:[-25,7.5,94],to:[-27,9,99],look:[0,3,48],fov:46,d:3.4,sky:'sea',sea:1,hand:3,me:false});s.cut.fire=47;const p=new V3(o+.4,2.4,45);ACTS.bang(m,w,p,2.7,{v:new V3(0,3,13),n:1.7});s.also(function*(){for(let i=0;i<7;i++){w.sm.blast(new V3(o+rnd(-4,4),rnd(1,4),46+i*.8),1.7,{v:new V3(rnd(-3,3),5,11),n:.7});yield .12}for(const x of[-9.7,9.7])w.sm.blast(new V3(o+x,2.6,34),.9,{v:new V3(Math.sign(x)*7,1,0),n:.5})});yield 2.6;s.rate=1}
  w.burnt=true;if(!w.sm.fires.length)this.fires(m,w);w.ring=0;w.phone.visible=w.screen.visible=false;w.jam.visible=true;m.drop('deck');s.stand(-7.3,6,5,.05);m.cols();s.first();
  if(!s.ff){s.fk=1;s.fade(0,.5);P.h=.9;m.held0={h:.95};P.pitch=.5;m.shake=.05;sfx.ears(5);SCN.deaf=.8;at(new V3(o-7.3,5,8),()=>sfx.rubble(1.4),9);for(let i=0;i<9;i++)w.sm.add(new V3(o-7.3+rnd(-1,1),5,8),new V3(rnd(-.5,.5),rnd(.8,2),rnd(-3,-1)),{s0:.5,s1:rnd(1.2,2),life:rnd(1.8,3),tint:.4,drag:1});yield 1.5}
  yield s.line('wren','Kestrel? Kestrel! Say something. Or cough, I will take a cough.',{gap:.5});m.held0={h:1.8};s.face([-7.3,5.6,8],.9);yield s.line('wren','There you are. That was the fuel truck. The car deck is gone, and the stairs with it.');
  yield s.line('wren','They would rather burn her than give her back. So there is only one way left, and it is forward.');s.face([-7.3,7.4,3],.7);yield .5;if(!s.ff)m.shake=0},
 // the captain
 *meet(s,m){const o=m.L.ox,a=ACTS.actor('marr');m.captain(null);a.put(o,7.8,-58.5,Math.PI).set({mode:'kneel',look:'you',mood:'worry',gest:'idle'});s.face(a,.8);yield s.walk(.5,-56.7,.6);a.set({mode:'stand',gest:'both'});
  yield s.line('marr','You are late. I have counted every rivet in that ceiling. There are ninety-one.',{mood:'wry',gest:'both'});
  const k=yield s.ask(['Can you turn her?','How long do we have?']);a.look=()=>_cv.set(o,9,-61);
  if(k===0)yield s.line('marr','They locked her on course for the harbour wall! By hand, yes. Give me a minute at the wheel.',{mood:'stern',gest:'point'});
  else yield s.line('marr','Until the harbour wall? Two minutes. And I need one of them at the wheel, with nobody shooting at me.',{mood:'stern',gest:'point'});
  a.look=null;yield a.go([[o,-59.28]],1.6,0);a.set({gest:'wheel',rest:'wheel'});yield s.line('marr','All right, old girl. It is me. Let go of that thing.',{gest:'wheel',mood:'worry',gap:.1})},
 *end(s,m){const w=m.def.w,o=m.L.ox,a=ACTS.actor('marr');m.captain(null);a.put(o,7.8,-59.28,0).set({gest:'wheel',rest:'wheel',mood:'grin'});for(const e of[...foes])if(e.state!=='dead')ACTS.gone(e);s.me=null;s.stand(1.9,7.8,-57.6,.6);P.pitch=0;
  s.shot({from:[20,9,-104],to:[13,9.4,-96],look:[-1,8.6,-60],fov:42,d:6,sky:'sea',sea:1});sfx.horn();m.shake=.01;yield 1.2;yield s.line('marr','She is clear! We are clear!',{gest:'wheel',mood:'grin',gap:.9});
  s.first();s.face(a,1);a.look='you';yield s.line('marr','Four metres. I could have read the graffiti on that wall.',{gest:'wheel',mood:'wry'});yield s.line('wren','The fireboats are on their way, Captain. All sixty passengers are counted, and all sixty are complaining.');
  yield s.line('marr','Good. That is how I know they are well.',{gest:'wheel',mood:'smile'});
  const k=yield s.ask(['Did they say what they wanted?','Are you hurt?','(Say nothing)']);
  if(k===0){yield s.line('marr','One of them asked me how thick the harbour wall is. I said, thicker than you.',{gest:'talk',rest:'wheel',mood:'stern'});yield s.line('wren','That wall is all that keeps the sea out of the old town. Who throws a ship at it?')}
  else if(k===1)yield s.line('marr','Only my car deck. I had it painted in spring.',{gest:'talk',rest:'wheel',mood:'sad'});
  else yield s.line('marr','Not a talker. Good. I talk enough for a crew of nine.',{gest:'talk',rest:'wheel',mood:'wry'});
  // the light
  w.far.on=1;w.far.t=8;a.look=()=>w.far.l[0].getWorldPosition(_cv);yield .9;yield s.line('marr','Now, what is that?',{gest:'point',rest:'wheel',mood:'worry',gap:.1});s.face(()=>w.far.l[0].getWorldPosition(_cv),2.4);yield 1.6;
  yield s.line('marr','A light, out past the shoal. Thirty years I have crossed this water, and there is no light there.',{gest:'wheel',mood:'worry'});yield s.line('wren','There is nothing on my map either, Captain.',{gap:.9});w.far.on=0;yield 1.1;
  a.look='you';s.face(a,1);yield s.line('marr','And now it is gone. I am tired, that is all. Somebody else can drive.',{gest:'shrug',rest:'wheel',mood:'tired',gap:.5});
  s.shot({from:[-36,13,86],to:[-44,17,104],look:[0,6,0],fov:48,d:7,sky:'sea',sea:1});s.cut.fire=47;yield 4.2;yield s.fade(1,1)}};
Object.assign(sfx,{ringS(){if(!AC)return;const t=AC.currentTime;for(let i=0;i<8;i++)osc(t+i*.05,'square',i%2?1480:1180,0,.07,.045)}});

/* ---------- Glasshouse ---------- */
GLASSH.sc={cast:['kestrel','reyne'],
 make(w,L){const o=L.ox;w.shards=new Bits(L.live,w.few?110:330,null,{glass:1,c:0xbfdcf6,a:.62,floor:(x,z)=>{x-=o;return Math.abs(x)>8?8:z<-14||Math.abs(x)>5.2||z>14?GY:Math.abs(x)<2.5&&z<-8.1?Math.min(GY,.3*Math.ceil((-8.1-z)/.42)):0}});w.bits.push(w.shards);
  // charges along the ribs of the roof, and the small lights on them
  const ribs=[];for(const s of[-1,1])for(const z of[-14,-6.8,.2,7.2,13.8])for(const k of[.3,.8])ribs.push([s*8*k,8.72+2.4*(1-k),z]);
  w.chg=liveG(L,g=>{for(const[x,y,z]of ribs){bm(.34,.14,.24,mt(0xd9c9a0),x,y+.06,z,g);bm(.36,.05,.06,mt(0x2b3054),x,y+.14,z,g)}for(const s of[-1,1])for(let i=0;i<4;i++){const q=ribs.filter(r=>r[0]*s>0&&Math.abs(Math.abs(r[0])-2.4)<.1);seg(P3(q[i][0],q[i][1]+.1,-q[i][2]),P3(q[i+1][0],q[i+1][1]+.1,-q[i+1][2]),.02,.02,mt(0xb04a3a),g)}});
  w.blip=liveG(L,g=>{for(const[x,y,z]of ribs)ell(.07,.07,.07,mb(0xff5a3a),x+.1,y+.2,z,g)})},
 set(m,i,w){w.chg.visible=w.blip.visible=false;m.L.rescue.position.x=m.L.ox;m.L.rescue.position.z=44.4;if(i>5)this.blow(m,w,99,true)},
 step(m,dt,w){if(w.chg.visible)w.blip.visible=clock*w.beat%1<.5},
 // n panes of the roof go; quiet: they were gone before
 blow(m,w,n,quiet){const R=m.L.glass.list.filter(q=>q.tag==='roof'&&!q.gone).sort((a,b)=>Math.abs(a.p[2]+4)-Math.abs(b.p[2]+4)).slice(0,n);for(const q of R){quiet?m.L.glass.set(q,false):m.L.glass.hit(q.i,true);for(let i=0;i<(w.few?2:7);i++){const p=new V3(q.p[0]+rnd(-.5,.5)*q.s[0],q.p[1],q.p[2]+rnd(-.5,.5)*q.s[2]);if(quiet)p.y=GY+.5;w.shards.add(p,quiet?_s0:new V3(rnd(-1.8,1.8),rnd(-3.4,1.4),rnd(-1.8,1.8)),rnd(.22,.62),{drag:.12,bounce:.22})}}return R.length},
 *open(s,m){const o=m.L.ox,k=s.me=ACTS.actor('kestrel');s.fk=1;s.fade(0,1.4);
  s.shot({from:[31,18,71],to:[23,13,60],look:[0,3,4],fov:44,d:9,sky:'garden',me:false});yield 1;s.title('Glasshouse','The Corvane embassy. Three nights later.');yield 2.4;
  yield s.line('wren','There was a concert here tonight. Black Tide sat through the whole first half. Then they shut the doors.');
  s.shot({from:[-19,16.5,20],to:[-11,14.5,6],look:[0,4,-4],lookTo:[0,4,-7],fov:48,d:9,sky:'garden',me:false});yield s.line('wren','Most of the guests got out through the kitchen. Four did not: a waiter, a singer, the chef and the ambassador.');
  k.put(o+3.6,0,46.4,-.95).set({mode:'kneel',gest:'idle',look:[9,1.4,40]});s.shot({from:[6.4,1.25,45.2],to:[6,1.15,45],look:[3.3,1.05,46.6],fov:38,d:7,sky:'garden'});
  yield s.line('wren','Three of them are walking the garden. And still nobody has asked for anything. I am starting to take it personally.');k.set({mode:'stand'});yield .5;yield s.fade(1,.2);s.first();s.fade(0,.5)},
 // the ambassador, just untied
 *study(s,m){const o=m.L.ox,c=m.people[3],q=ACTS.as(c,'reyne'),a=q.a;a.set({mode:'kneel',look:'you',mood:'calm'});const sx=m.lx>c.pos.x-o?1:-1;s.face(a,.9);yield s.walk(c.pos.x-o+sx*1.5,c.pos.z+.75,.6);a.set({mode:'stand',gest:'hips'});yield .7;
  yield s.line('reyne','You are Kestrel. Do not look so surprised. They have been saying your name all evening.',{mood:'wry'});
  const k=yield s.ask(['How do they know my name?','Are you hurt?']);if(k===1)yield s.line('reyne','Only my evening, thank you.',{mood:'smile'});
  yield s.line('reyne','They knew you were coming. The gate, the service door, the library. In that order. They read it out like a bedtime story.',{mood:'stern',gest:'point'});
  yield s.line('reyne','Look on my desk. I have been reading it upside down for an hour, and I do not care for the ending.',{mood:'wry',gest:'shrug'});q.back()},
 *roof(s,m){const w=m.def.w,o=m.L.ox;s.face([0,9,-10],1);yield s.line('wren','They cut the power. Movement on the roof! Get behind something.',{gap:0});
  if(!s.ff){const crew=[[-8.5,-3,-14.6,-6.2],[-9,2.6,-15,1.2],[-8.4,7.6,-12.6,8.8]].map(([x,z,x2,z2],i)=>{const e=ACTS.extra(m,i===1?'runner':'raider',x,8,z,-Math.PI/2);e.v=3.4;e.pts=[[x2,z2]];return e});w.chg.visible=true;w.beat=2;
   s.shot({from:[-3.6,13.4,10],to:[-3.1,13,8.2],look:[-6.5,8.8,-2],fov:50,d:3,sky:'garden',me:false});for(let i=0;i<4;i++){sfx.beep(1900);yield .47}for(const e of crew)ACTS.gone(e);
   s.shot({from:[1.2,1.5,9],to:[.8,1.5,7],look:[-.4,9,-3],lookTo:[-.4,8.4,-1],fov:74,d:2.6,sky:'blackout',roll:.08,me:false,hand:2});w.beat=7;yield .75;
   s.rate=.28;w.chg.visible=w.blip.visible=false;m.shake=.035;sfx.charge(1.2);for(const[x,z]of[[-3,-6.8],[3,.2],[-3,7.2],[3,-14]])w.sm.blast(new V3(o+x,10.2,z),.75,{n:.5});flashLight.position.set(o,8,-2);flashLight.distance=40;flashLight.intensity=14*FLASH_K;flashOwn=.3;
   for(let i=0;i<12;i++){this.blow(m,w,4);if(i%2===0)sfx.shatter();yield .03}yield .34;
   s.shot({from:[4.4,6.3,-17.6],to:[3.4,6.1,-16.8],look:[-.6,3.4,2],fov:58,d:3.4,sky:'blackout',me:false});s.rate=.5;for(let i=0;i<5;i++){at(new V3(o,1,i*3-6),()=>sfx.shatter(),12);yield .16}yield .5;s.rate=1}
  w.chg.visible=w.blip.visible=false;if(this.blow(m,w,99))sfx.shatter();s.first();if(!s.ff){m.shake=.02;s.also(function*(){for(let i=0;i<4;i++){at(new V3(o+rnd(-4,4),1,rnd(-8,8)),()=>sfx.shatter(),7);yield rnd(.2,.5)}})}yield s.line('reyne','That roof was a hundred and eighty years old!',{radio:false,gap:.1});m.shake=0},
 *end(s,m){const o=m.L.ox,a=ACTS.actor('reyne'),van=m.L.rescue;yield s.fade(1,.35);for(const e of[...foes])if(e.state!=='dead')ACTS.gone(e);
  const[t,b,c,d]=m.people;putCiv(t,'wait',-1.9,0,42.5,.3);putCiv(b,'wait',-2.7,0,42.9,-.4);putCiv(c,'wait',-3.5,0,42.3,.2);d.root.visible=false;a.put(o+.9,0,42.5,0).set({look:'you',mood:'calm',gest:'idle'});m.open('gl',1);m.open('gr',1);s.stand(.2,0,40.3,-2.9);s.face(a,.4);s.fade(0,.6);yield .5;
  yield s.line('reyne','Four went in with the music, and four came out. You keep your appointments, Kestrel.',{mood:'smile'});
  const k=yield s.ask(['Why would they want you?','What was on that page?','(Nod)']);
  if(k===1)yield s.line('reyne','Your whole evening, minute by minute. Printed at noon.',{mood:'stern'});else if(k===0)yield s.line('reyne','I have been asking myself that since the first violin.',{mood:'wry',gest:'chin'});
  yield s.line('reyne','I signed one paper this year. A loan, so that this city can mend its sea wall. It is not the sort of thing one gets kidnapped for.',{mood:'worry',gest:'hug'});
  yield s.line('wren','First a ship at the harbour wall, and now this. Kestrel, I do not like it when things rhyme.',{radio:true});
  yield s.line('reyne','There is a number in the corner of that page. Every printer signs its work. I will not forget this, and I will find out who printed it.',{mood:'stern',gest:'point'});
  yield s.line('reyne','Do not worry. I only ever ask nicely.',{mood:'wry',gest:'idle',gap:.7});
  for(const q of[t,b,c])q.root.visible=false;a.hide();s.shot({from:[19,7,58],to:[15,10,62],look:[0,2.5,40],lookTo:[-4,4,24],fov:46,d:7,sky:'garden',me:false});let v=0;s.also(function*(){while(v<7){v+=.03;van.position.x=o-Math.pow(v,2)*.62;yield .03}});yield 4;yield s.fade(1,1.2)}};

/* ---------- Low Tide ---------- */
Object.assign(sfx,{
 // what comes out of a telephone when nobody is there: the same four knocks the light makes
 tapping(){if(!AC)return;const t=AC.currentTime;let u=.1;KEEPER.forEach((l,i)=>{if(i%2===0){nz(t+u,.05,'bandpass',900,5,.32,.05);osc(t+u,'sine',410,380,.1,Math.min(.7,l*.8))}u+=l})},
 hangup(){if(!AC)return;const t=AC.currentTime;nz(t,.05,'bandpass',1300,2,.4,.05);nz(t+.07,.04,'bandpass',700,2,.3,.04)}});
TIDE.sc={cast:['kestrel','halden','marr'],key:1.2,
 make(w,L){w.far=ACTS.light(L.live,L.ox-34,9,140,1.1)},
 set(m,i,w){w.far.on=w.far.v=0;w.sail=null;w.run=0;w.marr.root.visible=true;m.L.boat.rotation.x=0},
 step(m,dt,w){ACTS.blink(w.far,dt);if(w.sail!=null&&SCN.on){w.sail+=dt;const k=Math.max(0,Math.min(1,(w.sail-1)/5));w.run+=k*k*(1.3+3.7*Math.max(0,Math.min(1,(9-w.sail)/3)))*dt;if(!w.few&&w.sail>1)ACTS.plume(w,'w',dt,9,()=>{const b=m.L.boat,p=b.localToWorld(new V3(rnd(-.7,.7),.35,3.3));emit(worldFx,T.puff,p,new V3(rnd(-.4,.4),rnd(.4,1.1),rnd(-.4,.2)),{s0:.2,s1:rnd(.7,1.3),life:rnd(.5,.9),drag:1.5,c:0xa9bcf0,a:.5})})}},
 *open(s,m){const o=m.L.ox,h=ACTS.actor('halden');s.fk=1;s.fade(0,1.4);h.put(o-5.1,0,61.1,Math.PI).set({look:'you',mood:'calm',gest:'back',rest:'back'});
  s.shot({from:[-36,11,96],to:[-26,7.5,86],look:[-2,2,40],lookTo:[-5,1,50],fov:46,d:8,sky:'sea',me:false});yield 1;s.title('Low Tide','Pier nine. Twenty past two in the morning.');yield 2.6;
  yield s.line('wren','The plans from the embassy came from inside the city. And Black Tide is loading something tonight, on the morning tide. Somebody wants a word before you go in.');yield s.fade(1,.3);
  s.first();s.face(h,.3);s.fade(0,.5);yield .6;yield s.line('halden','Kestrel. Commander Halden. I do not often come down to the mud, but I asked for you by name tonight.',{mood:'smile',gest:'talk'});
  yield s.line('halden','There is a container at the back of that warehouse. Four, four, seven, one. This goes on it, and then you walk away.',{gest:'give',mood:'calm'});
  const k=yield s.ask(['Why not send a full team?','Who else knows about this?','(Take the tracker)']);
  if(k===0)yield s.line('halden','A team gets noticed, and you do not. I have read your file. It is a wonderfully quiet file.',{mood:'wry'});
  else if(k===1)yield s.line('halden','You, me and Wren. After the embassy, I would like to keep it that way.',{mood:'stern'});
  else yield s.line('halden','Good. I have always liked that you do not ask.',{mood:'smile'});
  yield s.line('halden','Quiet in, quiet out, and nobody will ever know we were there.',{gest:'back',mood:'calm',gap:.5});h.look=null;h.go([[o-3.9,64.6]],1.3);yield 1.3;yield s.fade(1,.5);h.hide();s.fade(0,.6)},
 *hide(s,m){const o=m.L.ox,Y=OY,h=ACTS.actor('halden'),tel=new V3(o-12.35,Y+1.15,-24.4);s.face([-12.35,Y+1.2,-24.4],.8);yield s.walk(-12.35,-23.05,.6);sfx.hangup();yield .5;sfx.tapping();yield 1.6;
  yield s.line('wren','There is nobody there. Just... is that somebody knocking?');sfx.tapping();yield 3.2;yield s.line('wren','Long, short, short, long. I know that from somewhere.',{gap:.5});
  at(new V3(o-6,3,12),()=>sfx.doorS(),14);s.face([-9,Y+1.2,-19],.6);yield s.line('wren','A car, right outside. One person, and they are not sneaking. Kestrel, get down!',{gap:0});sfx.hangup();
  yield s.fade(1,.3);m.drop('up');h.put(o-12.5,Y,-15.6,Math.PI*0).set({mood:'stern',gest:'idle',rest:'idle',look:null});s.stand(-10.95,Y,-25.7,2.98,1.04);s.face([-12.1,Y+1.4,-17.4],.2);if(!s.ff)yield .5;s.fade(0,.5);yield .7;
  yield h.go([[o-12.5,-17.9],[o-12,-21]],1.35);yield s.line('halden','Nobody on the stairs, and nobody at the door. I do pay for this, I suppose.',{mood:'stern',gest:'hips',vol:.9});s.face(h,1);
  yield h.go([[o-12.1,-22.95]],1.1,0);h.set({gest:'phone',rest:'phone'});sfx.hangup();yield .5;yield h.go([[o-11.6,-22.7]],.8,-Math.PI/2+.15);yield .3;s.face(h,1);
  yield s.line('halden','It loads at four. The embassy plans were the last of it, and nobody looks twice at paper with my name on.',{mood:'calm',gest:'phone'});
  yield s.line('halden','Kestrel is on the quay tonight. I sent them there myself. See that they do not leave it.',{mood:'stern',gest:'phone',gap:.7});
  yield s.line('halden','No. I take no pleasure in it. They were the best I had.',{mood:'sad',gest:'phone',gap:.5});h.set({gest:'idle',rest:'idle'});sfx.hangup();yield .7;
  h.look=[-10.4,Y+.02,-22];yield .8;yield s.line('halden','Mud.',{mood:'worry',gest:'idle',gap:.6});h.look=[-10.9,Y+.1,-24.4];s.face(h,1.2);yield h.go([[o-10.8,-22.75]],.7,.1);yield s.line('wren','Do not move. Do not even breathe loudly.',{vol:.55,gap:.1});
  s.also(function*(){yield s.walk(-13.1,-25.75,1.7)});s.face(h,1.9);yield h.go([[o-10.6,-23.5],[o-10.55,-24]],.75,.5);h.look=[-11.2,Y+.1,-25.6];yield s.line('halden','And it is still wet.',{mood:'stern',gest:'chin',gap:.5});
  s.face(h,1);yield .6;at(tel,()=>sfx.ringS(),9);h.look=tel;yield .55;at(tel,()=>sfx.ringS(),9);yield .5;h.look=null;yield h.go([[o-11,-22.95],[o-12.1,-22.95]],1.3,0);h.set({gest:'phone',rest:'phone'});s.face(h,1);sfx.hangup();yield .4;
  yield s.line('halden','Yes? Then tell the tide to wait. I am coming down.',{mood:'stern',gest:'phone',gap:.3});h.set({gest:'idle',rest:'idle'});sfx.hangup();yield h.go([[o-12.5,-18],[o-12.5,-15.8]],1.5);h.hide();at(new V3(o-12.5,Y,-16),()=>sfx.doorS(),6);
  yield .9;m.held0={h:1.8};s.face([-12.35,Y+1.2,-24.4],.9);yield s.walk(-14.7,-25.5,.6);yield s.walk(-14.75,-23.1,.7);yield .3},
 *end(s,m){const w=m.def.w,o=m.L.ox,b=m.L.boat,a=ACTS.on(ACTS.actor('marr'),b);yield s.fade(1,.35);for(const e of[...foes])if(e.state!=='dead')ACTS.gone(e);w.marr.root.visible=false;m.useAt=null;m.f.boat=1;m.f.bk=1;w.sail=0;w.run=0;
  a.put(.32,.9,-.05,1.15).set({gest:'wheel',rest:'wheel',mood:'stern',look:null,turn:false});const seat=new V3();s.ride=()=>{seat.set(-.66,.9,1.25);b.localToWorld(seat);P.pos.copy(seat);P.vel.set(0,0,0);m.held0={h:1.5}};s.stand(-11.7,2.6,48.6,Math.PI/2,1.5);
  s.shot({from:[-3.5,4.6,66],to:[-1.5,5.6,74],look:b.position,fov:44,d:6,sky:'sea',me:false});s.fade(0,.6);yield .3;yield s.line('marr','Low tide is over. Get down, and hold on to something.',{gest:'wheel',mood:'stern'});yield 2;yield s.fade(1,.3);
  w.sail=Math.max(w.sail,6.1);P.yaw=Math.PI;s.first();s.face(a,.4);s.fade(0,.5);yield .6;a.look='you';yield s.line('marr','There. I owed you for a harbour wall. This is me, paying.',{gest:'wheel',mood:'smile'});
  const k=yield s.ask(['You came alone?','How did you know where to come?','(Sit down)']);if(k===0)yield s.line('marr','I am a captain without a ferry. I do everything alone.',{gest:'shrug',rest:'wheel',mood:'wry'});
  else if(k===1)yield s.line('marr','Wren called me. Not a word to anybody, they said, and not a word to the commander.',{gest:'talk',rest:'wheel',mood:'stern'});
  yield s.line('wren','The tracker is still talking. Wherever that box goes, we get there first. And Halden has no idea.',{radio:true,gap:.7});
  yield s.line('wren','He gave me my first headset, you know. He said I had a good voice for bad news.',{radio:true,gap:.6});a.look=null;yield s.line('marr','Then let us give him some.',{gest:'wheel',mood:'stern',gap:.5});
  w.far.on=1;w.far.t=8;const L=()=>w.far.l[0].getWorldPosition(_cv);yield 1;a.ty=.1;s.face(L,2);a.look=L;yield s.line('marr','There it is again. That light. Long, short, short, long.',{gest:'point',rest:'wheel',mood:'worry',gap:.9});
  yield s.line('wren','Captain? Say that once more.',{radio:true,gap:1.2});yield s.fade(1,1.3);s.ride=null}};

/* ---------- Switchyard ---------- */
const OTOW=[29.2,-33]; // the old signal tower, outside the wall
SWITCH.sc={cast:['kestrel','rook'],
 make(w,L){const[x,z]=OTOW,BR=0x6a4048,BR2=0x59343f,DK=0x2b3054,y0=-1.8;
  // what is left standing, what falls, and what it is afterwards
  w.stub=liveG(L,g=>{bm(4.5,3.4,4.5,mt(BR),0,1.7,0,g);bm(4.8,.5,4.8,mt(0x7a7f9c),0,.25,0,g);bm(1.1,2.1,.1,mt(DK),0,1.3,2.28,g)},x,y0,z);
  w.tow=liveG(L,g=>{const Z=2.25;bm(4.5,10.2,4.5,mt(BR),0,5.1,Z,g);for(const y of[2.2,5,7.8])bm(4.6,.34,4.6,mt(BR2),0,y,Z,g);for(const s of[-1,1])for(const u of[-1,1])bm(.5,10,.5,mt(BR2),s*2.1,5,Z+u*2.1,g);for(const y of[1.5,4.2,7])for(const s of[-1,1]){bm(.06,1.2,.7,mt(0x141c34),s*2.28,y,Z,g);bm(.7,1.2,.06,mt(0x141c34),0,y,Z+s*2.28,g)}
    bm(6.4,.3,6.4,mt(0x7a7f9c),0,10.3,Z,g);bm(5.8,1,5.8,mt(0x6e5a48),0,10.95,Z,g);for(const s of[-1,1]){bm(.08,1.5,5.4,mt(0x2c3c66),s*2.86,12.2,Z,g);bm(5.4,1.5,.08,mt(0x2c3c66),0,12.2,Z+s*2.86,g);for(const u of[-2.86,-1,1,2.86]){bm(.16,1.6,.16,mt(0xc9c2ae),s*2.9,12.2,Z+u,g);bm(.16,1.6,.16,mt(0xc9c2ae),u,12.2,Z+s*2.9,g)}}bm(.1,.7,1.3,mb(0xffcf86),-2.9,12.1,Z+.1,g);
    bm(6.8,.35,6.8,mt(DK),0,13.15,Z,g);ext([[-3.2,0],[3.2,0],[0,1.3]],6.4,mt(0x3a3f5c),g,.02);g.children[g.children.length-1].position.set(0,13.3,Z);seg(P3(1.8,13.2,-Z+1.2),P3(1.8,18,-Z+1.2),.09,.07,mt(0x8f98ba),g);bm(.12,.34,1.7,mt(0xc8503a),1.8,17.3,Z-2.1,g);bm(.12,.34,1.7,mt(0xd9a441),1.8,16.3,Z-2.1,g);ell(.16,.16,.16,mb(0xff5a3a),1.8,18.1,Z-1.2,g);
    for(let i=0;i<5;i++)bm(.7,.08,2.9,mt(0x4a5284),-2.7,1+i*2.05,Z+(i%2?-.1:.1),g,i%2?.72:-.72)},x,y0+3.4,z-2.25);
  w.ruin=liveG(L,g=>{ACTS.heap(g,0,1,0,-18,2.6,2.1,w.few?40:84,[BR,BR2,0x7a7f9c,BR]);bm(6.6,.4,6.2,mt(DK),.6,1.5,-15.2,g,.5,.3,.35);bm(.14,.14,5,mt(0x8f98ba),-1.2,1.9,-14,g,.3,.6,0);bm(.12,1.7,.4,mt(0xc8503a),-1.9,2.3,-11.8,g,.9,.4,.5)},x,y0,z);
  const pts=[];for(const s of[-1,1])for(const u of[-1.3,0,1.3]){pts.push([s*2.3,.9+Math.abs(u)*.5,u])}w.tch=liveG(L,g=>{for(const[a,b,c]of pts)bm(.12,.3,.4,mt(0xd9c9a0),a,b,c,g)},x,y0,z);w.tbl=liveG(L,g=>{for(const[a,b,c]of pts)ell(.09,.09,.09,mb(0xff5a3a),a+Math.sign(a)*.1,b+.05,c,g)},x,y0,z);
  w.brick=new Bits(L.live,w.few?36:110,g=>{bm(1,.55,.6,mt(BR),0,0,0,g);bm(.5,.5,.5,mt(0x7a7f9c),.4,.1,.2,g)},{floor:y0});w.bits.push(w.brick)},
 set(m,i,w){w.fall=null;w.tow.visible=true;w.tow.rotation.x=0;w.tow.position.y=1.6;w.ruin.visible=w.tch.visible=w.tbl.visible=false;w.gone=false},
 step(m,dt,w){const o=m.L.ox,[x,z]=OTOW;if(w.tch.visible)w.tbl.visible=clock*3%1<.5;
  if(w.fall){const f=w.fall;f.t+=dt;if(f.t>.12){f.v+=1.7*Math.sin(f.a+.05)*dt;f.a+=f.v*dt;w.tow.position.y=Math.max(.9,w.tow.position.y-dt*1.1)}w.tow.rotation.x=-f.a;w.tow.updateMatrixWorld();
   ACTS.plume(w,'t',dt,15,()=>w.sm.add(new V3(o+x+rnd(-2.4,2.4),rnd(0,2),z+rnd(-3,2)),new V3(rnd(-2.4,2.4),rnd(.6,2.4),rnd(-3,1)),{s0:rnd(.9,1.6),s1:rnd(2.4,4),life:rnd(2,3.6),tint:.3,drag:1.1}));
   if(f.t>.5)ACTS.plume(w,'u',dt,14,()=>{_cv.set(rnd(-2,2),rnd(2,13),rnd(0,4.4));w.tow.localToWorld(_cv);w.brick.add(_cv,new V3(rnd(-2,2),rnd(-1,2),-f.v*_cv.y*.4),rnd(.25,.7),{life:12})});
   if(f.a>1.46){w.fall=null;w.gone=true;w.tow.visible=false;w.ruin.visible=true;m.shake=Math.max(m.shake,.045);at(new V3(o+x,0,z-10),()=>{sfx.boom(1.3);sfx.rubble(1.5)},26);const n=w.few?10:22;for(let i=0;i<n;i++)w.sm.add(new V3(o+x+rnd(-2,2),rnd(-1,2),z-2-i*16/n),new V3(rnd(-6,6),rnd(.8,3),rnd(-4,1)),{s0:rnd(1.4,2.2),s1:rnd(4,7),life:rnd(3.5,6.5),tint:.35,drag:1});for(let i=0;i<26;i++)w.brick.add(new V3(o+x+rnd(-2,2),rnd(0,2),z-rnd(4,17)),new V3(rnd(-6,6),rnd(3,8),rnd(-4,2)),rnd(.3,.8),{life:14})}}
  else if(w.gone&&(SCN.cut||m.ly>3))ACTS.plume(w,'s',dt,1.6,()=>w.sm.add(new V3(o+x+rnd(-1.5,1.5),1,z-rnd(0,12)),new V3(rnd(-.5,.3),rnd(1.4,2.2),rnd(-.2,.2)),{s0:1,s1:rnd(3,5),life:rnd(5,8),tint:.3,drag:.06,heat:0}))},
 *open(s,m){const o=m.L.ox,k=s.me=ACTS.actor('kestrel'),[tx,ty,tz]=YTOW;s.fk=1;s.fade(0,1.6);
  s.shot({from:[tx+2.7,ty+2.3,tz+1.4],to:[tx+2.2,ty+2,tz+.9],look:[-4,1,-8],fov:52,d:10,sky:'dawn',me:false});yield 1.1;s.title('Switchyard','Port Aster marshalling yard. An hour before dawn.');yield 2.6;
  yield s.line('rook','I was retired, Wren. Until about midnight. You said this would be quiet.');yield s.line('wren','I said it would be quick.',{gap:.5});
  s.shot({from:[3.3,2.7,48],to:[3.2,2.4,41],look:[.4,2.3,33],fov:44,d:9,ease:0,sky:'dawn',me:false});yield s.line('wren','The tracker stopped moving an hour ago. Container KTL 4471 is somewhere in this yard, on a flat wagon. I have told nobody at Halcyon.');
  s.shot({from:[8,9.5,-12],to:[10,10.5,-10],look:[OTOW[0],8.4,OTOW[1]],fov:46,d:7,sky:'dawn',me:false});yield s.line('rook','I had two seats to choose from. The old signal tower has the better view, but the stairs are rotten. So, water tower.',{radio:true});
  k.put(o-13.3,0,59.4,.1).set({mode:'kneel',look:[24,14,8]});s.shot({from:[-12.2,1.15,56.8],to:[-12.5,1.1,57.1],look:[-13.4,1.05,59.4],fov:40,d:7,sky:'dawn'});yield s.line('rook','I see you, Kestrel. My name is Rook. You will not see me. That is rather the point.',{radio:true,gap:.5});yield s.fade(1,.25);s.first();s.fade(0,.5)},
 // they blow up the tower they think the shots come from
 *tower(s,m){const w=m.def.w,o=m.L.ox,[x,z]=OTOW;s.face([24,7,-38],1.2);yield s.line('wren','All three are safe. Kestrel, that was a million litres of fuel.');
  yield s.line('rook','They think I am in the old signal tower, you know. They have been shooting at it for half an hour.',{radio:true,gap:.1});
  if(!s.ff){w.tch.visible=true;const e=ACTS.extra(m,'runner',x-4.6,-1.8,z+1.5,Math.PI),e2=ACTS.extra(m,'raider',x-5.4,-1.8,z-.5,Math.PI);e.v=e2.v=4.4;e.pts=[[x-6.4,z+22]];e2.pts=[[x-5.2,z+22]];
   s.shot({from:[x-7.2,-.6,z+7.5],to:[x-6.8,-.4,z+6.4],look:[x-1,2.2,z],lookTo:[x-.6,3.4,z],fov:58,d:3,sky:'dawn'});for(let i=0;i<5;i++){at(new V3(o+x,1,z),()=>sfx.beep(1900),9);yield .3}yield s.line('wren','Why would they do that?',{gap:0});ACTS.gone(e);ACTS.gone(e2);
   s.shot({from:[4,9.4,-44],to:[2.5,9,-45],look:[x-1,7,z-4],lookTo:[x-1,5,z-10],fov:58,d:5,sky:'dawn',hand:2});yield .55;w.tch.visible=w.tbl.visible=false;s.rate=.6;
   for(const[a,b]of[[-2.4,1.4],[-2.4,-1.4],[0,2.5]]){ACTS.bang(m,w,_cv.set(o+x+a,0,z+b),.95,{n:.9});yield .09}w.fall={a:.03,v:.05,t:0};sfx.fall(4);yield .7;s.rate=1;s.also(function*(){yield .5;yield s.line('wren','Rook! Rook, answer me!',{gap:0})});
   yield()=>w.gone;yield 1.3}
  w.tch.visible=w.tbl.visible=false;w.fall=null;w.gone=true;w.tow.visible=false;w.ruin.visible=true;s.rate=1;s.first();s.face([24,5,-40],1);yield 1.5;
  yield s.line('rook','That was my first choice of seat.',{radio:true,gap:.9});yield s.line('wren','Never do that again.',{gap:.3});m.shake=0},
 *end(s,m){const o=m.L.ox,a=ACTS.actor('rook');ROOK.off();yield s.fade(1,.3);for(const e of[...foes])if(e.state!=='dead')ACTS.gone(e);a.put(o+2.4,0,-32.5,0).set({look:'you',mood:'calm',gest:'idle'});s.stand(0,0,-41.6,Math.PI-.3);s.fade(0,.5);s.face(a,.8);yield a.go([[o+1.3,-37.2],[o+.8,-39.4]],1.55,0);
  yield s.line('rook','Twenty years I have looked at people through a piece of glass. You are the first I have climbed down a ladder for.',{mood:'wry',gest:'talk'});
  const k=yield s.ask(['Sorry about your tower.','Why did you come?','(Nod)']);if(k===0)yield s.line('rook','It was never mine. But I will miss the stairs, now that I do not have to climb them.',{mood:'smile',gest:'shrug'});
  else if(k===1)yield s.line('rook','Because Wren asked, and Wren never asks. That is how I knew it was bad.',{mood:'stern'});else yield s.line('rook','Good. I cannot stand chatter either.',{mood:'wry'});
  a.look=[0,1.2,-44.5];s.face([0,1.1,-45],1.4);yield s.line('wren','That is the old Line 6. The charges were never about the train, Kestrel. They wanted a lid on this.',{radio:true});
  yield s.line('rook','It has been shut since the flood. My mother took that train every morning, and then one night it was under water.',{mood:'sad',gest:'hug'});a.look='you';s.face(a,1);
  yield s.line('rook','I cannot follow you down there. Take a light.',{mood:'worry',gest:'give',gap:.5});s.face([0,.3,-46],1.6);a.look=[0,0,-46];yield .8;at(new V3(o,-2,-50),()=>sfx.tapping(),5);yield 2.6;yield s.line('rook','Old pipes, I expect.',{mood:'worry',gest:'idle',gap:.8});yield s.fade(1,1)}};

/* ---------- Deep Line ---------- */
DEEP.sc={cast:['kestrel','rook'],key:1.5,
 make(w,L){const o=L.ox,C=[0x6a7296,0x8a95bc,0x4c5474,0x7a6a5c];
  w.reels=[];w.deck=liveG(L,g=>{bm(.5,.12,.34,mt(0x3a3f5c),0,.06,0,g);bm(.46,.02,.12,mt(0xc9d1e4),0,.125,.1,g);for(let i=0;i<4;i++)bm(.05,.03,.04,mt(i?0x1c1b2c:0xc8503a),-.13+i*.08,.14,.12,g)},3.14,.86,-90.05);
  for(const s of[-1,1])w.reels.push(liveG(L,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.02,20),mt(0x2b2030));g.add(q);for(let i=0;i<3;i++)bm(.05,.024,.03,mt(0xd9dcec),Math.cos(i*2.1)*.055,.002,Math.sin(i*2.1)*.055,g,0,-i*2.1);cz(.02,.02,.04,mt(0xffc23c),0,0,g,0,10).rotation.x=Math.PI/2},0,0,0));for(const[i,q]of w.reels.entries()){w.deck.add(q);q.position.set(i?.115:-.115,.135,-.05)}
  // morning at the top of the steps, for the ending
  {const c=document.createElement('canvas');c.width=4;c.height=64;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,64);q.addColorStop(0,'#6a6a9c');q.addColorStop(.55,'#e0a08c');q.addColorStop(1,'#ffd9a0');g.fillStyle=q;g.fillRect(0,0,4,64);w.day=liveG(L,h=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(8,2.2).rotateY(Math.PI),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),fog:false}));h.add(p);for(let i=0;i<9;i++)bm(.05,1.2,.05,mb(0x1c1b2c),-3.6+i*.9,-.5,-.1,h);bm(8,.07,.07,mb(0x1c1b2c),0,.1,-.1,h);bm(.16,2.2,.16,mb(0x1c1b2c),2.1,0,-.1,h);ell(.3,.2,.3,mb(0x1c1b2c),2.1,1,-.1,h)},0,HALLY+3.35,43.36)}
  const roof=(x,z)=>{x-=o;return z>23?HALLY:z>16.7&&x<-3.8?Math.max(0,(z-16.7)/6.5*4):x>-3&&x<3&&z<16?WET-.4:0};
  w.slab=new Bits(L.live,w.few?34:90,g=>{bm(1,.24,.8,mt(0x6a7296),0,0,0,g);bm(.9,.05,.7,mt(0xb9c1d6),0,-.14,0,g);bm(.05,.05,1.2,mt(0x7a4a38),.3,.02,.1,g)},{floor:roof});w.bits.push(w.slab);
  // the heap that comes behind the dust: one as wide as the platforms, one for the hall
  w.heapP=liveG(L,g=>{for(let i=0;i<3;i++)ACTS.heap(g,-12.5,-i*1.2,12.8,-i*1.2,.8,1.5+i*.9,w.few?14:26,C)},0,0,-30);w.heapH=liveG(L,g=>{for(let i=0;i<3;i++)ACTS.heap(g,-7.6,-i*1.1,7.6,-i*1.1,.7,1.4+i,w.few?10:18,C)},0,HALLY,20);w.heapC=liveG(L,g=>{for(let i=0;i<3;i++)ACTS.heap(g,-3.6,-i*.9,3.6,-i*.9,.5,1.2+i*.9,w.few?8:14,C)},0,HALLY,31)},
 set(m,i,w){w.deck.visible=true;w.deck.rotation.y=.25;w.heapP.visible=w.heapH.visible=w.heapC.visible=false;w.play=0;w.rum=0},
 // everything that falls around the place z where the ceiling is breaking now
 fall(m,dt,w,z){const o=m.L.ox,hall=z>22,H=hall?7.2:3.05,W=z>30?3.5:hall?7.6:12,base=hall?HALLY:0;w.heapP.visible=z<19;w.heapP.position.z=Math.min(z,17)-2;w.heapH.visible=z>20&&z<32;w.heapH.position.z=Math.min(z,29.4)-1.5;
  ACTS.plume(w,'f',dt,hall?11:17,()=>{const x=rnd(-W,W),q=z+rnd(-1,6);w.slab.add(new V3(o+x,H,q),new V3(rnd(-.6,.6),rnd(-4,-1),rnd(-.5,1)),rnd(.5,1.5),{g:15,life:9});emit(worldFx,T.puff,new V3(o+x,H,q),new V3(0,-1,0),{s0:.3,s1:1.3,life:.8,drag:2,c:0x9a8e86,a:.6})});
  ACTS.plume(w,'g',dt,hall?13:20,()=>w.sm.add(new V3(o+rnd(-W,W),base+rnd(.2,2.6),z-rnd(0,2)),new V3(rnd(-1,1),rnd(-.2,.9),rnd(3,7)),{s0:rnd(.9,1.6),s1:rnd(2,3.3),life:rnd(1.8,3.2),tint:.3,drag:1.5}));
  w.rum-=dt;if(w.rum<0){w.rum=rnd(.5,.9);const p=new V3(o+rnd(-3,3),base+1,z);at(p,()=>{sfx.rubble(1.5);Math.random()<.5&&sfx.boom(.5)},12)}},
 step(m,dt,w){if(w.play){for(const r of w.reels)r.rotation.y-=dt*2.4}if(w.cz!=null&&SCN.on){w.cz+=dt*(w.cv||5);this.fall(m,dt,w,w.cz)}
  else if(m.i===6&&A.state==='fight'&&!SCN.on){if(!m.f.fl||m.f.t-m.f.fl>4.6){m.f.fl=m.f.t||.01;at(new V3(m.L.ox,m.ly,m.f.z),()=>sfx.fall(5),16)}this.fall(m,dt,w,m.f.z);const d=Math.max(0,m.lz-m.f.z);m.shake=Math.max(m.shake,.012*Math.max(.25,1-d/16))}},
 *open(s,m){const o=m.L.ox,w=m.def.w,k=s.me=ACTS.actor('kestrel');s.fk=1;s.fade(0,1.8);
  s.shot({from:[1.2,3,12],to:[.4,2.1,1],look:[0,1,-24],fov:54,d:10,ease:0,sky:'ctrl',me:false});yield 1.2;s.title('Deep Line','Harbour Cross station. Forty metres down.');yield 2.6;
  yield s.line('wren','Line 6 has been shut for thirty years. There was a barrier then too, out at sea. One night it did not close, and the water came up through the tunnels first.');
  yield s.line('wren','They got everybody out. Nearly everybody.',{gap:.6});k.put(o+.2,HALLY+1.24,41.9,0).set({look:[0,HALLY+1,30]});
  s.shot({from:[1.5,HALLY+.55,33.4],to:[1.3,HALLY+.75,34.4],look:k,fov:44,d:8,sky:'plat'});w.glow=null;s.also(function*(){yield .3;k.go([[o+.1,HALLY+.3,40.2],[o+.05,HALLY,39.2],[o,HALLY,38.7]],1.1,0)});
  yield s.line('wren','You are breaking up already, Kestrel. That is what forty metres of wet concrete does.');yield s.fade(1,.3);s.first();s.fade(0,.6)},
 // the file, and the tape next to it
 *tape(s,m){const w=m.def.w,o=m.L.ox,late=t=>m.lines.some(q=>q[1].startsWith(t)),h1=late('All sections, somebody'),h2=late('That was Halden');m.lines=[];const north=P.pos.z<-90.1,zz=north?-91.3:-88.95;w.deck.rotation.y=north?Math.PI-.25:.25;s.face([3.95,.9,-90],.7);yield s.walk(3.75,zz,.5);
  // somebody who was very quick has not heard yet who gives the orders
  if(h1)yield s.line('halden','All sections, somebody is inside Harbour Cross. Burn the papers and leave. And have the clerk moved before nightfall.',{radio:true});if(h2)yield s.line('wren','That was Halden. On their channel, giving the orders. I have every word on tape.');
  yield s.line('wren','Juno Farrow. Shipping clerk at Keller Maritime, signed for every one of those containers, and then went missing on Tuesday.');
  yield s.line('wren','They are holding Farrow at the top of the Meridian hotel. Halden wants them gone by nightfall. So we go in at dusk.',{gap:.5});
  s.face([3.14,.95,-90.05],1);yield s.walk(3.35,zz,.5);yield s.line('wren','What is that next to it? Is that a tape? Why would they burn paper, and keep a tape?');at(new V3(o+3.1,1,-90),()=>sfx.hangup(),9);w.play=1;yield 1;
  yield s.line('keeper','This is barrier control. The gates are not closing. I say again, the gates are not closing.',{gap:.7});yield s.line('keeper','Clear Line 6. Everybody out, now. Do not wait for the siren. I am staying with it.',{gap:.5});
  sfx.tapping();yield 4.6;w.play=0;sfx.hangup();yield 1.3;yield s.line('wren','Kestrel? Bring that tape with you. Please.',{gap:.7});
  yield s.line('halden','All sections are out? Then close the line. All of it.',{radio:true,gap:.2});if(!s.ff){sfx.boom(.8);m.shake=.03;for(let i=0;i<18;i++)emit(worldFx,T.puff,new V3(P.pos.x+rnd(-3,3),2.9,P.pos.z+rnd(-3,1)),new V3(0,-1.2,0),{s0:.1,s1:.7,life:1.4,drag:1,c:0xa89c92,a:.6})}s.face([3,2.6,-93],.5);yield .7;
  yield s.line('wren','They are bringing down the whole station. Kestrel, run!',{gap:0});yield s.fade(1,.2);for(const z of['low','svc','bed'])m.drop(z);
  if(!s.ff){const k=s.me=ACTS.actor('kestrel');k.put(o-4.2,0,-24,Math.PI);k.go([[o-4.4,-9]],5.2,Math.PI);s.shot({from:[-6.7,1.1,-13.5],to:[-6.4,1.15,-9.6],look:[-4.2,1.3,-26],lookTo:[-4.3,1.3,-21],fov:58,d:3.2,ease:0,sky:'cave',hand:3});s.fade(0,.12);w.cz=-34;w.cv=4.6;sfx.fall(5);m.shake=.02;
   for(const x of[-5,1,7]){ACTS.bang(m,w,_cv.set(o+x,1.6,-30),.9,{v:new V3(0,0,9),n:.8});yield .22}yield 2;yield s.fade(1,.12)}w.cz=null;s.first();s.stand(-5.6,0,-15,Math.PI);if(!s.ff)s.fade(0,.15);m.shake=0},
 *end(s,m){const w=m.def.w,o=m.L.ox,a=ACTS.actor('rook');s.fk=1;w.cz=null;if(!s.ff){sfx.fall(4);at(new V3(o,HALLY,31),()=>sfx.rubble(1.6),14);sfx.ears(6);SCN.deaf=.7}FL.toggle(false);w.heapP.visible=w.heapH.visible=false;w.heapC.visible=true;w.slab.clear();m.shake=0;
  s.stand(-.7,HALLY,37.5,.1,.95);a.put(o+1.5,HALLY+1.24,41.9,0).set({look:'you',mood:'worry',gest:'idle'});for(let i=0;i<(w.few?8:18);i++)w.sm.add(new V3(o+rnd(-3.4,3.4),HALLY+rnd(.2,2.4),rnd(32,34.5)),new V3(rnd(-.4,.4),rnd(0,.4),rnd(.4,1.2)),{s0:1,s1:rnd(1.8,2.6),life:rnd(3,6),tint:.3,drag:.8});
  yield .5;s.fade(0,1.4);yield 1.6;s.face(a,1.6);yield a.go([[o+1.3,HALLY+.3,40.3],[o+.9,HALLY,39.4]],1.5,0);a.set({mode:'kneel'});yield s.line('rook','I said take a light. I did not say bring the roof down.',{mood:'wry',gest:'give'});
  const k=yield s.ask(['They closed the line.','It fell on its own.','(Cough)']);if(k===0)yield s.line('rook','Then there was something on it worth closing.',{mood:'stern'});else if(k===1)yield s.line('rook','Of course it did. After thirty years, on a Thursday, with you in it.',{mood:'smile'});else yield s.line('rook','That is the right answer. Coughing means breathing.',{mood:'smile'});
  m.held0={h:1.7};a.set({mode:'stand'});s.face(a,1.2);yield s.line('wren','Kestrel, that voice on the tape. I looked. Barrier control, the night of the flood. Somebody has cut the name out of the archive.',{radio:true,gap:.4});
  yield s.line('rook','Do you know that voice, Wren?',{mood:'worry',gest:'chin',gap:.9});yield s.line('wren','No. I do not think so. Dusk, at the Meridian. Get some sleep, both of you.',{radio:true,gap:.9});
  yield s.line('rook','Wren never could lie.',{mood:'sad',gest:'idle',gap:.7});yield s.fade(1,1.1)}};

/* ---------- Crosswind ---------- */
// a wall of water that runs outwards from one point over a flat roof and stops at its edges
class Flood{constructor(L,cx,y,cz,box){const S=this.S=110,pr=this.pr=[[.35,0,.95],[.12,.3,.3],[-.15,.72,.22],[-.4,.95,1],[-.9,1,.8],[-1.6,.74,.3],[-3,.34,.15],[-6,.14,.1],[-11,.05,.04]],n=pr.length,g=new THREE.BufferGeometry(),ix=[],col=[];for(let j=0;j<n;j++)for(let i=0;i<=S;i++){const q=new THREE.Color(0x2f7088).lerp(new THREE.Color(0xe2f4f6),pr[j][2]).convertSRGBToLinear();col.push(q.r,q.g,q.b);if(j<n-1&&i<S){const a=j*(S+1)+i,b=a+S+1;ix.push(a,b,a+1,a+1,b,b+1)}}
  g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*(S+1)*3),3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(ix);const m=this.m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true,opacity:.9}));m.frustumCulled=false;m.userData.noInk=true;m.visible=false;L.live.add(m);Object.assign(this,{x:cx,y,z:cz,box,ox:L.ox,r:0,t:-1})}
 go(){this.t=0;this.r=1;this.m.visible=true}
 stop(){this.t=-1;this.r=0;this.m.visible=false}
 step(dt){if(this.t<0)return;this.t+=dt;this.r=1+this.t*10.5;const h=1.5*Math.min(1,.25+this.r*.16)*Math.max(0,1-this.r/34),p=this.m.geometry.attributes.position,[x0,z0,x1,z1]=this.box;let k=0;for(const[d,u]of this.pr)for(let i=0;i<=this.S;i++){const a=i/this.S*6.283,r=Math.max(0,this.r+d+Math.sin(a*7+this.t*3)*.3),q=1+.12*Math.sin(a*17+this.t*7)+.1*Math.sin(a*29-this.t*9)+.08*Math.sin(a*47+this.t*13);const x=this.x+Math.cos(a)*r,z=this.z+Math.sin(a)*r,cx=Math.max(x0,Math.min(x1,x)),cz=Math.max(z0,Math.min(z1,z)),over=Math.min(1,Math.hypot(x-cx,z-cz)*.6);p.setXYZ(k++,this.ox+cx,this.y+.04+h*u*q*(1+over*.5)*Math.max(0,1-Math.max(0,Math.hypot(x-cx,z-cz)-3)*.3),cz)}
  p.needsUpdate=true;this.m.material.opacity=.9*Math.min(1,Math.max(0,(4.6-this.t)/1.6));if(this.t>4.6)this.stop()}}
const TANK=[-10.4,-41];
WIND.sc={cast:['kestrel','juno','rook'],
 make(w,L){const[x,z]=TANK,y=UPY+3.1,WD=0x7a5238,WD2=0x69452f,IR=0x3a3f5c,R=2.05,H=3.5;
  w.legs=liveG(L,g=>{for(const a of[-1,1])for(const b of[-1,1])bm(.22,1.3,.22,mt(IR),a*1.5,.65,b*1.5,g);bm(3.6,.14,.2,mt(IR),0,1.3,-1.5,g);bm(3.6,.14,.2,mt(IR),0,1.3,1.5,g);for(let i=0;i<5;i++)bm(.2,.12,4,mt(WD2),-1.5+i*.75,1.42,0,g);const q=new THREE.Mesh(new THREE.CylinderGeometry(R+.05,R+.05,.16,22),mt(WD2));q.position.y=1.56;g.add(q)},x,y,z);
  w.barrel=liveG(L,g=>{for(let i=0;i<22;i++){const a=i/22*6.283;bm(.6,H,.12,mt(i%3?WD:WD2),Math.sin(a)*R,H/2,Math.cos(a)*R,g,0,a)}const c=new THREE.Mesh(new THREE.ConeGeometry(R+.3,1.15,22),mt(IR));c.position.y=H+.55;g.add(c);ell(.16,.16,.16,mt(IR),0,H+1.2,0,g);for(let i=0;i<9;i++)bm(.5,.04,.04,mt(0x8f98ba),0,.3+i*.4,R+.2,g);for(const s of[-1,1])bm(.04,H+.2,.04,mt(0x8f98ba),s*.25,H/2,R+.2,g);bm(1.5,.5,.06,mt(0xd9a441),R+.07,2,0,g,0,Math.PI/2)},x,y+1.65,z);
  w.hoops=[.35,1.2,2.2,3.2].map(h=>{const q=liveG(L,g=>{const t=new THREE.Mesh(new THREE.TorusGeometry(R+.1,.045,6,30).rotateX(Math.PI/2),mt(0x9aa6c8));g.add(t)},x,y+1.65+h,z);q.userData.y=q.position.y;return q});
  const fl=(a,c)=>{a-=L.ox;return Math.abs(a)<13.6&&c<-37&&c>-85.6?(a<-7.4&&c<-38.2&&c>-43.8?UPY+3.1:c<-64?PADY:UPY):-99};
  w.stave=new Bits(L.live,w.few?16:34,g=>bm(.5,2.4,.11,mt(WD),0,0,0,g),{floor:fl});w.drop=new Bits(L.live,w.few?50:130,g=>{ell(.5,.5,.5,mt(0x9ccbdc),0,0,0,g)},{floor:fl,ink:0,flat:1,streak:1});w.bits.push(w.stave,w.drop);w.wave=new Flood(L,-6.6,UPY,-41.5,[-13.5,-61.9,13.5,-37.1]);
  // inside the helicopter: a small cabin high above everything, with the town going by underneath
  const C=w.cabP=[0,78,-20],BL=0x35406c,DK=0x1f2544;w.cabin=liveG(L,g=>{bm(2.3,.12,3.4,mt(DK),0,-.06,-.1,g);bm(2.3,.1,3.4,mt(BL),0,1.92,-.1,g);bm(2.3,2,.12,mt(BL),0,.95,1.55,g);bm(.1,2,3.4,mt(BL),-1.12,.95,-.1,g);bm(.14,.3,3.4,mt(DK),-1.05,.9,-.1,g);
    for(const d of[-1.72,-.98])bm(.1,2,.16,mt(BL),1.12,.95,d,g);bm(.1,2,.34,mt(BL),1.12,.95,1.38,g);bm(.1,.22,3.4,mt(BL),1.12,1.84,-.1,g);bm(.12,.06,2.1,mt(0xffc23c),1.12,0,.2,g);bm(1.9,.4,.5,mt(0x6a3f4c),-.05,.25,1.22,g);bm(1.9,.66,.12,mt(0x6a3f4c),-.05,.8,1.46,g);bm(1.3,.4,.44,mt(0x6a3f4c),-.38,.25,-1.1,g);bm(1.3,.6,.1,mt(0x6a3f4c),-.38,.78,-1.32,g);
    bm(.62,1.9,.1,mt(DK),.78,.95,-1.42,g);bm(.5,.06,.06,mb(0xffd9a0),0,1.84,.3,g);for(const s of[-.5,.5]){bm(.56,1.1,.16,mt(DK),s,.95,-2.1,g);ell(.15,.17,.15,mt(0xe9e4d8),s,1.52,-2.15,g)}bm(2.2,.5,.1,mt(DK),0,.5,-2.9,g);for(let i=0;i<7;i++)bm(.12,.08,.02,mb([0x5affa0,0xffc23c,0xff6a4a][i%3]),-.8+i*.27,.62,-2.84,g);bm(.06,.5,.06,mt(0xffc23c),.98,1.2,-.9,g);bm(.05,.05,1.3,mt(0xffc23c),.98,1.66,.2,g)},C[0],C[1],C[2]);
  L.cols.push({min:new V3(L.ox+C[0]-1.1,C[1]-.3,C[2]-1.9),max:new V3(L.ox+C[0]+1.1,C[1],C[2]+1.5)});const t=ctex(512,512,(g,a)=>{g.fillStyle='#0b0d24';g.fillRect(0,0,a,a);for(let i=0;i<8;i++){g.fillStyle='#171b3e';g.fillRect(i*64+4,0,8,a);g.fillRect(0,i*64+30,a,8)}for(let i=0;i<70;i++){g.fillStyle=['#12163a','#161a40','#0f1230'][i%3];g.fillRect(Math.random()*a,Math.random()*a,20+Math.random()*30,20+Math.random()*30)}for(let i=0;i<620;i++){g.fillStyle=['#ffd08a','#ffb45a','#9fc4ff','#fff0c8'][Math.random()*4|0];g.globalAlpha=.3+Math.random()*.7;const x=Math.random()<.5?(Math.random()*8|0)*64+8:Math.random()*a;g.fillRect(x,Math.random()*a,2.4,2.4)}});
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3.2,5);w.town=new THREE.Mesh(new THREE.PlaneGeometry(290,460).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:t}));w.town.position.set(L.ox-85,52,-20);{const q=new THREE.Mesh(new THREE.PlaneGeometry(300,460).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x070a1e}));q.position.set(295,-.6,0);w.town.add(q)}L.live.add(w.town);w.sea=ACTS.light(L.live,L.ox+150,66,-84,.6)},
 set(m,i,w){w.fly=0;w.inside=false;w.cabin.visible=w.town.visible=false;w.sea.on=0;w.legs.visible=w.barrel.visible=true;for(const h of w.hoops){h.visible=true;h.position.y=h.userData.y;h.rotation.set(0,0,0)}w.wave.stop();w.hop=0;w.leak=0;w.caps=[]},
 step(m,dt,w){const o=m.L.ox,[x,z]=TANK;w.wave.step(dt);if(w.fly&&m.f.ht!=null)m.f.ht=Math.min(26,m.f.ht+dt*(1+w.fly));if(w.cabin.visible){w.town.material.map.offset.y+=dt*.016;w.town.position.y=52+Math.sin(clock*.5)*.4;ACTS.blink(w.sea,dt);if((w.ct=(w.ct||0)-dt)<=0&&locked){w.ct=.105;sfx.chop(.2)}w.glow=[_kw.set(o+w.cabP[0]+.1,w.cabP[1]+1.5,w.cabP[2]+.2),1.15,7,0xffcf9a]}
  for(let i=0;i<w.hop;i++){const h=w.hoops[i];if(!h.visible)continue;h.position.y-=dt*(2+i);h.rotation.x+=dt*.9;h.rotation.z+=dt*.5;if(h.position.y<UPY+3.2)h.visible=false}
  if(w.leak)ACTS.plume(w,'l',dt,w.leak,()=>{const a=rnd(.3,2.4);w.drop.add(new V3(o+x+Math.sin(a)*2.1,UPY+rnd(5,7.6),z+Math.cos(a)*2.1),new V3(Math.sin(a)*rnd(3,6),rnd(0,1.5),Math.cos(a)*rnd(3,6)),rnd(.1,.26),{life:1.6})});
  // whoever the water reaches goes with it
  if(w.wave.t>=0)for(const e of foes){if(!e.pts||e.state==='dead')continue;const dx=e.pos.x-o-w.wave.x,dz=e.pos.z-w.wave.z,d=Math.hypot(dx,dz);if(d<w.wave.r){setState(e,'dead');e.dead=0;e.bang.visible=false;e.fall=-Math.sin(e.yaw)*dx-Math.cos(e.yaw)*dz<0?1:-1;e.side=rnd(-.35,.35);let v=8;const ux=dx/d,uz=dz/d;e.act=(q,t)=>{updateFoe(q,t);v*=Math.exp(-t*1.1);q.pos.x=Math.max(o-13,Math.min(o+13,q.pos.x+ux*v*t));q.pos.z=Math.max(-61.4,Math.min(-37.6,q.pos.z+uz*v*t));q.root.position.copy(q.pos)}}}},
 burst(m,w){const o=m.L.ox,[x,z]=TANK,c=new V3(o+x,UPY+6.4,z);w.leak=0;w.barrel.visible=false;for(const h of w.hoops)h.visible=false;w.wave.go();m.shake=Math.max(m.shake,.03);at(c,()=>{sfx.boom(.7);sfx.groan&&sfx.groan();for(let i=0;i<4;i++)sfx.splash(2.4)},26);
  for(let i=0;i<w.stave.n;i++){const a=i/w.stave.n*6.283;w.stave.add(new V3(o+x+Math.sin(a)*2,UPY+rnd(5,7.4),z+Math.cos(a)*2),new V3(Math.sin(a)*rnd(3,8),rnd(0,4.5),Math.cos(a)*rnd(3,8)),1,{life:16})}
  for(let i=0;i<w.drop.n*.9;i++){const a=rnd(-.5,3.4);w.drop.add(new V3(o+x+rnd(-1.5,1.5),UPY+rnd(4.6,8),z+rnd(-1.5,1.5)),new V3(Math.sin(a)*rnd(2,10),rnd(-2,4),Math.cos(a)*rnd(2,10)),rnd(.25,.95),{life:rnd(1.4,2.6)})}
  for(let i=0;i<(w.few?8:20);i++)emit(worldFx,T.puff,new V3(o+x+rnd(-2,4),UPY+rnd(1,6),z+rnd(-3,3)),new V3(rnd(0,6),rnd(0,3),rnd(-5,5)),{s0:.8,s1:rnd(3,5),life:rnd(.8,1.5),drag:1.4,c:0xbfdfea,a:.5})},
 *open(s,m){const o=m.L.ox,k=s.me=ACTS.actor('kestrel'),j=ACTS.actor('juno');s.fk=1;s.fade(0,1.8);
  s.shot({from:[12.5,11,52],to:[10,8.4,45],look:[-1,3,4],fov:56,d:10,sky:'dusk',me:false});yield 1.2;s.title('Crosswind','The roof of the Exchange, thirty floors up. Sunset.');yield 2.6;
  yield s.line('wren','That is the Meridian, across the alley. Thirty floors, one lift, and Black Tide sits in the lobby. So we go over, not up.');
  j.put(o-4.6,0,-33.6,1.5).set({mode:'ground',gest:'cuffs',mood:'worry',look:[-9,1.6,-32.6]});const e=ACTS.extra(m,'raider',-9.6,0,-30.6,Math.PI);e.pts=[[o-7.4,-32.4,-1.2]];e.v=.8;
  s.shot({from:[-16,1.8,-34.3],to:[-15.2,1.7,-33.9],look:[-5.4,.95,-33.2],fov:36,d:9,sky:'pent',me:false});yield .5;yield s.line('juno','Twelve boxes. I counted them, and I signed for them. That is all I do. I count things!',{gap:.4});yield s.line('wren','Juno Farrow, twenty-six, owns a cat. Black Tide wants them gone by nightfall. That gives us forty minutes.');
  ACTS.gone(e);j.hide();k.put(o,0,43.9,0).set({look:[0,1.7,30]});yield s.fade(1,.3);s.first();s.fade(0,.6)},
 // untied
 *free(s,m){const c=m.people[0],{a,back}=ACTS.as(c,'juno'),o=m.L.ox;a.set({mode:'stand',look:'you',mood:'shock',gest:'hug'});s.face(a,.5);yield .6;
  yield s.line('juno','You came over the roof? I thought I had imagined the last hour. I am Juno. I signed for those containers, and I never even opened one.',{gest:'both'});
  const k=yield s.ask(['Who told you to sign?','Are you hurt?','(Hold out a hand)']);if(k===1)yield s.line('juno','Only my glasses. They bent my glasses. I know how that sounds.',{mood:'wry',gest:'mouth'});else if(k===2)yield s.line('juno','Yes. All right. Thank you. My legs will remember how this works.',{mood:'smile',gest:'give'});
  yield s.line('juno','It was a voice on the telephone that told me to sign. Old, and so very polite. I only ever ask nicely, it said.',{mood:'worry',gest:'chin',gap:.5});
  yield s.line('wren','Glad to have you, Juno. Kestrel, Rook has found us a helicopter. There is a pad above you. Get Juno there.',{radio:true,gap:.1});
  if(!s.ff){at(new V3(o-2,1,-18),()=>sfx.thunk(3),10);m.shake=.01}a.set({mood:'shock',gest:'idle',look:[-5.9,1.2,-24.6]});s.face([-5.9,1.3,-24.6],.45);yield .6;yield s.line('juno','That was the front door, was it not?',{gest:'hug',gap:.1});back()},
 *end(s,m){const w=m.def.w,o=m.L.ox,a=ACTS.actor('rook'),j=ACTS.actor('juno'),[x,z]=TANK,ex=[];yield s.fade(1,.3);m.timer=null;m.people[0].root.visible=false;for(const e of[...foes])ACTS.gone(e);m.open('lf',1);m.open('l2',1);
  if(!s.ff){m.f.ht=.01;ROOK.auto=99;ROOK.mute=1;const E=(t,ax,az,pts)=>{const e=ACTS.extra(m,t,ax,UPY,az,Math.PI);e.v=4.3;e.pts=pts.map(([u,v])=>[o+u,v]);ex.push(e);return e};
   s.fade(0,.3);w.fly=1.5;s.shot({from:[7.5,PADY+1.5,-65.5],to:[7.9,PADY+1.9,-65],look:[0,PADY+2,-73],lookTo:[0,PADY+8,-73],fov:58,d:3.2,sky:'roofs',me:false,hand:3});yield s.line('rook','Hold on to something. Preferably not to me.',{radio:true,gap:.3});
   E('runner',-10.6,-40.6,[[-7,-41],[-4.4,-47.4],[-2.5,-50.6]]);E('raider',-11.4,-41.4,[[-7.2,-41.2],[-4.6,-46.8],[-.6,-48.6]]);E('raider',-12.2,-40.4,[[-7.4,-41],[-9.8,-46],[-9.8,-50.6],[-5.2,-51.6]]);E('heavy',-12,-42.2,[[-7,-41.2],[-5.4,-46.6]]).v=2.7;E('runner',12,-60.8,[[8.8,-60.5],[2.6,-46.6]]);for(const e of ex)e.pts[e.pts.length-1][2]=rnd(-.3,.3);
   s.also(function*(){for(;;){yield rnd(.07,.2);if(w.wave.t>=0)return;const e=ex[Math.random()*ex.length|0];if(e.pts.length||e.state==='dead'||SCN.ff)continue;const p=new V3(e.pos.x+rnd(-.1,.1),UPY+1.5,e.pos.z-.6),h=w.heli.g.position.clone().add(new V3(rnd(-3,3),rnd(0,3),rnd(-2,2)));tracer(p,h);emit(worldFx,T.flash[0],p,_s0,{s0:.5,s1:.7,life:.05});at(p,()=>sfx.far(),9)}});
   s.shot({from:[2.5,PADY+13,-70],to:[2.2,PADY+14,-71],look:[-6,UPY+1.5,-46],fov:52,d:7,sky:'roofs',me:false,hand:2});yield .5;yield s.line('juno','There are five of them down there, and they have rifles!',{radio:true,gap:0});yield s.line('rook','Juno, you count things. How much water is in a tank like that?',{radio:true,gap:0});
   s.shot({from:[1.2,UPY+1,-55.2],to:[1.5,UPY+.9,-55.7],look:[-5.2,UPY+3.5,-46],fov:62,d:7,sky:'roofs',me:false,hand:2});s.rate=.55;
   for(let i=0;i<3;i++){yield .34;const p=new V3(o+x+1.3,UPY+5.1+i*.95,z-1.9);at(p,()=>{sfx.far&&sfx.far();sfx.thunk(5)},20);impact('metal',p,new V3(.5,.2,-.8).normalize());ACTS.gone;w.hop=i+1;w.leak=10+i*16}s.also(function*(){yield s.line('juno','Forty tonnes! Why?',{radio:true,gap:0})});yield .75;this.burst(m,w);yield .5;s.rate=.8;yield()=>w.wave.r>11.5;
   s.rate=1;s.shot({from:[5,PADY+15,-74],to:[5,PADY+17,-77],look:[-2,UPY,-49],fov:54,d:5,sky:'roofs',me:false,hand:2});yield 2;yield s.line('rook','No reason.',{radio:true,gap:.5});yield s.fade(1,.35)}
  ROOK.off();w.fly=0;m.f.ht=null;w.heli.g.visible=false;for(const e of ex)ACTS.gone(e);w.barrel.visible=false;w.leak=0;for(const h of w.hoops)h.visible=false;for(const b of w.bits)b.clear();
  // in the air
  const[cx,cy,cz]=w.cabP;w.cabin.visible=w.town.visible=true;s.first();s.cut=null;m.cols();s.stand(cx-.15,cy+.01,cz+.85,.15,1.25);a.put(o+cx+.8,cy+.02,cz-.15,-Math.PI/2).set({mode:'sit',seat:.06,look:[cx+9,cy-3,cz-6],gest:'knees',mood:'calm'});j.put(o+cx-.42,cy,cz-1.02,Math.PI).set({mode:'sit',seat:.45,look:'you',gest:'hug',mood:'worry'});
  s.face(j,.05);if(!s.ff)s.fade(0,.8);yield 1;yield s.line('juno','I did open one. Just one. I am a clerk, not a saint.',{gest:'talk'});yield s.line('juno','They were never weapons. They were gate controllers, for the tidal barrier. With those, somebody inside can open it, and nobody outside can close it.',{gest:'both'});
  const k=yield s.ask(['Who lives behind it?','When?','(Look at the map)']);if(k===0){yield s.line('juno','Nobody, soon. Half of the old town is empty already. Somebody keeps buying the houses, one by one.',{mood:'sad',gest:'talk'})}
  yield s.line('wren','Spring tide is at two o’clock. If Halden opens the barrier then, the old town is under four metres of sea.',{radio:true});if(k!==0)yield s.line('juno','Half of it is empty already. Somebody keeps buying the houses, one by one.',{mood:'sad',gest:'hug'});
  a.look='you';s.face(a,1);yield s.line('rook','Then I suppose we are not going home. Turning north.',{mood:'stern',gest:'knees',gap:.5});w.sea.on=1;w.sea.t=8;a.look=[cx+150,cy-11,cz-64];s.face([cx+150,cy-10,cz-74],1.6);yield 3.4;yield s.line('rook','What is that out there? There is no light on the chart.',{mood:'worry',gap:.9});yield s.fade(1,1)}};

/* ---------- Floodgate ---------- */
FLOOD.sc={cast:['kestrel','halden','rook','juno'],
 make(w,L){const o=L.ox,P0=w.pv=new V3(o+11,-2,-70);
  w.tow=cutOut(L,P0,(x,y,z)=>z>-81.4&&(z<-60.03||z<-59.5&&y>FG+.06)&&!(z<-80.9&&y<-1.1)&&Math.abs(x)<15.4);
  {const g=new THREE.Group(),C=[0x4e567e,0x454d72,0x5b638c];g.position.set(-11,0,0);bm(20.7,14.3,.12,mt(C[0]),0,-3.9,9.9,g);for(let i=0;i<26;i++)bm(rnd(1,3),rnd(.8,2),rnd(1,3),mt(C[i%3]),rnd(-10,10),-11.4+rnd(-.7,.9),rnd(-10,9),g,rnd(-.4,.4),rnd(0,3),rnd(-.4,.4));for(let i=0;i<22;i++)bm(.07,rnd(1,2.6),.07,mt(0x7a4a38),rnd(-10,10),-12.6,rnd(-10,9.6),g,rnd(-.5,.5),0,rnd(-.5,.5));g.traverse(q=>{if(q.isMesh)q.userData.noInk=true});fuse(g);toonify(g);casts(g);w.tow.add(g)}
  // what is left of it
  w.rest=liveG(L,g=>{const C=[0x4e567e,0x5b638c,0x454d72,0x6d7396];for(let i=0;i<4;i++)ACTS.heap(g,-12.6,-i*4.4,12.6,-i*4.4,1.8,i?1.9:3.1,w.few?14:28,C);for(const[x,h]of[[-10.2,2.4],[-5,1.1],[2,1.6],[9.8,2.9]]){bm(1.6,h,.45,mt(C[0]),x,h/2+1.4,1,g,0,0,rnd(-.06,.06));for(let i=0;i<3;i++)bm(.06,1.1,.06,mt(0x7a4a38),x-.5+i*.5,h+1.8,1,g,rnd(-.4,.4),0,rnd(-.5,.5))}},0,-1.2,-62);
  w.lump=new Bits(L.live,w.few?34:90,g=>{bm(1,.6,.7,mt(0x5b638c),0,0,0,g);bm(.5,.5,.6,mt(0x4e567e),.4,.1,.2,g);bm(.05,.05,1.3,mt(0x7a4a38),-.2,.1,.1,g)},{floor:(x,z)=>Math.abs(x-o)<13.6&&z>-59.8?FG:-99});w.spray=new Bits(L.live,w.few?50:130,g=>{ell(.5,.5,.5,mt(0x8fb0d0),0,0,0,g)},{floor:-99,ink:0,flat:1,streak:1});w.bits.push(w.lump,w.spray);
  w.heli=mkHeli(L);w.seat=liveG(L,g=>{bm(1,.46,.6,mt(0x7a5238),0,.23,0,g);bm(1.04,.06,.64,mt(0x69452f),0,.44,0,g);bm(.1,.48,.64,mt(0x3a3f5c),.3,.235,0,g)},-1.9,0,53.1);w.eye=ACTS.light(L.live,o+150,7,8,1.4)},
 set(m,i,w){this.stand(m,w);if(i===5)this.flee(m)},
 stand(m,w){w.t=-1;w.a=w.v=0;w.tow.visible=true;w.tow.position.copy(w.pv);w.tow.rotation.set(0,0,0);w.rest.visible=w.seat.visible=false;w.hv=null;w.heli.g.visible=false;w.eye.on=0;w.hit=0;w.al=0},
 // Halden runs ahead of you, hands tied
 flee(m){const a=ACTS.actor('halden'),o=m.L.ox;a.put(o+.5,FG,-72.6,Math.PI).set({gest:'cuffs',mood:'shock',look:null,mode:'stand'});a.go([[o+.4,-69],[o+1.5,-65.4],[o+1.5,-63],[o+.5,-61],[o+1.7,-57.4],[o+1.9,-50.6],[o-.8,-47]],4.5,Math.PI)},
 fly(w,dt,x,y,z,yaw){const g=w.heli.g;g.visible=true;g.position.set(x,y,z);g.rotation.order='YXZ';g.rotation.set(Math.sin(clock*1.3)*.03,yaw,Math.sin(clock*1.7)*.05);w.heli.rot.rotation.y+=dt*21;if((w.heli.ct-=dt)<=0&&locked){w.heli.ct=.105;sfx.chop(.34)}},
 step(m,dt,w){const o=m.L.ox;ACTS.blink(w.eye,dt);if(w.hv){const h=w.hv;h.t+=dt;const u=Math.max(0,h.t-h.up);this.fly(w,dt,o+h.p[0]+u*u*.5+Math.sin(clock*.9)*.25,h.p[1]+u*u*.9+Math.sin(clock*1.6)*.14,h.p[2]+u*1.2,h.yaw-u*.16)}
  // before it goes: shaking, plaster, sparks, and the blasts underneath
  const going=m.i===5&&A.state==='fight'&&!SCN.on,f=m.f;if(going){const k=f.t/f.lim;m.shake=Math.max(m.shake,.004+.016*k*k);ACTS.plume(w,'d',dt,9+k*16,()=>emit(worldFx,T.puff,new V3(P.pos.x+rnd(-5,5),FG+3.8,P.pos.z+rnd(-5,5)),new V3(0,-1.6,0),{s0:.14,s1:rnd(.7,1.3),life:1.3,drag:1,c:0x8c93b4,a:.6}));if(m.lz<-60)ACTS.plume(w,'e',dt,1+k*2,()=>{const p=new V3(P.pos.x+rnd(-5,5),FG+rnd(2,3.9),P.pos.z+rnd(-5,7));impact('metal',p,new V3(0,-1,0));at(p,()=>Math.random()<.5?sfx.shatter&&sfx.shatter():sfx.groan&&sfx.groan(),8)});if((f.bt=(f.bt??1.2)-dt)<=0){f.bt=rnd(1.7,2.8)*(1-k*.4);ACTS.bang(m,w,_kw.set(o+15,rnd(-1,3),rnd(-78,-63)),.8,{n:.8})}}
  if(w.t<0)return;
  // the fall itself: it leans out over the sea, the foot breaks, and it slides down
  w.t+=dt;const G=w.tow;w.v+=(w.a<.1?.05:.24)*(.35+w.a*2.4)*dt;w.a=Math.min(.85,w.a+w.v*dt);if(w.a>.16)w.al+=dt*(3.1+w.al*.5);const d=w.al;G.rotation.z=-w.a;G.rotation.x=w.a*.1;G.position.set(w.pv.x+d*.42,w.pv.y-d+(w.t<2.4?Math.sin(clock*47)*.03:0),w.pv.z-d*.08);
  if(d<19){ACTS.plume(w,'x',dt,13,()=>w.sm.add(new V3(o+rnd(-9,15),rnd(-1,2.5),rnd(-79,-60.5)),new V3(rnd(-1,3),rnd(.5,2.6),rnd(-1,2.4)),{s0:rnd(1,1.8),s1:rnd(2.6,4.6),life:rnd(1.6,3),tint:.3,drag:1.1}));ACTS.plume(w,'y',dt,16,()=>w.lump.add(new V3(o+rnd(-10,14),rnd(0,7),rnd(-79,-60.5)),new V3(rnd(0,5),rnd(0,5),rnd(-2,4)),rnd(.3,1.1),{life:5}));if((w.gt=(w.gt||0)-dt)<=0){w.gt=rnd(.6,1);at(new V3(o+6,0,-66),()=>{sfx.rubble(1.5);sfx.groan&&sfx.groan()},18)}}
  if(d>1.8&&d<17)ACTS.plume(w,'z',dt,w.few?40:70,()=>this.foam(w,o,1));if(!w.hit&&d>3.2){w.hit=1;m.shake=Math.max(m.shake,.05);at(new V3(o+20,0,-68),()=>{sfx.wave(1.6);sfx.boom(1.3);for(let i=0;i<4;i++)sfx.splash(2.4)},24);for(let i=0;i<(w.few?50:120);i++)this.foam(w,o,1.7)}
  if(d>13)w.rest.visible=true;if(d>21)G.visible=false},
 foam(w,o,k){const z=rnd(-83,-58),x=o+rnd(15,25);if(Math.random()<.45)w.spray.add(new V3(x,-2,z),new V3(rnd(-3,4)*k,rnd(5,13)*k,rnd(-4,4)*k),rnd(.15,.6)*k,{life:2.8});else emit(worldFx,T.puff,new V3(x,-2,z),new V3(rnd(-1,4)*k,rnd(3,9)*k,rnd(-3,3)*k),{s0:.7,s1:rnd(2.4,5)*k,life:rnd(1,1.9),g:6,drag:.5,c:Math.random()<.7?0xb9cfe6:0x86a6cc,a:.6})},
 *open(s,m){const o=m.L.ox,w=m.def.w,k=s.me=ACTS.actor('kestrel');s.fk=1;s.fade(0,1.8);sfx.thunder(1);
  s.shot({from:[46,13,70],to:[36,9,58],look:[4,3,-24],lookTo:[2,4,-40],fov:54,d:11,ease:0,sky:'storm',me:false});yield 1.3;s.title('Floodgate','The tidal barrier. Ten minutes to one, and the sea is rising.');yield 2.8;
  yield s.line('wren','Behind that wall there are two thousand people, asleep. In front of it there is the highest tide in thirty years.');yield s.line('juno','And in the middle, there is us.',{radio:true,gap:.4});
  w.hv={t:0,up:5.2,p:[-.4,4.42,55],yaw:.5};k.put(o+2.6,4.42,53.2,-.5).set({mode:'kneel',look:[-.4,5.6,55]});s.shot({from:[6.6,5.7,49.4],to:[6.2,6,48.4],look:[.7,5.7,54.4],fov:54,d:9,sky:'storm',hand:3});yield s.line('rook','This is as close as I can put her down in this wind. I will be back when it lets me.',{radio:true,gap:0});
  yield()=>w.hv.t>5.6;k.set({mode:'stand',gest:'wave',look:[6,16,58]});yield 2.3;yield s.fade(1,.3);w.hv=null;w.heli.g.visible=false;k.gesture('idle');s.first();s.fade(0,.6)},
 // face to face, in the glass office
 *talk(s,m){const o=m.L.ox,w=m.def.w,a=ACTS.actor('halden');m.timer=null;m.people[0].root.visible=false;a.put(o,FG,-77.1,Math.PI).set({look:'you',mood:'tired',gest:'cuffs'});s.face(a,.5);yield s.walk(.1,-75.1,.6);
  yield s.line('halden','You were the best one I ever trained, Kestrel. I told them you would come.');
  const k=yield s.ask(['Who did you tell?','Why did you do it?','(Say nothing)']);if(k===0)yield s.line('halden','I have never seen a face. Only a voice, and a light. You have no idea how much money is standing behind it.',{mood:'stern'});
  else if(k===1)yield s.line('halden','Because I have guarded this city for thirty years, and it has never once asked what it cost.',{mood:'stern'});else yield s.line('halden','No. I would not know what to say either.',{mood:'sad'});
  yield s.line('halden','There was a barrier before this one. Ask the city what it cost. Ask them how much they saved.',{mood:'stern',gap:.5});
  yield s.line('wren','Commander Halden, this is Wren. You are off shift.',{radio:true,gap:.5});a.look=[3,5.4,-72];yield s.line('halden','Wren. I gave you your first headset. I had so hoped you would be ill tonight.',{mood:'sad',gap:.7});
  if(!s.ff){ACTS.bang(m,w,_cv.set(o+15,0,-64),1.1);sfx.fall(4);m.shake=.04;s.also(function*(){for(let i=0;i<14;i++){yield .16;emit(worldFx,T.puff,new V3(o+rnd(-3,3),FG+3.8,-76+rnd(-2,3)),new V3(0,-1.6,0),{s0:.14,s1:1,life:1.4,drag:1,c:0x8c93b4,a:.6})}})}a.look=[8,4,-66];a.set({mood:'shock'});s.face([9,FG+1.4,-64],.35);yield 1.2;
  yield s.line('juno','That was the tower! Somebody has blown the foot off the tower!',{radio:true,gap:0});a.look='you';s.face(a,.5);yield s.line('halden','They close every line behind them. Even me.',{mood:'sad',gap:.1});yield s.line('wren','Get Halden out of there, Kestrel. Now!',{radio:true,gap:0});this.flee(m);s.face([.3,FG+1.4,-62],.3)},
 *end(s,m){const o=m.L.ox,w=m.def.w,a=ACTS.actor('halden'),r=ACTS.actor('rook'),j=ACTS.actor('juno'),k=s.me=ACTS.actor('kestrel');for(const e of[...foes])ACTS.gone(e);for(const d of['cl','cr','dl','dr','of'])m.L.doors[d].g.visible=false;for(const q of m.L.wheels)q.g.visible=false;
  if(!s.ff){yield s.fade(1,.15);k.put(o+1.5,FG,-57,Math.PI).go([[o+1.4,-53],[o+.7,-50.3]],4.4,Math.PI+.1);a.put(o+1.2,FG,-55.2,Math.PI);a.go([[o+1,-52.6],[o-.8,-49.6]],4.2,Math.PI);a.set({gest:'cuffs',mood:'shock',look:null});w.t=0;w.a=.01;w.v=.01;sfx.fall(6);
   for(const z of[-63,-70,-77])ACTS.bang(m,w,_cv.set(o+15.4,-.5,z),1.2,{n:1.1});s.shot({from:[-2.2,FG+1.1,-46.4],to:[-2.6,FG+1.35,-45.5],look:[1.2,FG+2.4,-60],lookTo:[3.6,FG+2,-60],fov:62,d:4.6,ease:0,sky:'storm',hand:4});s.fade(0,.15);yield 2;k.ty=0;a.ty=0;k.look=[6,4,-66];a.look=[6,4,-66];yield()=>w.a>.13;
   s.shot({from:[40,6,-43],to:[42,7,-42],look:[9,3,-68],lookTo:[13,1.5,-69],fov:48,d:7,sky:'storm',me:false,hand:3});yield()=>w.al>15;yield 1.2;
   s.shot({from:[-2,FG+1.75,-46],to:[-2.1,FG+1.9,-45.5],look:[1.6,FG+.7,-60],fov:58,d:6,sky:'storm'});yield 1.3;yield s.line('halden','Thirty years ago, it made the same sound.',{mood:'sad',gap:1.1});yield s.fade(1,.8)}
  else{w.t=-1;w.tow.visible=false;w.rest.visible=true}
  // on the road, out of the rain
  k.hide();s.first();s.cut=null;w.seat.visible=true;s.stand(.2,0,55.5,.2);a.put(o-1.9,0,53.1,Math.PI+.72).set({mode:'sit',seat:.46,look:[-2,.4,55.6],gest:'cuffs',mood:'tired'});r.put(o-.3,0,52.2,Math.PI+.1).set({look:a,gest:'cross',mood:'stern'});j.put(o+1.5,0,52.9,Math.PI-.4).set({look:[9,1.5,30],gest:'hug',mood:'worry'});
  s.face(a,.05);if(!s.ff)s.fade(0,1);yield 1.3;a.look='you';yield s.line('halden','They leave Port Aster at four, on the night express. Ask them who gave the orders. I only opened the doors.');
  const q=yield s.ask(['Who are they?','Whose voice was it?','(Look away)']);if(q===0)yield s.line('halden','People who carry cases, for people who own ships. You will know them by their coats.',{mood:'tired'});else if(q===1)yield s.line('halden','Old. Patient. Somebody who knew this barrier better than I do.',{mood:'worry'});else yield s.line('halden','That is what I did, too.',{mood:'sad'});
  j.look=[-40,2,20];s.face(j,1);yield s.line('juno','The old town never even woke up.',{mood:'smile',gap:.4});j.look='you';yield s.line('wren','Then let it sleep. Kestrel, how do you feel about trains?',{radio:true});r.look=[60,5,30];s.face(r,1);yield s.line('rook','Wren. That light is back.',{mood:'worry',gap:.5});yield s.fade(1,.5);
  w.eye.on=1;w.eye.t=8;s.me=k;k.put(o+7.3,0,33,-Math.PI/2).set({look:[90,5,18],gest:'idle',mode:'stand'});s.shot({from:[3.2,1.9,37.2],to:[3.7,2.1,36.5],look:[30,2.5,23],fov:46,d:12,sky:'storm'});s.fade(0,.8);yield 3;yield s.line('wren','I know. I can see it from here.',{gap:1.2});yield s.line('wren','Long. Short, short. Long.',{gap:1});s.title('End of chapter one','Spring Tide');yield 4;yield s.fade(1,1.4)}};
