// Firing Line: combat test waves and shared combat rules.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- combat test: three waves ---------- */
const WAVES=[2,3,4];
function hudVit(){for(const[id,v,m]of[['vhp',A.hp,100],['var',A.ar,50]]){const e=$(id);e.firstChild.textContent=Math.ceil(v);e.querySelector('i').style.width=v/m*100+'%';e.className=id==='vhp'&&v<=30?'low':''}}
const alive=()=>foes.filter(e=>e.state!=='dead').length+A.queue;
function hudFoes(){if(A.mode==='mission')return;$('crst').textContent=A.state==='won'?'CLEAR':alive();$('crsn').textContent=A.state==='won'?'room secured':`${alive()===1?'enemy':'enemies'} left · wave ${A.wave} of ${WAVES.length}`}
function clearFoes(){for(const e of foes){scene.remove(e.root);if(e.beam){scene.remove(e.beam);e.beam.material.dispose()}e.mat.dispose()}foes.length=0;for(const z of[arenaZone].concat(MS.zones||[]))for(const c of z.covers)c.by=null}
function arenaStart(){clearFoes();Object.assign(A,{state:'fight',wave:1,hp:100,ar:50,shots:0,hits:0,heads:0,kills:0,t:0,next:0,queue:0,spawnT:0,hurtA:0});
  P.pos.set(AX,0,12.4);P.vel.set(0,0,0);P.yaw=0;P.pitch=0;P.h=1.8;for(const w of Object.values(WEP)){w.ammo=w.mag;w.reserve=w.res;w.rl=0;w.recoil=0}for(const k of medkits)k.visible=true;clearNades();nades=NADE_MAX;hudNade();
  // wave one starts unaware, walking a beat
  for(const[a,b]of[[[-4,-8.5],[-11.6,-6]],[[3.6,-9],[11.6,-6.5]]]){const e=mkFoe(AX+a[0],a[1],Math.PI);e.route=[new V3(AX+b[0],0,b[1]),new V3(AX+a[0],0,a[1])];e.ri=-1;e.wait=rnd(.3,1.2);e.yaw=e.ty=e.look=a[0]<0?.9:-.9}
  $('res').style.display='none';hudAmmo();hudVit();hudFoes();msg('Clear the room',1.6);touchUI()}
function quitRange(){if(C.state==='run')courseEnd(false);if(R.active||R.count>0){R.active=false;R.count=0;for(const t of targets)resetTarget(t);startBoard.visible=true}C.res=false;C.hall=null;$('res').style.display='none';msg('')}
function arenaEnter(){quitRange();A.on=true;A.mode='arena';document.body.classList.remove('course');document.body.classList.add('arena');arenaStart()}
function arenaLeave(){if(A.mode==='mission')MS.unload();A.on=false;A.mode='arena';A.state='idle';A.flinch=0;clearFoes();clearNades();nades=0;hudNade();document.body.classList.remove('arena');$('res').style.display='none';msg('');P.pos.set(1.25,0,3.5);P.vel.set(0,0,0);P.yaw=P.pitch=0;P.h=1.8;C.lastZ=3.5;hudTop();hudAmmo();touchUI()}
function arenaOver(win){if(A.mode==='mission')return MS.over(win);A.state=win?'won':'dead';if(!win){mouseDown=false;adsWant=false;cur.rl=0}hudFoes();sfx.buzz();msg('');const acc=A.shots?Math.round(A.hits/A.shots*100):0,e=$('res');
  e.innerHTML=`<h2>${win?'Room cleared':'You went down'}</h2><div class="g"><div><b>${A.t.toFixed(1)}</b><span>seconds</span></div><div><b>${A.kills}/9</b><span>enemies</span></div><div><b>${acc}%</b><span>accuracy</span></div><div><b>${win?Math.ceil(A.hp):A.heads}</b><span>${win?'health left':'headshots'}</span></div></div><p>${win?'':'Crouch behind the orange-lipped blocks and shoot between their bursts. '}${IS_TOUCH?'Tap RESTART':'Press E'} to run it again.</p>`;e.style.display='block';touchUI()}
function updateArena(dt){updateCombat(dt);A.mode==='mission'?MS.update(dt):updateWaves(dt)}
function updateCombat(dt){
  for(const e of foes)updateFoe(e,dt);
  A.flinch*=Math.pow(.0002,dt);A.hurtA=Math.max(A.state==='dead'?.8:A.hp<=30?.28:0,A.hurtA-dt*1.4);$('hurt').style.opacity=A.hurtA;
  for(const k of medkits)if(k.visible){k.rotation.y+=dt*1.2;if(A.state==='fight'&&A.hp<100&&Math.hypot(k.position.x-P.pos.x,k.position.z-P.pos.z)<1&&Math.abs(k.position.y-P.pos.y)<1){k.visible=false;A.hp=Math.min(100,A.hp+40);sfx.heal();pop('+40 health');hudVit()}}
  if(A.state!=='fight')return;A.t+=dt;
  // nobody has eyes on the player: after a few seconds the nearest one or two come looking
  // the same goes for a player who sits behind one block
  const an=A.anchor||(A.anchor=P.pos.clone());if(an.distanceTo(P.pos)>2.5){an.copy(P.pos);A.camp=0}else A.camp=(A.camp||0)+dt;
  if(A.camp<9&&foes.some(e=>e.see&&e.state!=='dead'&&e.state!=='patrol'))A.blind=0;else if((A.blind=(A.blind||0)+dt)>5){A.blind=1.5;const c=foes.filter(e=>['cover','peek','duel'].includes(e.state)&&e.mag>0).sort((a,b)=>a.pos.distanceTo(P.pos)-b.pos.distanceTo(P.pos))[0];if(c&&foes.filter(e=>e.state==='push').length<2){claim(c,null);setState(c,'push',0)}}
}
function updateWaves(dt){if(A.state!=='fight')return;
  if(A.queue>0){A.spawnT-=dt;if(A.spawnT<=0){A.spawnT=.8;const ds=[-9,0,9].filter(x=>!losClear(P.pos.x,eyeY(),P.pos.z,AX+x,1.2,-20.4)),x=(ds.length?ds:[-9,9])[Math.random()*(ds.length||2)|0];const e=mkFoe(AX+x+rnd(-.5,.5),-20.4,Math.PI,arenaZone,(A.wave===2?['heavy','runner','raider']:['marksman','raider','runner','heavy'])[A.queue-1]);A.queue--;setState(e,'react',.05)}}
  if(alive()===0){if(A.wave>=WAVES.length){arenaOver(true);return}if(!A.next){A.next=2.6;msg('Wave '+(A.wave+1),1.6)}A.next-=dt;if(A.next<=0){A.next=0;A.wave++;A.queue=WAVES[A.wave-1];A.spawnT=0;hudFoes()}}}

