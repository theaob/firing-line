// Firing Line: voices. Every spoken line is a sound file, voice/<id>.mp3; js/voices.js says which ones there are.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
const vhash=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
// what the sound file of a line is called
const voiceId=(who,text)=>who+'-'+vhash(text).toString(16).padStart(8,'0').slice(0,6);
// how far the mouth opens and how wide it gets for each vowel
const MOUTH={a:[1,.25],e:[.56,.6],i:[.36,.9],o:[.62,-.5],u:[.4,-.8],y:[.34,.7]};
// the line cut into syllables: when, how long, which vowel. It shapes the mouth, and is the clock of a line that has no sound
function syllables(text){const out=[];let t=.06;
  for(const s of text.match(/[^.!?…]+[.!?…]*/g)||[]){for(const w of s.match(/[\wÀ-ÿ'’]+|[,;:]/g)||[]){if(/^[,;:]$/.test(w)){t+=.16;continue}
      const q=w.toLowerCase().match(/[aeiouy]+/g)||['e'];if(q.length>1&&/[^aeiouy]e$/i.test(w))q.pop();for(const y of q){out.push({t,d:.16,v:y[0]});t+=.165}t+=.045}
    t+=/…/.test(s)?.42:.24}
  return{s:out,len:Math.max(.5,t-.2)}}
const VOICE={cur:null,open:0,wide:0,who:null,bag:new Map(),key:null,busy:false,low:false,
 // starts a line and says how long it takes. o.radio: over the radio, o.pos: where the speaker stands, o.fit: seconds it has to fit into without a sound
 say(who,text,o={}){this.stop();const q=syllables(text),id=voiceId(who,text),c=this.cur={who,id,q,t:0,i:-1,rate:o.fit&&q.len>o.fit?Math.min(1.45,q.len/o.fit):1,o,len:q.len,el:null};this.who=who;
   if(S.voice!==false&&VOICE_FILES.has(id)){const el=this.tape||(this.tape=new Audio()),mine=f=>()=>{if(this.cur===c&&c.el)f()};c.el=el;c.on=false;c.w=0;c.at=0;c.env=VOICE_FILES.get(id);if(c.env)c.len=c.env.length*.08;el.volume=.6;
     el.onplaying=mine(()=>{c.on=true;this.duck(true);if(el.duration>0&&el.duration<90){c.len=el.duration;c.rate=q.len/el.duration}else c.rate=1});
     // some phones only play a file of the app once it has been read into memory
     el.onerror=mine(()=>{if(c.again||!c.src||location.protocol!=='file:'){c.el=null;return}c.again=true;c.w=0;const x=new XMLHttpRequest();x.responseType='arraybuffer';x.onload=mine(()=>x.response&&x.response.byteLength?this.play(c,URL.createObjectURL(new Blob([x.response],{type:'audio/mpeg'}))):c.el=null);x.onerror=mine(()=>{c.el=null});try{x.open('GET',c.src);x.send()}catch(e){c.el=null}});
     c.wait=this.busy;if(!c.wait||this.bag.has(id))this.play(c,this.bag.get(id)||'voice/'+id+'.mp3')}
   return c.len},
 play(c,src){c.wait=false;c.src=src;const el=c.el;el.src=src;el.play().catch(e=>{if(this.cur===c&&e.name==='NotAllowedError')c.el=null})},
 // the rest of the sound steps back while somebody speaks
 duck(on){if(on===this.low||!AC)return;this.low=on;master.gain.setTargetAtTime(on?.3:.45,AC.currentTime,on?.06:.3)},
 // phones only let a page play sounds of its own accord through a player that was started by a touch once
 unlock(){if(this.tape||!VOICE_FILES.size)return;const el=this.tape=new Audio('data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQgAAAAAAAAAAAAAAA==');el.play().catch(()=>{})},
 // on the web: fetches everything a mission is going to say in one go, so that nobody waits for a line. Until it is there a line waits for it, but not for long
 load(key){if(S.voice===false||this.key===key||location.protocol==='file:'||!VOICE_PACK[key])return;this.key=key;this.busy=true;for(const u of this.bag.values())URL.revokeObjectURL(u);this.bag.clear();
   const l=VOICE_PACK[key].split(' ').map(q=>q.split(':')),end=()=>{if(this.key!==key)return;this.busy=false;const c=this.cur;if(c&&c.el&&c.wait)this.play(c,this.bag.get(c.id)||'voice/'+c.id+'.mp3')};
   fetch('voice/pack/'+key+'.mp3',{cache:'no-cache'}).then(r=>r.ok?r.arrayBuffer():null).then(b=>{if(this.key!==key||!b||b.byteLength!==l.reduce((a,q)=>a+ +q[2],0))return;let o=0;for(const[id,,n]of l){this.bag.set(id,URL.createObjectURL(new Blob([b.slice(o,o+=+n)],{type:'audio/mpeg'})))}}).catch(()=>{}).then(end)},
 // a sound is playing or about to
 rec(){return!!(this.cur&&this.cur.el)},
 // the game is paused
 hush(){if(this.cur&&this.cur.el)this.cur.el.pause();this.duck(false)},
 stop(){if(this.cur&&this.cur.el)this.cur.el.pause();this.cur=null;this.who=null;this.duck(false)},
 step(dt){const c=this.cur;if(!c){this.open+=(0-this.open)*Math.min(1,dt*16);this.wide+=(0-this.wide)*Math.min(1,dt*10);return}
   if(c.el&&S.voice===false){c.el.pause();c.el=null}
   const Q=c.q.s,el=c.el;
   // the sound leads and the mouth follows it. One that does not start, or gets stuck, must not hold up the scene
   if(el){if(el.ended&&c.on){this.stop();return}const at=el.currentTime;c.w=c.on&&at!==c.at?0:c.w+dt;c.at=at;if(c.w>(c.wait?5:3)){if(c.on){this.stop();return}el.pause();c.el=null}else{if(el.paused&&!c.wait)el.play().catch(()=>{});if(c.on)this.duck(true);c.t=c.on?Math.min(c.q.len-.01,at*c.rate):0;
     const p=c.o.pos&&(typeof c.o.pos==='function'?c.o.pos():c.o.pos);el.volume=Math.min(1,.6*(p?Math.min(1,6.5/(4+Math.hypot(p.x-cam.position.x,p.z-cam.position.z))):1)*Math.min(1,c.o.vol||1)/(1+SCN.deaf*2))}}
   else c.t+=dt*c.rate;
   while(c.i+1<Q.length&&Q[c.i+1].t<=c.t)c.i++;
   const s=Q[c.i],u=s?(c.t-s.t)/s.d:2;let op=0,wd=0;if(u<1.05){op=MOUTH[s.v][0]*Math.pow(Math.sin(Math.min(1,Math.max(0,u))*Math.PI),.6);wd=MOUTH[s.v][1]}
   // how loud the sound is at this moment, twelve and a half times a second
   if(c.el&&c.on&&c.env){const f=c.at*12.5,i=f|0,a=+c.env[i]||0,b=+c.env[i+1]||0,v=(a+(b-a)*(f-i))/9;op=v<.08?0:Math.min(1,v*(s?.55+.6*MOUTH[s.v][0]:1));if(s)wd=MOUTH[s.v][1]*Math.min(1,v*2)}
   this.open+=(op-this.open)*Math.min(1,dt*26);this.wide+=(wd-this.wide)*Math.min(1,dt*18);
   if(c.t>=c.q.len&&!c.el)this.stop()}};
