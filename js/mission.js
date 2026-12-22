// Firing Line: the mission runner (stages, checkpoints, radio, use prompts, waypoint, briefing, weather, results).
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
Object.assign(sfx,{
 radio(){if(!AC)return;const t=AC.currentTime;nz(t,.07,'bandpass',2600,3,.16,.06);osc(t+.05,'square',1350,0,.035,.05)},
 powerDown(){if(!AC)return;const t=AC.currentTime;osc(t,'sawtooth',150,28,.3,1.1);nz(t,.12,'lowpass',900,1,.5,.1);this.click(t+.02,300)},
 doorS(){if(!AC)return;const t=AC.currentTime;nz(t,.45,'bandpass',500,1.2,.3,.4);osc(t+.32,'sine',110,50,.4,.16)},
 creak(){if(!AC)return;const t=AC.currentTime,f=rnd(70,110);osc(t,'sawtooth',f,f*rnd(1.2,1.5),.035,rnd(.7,1.2));nz(t+.1,.8,'bandpass',rnd(300,480),9,.1,.7)},
 horn(){if(!AC)return;const t=AC.currentTime;for(const f of[98,131,165])osc(t,'sawtooth',f,f*.99,.13,2.6)},
 splash(){if(!AC)return;const t=AC.currentTime;nz(t,.6,'lowpass',1400,.7,.7,.5)}});

/* ---------- people: the captain's body, and radio portraits ---------- */
const CAPC={coat:sm(0x27346b),coat2:sm(0x1e2856),shirt:sm(0xf3efe8),skin:sm(0xd99a72),hair:sm(0x7a3b2e),cap:sm(0xf3efe8),gold:sm(0xffc23c),dark:sm(0x1c1c2c),eye:sm(0x2a2338)};
const CAP=()=>{const arm=(g,s,el,ha)=>{seg(P3(s*.18,0,0),P3(...el),.058,.047,CAPC.coat,g);seg(P3(...el),P3(...ha),.046,.036,CAPC.coat2,g);ell(.036,.04,.045,CAPC.skin,...ha,g);const q=P3(...el).lerp(P3(...ha),.86);ell(.044,.03,.044,CAPC.gold,q.x,q.y,q.z,g)};return{
 torso:bakePart(g=>{ell(.15,.1,.11,CAPC.dark,0,0,0,g);seg(P3(0,.02,0),P3(0,.3,0),.14,.15,CAPC.coat,g);for(const s of[-1,1])ell(.075,.065,.078,CAPC.coat,s*.165,.42,0,g);ext([[-.11,.28],[.125,.28],[.11,.44],[-.09,.46]],.29,CAPC.coat,g,.03);bm(.07,.2,.02,CAPC.shirt,0,.37,-.135,g,-.1);bm(.026,.16,.02,CAPC.dark,0,.36,-.147,g,-.1);for(const s of[-1,1])for(const y of[.12,.2,.28])ell(.013,.013,.01,CAPC.gold,s*.065,y,-.15,g);seg(P3(0,.42,0),P3(0,.51,0),.05,.05,CAPC.skin,g)}),
 head:bakePart(g=>{ell(.092,.118,.105,CAPC.skin,0,.1,-.005,g);ell(.104,.11,.108,CAPC.hair,0,.115,.022,g);ell(.05,.05,.05,CAPC.hair,0,.03,.12,g);for(const s of[-1,1]){ell(.013,.02,.008,CAPC.eye,s*.036,.1,-.104,g);bm(.035,.007,.01,CAPC.hair,s*.037,.135,-.106,g,0,0,s*-.12)}ell(.012,.015,.018,CAPC.skin,0,.075,-.112,g);bm(.03,.006,.008,CAPC.eye,0,.045,-.1,g);
   const q=new THREE.Mesh(new THREE.CylinderGeometry(.135,.108,.055,18),CAPC.cap);q.position.set(0,.205,.0);g.add(q);const r=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.04,18),CAPC.coat2);r.position.set(0,.168,0);g.add(r);ext([[.08,.15],[.17,.135],[.17,.145],[.08,.162]],.15,CAPC.dark,g,.004);ell(.022,.022,.01,CAPC.gold,0,.18,-.112,g)},.006),
 arms:bakePart(g=>{arm(g,1,[.24,-.2,.05],[.2,-.12,.33]);arm(g,-1,[-.24,-.2,.05],[-.2,-.12,.33])},.007),
 tied:bakePart(g=>{arm(g,1,[.23,-.22,-.1],[.03,-.34,-.17]);arm(g,-1,[-.23,-.22,-.1],[-.03,-.34,-.17]);bm(.11,.05,.08,CAPC.gold,0,-.33,.17,g)},.007),
 thigh:bakePart(g=>{seg(P3(0,-.02,0),P3(0,-LEG+.03,0),.082,.06,CAPC.dark,g)}),
 shin:bakePart(g=>{seg(P3(0,0,0),P3(0,-LEG+.06,0),.06,.048,CAPC.dark,g);ext([[-.075,-LEG],[.15,-LEG],[.15,-LEG+.045],[.05,-LEG+.09],[-.07,-LEG+.09]],.085,CAPC.dark,g,.012)})}};
