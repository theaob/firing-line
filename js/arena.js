// Firing Line: combat test waves and shared combat rules.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- combat test: three waves ---------- */
const WAVES=[2,3,4];
// health: nothing to pick up and no bar. Damage closes in from the edges of the screen, and it clears once you have been out of fire for a moment
$('hurt').style.backgroundImage=(()=>{const c=document.createElement('canvas');c.width=960;c.height=540;const g=c.getContext('2d'),r=g.createRadialGradient(480,270,150,480,270,560);r.addColorStop(0,'rgba(170,10,24,0)');r.addColorStop(.5,'rgba(170,10,24,.2)');r.addColorStop(1,'rgba(120,0,16,.95)');g.fillStyle=r;g.fillRect(0,0,960,540);
  for(let i=0;i<150;i++){const a=i/150*6.283+Math.random()*.03,l=.5+Math.random()*.3,w=.006+Math.random()*.018,x=k=>480+Math.cos(k)*600,y=k=>270+Math.sin(k)*340;g.fillStyle=i%3?'rgba(200,18,34,.34)':'rgba(96,0,14,.42)';g.beginPath();g.moveTo(x(a-w),y(a-w));g.lineTo(480+Math.cos(a)*600*l,270+Math.sin(a)*340*l);g.lineTo(x(a+w),y(a+w));g.fill()}return`url(${c.toDataURL()})`})();
function updateHealth(dt){
  if(A.state==='fight'){A.calm+=dt;if(A.calm>DF.wait&&A.hp<100){const low=A.hp<50;A.hp=Math.min(100,A.hp+DF.rate*dt);if(low&&A.hp>=50)sfx.breath()}
    if(A.hp<45){A.beat=(A.beat||0)-dt;if(A.beat<=0){A.beat=.62+A.hp*.006;sfx.heart()}}}
  A.hurtA=Math.max(0,A.hurtA-dt*1.6);const L=A.state==='dead'?1:1-A.hp/100,pulse=L>.55&&A.state==='fight'&&!CALM?Math.sin(clock*7)*.06:0,o=Math.min(1,Math.max(A.hurtA*.55,L>.08?L*1.12+pulse:0)),e=$('hurt');
  e.style.opacity=o;e.style.transform=`scale(${(1.5-.5*Math.min(1,L*1.25+A.hurtA*.3)).toFixed(3)})`;
  if(muffle)muffle.frequency.setTargetAtTime(SCN.deaf>0?Math.max(260,19000*Math.pow(.0135,Math.min(1,SCN.deaf))):SWIM.under?430:L>.5&&A.on&&A.state!=='idle'?Math.max(700,5200-L*4800):19000,AC.currentTime,.12)}
const alive=()=>foes.filter(e=>e.state!=='dead').length+A.queue;
function hudFoes(){if(A.mode==='mission')return;$('crst').textContent=A.state==='won'?'CLEAR':alive();$('crsn').textContent=A.state==='won'?'room secured':`${alive()===1?'enemy':'enemies'} left · wave ${A.wave} of ${WAVES.length}`}
function clearFoes(){for(const e of foes){scene.remove(e.root);if(e.beam){scene.remove(e.beam);e.beam.material.dispose()}e.mat.dispose()}foes.length=0;for(const z of[arenaZone].concat(MS.zones||[]))for(const c of z.covers)c.by=null}
function arenaStart(){clearFoes();Object.assign(A,{state:'fight',wave:1,hp:100,calm:9,shots:0,hits:0,heads:0,kills:0,t:0,next:0,queue:0,spawnT:0,hurtA:0});
  P.pos.set(AX,0,12.4);P.vel.set(0,0,0);P.yaw=0;P.pitch=0;P.h=1.8;for(const w of Object.values(WEP)){w.ammo=w.mag;w.reserve=w.res;w.rl=0;w.recoil=0}clearNades();nades=NADE_MAX;hudNade();
  // wave one starts unaware, walking a beat
  for(const[a,b]of[[[-4,-8.5],[-11.6,-6]],[[3.6,-9],[11.6,-6.5]]]){const e=mkFoe(AX+a[0],a[1],Math.PI);e.route=[new V3(AX+b[0],0,b[1]),new V3(AX+a[0],0,a[1])];e.ri=-1;e.wait=rnd(.3,1.2);e.yaw=e.ty=e.look=a[0]<0?.9:-.9}
  $('res').style.display='none';hudAmmo();hudFoes();msg('Clear the room',1.6);touchUI()}
