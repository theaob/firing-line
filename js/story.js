// Firing Line: the story as one run from the first mission to the last, the main menu, and the debug menu with everything else.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
const CHAPTERS=[{name:'Prologue',from:'qual'},{n:1,name:'Spring Tide',from:'ferry'},{n:2,name:'Paid in Full',from:'train'},{n:3,name:'The Light',from:'home'}];
const chapterOf=d=>{const l=MISSIONS(),i=l.indexOf(d);return CHAPTERS.filter(c=>l.findIndex(q=>q.key===c.from)<=i).pop()};
const chapterName=c=>c.n?`Chapter ${c.n} · ${c.name}`:c.name;
const inBrief=()=>$('brief').style.display==='grid',inDebug=()=>$('debug').style.display==='grid';
const STORY={
 range:false, // on the firing range, by way of the debug menu
 // where the story stands: the mission played last, and whether it was won. Saves from before there was a story are read by what was played
 place(){const l=MISSIONS();if(!l.some(d=>d.key===S.story.at)){let at=null;for(const d of l){const s=S[d.key];if(s.medal||(s.easy||{}).medal||(s.hard||{}).medal)at={at:d.key,done:true};else if(s.cp>0)at={at:d.key,done:false}}S.story=at||{}}
   return S.story},
 // the mission that comes next; nothing before the story has begun, and nothing after its end
 next(){const p=this.place(),l=MISSIONS(),i=l.findIndex(d=>d.key===p.at);return i<0?null:l[p.done?i+1:i]||null},
 cp(d){const c=S[d.key].cp;return!S.story.done&&c>0&&d.stages[c]&&d.stages[c].cp?c:0},
 go(){const d=this.next();if(!d)return;MS.dbg=false;const c=this.cp(d);c?MS.start(c,d):MS.brief(d)},
 fresh(){for(const d of MISSIONS())S[d.key]={...S[d.key],cp:0};S.story={at:MISSIONS()[0].key,done:false};save();MS.dbg=false;this.ask(false);MS.brief(MISSIONS()[0])},
 ask(on){$('sask').style.display=on?'':'none';$('srow').style.display=on?'none':'';if(on)$('newn').focus({preventScroll:true})},
 // the picture of a mission: its briefing map without the route and the names
 pic(d){const v=$('map-'+d.key).cloneNode(true);v.removeAttribute('id');v.removeAttribute('role');v.removeAttribute('aria-label');v.setAttribute('aria-hidden','true');v.style.display='';for(const t of v.querySelectorAll('text,circle[r="11"],[stroke-dasharray]'))t.remove();v.setAttribute('preserveAspectRatio','xMidYMid slice');return v},
 medal(d){const s=S[d.key];return MS.best(d.key,S.diff).medal||s.medal||(s.hard||{}).medal||(s.easy||{}).medal||''},
 // the menu as it should look now: the story when nothing is running, otherwise the pause screen
 menu(){const on=A.on||this.range,mis=A.on&&A.mode==='mission',p=this.place(),d=this.next(),l=MISSIONS(),show=(id,v)=>{$(id).style.display=v?'':'none'};
   this.ask(false);show('scard',!on);show('strip',!on);show('cont',!on&&d);show('newg',!on);show('go',on);show('cpt',mis);show('quit',on);show('dbgb',!on);
   document.body.classList.toggle('story',!on&&!locked);$('newg').textContent=p.at?'New story':'Start the story';$('newg').classList.toggle('gh',!!d);
   $('cpt').textContent=A.state==='won'?'Play again':'Restart from checkpoint';
   document.querySelector('.lede').textContent=mis?`${MS.def.title}, ${MS.S.name.toLowerCase()}. ${A.state==='fight'?'Now: '+$('objt').textContent+'.':''}`:A.on?'Combat test: clear the room, three waves.':this.range?'The firing range. Shoot the green board or press E for a 60 second round. The door behind the booth leads to a timed movement course.'
     :'You are Kestrel, the newest member of a response team in the harbour city of Port Aster. Somebody is trying to drown it.';
   if(on)return;
   const c=d||l[p.at?l.length-1:0],k=d?this.cp(d):0;$('scard').replaceChildren(this.pic(c));$('scard').insertAdjacentHTML('beforeend','<div><span></span><b></b><i></i></div>');
   const[a,b,e]=$('scard').lastChild.children;a.textContent=p.at&&!d?'':chapterName(chapterOf(c));b.textContent=p.at&&!d?'To be continued':c.title;e.textContent=!p.at?'Your last evening before the response team takes you on.':!d?'You have played everything there is so far. The next mission is being built.':k?'You are at: '+d.stages[k].name:'Next mission';
   $('strip').innerHTML=CHAPTERS.map(h=>`<span>${l.filter(q=>chapterOf(q)===h).map(q=>`<i class="${q===d?'now':''}" data-m="${this.medal(q)}"></i>`).join('')}</span>`).join('');
   const i=l.indexOf(c)+1;$('strip').setAttribute('role','img');$('strip').setAttribute('aria-label',`Mission ${i} of ${l.length}`)},
 debug(on){$('debug').style.display=on?'grid':'none';$('menu').style.display=on?'none':'grid';if(on){$('debug').scrollTop=0;for(const d of MISSIONS())$('m-'+d.key).dataset.m=this.medal(d)}else this.menu()},
 // the card that opens a chapter, in front of the briefing of its first mission
 card(d){const c=chapterOf(d),e=$('chap');e.className='';if(d.key!==c.from||MS.dbg)return 0;e.innerHTML=`<p>${c.n?'Chapter '+c.n:'Firing Line'}</p><h2>${c.name}</h2>`;void e.offsetWidth;e.className='on';return 2700},
 // in the middle of the story the mouse stays caught, so the briefing starts with a key
 hint(){document.body.classList.toggle('caught',inBrief()&&!!document.pointerLockElement)},
 back(){VOICE.stop();clearTimeout(MS.bt);$('brief').style.display='none';$('chap').className='';this.hint();if(MS.dbg)this.debug(true);else{$('menu').style.display='grid';this.menu()}}};