const FACES={};
function drawFace(id){const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d'),F=(col,f)=>{g.fillStyle=col;g.beginPath();f();g.fill()},L=(col,w,f)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();f();g.stroke()};
  const m=id==='marr',ink='#1d1a30',skin=m?'#dfa078':'#f2c9a6',sh=m?'#c07f5c':'#d9a27f',hair=m?'#7a3b2e':'#2f8f97',top=m?'#27346b':'#3b4a86';
  g.fillStyle=m?'#c8503a':'#ff7a2a';g.fillRect(0,0,160,160);F(m?'#e0704f':'#ffa04e',()=>{g.moveTo(0,160);g.lineTo(0,80);g.lineTo(160,10);g.lineTo(160,160)});
  F(hair,()=>g.ellipse(80,78,m?46:52,m?50:56,0,0,7));if(!m)F(hair,()=>{g.moveTo(30,80);g.lineTo(24,128);g.lineTo(48,120);g.lineTo(112,120);g.lineTo(136,128);g.lineTo(130,80)});
  F(top,()=>{g.moveTo(10,160);g.quadraticCurveTo(18,126,62,122);g.lineTo(98,122);g.quadraticCurveTo(142,126,150,160)});F(sh,()=>{g.moveTo(66,100);g.lineTo(94,100);g.lineTo(96,128);g.lineTo(80,140);g.lineTo(64,128)});if(m)F('#f3efe8',()=>{g.moveTo(60,124);g.lineTo(80,146);g.lineTo(100,124);g.lineTo(108,130);g.lineTo(88,160);g.lineTo(72,160);g.lineTo(52,130)});
  F(skin,()=>{g.moveTo(46,66);g.quadraticCurveTo(44,98,62,112);g.quadraticCurveTo(80,126,98,112);g.quadraticCurveTo(116,98,114,66);g.quadraticCurveTo(80,36,46,66)});
  for(const s of[-1,1]){const x=80+s*17;F('#fff',()=>g.ellipse(x,82,9.5,m?7.5:10.5,0,0,7));F(m?'#4a7a4a':'#d0562a',()=>g.ellipse(x+1,83,5.5,m?6.5:8.5,0,0,7));F(ink,()=>g.ellipse(x+1,84,2.8,4.4,0,0,7));F('#fff',()=>g.arc(x+3,79,2,0,7));L(ink,3.4,()=>{g.moveTo(x-10*s*-1,77);g.quadraticCurveTo(x,m?71:67,x+11*s,76)});L(hair,3.4,()=>{g.moveTo(x-8*s,m?66:62);g.lineTo(x+9*s,m?64:60)})}
  L(sh,2.4,()=>{g.moveTo(80,90);g.lineTo(77,97);g.lineTo(81,98)});L(ink,2.4,()=>{g.moveTo(73,107);g.quadraticCurveTo(80,110,88,106)});
  if(m){L(sh,2,()=>{g.moveTo(54,98);g.lineTo(60,103);g.moveTo(106,98);g.lineTo(100,103)});F('#f3efe8',()=>g.ellipse(80,34,54,20,0,0,7));F('#1e2856',()=>g.rect(40,40,80,13));F(ink,()=>{g.moveTo(40,52);g.quadraticCurveTo(80,72,120,52);g.quadraticCurveTo(80,60,40,52)});F('#ffc23c',()=>g.arc(80,45,7,0,7))}
  else{F(hair,()=>{g.moveTo(40,74);g.quadraticCurveTo(42,28,82,26);g.quadraticCurveTo(122,28,120,74);g.lineTo(108,56);g.lineTo(98,66);g.lineTo(88,50);g.lineTo(74,66);g.lineTo(64,52);g.lineTo(52,70)});L('#56c0c6',5,()=>{g.moveTo(58,42);g.quadraticCurveTo(72,32,88,34)});L(ink,6,()=>{g.arc(80,74,52,Math.PI*1.08,Math.PI*1.92)});F(ink,()=>g.ellipse(30,82,10,15,0,0,7));F('#ffc23c',()=>g.ellipse(28,82,5,9,0,0,7));L(ink,3.4,()=>{g.moveTo(32,94);g.quadraticCurveTo(38,112,60,110)});F(ink,()=>g.ellipse(62,109,6,4,0,0,7))}
  g.strokeStyle=ink;g.lineWidth=6;g.strokeRect(0,0,160,160);return c.toDataURL()}