function quitRange(){if(C.state==='run')courseEnd(false);if(R.active||R.count>0){R.active=false;R.count=0;for(const t of targets)resetTarget(t);startBoard.visible=true}C.res=false;C.hall=null;$('res').style.display='none';msg('')}
function arenaEnter(){quitRange();A.on=true;A.mode='arena';document.body.classList.remove('course');document.body.classList.add('arena');arenaStart()}
function arenaLeave(){if(A.mode==='mission')MS.unload();A.on=false;A.mode='arena';A.state='idle';A.flinch=0;A.hp=100;A.hurtA=0;updateHealth(0);clearFoes();clearNades();nades=0;hudNade();document.body.classList.remove('arena');$('res').style.display='none';msg('');P.pos.set(1.25,0,3.5);P.vel.set(0,0,0);P.yaw=P.pitch=0;P.h=1.8;C.lastZ=3.5;hudTop();hudAmmo();touchUI()}
function arenaOver(win){if(A.mode==='mission')return MS.over(win);A.state=win?'won':'dead';if(!win){mouseDown=false;adsWant=false;cur.rl=0}hudFoes();sfx.buzz();msg('');const acc=A.shots?Math.round(A.hits/A.shots*100):0,e=$('res');
  e.innerHTML=`<h2>${win?'Room cleared · '+DF.name:'You went down'}</h2><div class="g"><div><b>${A.t.toFixed(1)}</b><span>seconds</span></div><div><b>${A.kills}/9</b><span>enemies</span></div><div><b>${acc}%</b><span>accuracy</span></div><div><b>${A.heads}</b><span>headshots</span></div></div><p>${win?'':'Crouch behind the orange-lipped blocks and shoot between their bursts. '}${IS_TOUCH?'':'Press E to run it again.'}</p>`;resButtons();e.style.display='block';touchUI()}
function updateArena(dt){updateCombat(dt);updateSneak(dt);A.mode==='mission'?MS.update(dt):updateWaves(dt)}
function updateCombat(dt){
  if(SCN.hold)for(const e of foes)standBy(e,dt);else for(const e of foes)updateFoe(e,dt);
  A.flinch*=Math.pow(.0002,dt);updateHealth(dt);
  if(A.state!=='fight'||SCN.hold)return;A.t+=dt;
  // nobody has eyes on the player: after a few seconds the nearest one or two come looking
  // the same goes for a player who sits behind one block
  const an=A.anchor||(A.anchor=P.pos.clone());if(an.distanceTo(P.pos)>2.5){an.copy(P.pos);A.camp=0}else A.camp=(A.camp||0)+dt;
  if(A.camp<9&&foes.some(e=>e.see&&e.state!=='dead'&&e.state!=='patrol'))A.blind=0;else if((A.blind=(A.blind||0)+dt)>5){A.blind=1.5;const c=foes.filter(e=>['cover','peek','duel'].includes(e.state)&&e.mag>0).sort((a,b)=>a.pos.distanceTo(P.pos)-b.pos.distanceTo(P.pos))[0];if(c&&foes.filter(e=>e.state==='push').length<2){claim(c,null);setState(c,'push',0)}}
}
function updateWaves(dt){if(A.state!=='fight')return;
  if(A.queue>0){A.spawnT-=dt;if(A.spawnT<=0){A.spawnT=.8;const ds=[-9,0,9].filter(x=>!losClear(P.pos.x,eyeY(),P.pos.z,AX+x,1.2,-20.4)),x=(ds.length?ds:[-9,9])[Math.random()*(ds.length||2)|0];const e=mkFoe(AX+x+rnd(-.5,.5),-20.4,Math.PI,arenaZone,(A.wave===2?['heavy','runner','raider']:['marksman','raider','runner','heavy'])[A.queue-1]);A.queue--;setState(e,'react',.05)}}
  if(alive()===0){if(A.wave>=WAVES.length){arenaOver(true);return}if(!A.next){A.next=2.6;msg('Wave '+(A.wave+1),1.6)}A.next-=dt;if(A.next<=0){A.next=0;A.wave++;A.queue=WAVES[A.wave-1];A.spawnT=0;hudFoes()}}}