$('mlist').innerHTML=CHAPTERS.map(c=>`<h3>${chapterName(c)}</h3>`+MISSIONS().filter(d=>chapterOf(d)===c).map(d=>`<div class="dr"><button id="m-${d.key}">${d.title}</button><div>${d.stages.map((s,i)=>s.cp?`<button data-k="${d.key}" data-i="${i}">${s.name}</button>`:'').join('')}</div></div>`).join('')).join('');
$('mlist').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=MISSIONS().find(q=>q.key===(b.dataset.k||b.id.slice(2)));MS.dbg=true;$('debug').style.display='none';b.dataset.k?MS.start(+b.dataset.i,d):MS.brief(d)});
$('cont').addEventListener('click',()=>STORY.go());
$('newg').addEventListener('click',()=>STORY.place().at?STORY.ask(true):STORY.fresh());
$('newy').addEventListener('click',()=>STORY.fresh());$('newn').addEventListener('click',()=>STORY.ask(false));
$('quit').addEventListener('click',()=>toMenu());
$('dbgb').addEventListener('click',()=>STORY.debug(true));$('dback').addEventListener('click',()=>STORY.debug(false));
$('drange').addEventListener('click',()=>{$('debug').style.display='none';STORY.range=true;IS_TOUCH?touchStart():lock()});
$('mode').addEventListener('click',()=>{$('debug').style.display='none';arenaEnter();IS_TOUCH?touchStart():lock()});
addEventListener('keydown',e=>{if(e.repeat)return;if(!locked&&inDebug()&&e.code==='Escape')STORY.debug(false);
  if(!locked&&inBrief()&&performance.now()-MS.briefT>500&&(e.code==='KeyE'||document.pointerLockElement&&(e.code==='Enter'||e.code==='Space'))){e.preventDefault();$('bgo').click()}});
