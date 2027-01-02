// Firing Line: scenes. A scene is a generator: it says what happens, and every yield waits for it to be over.
// Holding E (or the button) runs the rest of the scene to its end at once, so the story always arrives at the same place.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
const SUBC={wren:'#62dcd4',juno:'#ffc23c',sable:'#f0e4cc',bell:'#86b6ff',rook:'#a9d69a',marr:'#ff9a72',reyne:'#d9dcf4',halden:'#aebdd8',crane:'#aebdd8',commodore:'#ffb0a0',hare:'#ff9ac0',keeper:'#ffe9a8'};
const _sc1=new V3(),_sc2=new V3(),_sc3=new V3(),sEase=u=>u*u*(3-2*u);
const SCN={on:false,hold:false,cut:null,ff:false,rate:1,t:0,gen:null,wait:null,tracks:[],cast:{},me:null,fk:0,ft:0,fv:1,press:0,next:false,pick:null,tk:0,m:null,turn:null,ride:null,deaf:0,zm:0,zoom:19,o:{},
 /* -- starting and stopping -- */
 play(m,fn,o={}){if(this.on)this.finish();this.m=m;this.o=o;this.on=true;this.hold=!o.free;this.ff=false;this.rate=1;this.t=0;this.tracks=[];this.press=0;this.next=false;this.pick=null;this.turn=null;this.val=undefined;this.wait=null;
   if(this.hold){m.held0=m.held0||{h:1.8};P.vel.set(0,0,0);mouseDown=false;adsWant=false;cur.rl=0;if(m.line){m.line=null;$('radio').style.display='none'}VOICE.stop();document.body.classList.add('scene');if(IS_TOUCH){touchDrop();touchUI()}}
   this.gen=fn.call(o.def||null,this,m);this.go();return this},
 // on to the next wait
 go(){let n=0;while(this.gen){const r=this.gen.next(this.val);this.val=undefined;if(r.done){this.close();return}const w=this.wrap(r.value);if(!w)continue;if(!this.ff){this.wait=w;return}this.over(w,true);if(++n>4000){console.warn('scene does not end');this.close();return}}},
 wrap(v){if(v==null)return null;if(typeof v==='number')return{t:v,until(dt){return(this.t-=dt)<=0}};if(typeof v==='function')return{until:v};return v},
 over(w,ff){if(ff&&w.ff)w.ff();if(w.end)w.end();if('val'in w)this.val=w.val},
 // all that is left, at once
 finish(){if(!this.on||this.ff)return;this.ff=true;VOICE.stop();this.pickOff();const w=this.wait;this.wait=null;if(w)this.over(w,true);for(const q of this.tracks)this.runOut(q);this.tracks=[];this.go()},
 runOut(q){let n=0;if(q.w){if(q.w.ff)q.w.ff();if(q.w.end)q.w.end()}for(;;){const r=q.g.next();if(r.done||++n>2000)break;const w=this.wrap(r.value);if(w){if(w.ff)w.ff();if(w.end)w.end()}}},
 close(){const q=this.tracks;this.tracks=[];for(const t of q)this.runOut(t);const o=this.o;this.clear();if(o.done)o.done(this.m)},
 clear(){const h=this.hold;if(this.cut)MS.mix=null;this.on=this.hold=this.ff=false;this.gen=this.wait=this.turn=this.ride=null;this.cut=null;this.rate=1;if(this.o.black)this.fk=this.ft=1;else this.ft=0;this.fv=Math.max(1.6,this.fv);this.tk=0;this.press=0;K.KeyE=false;this.pickOff();this.sub();if(this.me)this.me.hide();$('sfade').style.opacity=this.fk;$('stitle').className='';document.body.classList.remove('scene','cut');if(h&&this.m){if(this.m.held0&&!this.o.keep)this.m.held0=null;P.vel.set(0,0,0)}if(IS_TOUCH)touchUI()},
 // dropped in the middle: the level is being left or set up again
 stop(){if(this.gen)try{this.gen.return()}catch(e){}this.tracks=[];if(this.on)this.clear();this.cast={};this.me=null;this.zm=0;this.zoom=19;this.deaf=this.fk=this.ft=0;$('sfade').style.opacity=0;VOICE.stop()},
 /* -- what a script can say -- */
 also(fn){const q={g:fn.call(null,this,this.m),w:null};if(this.ff)this.runOut(q);else{this.tracks.push(q);this.track(q,0)}},
 track(q,dt){for(let n=0;n<50;n++){if(q.w){if(!q.w.until(dt))return true;if(q.w.end)q.w.end();q.w=null}const r=q.g.next();if(r.done)return false;q.w=this.wrap(r.value)}return true},
 // outside camera. from, to: where it is (and glides to), look, to look at (a point, a person or a function); on: points belong to this object
 shot(o){MS.mix=null;this.cut=Object.assign({t:0,d:6,fov:42,hand:1,ease:1},o);document.body.classList.add('cut');if(IS_TOUCH)touchUI();return this},
 first(){if(this.cut)MS.mix=null;this.cut=null;this.zm=this.zoom;document.body.classList.remove('cut')},
 fade(to,t=.6){this.ft=to;this.fv=1/Math.max(.01,t);if(this.ff||t<=0)this.fk=to;const me=this;return{until:()=>me.fk===to,ff(){me.fk=to}}},
 title(a,b){if(this.ff)return;const e=$('stitle');e.innerHTML='';const h=document.createElement('b'),p=document.createElement('span');h.textContent=a;p.textContent=b||'';e.append(h,p);e.className='';void e.offsetWidth;e.className='on'},
 // turn the player's head, gently: the mouse can always pull it away
 face(to,t=.9){if(this.ff){const[y,p]=this.aim(to);P.yaw=y;P.pitch=p;return}this.turn={to,t,k:0}},
 aim(to){const v=this.at(to,_sc1),dx=v.x-P.pos.x,dz=v.z-P.pos.z,dy=v.y-(P.pos.y+P.h-.14);return[Math.atan2(-dx,-dz),Math.atan2(dy,Math.hypot(dx,dz))]},
 at(q,v){if(typeof q==='function')q=q();if(q instanceof Actor)return q.eyes(v);if(Array.isArray(q))return v.set(MS.L.ox+q[0],q[1],q[2]);return v.copy(q)},
 stand(x,y,z,yaw,h){P.pos.set(MS.L.ox+x,y,z);P.vel.set(0,0,0);if(yaw!=null){P.yaw=yaw;P.pitch=0}if(this.hold)MS.held0={h:h||1.8};P.h=h||1.8;P.eye=0},
 // a step or two to a better place to stand
 walk(x,z,t=.7){const a=P.pos.clone(),q={t:0};x+=MS.L.ox;return{until(dt){q.t+=dt;const u=sEase(Math.min(1,q.t/t));P.pos.x=a.x+(x-a.x)*u;P.pos.z=a.z+(z-a.z)*u;return u>=1},ff(){P.pos.x=x;P.pos.z=z}}},
 line(who,text,o={}){const a=this.cast[who],near=a&&a.root.visible&&!o.radio;if(near){if(o.mood)a.set({mood:o.mood});if(!this.ff)a.gesture(o.gest||'talk');if(o.look!==undefined)a.look=o.look}
   const me=this,done=()=>{me.sub();if(near)a.gesture(o.rest||a.rest||'idle')};if(this.ff)return{end:done};
   if(!near)sfx.radio();this.next=false;VOICE.say(who,text,{radio:!near,pos:near?()=>a.eyes(_sc3):null,vol:o.vol});this.sub(who,text,!near);let t=0,tail=0;const read=Math.min(6.5,.7+text.length*.042),gap=o.gap??.32;
   return{until(dt){if(me.next){me.next=false;VOICE.stop();return true}t+=dt;if(!VOICE.cur)tail+=dt;return t>=read&&tail>=gap},ff(){VOICE.stop()},end:done}},
 sub(who,text,radio){const e=$('sub');if(!who){e.style.display='none';return}$('subf').style.display=radio?'block':'none';if(radio)$('subf').src=FACES[who]||(FACES[who]=drawFace(who));$('subn').textContent=(NAMES[who]||who).split(' · ')[0];$('subn').style.color=SUBC[who]||'#ffc23c';$('subt').textContent=text;e.style.display='flex';e.className='';void e.offsetWidth;e.className='in'},
 // a choice of answers; gives back which one. The last one is taken when the scene is skipped
 ask(list){const me=this,w={val:list.length-1,until:()=>me.pick===null||me.pick.v!=null&&(w.val=me.pick.v,true),end(){me.pickOff()}};if(this.ff)return w;this.next=false;this.pick={n:list.length,i:0,v:null};const e=$('ask');e.innerHTML='';list.forEach((t,i)=>{const b=document.createElement('button');b.innerHTML=`<kbd>${i+1}</kbd>`;b.append(t);b.addEventListener('pointerdown',q=>{q.preventDefault();q.stopPropagation();me.choose(i)});e.append(b)});e.style.display='grid';this.mark(0);return w},
 mark(i){if(!this.pick)return;this.pick.i=(i+this.pick.n)%this.pick.n;[...$('ask').children].forEach((b,j)=>b.classList.toggle('on',j===this.pick.i))},
 choose(i){if(this.pick&&this.pick.v==null&&i<this.pick.n){this.pick.v=i;AC&&sfx.click(AC.currentTime,2400);buzzS()}},
 pickOff(){this.pick=null;$('ask').style.display='none'},
 /* -- keys: gives back whether the scene has used it up -- */
 key(e){if(!this.hold)return false;if(e.repeat)return true;const c=e.code;
   if(this.pick){if(/^(Digit|Numpad)[1-9]$/.test(c)){this.choose(+c.slice(-1)-1);return true}if(c==='KeyW'||c==='ArrowUp'){this.mark(this.pick.i-1);return true}if(c==='KeyS'||c==='ArrowDown'){this.mark(this.pick.i+1);return true}if(c==='Enter'||c==='Space'){this.choose(this.pick.i);return true}}
   else if(c==='Space'||c==='Enter')this.next=true;
   if(c==='KeyE'){K.KeyE=true;this.press=.0001}return true},
 click(){if(!this.hold)return false;if(this.pick)this.choose(this.pick.i);else this.next=true;return true},
 wheel(d){if(!this.hold)return false;if(this.pick)this.mark(this.pick.i+(d>0?1:-1));return true},
 /* -- every frame -- */
 step(dt,rd){this.deaf=Math.max(0,this.deaf-rd*.13);{const z=this.hold&&!this.cut?this.zoom:0;this.zm+=(z-this.zm)*Math.min(1,rd*3);if(Math.abs(z-this.zm)<.02)this.zm=z}if(this.on){this.t+=dt;
   if(this.hold){if(this.press){if(K.KeyE){this.press+=rd;if(this.press>1.05&&!this.o.noSkip){this.press=0;this.finish();return}}else{if(this.press<.3)this.pick?this.choose(this.pick.i):this.next=true;this.press=0}}
    $('skipk').style.width=Math.max(0,Math.min(1,(this.press-.2)/.8))*100+'%'}
   if(this.turn){const q=this.turn,[y,p]=this.aim(q.to);q.k+=rd;const f=Math.min(1,rd*5.5);P.yaw+=angD(y,P.yaw)*f;P.pitch+=(p-P.pitch)*f;if(q.k>q.t)this.turn=null}
   this.tracks=this.tracks.filter(q=>this.track(q,dt));
   const w=this.wait;if(w&&w.until(dt)){this.wait=null;this.over(w,false);this.go()}}
  if(this.on&&this.ride)this.ride(dt);
  if(this.fk!==this.ft){this.fk+=Math.sign(this.ft-this.fk)*Math.min(Math.abs(this.ft-this.fk),rd*this.fv);$('sfade').style.opacity=this.fk}
  if(this.me){const v=!!this.cut&&this.cut.me!==false;if(this.me.root.visible!==v)this.me.root.visible=v}},
 // the outside camera takes over after the player's own has been set
 view(dt){const c=this.cut;if(!c)return;c.t+=dt;const u0=Math.min(1,c.t/c.d),u=c.ease?sEase(u0):u0,W0=(q,v)=>{this.at(q,v);if(c.on){if(Array.isArray(q))v.x-=MS.L.ox;if(!(q instanceof Actor)&&typeof q!=='function')c.on.localToWorld(v)}return v};
   W0(c.from,_sc1);if(c.to)_sc1.lerp(W0(c.to,_sc2),u);W0(c.look,_sc2);if(c.lookTo)_sc2.lerp(W0(c.lookTo,_sc3),u);cam.position.copy(_sc1);
   const h=(CALM?0:c.hand)*.0042;cam.lookAt(_sc2);cam.rotateY(Math.sin(c.t*1.13+1)*h+Math.sin(c.t*2.3)*h*.4);cam.rotateX(Math.sin(c.t*.91)*h+Math.sin(c.t*2.9+2)*h*.35);if(c.roll)cam.rotateZ(c.roll);
   const s=CALM?MS.shake*.3:MS.shake;if(s>0){cam.rotateX(Math.sin(clock*61)*s);cam.rotateZ(Math.sin(clock*47+1)*s*.8);cam.rotateY(Math.sin(clock*53+2)*s*.6)}
   const f=c.fov+((c.fovTo??c.fov)-c.fov)*u,wide=Math.min(1,cam.aspect/1.5),F=wide<1?2*Math.atan(Math.tan(f*DEG/2)/Math.max(.55,wide))/DEG:f;cam.fov=F;cam.updateProjectionMatrix();cam.updateMatrixWorld()},
 // outside camera, menus: nothing of the player's hands
 get bare(){return this.hold&&!!this.cut}};
const buzzS=()=>{if(IS_TOUCH)buzz(10)};
{const e=$('skip'),on=v=>q=>{q.preventDefault();q.stopPropagation();if(v&&SCN.hold){K.KeyE=true;SCN.press=.31}else K.KeyE=false};e.addEventListener('pointerdown',on(true));for(const k of['pointerup','pointercancel','pointerleave'])e.addEventListener(k,on(false));$('sub').addEventListener('pointerdown',q=>{q.preventDefault();q.stopPropagation();SCN.click()})}
