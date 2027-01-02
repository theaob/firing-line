// Firing Line: everything for playing with thumbs: controls, their layout, the phone menu, pause screen and result buttons.
// Plain scripts sharing one global scope, loaded in the order listed in index.html. On a computer only the state at the top is used.
/* ---------- settings ---------- */
const TOUCH0={size:1,op:.85,ads:1,lefty:false,fire2:true,vib:true,pads:{}};
S.touch={...TOUCH0,...(S.touch||{})};if(!S.touch.pads||typeof S.touch.pads!=='object')S.touch.pads={};
const J={on:false,x:0,y:0,id:null,ox:0,oy:0},TS={crouch:false,jumpId:null,look:new Map(),arr:false};
const stick=$('stick'),stickKnob=stick.firstElementChild;
const buzz=ms=>{if(IS_TOUCH&&S.touch.vib)try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
const GUNS=['rifle','pistol','sniper','shotgun','dart'];

/* ---------- icons ---------- */
const ico=(d,x='')=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/>${x}</svg>`;
const ICON={
  lamp:ico('M6 3h12v4l-3 4v10H9V11L6 7zM6 7h12','<circle cx="12" cy="15" r="1.3" fill="currentColor" stroke="none"/>'),
  fire:ico('M12 2v5M12 17v5M2 12h5M17 12h5','<circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/>'),
  ads:ico('M3 12h6M15 12h6M12 15v6','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>'),
  jump:ico('M5 13l7-7 7 7M12 6v11M6 21h12'),
  crouch:ico('M5 11l7 7 7-7M12 18V7M6 3h12'),
  reload:ico('M20 12a8 8 0 1 1-2.6-5.9M20 3v5h-5'),
  nade:ico('M8.5 8h7v11a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2zM10 8V5h4M14 5l4 2v5M8.5 12h7M8.5 16h7'),
  use:ico('M8 12V5.5a1.5 1.5 0 0 1 3 0V11M11 10.500V4a1.500 1.500 0 0 1 3 0v7M14 11V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-3 0-4-2-6.500-6.500a1.500 1.500 0 0 1 2.600-1.500L8 15'),
  pause:ico('M8 5v14M16 5v14'),
  sil:ico('M2 9h13v6H2zM15 11h6v2h-6M6 9v6M10 9v6'),
  move:ico('M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3'),
  look:ico('M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6z','<circle cx="12" cy="12" r="2.500"/>')
};
const gunIco=d=>`<svg viewBox="0 0 64 20" aria-hidden="true" fill="currentColor"><path d="${d}"/></svg>`;
const GUN_ICO={rifle:gunIco('M2 7h11l2-1h17V4h5v2h12v1h13v2H49v2H36l-1 1 2 7h-6l-2-6h-3l-2 5h-5l2-6h-6l-3 3H2z'),
  pistol:gunIco('M18 4h27v6H33l-1 3h-5l-2 6h-7l3-9h-3z'),
  sniper:gunIco('M1 9h13l3-2h7V6h-3V3h16v3h-3v1h9v1h20v2H43v2H29l-1 4h-4l1-4h-6l-6 4H1z'),
  shotgun:gunIco('M1 6h11l3-1h27v2h1v2H31v3H20V9h-4l-2 5h-3l1-4H9l-5 3H1z'),
  dart:gunIco('M10 5h3v1h4V4h16v1h23v5H42v3H33v-2h-1l-1 2h-4l-2 6h-7l3-9h-3v-2h-4v1h-4z')};

/* ---------- where the buttons are ---------- */
// distance of a button's centre from the bottom corner on its side, and its size. The action button is measured to its near edge.
const PADS={fire:{id:'tFire',at:['r',84,92],s:96},ads:{id:'tAds',at:['r',166,158],s:68},jump:{id:'tJump',at:['r',80,194],s:64},crouch:{id:'tCrouch',at:['r',183,78],s:62},
  reload:{id:'tReload',at:['r',245,136],s:54},nade:{id:'tNade',at:['r',156,238],s:56},fire2:{id:'tFire2',at:['l',48,202],s:64},use:{id:'tUse',at:['r',232,42],s:56,wide:1}};
const inset=()=>{const c=getComputedStyle($('safe'));return['paddingTop','paddingRight','paddingBottom','paddingLeft'].map(k=>parseFloat(c[k])||0)};
const padK=()=>S.touch.size*Math.min(1,innerHeight/355);
const padAt=k=>{const q=S.touch.pads[k];if(q)return q;const p=PADS[k];
  if(k==='use'&&innerWidth<600)return['r',20,306,1];return[...p.at,1]};
function layoutPads(){if(!IS_TOUCH)return;const[it,ir,ib,il]=inset(),w=innerWidth,h=innerHeight,k=padK();
  document.body.classList.toggle('lefty',S.touch.lefty);document.body.classList.toggle('nofire2',!S.touch.fire2);$('touch').style.setProperty('--op',S.touch.op);
  for(const n in PADS){const p=PADS[n],e=$(p.id),[side,dx,dy,z]=padAt(n),sz=Math.max(44,p.s*k*z),left=(side==='l')!==S.touch.lefty,r=sz/2;
    const y=Math.max(it+r+4,Math.min(h-ib-r-4,h-ib-dy*k));e.style.top=y-r+'px';e.style.height=sz+'px';e.style.fontSize=Math.max(11,12.5*sz/62)+'px';
    if(p.wide){const x=Math.max(8,Math.min(w-140,dx*k+(left?il:ir)));e.style.left=left?x+'px':'auto';e.style.right=left?'auto':x+'px';e.style.maxWidth=Math.min(280,w-x-16)+'px'}
    else{const x=Math.max(il+r+4,Math.min(w-ir-r-4,left?il+dx*k:w-ir-dx*k));e.style.left=x-r+'px';e.style.right='auto';e.style.width=sz+'px'}}}

/* ---------- playing ---------- */
function lookBy(dx,dy){const m=S.sens*.12*DEG*Math.tan(cam.fov*DEG/2)/Math.tan(HIP_FOV*DEG/2)*(ads>.5?S.touch.ads:1);const[mx,my]=TILT.aim(dx,dy);P.yaw-=mx*m;P.pitch=Math.max(-89*DEG,Math.min(89*DEG,P.pitch-my*m));vmSway.x+=dx*m*.5;vmSway.y+=dy*m*.5}
function touchUI(){if(!IS_TOUCH)return;const b=document.body.classList;
  $('tAds').classList.toggle('on',adsWant&&!!cur.ads);$('tCrouch').classList.toggle('on',TS.crouch);
  $('tRound').textContent=A.on?'Restart':inHall()?'Reset':R.active||R.count>0?'Restart':'Start';
  $('stickHint').style.display=J.on?'none':'';const card=$('res').style.display==='block';if(card&&!b.contains('ended')){touchDrop();mouseDown=false;K.KeyE=false}b.toggle('ended',card);gunsUI()}
function gunsUI(){if(!IS_TOUCH)return;GUNS.forEach((k,i)=>{const w=WEP[k],e=$('tg'+i),me=w===cur;e.style.display=hasGun(w)?'':'none';e.classList.toggle('cur',me);e.classList.toggle('low',w.ammo<=Math.ceil(w.mag*.2));
    e.querySelector('b').textContent=w.ammo;e.querySelector('i').textContent=me?'/ '+w.reserve:'';const rl=me&&cur.rl>0;if(e.classList.contains('rl')!==rl){e.style.setProperty('--rl',(cur.rl||0)+'s');e.classList.toggle('rl',rl)}});
  const s=$('tSil');s.classList.toggle('fit',!!cur.sil);s.disabled=!cur.SL||!canSil();s.setAttribute('aria-pressed',!!cur.sil);const l=$('tLamp'),h=FL.has();l.style.display=h?'':'none';l.classList.toggle('fit',FL.on);l.setAttribute('aria-pressed',FL.on)}
function touchStart(){initAudio();setLocked(true);touchUI();layoutPads();try{const f=document.documentElement.requestFullscreen?.({navigationUI:'hide'});f&&f.catch&&f.catch(()=>{})}catch(e){}try{screen.orientation?.lock?.('landscape').catch(()=>{})}catch(e){}}
function touchTip(t){const e=$('ttip');if(e.textContent!==t){e.textContent=t;e.style.display=t?'block':'none'}}
function touchUse(u,k){const e=$('tUse');if(u){const t=(u.hold?'Hold: ':'')+u.label,l=$('tuset');if(l.textContent!==t)l.textContent=t;e.style.setProperty('--p',k)}else e.style.setProperty('--p',0)}
// everything a finger was holding is let go
function touchDrop(){J.on=false;J.id=null;J.x=J.y=0;stick.style.display='none';TS.look.clear();TS.jumpId=TS.useId=null;TS.crouch=false;for(const e of document.querySelectorAll('.tb.on'))e.classList.remove('on')}

if(IS_TOUCH){const T=$('touch'),B=document.body;B.classList.add('touch');
  for(const[id,i,t]of[['tFire','fire','Fire'],['tFire2','fire',''],['tAds','ads','Aim'],['tJump','jump','Jump'],['tCrouch','crouch','Duck'],['tReload','reload','Reload'],['tNade','nade','Flash'],['tPause','pause',''],['tSil','sil',''],['tLamp','lamp','']])$(id).innerHTML=ICON[i]+(t?`<span>${t}</span>`:'')+(id==='tNade'?'<em id="tnn"></em>':'');
  $('stickHint').innerHTML=ICON.move;$('tUse').innerHTML=ICON.use+'<span id="tuset">Open the door</span>';
  GUNS.forEach((k,i)=>{$('tg'+i).innerHTML=GUN_ICO[k]+'<span><b></b><i></i></span>';$('tg'+i).setAttribute('aria-label',WEP[k].name)});
  // objective, people, radio and tips share one column, so they never cover each other
  $('tinfo').append($('obj'),$('ppl'),$('radio'),$('ttip'));$('brief').before($('res'));
  T.addEventListener('contextmenu',e=>e.preventDefault());
  T.addEventListener('pointerdown',e=>{e.preventDefault();if(TS.arr)return arrDown(e);if(!locked)return;const b=e.target.closest('button'),a=b&&b.dataset.a;
    try{e.target.setPointerCapture(e.pointerId)}catch(_){}
    const x=e.clientX,y=e.clientY;
    if(a==='fire'){mouseDown=true;shotThisPress=false;TS.look.set(e.pointerId,{x,y,fire:true});b.classList.add('on');return}
    if(a){buzz(8);b.classList.add('on');setTimeout(()=>{b.classList.remove('on');touchUI()},120);
      if(a[0]==='g')switchTo(WEP[GUNS[+a[1]]]);
      if(a==='ads'){adsWant=!adsWant;sfx.aim()}
      if(a==='jump'){jumpQ=true;TS.jumpId=e.pointerId}
      if(a==='crouch')TS.crouch=!TS.crouch;
      if(a==='reload')startReload();
      if(a==='sil')toggleSil();if(a==='lamp')FL.toggle();
      if(a==='nade')throwNade();
      if(a==='use'){K.KeyE=MS.tap=true;TS.useId=e.pointerId}
      if(a==='round')restartRound(true);
      if(a==='pause'){setLocked(false);TS.menuT=performance.now();return}
      // a thumb that slides off a button goes on turning the view
      if(['ads','jump','crouch','reload','nade','use'].includes(a))TS.look.set(e.pointerId,{x,y,still:true});return}
    if((S.touch.lefty?x>innerWidth*.58:x<innerWidth*.42)&&J.id===null&&!CCTV.on){J.id=e.pointerId;J.on=true;J.ox=x;J.oy=y;J.x=J.y=0;stick.style.display='block';stick.style.left=x+'px';stick.style.top=y+'px';stickKnob.style.transform='';touchUI();return}
    TS.look.set(e.pointerId,{x,y})});
  T.addEventListener('pointermove',e=>{if(TS.arr)return arrMove(e);if(!locked)return;const x=e.clientX,y=e.clientY;
    if(e.pointerId===J.id){let dx=x-J.ox,dy=y-J.oy;const d=Math.hypot(dx,dy),R0=55;
      // pushed well past its edge, the stick comes along, so turning back is quick
      if(d>R0*1.4){const f=1-R0*1.4/d;J.ox+=dx*f;J.oy+=dy*f;stick.style.left=J.ox+'px';stick.style.top=J.oy+'px'}
      if(d>R0){dx*=R0/d;dy*=R0/d}J.x=dx/R0;J.y=dy/R0;stickKnob.style.transform=`translate(${dx}px,${dy}px)`;return}
    const l=TS.look.get(e.pointerId);if(!l)return;if(l.still){if(Math.hypot(x-l.x,y-l.y)<9)return;l.still=false}else lookBy(x-l.x,y-l.y);l.x=x;l.y=y});
  const end=e=>{if(TS.arr)return arrUp(e);if(e.pointerId===TS.jumpId)TS.jumpId=null;if(e.pointerId===TS.useId){TS.useId=null;K.KeyE=false}if(e.pointerId===J.id){J.id=null;J.on=false;J.x=J.y=0;stick.style.display='none';touchUI()}
    const l=TS.look.get(e.pointerId);if(l){TS.look.delete(e.pointerId);if(l.fire){mouseDown=[...TS.look.values()].some(v=>v.fire);if(!mouseDown)for(const x of document.querySelectorAll('[data-a=fire]'))x.classList.remove('on')}}};
  for(const ev of['pointerup','pointercancel','lostpointercapture'])T.addEventListener(ev,end);
  addEventListener('resize',layoutPads);
  // a call or the home button pauses the game
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&locked)setLocked(false)});
  buildMenu();layoutPads()}

/* ---------- arranging the buttons ---------- */
function arrange(on){TS.arr=on;TS.drag=null;TS.pick=on?'fire':null;document.body.classList.toggle('arr',on);$('menu').style.display=on?'none':'grid';layoutPads();arrShow()}
function arrShow(){for(const n in PADS)$(PADS[n].id).classList.toggle('pick',TS.arr&&n===TS.pick)}
function arrDown(e){const b=e.target.closest('button');if(!b)return;const n=Object.keys(PADS).find(k=>PADS[k].id===b.id);if(!n)return;try{T0().setPointerCapture(e.pointerId)}catch(_){}
  const q=b.getBoundingClientRect();TS.pick=n;TS.drag={id:e.pointerId,n,dx:e.clientX-(q.left+q.right)/2,dy:e.clientY-(q.top+q.bottom)/2,w:q.width,x:e.clientX,y:e.clientY};arrShow()}
const T0=()=>$('touch');
function arrMove(e){const d=TS.drag;if(!d||d.id!==e.pointerId||!d.go&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<4)return;d.go=1;
  const[it,ir,ib,il]=inset(),k=padK(),cx=Math.max(il+d.w/2,Math.min(innerWidth-ir-d.w/2,e.clientX-d.dx)),cy=Math.max(it+66,Math.min(innerHeight-ib-20,e.clientY-d.dy)),left=cx<innerWidth/2,off=PADS[d.n].wide?d.w/2:0;
  S.touch.pads[d.n]=[left!==S.touch.lefty?'l':'r',((left?cx-il:innerWidth-ir-cx)-off)/k,(innerHeight-ib-cy)/k,padAt(d.n)[3]];layoutPads()}
function arrUp(e){if(TS.drag&&TS.drag.id===e.pointerId){TS.drag=null;save()}}
function arrSize(f){const n=TS.pick;if(!n)return;const q=[...padAt(n)];q[3]=Math.max(.7,Math.min(1.6,q[3]*f));S.touch.pads[n]=q;layoutPads();save()}

/* ---------- menu ---------- */
function buildMenu(){
  const M=$('menu'),tm=document.createElement('div');tm.id='tm';
  tm.innerHTML=`<nav><h1>Firing line</h1><div role="tablist" aria-label="Menu"><button role="tab" id="tab-play" data-tab="play">Missions</button><button role="tab" id="tab-set" data-tab="set">Settings</button><button role="tab" id="tab-help" data-tab="help">Controls</button></div><p id="rot">Turn your phone sideways to play.</p></nav>
  <section id="pn-play" role="tabpanel" aria-labelledby="tab-play"><div id="tlist"><div id="tiles"></div><div class="row" id="tmore"></div></div>
    <div id="tpause"><h2 id="tpt"></h2><p id="tpo"></p><div id="tpb"><button id="tcp"></button><button id="tquit" class="ghost">Quit to missions</button></div></div></section>
  <section id="pn-set" role="tabpanel" aria-labelledby="tab-set"><div id="setA"></div><div id="setB"></div></section>
  <section id="pn-help" role="tabpanel" aria-labelledby="tab-help"><div id="thelp"></div></section>`;
  M.appendChild(tm);
  // missions, each with the picture from its briefing
  for(const def of MISSIONS()){const b=$(def.btn),v=$('map-'+def.key).cloneNode(true);v.removeAttribute('id');v.setAttribute('aria-hidden','true');v.removeAttribute('role');v.style.display='';for(const t of v.querySelectorAll('text,circle[r="11"],[stroke-dasharray]'))t.remove();
    v.setAttribute('preserveAspectRatio','xMidYMid slice');b.innerHTML=`<b>${def.title}</b><span></span>`;b.prepend(v);b.dataset.key=def.key;$('tiles').append(b)}
  $('tmore').append($('go'),$('mode'),document.querySelector('.best'));
  // settings
  const range=(id,name,min,max,step)=>`<label for="${id}">${name}<output id="${id}v"></output></label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}">`,chk=(id,name)=>`<label class="chk"><input id="${id}" type="checkbox"> ${name}</label>`;
  $('setA').append($('dif1'));$('setA').insertAdjacentHTML('beforeend',`<label for="sens">Look speed<output id="sens2v"></output></label>`);$('setA').append($('sens'));
  $('setA').insertAdjacentHTML('beforeend',range('tsAds','Look speed while aiming',.4,1.6,.05));
  $('setB').innerHTML=range('tsSize','Button size',.8,1.25,.05)+range('tsOp','Button visibility',.3,1,.05)+chk('tsL','Left-handed layout')+chk('tsF','Second fire button')+(navigator.vibrate?chk('tsV','Vibrate on touch'):'');$('setA').insertAdjacentHTML('beforeend','<button id="tarr" class="ghost">Move the buttons</button>');
  $('setB').prepend($('gfxs'));$('setA').append($('vcl'));
  const pct=v=>Math.round(v*100)+'%',show=()=>{const t=S.touch;$('sens2v').textContent=S.sens.toFixed(1);$('tsAds').value=t.ads;$('tsAdsv').textContent=pct(t.ads);$('tsSize').value=t.size;$('tsSizev').textContent=pct(t.size);$('tsOp').value=t.op;$('tsOpv').textContent=pct(t.op);$('tsL').checked=t.lefty;$('tsF').checked=t.fire2;if($('tsV'))$('tsV').checked=t.vib};
  W.touchSettings=show;show();
  $('sens').addEventListener('input',show);
  for(const[id,k]of[['tsAds','ads'],['tsSize','size'],['tsOp','op']])$(id).addEventListener('input',e=>{S.touch[k]=+e.target.value;show();layoutPads();save()});
  for(const[id,k]of[['tsL','lefty'],['tsF','fire2'],['tsV','vib']])$(id)?.addEventListener('change',e=>{S.touch[k]=e.target.checked;layoutPads();save();buzz(12)});
  // the tap that paused the game must not also press what the menu puts under the finger
  M.addEventListener('click',e=>{if(performance.now()-TS.menuT<350){e.stopPropagation();e.preventDefault()}},true);
  $('tarr').addEventListener('click',()=>arrange(true));
  $('arrdone').addEventListener('click',()=>arrange(false));$('arrless').addEventListener('pointerup',()=>arrSize(1/1.1));$('arrmore').addEventListener('pointerup',()=>arrSize(1.1));
  $('arrreset').addEventListener('pointerup',()=>{S.touch.pads={};layoutPads();save()});
  // help
  $('thelp').innerHTML=[['move','Left thumb','Drag anywhere on the left to move. A short push walks quietly.'],['look','Right thumb','Drag anywhere on the right to look, also from a button.'],['fire','Fire','Hold to shoot, and keep dragging to steer the spray.'],['ads','Aim','Sights or sniper scope. Duck to steady the scope.'],['jump','Jump','Tap to jump. Hold to tuck your legs over higher walls.'],['crouch','Duck','Lower, quieter, and the tightest spread.'],['reload','Reload','Or let the magazine run out.'],['nade','Flash','Throws a flashbang. Look away.'],['use','Yellow button','Doors, hostages and quiet takedowns appear here.'],['sil','Silencer','On or off, next to your weapons at the top.'],['lamp','Light','On or off, in the dark levels.'],['use','Called shot','Put the crosshair on a guard and tap yellow. Rook takes the shot.']].map(([i,n,t])=>`<div>${ICON[i]}<p><b>${n}</b> ${t}</p></div>`).join('');
  for(const b of tm.querySelectorAll('[data-tab]'))b.addEventListener('click',()=>menuTab(b.dataset.tab));
  $('tcp').addEventListener('click',()=>{if(A.mode==='mission')A.state==='won'?MS.retry():MS.goCp(MS.cp);else arenaStart();touchStart()});
  $('tquit').addEventListener('click',toMenu);
  // the briefing's buttons stay in reach at the bottom while the text scrolls
  const f=document.createElement('div');f.id='bfoot';f.append($('bback'),$('bmedal'),$('bcont'),$('bgo'));$('brief').append(f);
  $('res').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||performance.now()-TS.resT<450)return;const a=b.dataset.r;
    if(a==='close'){C.res=false;$('res').style.display='none'}else if(a==='menu')toMenu();else if(a==='next')goNext();
    else{if(a==='easier')setDiff(DIFFS[DIFFS.indexOf(S.diff)-1]);if(!A.on&&!inHall()){$('res').style.display='none';startRound()}else restartRound(true)}touchUI()});
  menuTab('play')}