const NAMES={wren:'Wren · control',marr:'Captain Marr'};

/* ---------- runner ---------- */
// light for each part of the level: background/fog colour, fog far, fill from above/below, fill level, key colour, key level, light on the gun
const LOOKS={out:[0x0c1229,120,0x7f98ea,0x20275a,.27,0xa9c0ff,.3,.5],car:[0x0c1229,75,0x93a2ea,0x333a78,.24,0xffe2bd,.17,.62],lounge:[0x0c1229,90,0xc2b2dc,0x4a3e6e,.26,0xffdcaa,.19,.68],dark:[0x060919,45,0x5f78dc,0x191b48,.2,0x7088ea,.14,.4],bridge:[0x0c1229,140,0x7f98ea,0x262e66,.26,0xa4bcff,.24,.58]};
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const MS={def:null,L:null,Z:null,zones:[],i:0,S:null,f:{},timer:null,count:null,goal:null,power:true,lines:[],line:null,useAt:null,held:0,stats:null,dmg:0,deaths:0,lx:0,ly:0,lz:0,cap:null,capHits:0,turn:0,mix:null,
 /* -- called by the script -- */
 foe(z,x,zz,o={}){const e=mkFoe(this.L.ox+x,zz,o.yaw??Math.PI,this.Z[z],o.t);e.look=o.look;if(o.route){e.route=o.route.map(([a,b])=>new V3(this.L.ox+a,e.pos.y,b));e.ri=-1;e.wait=rnd(.2,1)}if(o.awake)setState(e,'react',rnd(.05,.4)+(o.slow||0));if(o.off)e.off=true;return e},
 deckCrew(off){for(const[x,z,r,t]of this.def.crew)this.foe('deck',x,z,{t,yaw:z<20?Math.PI*.9:Math.PI,route:r,look:Math.PI,off})},
 alive:()=>foes.filter(e=>e.state!=='dead').length,
 open(id,now){const D=this.L.doors[id];if(D.open)return;D.open=true;if(now)D.k=1;this.cols()},
 say(who,text){this.lines.push([who,text])},
 tip(t){this.tipT=9;this.tipS=t},
 obj(t){$('objt').textContent=t;$('obj').classList.remove('new');void $('obj').offsetWidth;$('obj').classList.add('new')},
 use(x,z,y,label,hold,fn){this.useAt={x:this.L.ox+x,y,z,label,hold,fn};this.held=0},
 captain(mode){let c=this.cap;if(!c){const F=CAP();c=this.cap=mkFoe(this.L.ox,-58.7,0,this.Z.bridge,'raider',F);c.tied=new THREE.Group();c.tied.add(new THREE.Mesh(F.tied[0],c.mat),new THREE.Mesh(F.tied[1],inkMat));c.tied.position.y=.46;c.up.add(c.tied);for(const h of c.hit)h.userData={kind:'friend'}}
   c.root.visible=!!mode;c.mode=mode;if(!mode)return;const t=mode==='tied';c.tied.visible=t;c.arms.visible=!t;c.c=t?1.25:0;c.yaw=t?Math.PI:0;c.pos.set(this.L.ox,7.8,t?-58.5:-59.28);c.ready=0;poseFoe(c,0)},
 win(){arenaOver(true)},
 /* -- engine -- */
 cols(){colliders=this.L.cols.concat(Object.values(this.L.doors).filter(d=>!d.open).map(d=>d.col))},
 shootable(){const o=[];for(const d of Object.values(this.L.doors))o.push(...d.parts);if(this.cap&&this.cap.mode)o.push(...this.cap.hit);return o},
 friendHit(){if(A.state!=='fight')return;this.capHits++;if(this.capHits>1)this.over(false,'You hit the captain');else pop('Check your fire!',true)},
 foeDown(){this.kills++},
 load(def){this.def=def;if(!this.L){this.L=buildFerry();this.Z=ferryZones(this.L);this.zones=Object.values(this.Z);this.sky();const o=this.L.ox;
   this.light={lamps:bakeLamps(this.L.lamps,this.L.cols,o-13,-63,o+13,66,5.3),dir:new V3(.42,1,-.5).normalize(),casters:[casterFrom(this.L.shapes,b=>b.min.y<4.4&&b.max.z>9&&b.max.y>.05),casterFrom(this.L.shapes,b=>b.max.y>5.7&&b.max.z<11&&b.min.y<(b.max.z<-45.5?10.2:8.9))]}}
  this.keep={colliders,statics,bg:scene.background.clone(),fog:[scene.fog.color.clone(),scene.fog.near,scene.fog.far],hemi:[hemi.color.clone(),hemi.groundColor.clone(),hemi.intensity],sun:[sun.color.clone(),sun.intensity]};lightWorld(this.light);
  statics=this.L.statics;this.cols();this.L.root.visible=true;this.mix=null},
 unload(){if(!this.keep)return;const k=this.keep;colliders=k.colliders;statics=k.statics;scene.background.copy(k.bg);scene.fog.color.copy(k.fog[0]);scene.fog.near=k.fog[1];scene.fog.far=k.fog[2];hemi.color.copy(k.hemi[0]);hemi.groundColor.copy(k.hemi[1]);hemi.intensity=k.hemi[2];sun.color.copy(k.sun[0]);sun.intensity=k.sun[1];vmLevel=.72;lightWorld(RANGE_LIGHT);
  this.keep=null;this.L.root.visible=false;if(this.cap)this.captain(null);this.lines=[];this.line=null;$('radio').style.display='none';document.body.classList.remove('mission','over');for(const w of Object.values(WEP)){w.ammo=w.mag;w.reserve=w.res;w.sil=false;w.silT=0}},
 brief(){const s=S.ferry||{},cp=s.cp>0&&this.stagesOf()[s.cp]?.cp?s.cp:0;$('bcont').style.display=cp?'':'none';if(cp)$('bcont').textContent='Continue: '+this.stagesOf()[cp].name;$('bmedal').innerHTML=s.medal?`Best result: <b>${s.medal}</b> in ${fmtT(s.time)}`:'Not completed yet';$('menu').style.display='none';$('brief').style.display='grid';$('bgo').focus()},
 stagesOf:()=>FERRY.stages,
 start(i){$('brief').style.display='none';if(A.on)arenaLeave();quitRange();this.load(FERRY);A.on=true;A.mode='mission';document.body.classList.remove('course');document.body.classList.add('arena','mission');
  Object.assign(A,{shots:0,hits:0,heads:0,kills:0,t:0});this.deaths=0;this.kills=0;this.dmg=0;this.fromStart=i===0;this.snap=null;this.goCp(i);IS_TOUCH?touchStart():lock()},
 // stand at a checkpoint with the level as it was when the player first reached it
 goCp(i){clearFoes();const s=this.def.stages[i],sn=this.snap,c=s.cp;Object.assign(A,{state:'fight',hp:100,ar:50,hurtA:0,flinch:0,queue:0,camp:0,blind:0,anchor:null});
  P.pos.set(this.L.ox+c.pos[0],c.pos[1],c.pos[2]);P.vel.set(0,0,0);P.yaw=c.yaw;P.pitch=0;P.h=1.8;P.eye=0;
  for(const[k,w]of Object.entries(WEP)){w.ammo=w.mag;w.reserve=Math.max(sn?sn[k]:w.res,k==='rifle'?60:24);w.rl=0;w.recoil=0;w.silT=0;if(i<2)w.sil=true}
  for(const D of Object.values(this.L.doors)){D.open=(s.open||[]).includes(D.id);D.k=D.open?1:0}this.cols();
  for(const it of this.L.items)it.g.visible=it.stage>=Math.min(i,6);
  this.power=i<4;this.capHits=0;if(this.cap)this.captain(null);this.turn=0;this.lines=[];this.line=null;this.lineT=0;$('radio').style.display='none';this.tipT=0;document.body.classList.remove('over');$('res').style.display='none';msg('');
  this.enter(i,true);hudAmmo();hudVit();touchUI()},
 enter(i,retry){const s=this.def.stages[i];this.i=i;this.S=s;this.f={};this.timer=null;this.count=null;this.useAt=null;this.goal=s.goal||null;this.obj(s.obj);
  if(s.cp){this.cp=i;if(!retry){this.snap={hp:A.hp,ar:A.ar,rifle:WEP.rifle.reserve,pistol:WEP.pistol.reserve};pop('Checkpoint')}if(!(S.ferry.cp>=i)||!this.fromStart){S.ferry={...S.ferry,cp:i};save()}}
  s.enter(this,retry)},
 retry(){if(A.state==='won'){this.deaths=0;this.dmg=0;this.fromStart=true;this.snap=null;Object.assign(A,{shots:0,hits:0,heads:0,kills:0,t:0});this.goCp(0)}else this.goCp(this.cp)},
 over(win,why){A.state=win?'won':'dead';document.body.classList.add('over');msg('');this.useAt=null;const e=$('res'),acc=A.shots?Math.round(A.hits/A.shots*100):0,again=IS_TOUCH?'Tap RETRY':'Press E';
  if(!win){this.deaths++;mouseDown=false;adsWant=false;cur.rl=0;sfx.buzz();e.innerHTML=`<h2>${why||'You went down'}</h2><p>${again} to go again from ${this.def.stages[this.cp].name.toLowerCase()}.</p>`}
  else{const full=this.fromStart,medal=full&&!this.deaths&&acc>=50&&A.t<this.def.goldT?'gold':this.deaths<=2&&full?'silver':'bronze',rank={gold:3,silver:2,bronze:1},o=S.ferry;
   if(!o.medal||rank[medal]>rank[o.medal]||(medal===o.medal&&A.t<o.time))S.ferry={medal,time:+A.t.toFixed(1),cp:0};else S.ferry={...o,cp:0};save();
   const col={gold:'#ffc23c',silver:'#cfd6ea',bronze:'#d08a56'}[medal];
   e.innerHTML=`<h2><svg width="34" height="40" viewBox="0 0 34 40" style="vertical-align:-10px;margin-right:10px"><path d="M8 0h7l5 14h-7zM19 0h7l-5 14h-7z" fill="#ff7a2a"/><circle cx="17" cy="26" r="13" fill="${col}"/><circle cx="17" cy="26" r="8.5" fill="none" stroke="#1d1a30" stroke-opacity=".45" stroke-width="2"/></svg>Night Ferry complete: ${medal}</h2><div class="g"><div><b>${fmtT(A.t)}</b><span>time</span></div><div><b>${acc}%</b><span>accuracy</span></div><div><b>${A.heads}</b><span>headshots</span></div><div><b>${this.deaths}</b><span>deaths</span></div></div><p>${full?this.def.par:'Start from the stern ramp to earn silver or gold.'} ${again} to play again.</p>`}
  e.style.display='block';touchUI()},
 look(){const x=this.lx,y=this.ly,z=this.lz;if(z<-49.1)return'bridge';if(z>45.8||z<-45.9||(x>6.15&&y>-9&&z<-11.7&&y<9))return'out';if(z>9.9||y<5.4)return'car';return this.power?'lounge':'dark'},
 update(dt){const L=this.L;this.lx=P.pos.x-L.ox;this.ly=P.pos.y;this.lz=P.pos.z;
  this.scenery(dt);
  for(const D of Object.values(L.doors)){const t=D.open?1:0;if(D.k!==t){D.k+=Math.sign(t-D.k)*Math.min(Math.abs(t-D.k),dt*2.2)}const k=D.k*D.k*(3-2*D.k);D.g.position.set(D.home.x+D.slide[0]*k,D.home.y,D.home.z+D.slide[1]*k)}
  // radio, one line at a time
  if(this.line){this.lineT-=dt;if(this.lineT<=0){this.line=null;$('radio').style.display='none'}}
  if(!this.line&&this.lines.length){const[w,t]=this.line=this.lines.shift();this.lineT=Math.max(2.8,1.2+t.length*.052);$('rface').src=FACES[w]||(FACES[w]=drawFace(w));$('rname').textContent=NAMES[w];$('rtext').textContent=t;$('radio').style.display='flex';sfx.radio()}
  if(this.tipT>0){this.tipT-=dt;if(!this.useNow){$('use').style.display='block';$('uset').textContent=this.tipS}}
  if(A.state==='fight'){
   if(this.ly<-2.2){sfx.splash();const gap=this.lx>5&&this.lz<0,q=gap?[7.9,6,-32]:this.def.stages[this.cp].cp.pos;P.pos.set(L.ox+q[0],q[1],q[2]);P.vel.set(0,0,0);P.yaw=gap?0:P.yaw;hurtPlayer(20,P.pos.clone().add(new V3(0,0,1)));if(A.state!=='fight')return;pop('Missed the jump',true)}
   for(const it of L.items)if(it.g.visible&&Math.abs(it.pos.y-P.pos.y)<1.2&&Math.hypot(it.pos.x-P.pos.x,it.pos.z-P.pos.z)<1){
     if(it.type==='med'){if(A.hp>=100&&A.ar>=50)continue;A.hp=Math.min(100,A.hp+45);A.ar=Math.min(50,A.ar+25);sfx.heal();pop('+45 health');hudVit()}
     else{if(WEP.rifle.reserve>=90&&WEP.pistol.reserve>=36)continue;WEP.rifle.reserve=Math.min(90,WEP.rifle.reserve+60);WEP.pistol.reserve=Math.min(36,WEP.pistol.reserve+24);sfx.magIn();pop('Ammo');hudAmmo()}it.g.visible=false}
   for(const e of foes)if(e.state==='dead'&&!e.loot&&Math.abs(e.pos.y-P.pos.y)<1&&Math.hypot(e.pos.x-P.pos.x,e.pos.z-P.pos.z)<1.3){e.loot=1;if(WEP.rifle.reserve<90){WEP.rifle.reserve=Math.min(90,WEP.rifle.reserve+12);sfx.magOut();pop('+12 rounds');hudAmmo()}}
   if(this.S.tick(this,dt))this.enter(this.i+1,false)}
  this.hud(dt)},
 hud(dt){
  $('objc').textContent=this.timer!=null?Math.ceil(this.timer):this.count?`${this.count} left`:'';
  // use prompt: near it and looking its way
  let u=this.useAt,near=false;if(u&&A.state==='fight'){const dx=u.x-P.pos.x,dz=u.z-P.pos.z,d=Math.hypot(dx,dz);near=d<2.1&&Math.abs(P.pos.y-u.y)<1.2&&(d<.9||(-Math.sin(P.yaw)*dx-Math.cos(P.yaw)*dz)/d>.35)}
  this.useNow=near;document.body.classList.toggle('canuse',near);
  if(near){$('use').style.display='block';$('uset').innerHTML=IS_TOUCH?u.label:`<kbd>E</kbd> ${u.hold?'Hold: ':''}${u.label}`;if(K.KeyE){this.held+=dt;if(this.held>=u.hold){this.useAt=null;this.held=0;K.KeyE=false;u.fn()}}else this.held=0;$('useb').style.width=(u.hold?Math.min(1,this.held/u.hold)*100:0)+'%'}
  else{this.held=0;$('useb').style.width='0';if(!(this.tipT>0))$('use').style.display='none'}
  // waypoint
  const w=$('way');if(!this.goal||A.state!=='fight'){w.style.display='none';return}
  const g=new V3(this.L.ox+this.goal[0],this.goal[1],this.goal[2]),d=g.distanceTo(cam.position),v=g.applyMatrix4(cam.matrixWorldInverse),back=v.z>-.1;v.applyMatrix4(cam.projectionMatrix);let x=v.x,y=v.y;if(back){x=-x;y=-.7;const m=Math.max(Math.abs(x),.01);x=x/m*.92}
  x=Math.max(-.92,Math.min(.92,x));y=Math.max(-.62,Math.min(.66,y));w.style.display='block';w.style.transform=`translate(${(x+1)/2*innerWidth}px,${(1-y)/2*innerHeight}px)`;w.style.opacity=Math.max(.25,Math.min(1,(d-2)/4))*(ads>.5?.35:1);$('wayd').textContent=Math.round(d)+' m'},
 sky(){const L=this.L,o=L.ox;
  this.sea=new THREE.Mesh(new THREE.PlaneGeometry(500,500).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:waveT()}));this.sea.material.map.repeat.set(42,42);this.sea.position.set(o,-3.7,0);L.root.add(this.sea);
  this.rain=makeRain(IS_TOUCH?420:800,[[o-9.6,-1,10,o+9.6,5.9,45.7],[o-9.5,2,-25.3,o+6.2,9.3,10],[o-12.2,7,-61.5,o+12.2,10.9,-46.7]]);L.root.add(this.rain);
  // everything that turns when the ship does
  const E=this.env=new THREE.Group();E.position.set(o,0,-55);L.root.add(E);
  const st=[];for(let i=0;i<260;i++){const a=Math.random()*6.28,h=.18+Math.random()*1.1;st.push(Math.cos(a)*Math.cos(h)*185,Math.sin(h)*185,Math.sin(a)*Math.cos(h)*185)}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(st,3));E.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xdfe7ff,size:1.5,sizeAttenuation:false,fog:false})));
  const moon=new THREE.Mesh(new THREE.CircleGeometry(9,36),new THREE.MeshBasicMaterial({color:0xfff3d2,fog:false}));moon.position.set(95,78,-120);moon.lookAt(0,0,0);E.add(moon);
  const sk=new THREE.Mesh(new THREE.CylinderGeometry(178,178,30,48,1,true),new THREE.MeshBasicMaterial({map:skylineT(),transparent:true,side:THREE.BackSide,fog:false,depthWrite:false}));sk.material.map.repeat.set(2,1);sk.material.map.wrapS=THREE.RepeatWrapping;sk.position.y=10;E.add(sk);
  const H=this.wall=new THREE.Group(),bx=(w,h,d,x,y,z,m)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);H.add(q);return q};
  const wm=new THREE.MeshToonMaterial({color:new THREE.Color(0x8f98ba).convertSRGBToLinear(),gradientMap:grad});bx(150,9,8,0,.5,0,wm);bx(150,1,8.6,0,5.4,0,mb(0xc7cde2));for(let i=-9;i<=9;i++){bx(1.4,8,1,i*7.6,.2,4.4,wm);bx(.5,2.4,.5,i*7.6,6.8,3,mb(0x3a4170));bx(.8,.5,.8,i*7.6,8.1,3,mb(i%2?0xff5a4a:0xffe2a8))}
  const lt=new THREE.Mesh(new THREE.CylinderGeometry(1.8,2.8,16,16),new THREE.MeshBasicMaterial({color:0xf3efe8}));lt.position.set(30,12,0);H.add(lt);for(const y of[8,14])bx(4.6,1.6,4.6,30,y,0,mb(0xc8503a));bx(2.6,2.2,2.6,30,21,0,mb(0xffe9a0));bx(3.2,.6,3.2,30,22.4,0,mb(0xc8503a));E.add(H);
  L.root.traverse(q=>{if(q.isMesh)q.updateMatrixWorld()})},
 scenery(dt){const k=this.look(),t=LOOKS[k],c=(h)=>new THREE.Color(h),f=this.mix?Math.min(1,dt*(k==='dark'?9:4)):1;this.mix=k;
  scene.background.lerp(c(t[0]),f);scene.fog.color.lerp(c(t[0]),f);scene.fog.near+=(16-scene.fog.near)*f;scene.fog.far+=(t[1]-scene.fog.far)*f;hemi.color.lerp(c(t[2]),f);hemi.groundColor.lerp(c(t[3]),f);hemi.intensity+=(t[4]-hemi.intensity)*f;sun.color.lerp(c(t[5]),f);sun.intensity+=(t[6]-sun.intensity)*f;vmLevel=t[7];
  const on=this.power?1:0;this.L.lampM.color.setRGB(.03+.97*on,.03+.82*on,.06+.56*on);const bl=!this.power&&(clock%1.4)<.8;this.L.redM.color.setRGB(bl?1:.06,bl?.06:.01,bl?.04:.01);LT.ltK.value+=(on-LT.ltK.value)*Math.min(1,dt*14);LT.ltEm.value.setRGB(1,.16,.1).multiplyScalar(this.power?0:bl?1.15:.12);
  this.rain.material.uniforms.t.value=clock%1000;this.rain.material.uniforms.c.value.copy(cam.position);this.sea.material.map.offset.y=(clock*.055)%1;this.sea.material.map.offset.x=Math.sin(clock*.1)*.02;
  const h=this.timer!=null?1-this.timer/60:A.state==='won'?1.15:0;this.turn+=(h-this.turn)*Math.min(1,dt*1.5);const e=this.turn*this.turn*(3-2*Math.min(1,this.turn));this.env.rotation.set(-this.rockP,-e*1.25,-this.rockR);this.sea.rotation.set(-this.rockP,0,-this.rockR);this.wall.position.set(0,-3,-(this.i>=7?118-this.turn*48:this.i>=6?122:150));this.wall.visible=this.i>=5;
  if(this.cap&&this.cap.mode==='tied')this.cap.head.rotation.x=.25+Math.sin(clock*1.3)*.06},
 // the ship rolls (rockR, about its length) and pitches (rockP); the head goes with it, turned only about the line of sight so aim is never moved
 rockR:0,rockP:0,
 rock(){const q=clock,k=CALM?0:1;this.rockR=k*(Math.sin(q*.62)*.021+Math.sin(q*.29+1.3)*.012);this.rockP=k*(Math.sin(q*.47+.6)*.009+Math.sin(q*.21)*.005);
  cam.rotation.z-=.75*(this.rockR*Math.cos(P.yaw)+this.rockP*Math.sin(P.yaw));cam.position.y+=k*Math.sin(q*.47)*.022;
  if(k&&q>(this.creakT||0)){this.creakT=q+rnd(7,15);if(locked)sfx.creak()}},
 // rain and engine beds; silent when paused or away
 ambience(){if(!AC)return;const on=A.on&&A.mode==='mission'&&locked;if(!this.amb){if(!on)return;const mk=(type,f,q)=>{const s=AC.createBufferSource();s.buffer=noiseB;s.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=AC.createGain();g.gain.value=0;s.connect(fl).connect(g).connect(master);s.start();return g};this.amb={rain:mk('highpass',2400,.4),low:mk('lowpass',420,.7),eng:mk('lowpass',95,3)}}
  const k=on?this.look():null,v=on?{out:[.05,.1,.25],car:[.012,.05,.7],lounge:[.01,.03,.35],dark:[.012,.04,.2],bridge:[.018,.05,.25]}[k]:[0,0,0];['rain','low','eng'].forEach((n,i)=>this.amb[n].gain.setTargetAtTime(v[i],AC.currentTime,.25))}
};
const fmtT=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
$('bgo').addEventListener('click',()=>MS.start(0));$('bcont').addEventListener('click',()=>MS.start(S.ferry.cp));$('bback').addEventListener('click',()=>{$('brief').style.display='none';$('menu').style.display='grid'});