function menuTab(t){for(const k of['play','set','help']){const on=k===t,b=$('tab-'+k);b.setAttribute('aria-selected',on);$('pn-'+k).hidden=!on}$('tm').scrollTop=0}
function toMenu(){if(A.on)arenaLeave();setLocked(false)}
function menuUI(){if(!IS_TOUCH)return;touchDrop();const on=A.on,mis=on&&A.mode==='mission';menuTab('play');$('tab-play').textContent=on?'Paused':'Missions';$('tlist').style.display=on?'none':'';$('tpause').style.display=on?'':'none';$('mode').style.display=on?'none':'';
  on?$('tpb').prepend($('go')):$('tmore').prepend($('go'));
  if(on){$('tpt').textContent=mis?MS.def.title:'Combat test';$('tpo').textContent=mis?A.state==='fight'?`${MS.def.stages[MS.cp].name}. ${$('objt').textContent}.`:'':'Clear the room, three waves.';$('tcp').textContent=mis?A.state==='won'?'Play again':'Restart from checkpoint':'Start over'}
  tileText();$('menu').scrollTop=0}
function nextMission(){const l=MISSIONS();return l[l.indexOf(MS.def)+1]}
function tileText(){if(!IS_TOUCH||!$('tiles'))return;const any=MISSIONS().some(d=>S[d.key].medal||S[d.key].cp||S[d.key].easy||S[d.key].hard);
  for(const b of $('tiles').children){const d=MISSIONS().find(q=>q.key===b.dataset.key),s=S[d.key],m=MS.best(d.key,S.diff).medal;b.querySelector('span').textContent=m==='seen'?'Played':m?m[0].toUpperCase()+m.slice(1)+' on '+DF.name:s.cp>0&&d.stages[s.cp]?'Reached: '+d.stages[s.cp].name:!any&&d===QUAL?'Start here':'Not finished yet';b.dataset.medal=m||''}}

/* ---------- result card ---------- */
function resButtons(){if(!IS_TOUCH)return;TS.resT=performance.now();const mis=A.on&&A.mode==='mission',won=A.state==='won',l=[];
  if(mis){if(won){if(nextMission())l.push(['next','Next: '+nextMission().title]);l.push(['again','Play again'])}else{l.push(['again','Try again']);if((MS.fell[MS.cp]||0)>2&&S.diff!=='easy')l.push(['easier','Try on '+DIFF[DIFFS[DIFFS.indexOf(S.diff)-1]].name])}}
  else l.push(['again','Go again']);
  l.push(A.on?['menu','Missions']:['close','Close']);
  $('res').insertAdjacentHTML('beforeend',`<div class="rb">${l.map(([a,t],i)=>`<button data-r="${a}"${i?' class="ghost"':''}>${t}</button>`).join('')}</div>`);buzz(30)}
