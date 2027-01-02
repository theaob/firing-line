// Firing Line: voices. Every line is spoken in a sing-song made-up language built from its own words, until there is a recording of it.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
// f: pitch in Hz, s: size of the mouth (higher is smaller), r: speed, b: breath, l: how far the tune goes up and down
const VOX={wren:{f:212,s:1.13,r:1.08,b:.1,l:1},juno:{f:236,s:1.17,r:1.2,b:.06,l:1.25},sable:{f:158,s:1.04,r:.9,b:.2,l:.75},bell:{f:101,s:.93,r:.94,b:.1,l:.8},rook:{f:132,s:1,r:.95,b:.24,l:.6},marr:{f:146,s:.98,r:.96,b:.08,l:.9},reyne:{f:182,s:1.06,r:.98,b:.08,l:.85},halden:{f:106,s:.94,r:.9,b:.08,l:.6},
 crane:{f:118,s:.96,r:.92,b:.12,l:.6},broker:{f:84,s:.9,r:.86,b:.3,l:.5},marrow:{f:126,s:.95,r:1.02,b:.1,l:1.2},hat:{f:150,s:1,r:.95,b:.3,l:.5},hare:{f:262,s:1.2,r:1.24,b:.05,l:1.6},commodore:{f:92,s:.9,r:.9,b:.06,l:1.1},talk_lan:{f:220,s:1.12,r:1.1,b:.1,l:1.2},talk_for:{f:170,s:1.05,r:.85,b:.25,l:1},talk_noo:{f:128,s:.96,r:1.05,b:.1,l:1.2},dealer:{f:190,s:1.08,r:1,b:.1,l:.8},door:{f:96,s:.9,r:.9,b:.1,l:.6}};
// vowels of the made-up language: three resonances, how far the mouth opens, how wide it gets
const VOW={å:[440,760,2450,.62,-.35],ø:[400,1520,2250,.5,-.3],oo:[310,680,2300,.34,-.8],ee:[290,2250,3000,.3,1],e:[520,1850,2550,.56,.6],a:[760,1240,2600,1,.25],y:[285,1900,2350,.3,-.55]};
const VMAP={a:['å','a','å'],e:['ø','e','ø'],i:['ee','ee','y'],o:['oo','ø','oo'],u:['ø','oo','y'],y:['ee','y','ee']};
const vhash=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
// what a recording of a line is called
const voiceId=(who,text)=>who+'-'+vhash(text).toString(16).padStart(8,'0').slice(0,6);
// the line cut into syllables: when, how long, which vowel, what it starts with, and its place in the tune
function syllables(who,text){const V=VOX[who]||VOX.wren,out=[],clean=text.replace(/\([^)]*\)/g,' ');let t=.06,seed=vhash(who+text);const R=()=>(seed=Math.imul(seed^seed>>>15,2246822519)+1>>>0)/4294967296;
  const sent=clean.match(/[^.!?…]+[.!?…]*/g)||[];for(const s of sent){const ask=/\?\s*$/.test(s),shout=/!\s*$/.test(s),words=s.match(/[A-Za-zÀ-ÿ0-9']+|[,;:]/g)||[];let n=0;const total=words.length,first=out.length;
   words.forEach((w,wi)=>{if(/^[,;:]$/.test(w)){t+=.16;return}w=w.toLowerCase();if(/^\d/.test(w))w='hondra'.slice(0,2+w.length*2);let q=w.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy]*$)?/g)||[w+'e'];if(q.length>1&&/^[^aeiouy]*e$/.test(q[q.length-1]))q.pop();
     if(shout&&wi===total-1&&R()<.34)q=q.concat('bør');
     q.forEach((y,i)=>{const on=y.match(/^[^aeiouyø]*/)[0],v=/ø/.test(y)?'ø':VMAP[(y.match(/[aeiouy]/)||['e'])[0]][R()*3|0],last=i===q.length-1,d=(.118+(last?.045:0)+(i===0&&q.length>1?.02:0)+R()*.03)/V.r;
       // up on the first beat, down, and up again: the tune goes round with every word
       const tune=[3.2,-1.8,4.6,-.6,2.4][(i+(wi%2?0:2))%5]*V.l+(wi%3-1)*1.3*V.l-3.4*(n/Math.max(6,total*1.6));
       out.push({t,d,v,c:/^(s|c[eiy]|z)/.test(on)?'s':/^(sh|ch|j)/.test(on)?'sh':/^[fh]/.test(on)?'h':/^[bp]/.test(on)?'b':/^[dt]/.test(on)?'d':/^[gkcq]/.test(on)?'g':/r/.test(on)?'r':/^[mnlvw]/.test(on)?'m':'',k:/k$|g$/.test(y)||/ør/.test(y)?1:0,p:tune+(shout?2.5:0),g:R()<.5?2.2:-2.6,a:(shout?1.18:1)*(i===0?1:.86)});t+=d;n++});t+=.035/V.r});
   if(ask)for(let i=Math.max(first,out.length-2);i<out.length;i++){out[i].p+=i===out.length-1?8:3;out[i].g=4}
   t+=/…/.test(s)?.42:.24}
  return{s:out,len:Math.max(.4,t-.2)}}
const VOICE={cur:null,node:null,open:0,wide:0,who:null,
 // the sound: a buzz and some breath through three resonances, kept alive for the whole line and shaped one syllable at a time
 build(V,radio){const t=AC.currentTime,o=AC.createOscillator();o.type='sawtooth';o.frequency.value=V.f;const n=AC.createBufferSource();n.buffer=noiseB;n.loop=true;const og=AC.createGain(),ng=AC.createGain();og.gain.value=1;ng.gain.value=V.b*.5;const soft=AC.createBiquadFilter();soft.type='lowpass';soft.frequency.value=3300;soft.Q.value=.3;o.connect(og).connect(soft);
   const env=AC.createGain();env.gain.value=0;const F=[[9,1.5],[11,1],[12,.5]].map(([Q,g],i)=>{const f=AC.createBiquadFilter();f.type='bandpass';f.Q.value=Q*.55;f.frequency.value=[500,1500,2500][i]*V.s;const k=AC.createGain();k.gain.value=g;soft.connect(f);ng.connect(f);f.connect(k).connect(env);return f});n.connect(ng);
   // hiss and pops go round the resonances
   const cf=AC.createBiquadFilter();cf.type='bandpass';cf.Q.value=.9;const cg=AC.createGain();cg.gain.value=0;n.connect(cf).connect(cg);
   const out=AC.createGain();out.gain.value=0;let end=out;if(radio){const a=AC.createBiquadFilter(),b=AC.createBiquadFilter();a.type='highpass';a.frequency.value=520;b.type='lowpass';b.frequency.value=2700;out.connect(a).connect(b);end=b}
   env.connect(out);cg.connect(out);let pan=null;if(!radio&&AC.createStereoPanner){pan=AC.createStereoPanner();end.connect(pan);end=pan}end.connect(master);o.start(t);n.start(t);return{o,n,env,F,cf,cg,out,pan,V}},
 drop(){const N=this.node;this.node=null;if(!N)return;const t=AC.currentTime;try{N.out.gain.cancelScheduledValues(t);N.out.gain.setTargetAtTime(0,t,.02);N.o.stop(t+.15);N.n.stop(t+.15)}catch(e){}},
 // starts a line and says how long it takes. o.radio: over the radio, o.pos: where the speaker stands, o.fit: seconds it has to fit into
 say(who,text,o={}){this.stop();const q=syllables(who,text),id=voiceId(who,text);let rate=o.fit&&q.len>o.fit?Math.min(1.45,q.len/o.fit):1;const c=this.cur={who,q,t:0,i:-1,rate,o,len:q.len/rate,el:null};this.who=who;
   if(S.voice!==false&&VOICE_FILES.has(id)){const el=this.tape||(this.tape=new Audio()),mine=f=>()=>{if(this.cur===c&&c.el)f()};c.el=el;c.on=false;c.w=0;c.at=0;el.volume=.9;
     el.onplaying=mine(()=>{c.on=true;if(el.duration>0&&el.duration<90){c.len=el.duration;c.rate=q.len/el.duration}else c.rate=1});el.onerror=mine(()=>{c.el=null});el.src='voice/'+id+'.mp3';el.play().catch(mine(()=>{c.el=null}))}
   return c.len},
 // phones only let a page play sounds of its own accord through a player that was started by a touch once
 unlock(){if(this.tape||!VOICE_FILES.size)return;const el=this.tape=new Audio('data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQgAAAAAAAAAAAAAAA==');el.play().catch(()=>{})},
 // a recording is playing or about to
 rec(){return!!(this.cur&&this.cur.el)},
 // the game is paused: silent until the next syllable
 hush(){if(this.cur&&this.cur.el)this.cur.el.pause();if(AC)this.drop()},
 stop(){if(this.cur&&this.cur.el)this.cur.el.pause();this.cur=null;this.who=null;if(AC)this.drop()},
 step(dt){const c=this.cur;if(!c){this.open+=(0-this.open)*Math.min(1,dt*16);this.wide+=(0-this.wide)*Math.min(1,dt*10);return}
   const Q=c.q.s,el=c.el;
   // a recording leads and the mouth follows it. One that does not start, or gets stuck, must not hold up the scene
   if(el){if(el.ended&&c.on){this.stop();return}const at=el.currentTime;c.w=c.on&&at!==c.at?0:c.w+dt;c.at=at;if(c.w>3){if(c.on){this.stop();return}el.pause();c.el=null}else{if(el.paused)el.play().catch(()=>{});c.t=c.on?Math.min(c.q.len-.01,at*c.rate):0;
     const p=c.o.pos&&(typeof c.o.pos==='function'?c.o.pos():c.o.pos);el.volume=Math.min(1,.95*(p?Math.min(1,6.5/(4+Math.hypot(p.x-cam.position.x,p.z-cam.position.z))):1)*Math.min(1,c.o.vol||1)/(1+SCN.deaf*2))}}
   else c.t+=dt*c.rate;
   while(c.i+1<Q.length&&Q[c.i+1].t<=c.t){c.i++;if(!c.el&&S.voice!==false&&AC)this.syl(c,Q[c.i])}
   const s=Q[c.i],u=s?(c.t-s.t)/s.d:2;let op=0,wd=0;if(u<1.05){const k=Math.sin(Math.min(1,Math.max(0,u))*Math.PI);op=VOW[s.v][3]*Math.pow(k,.6)*(s.c==='b'||s.c==='m'?Math.min(1,u*3):1);wd=VOW[s.v][4]}
   this.open+=(op-this.open)*Math.min(1,dt*26);this.wide+=(wd-this.wide)*Math.min(1,dt*18);
   if(this.node&&c.o.pos){const p=typeof c.o.pos==='function'?c.o.pos():c.o.pos,dx=p.x-cam.position.x,dz=p.z-cam.position.z,d=Math.hypot(dx,dz)||1,y=cam.rotation.y,g=Math.min(1,5.5/(4+d));this.node.out.gain.setTargetAtTime(.5*g*(c.o.vol||1),AC.currentTime,.05);if(this.node.pan)this.node.pan.pan.value=(dx*Math.cos(y)-dz*Math.sin(y))/d*.6}
   if(c.t>=c.q.len)this.stop()},
 syl(c,s){const V=VOX[c.who]||VOX.wren;if(!this.node){this.node=this.build(V,c.o.radio);this.node.out.gain.value=(c.o.radio?.42:.5)*(c.o.vol||1)}const N=this.node,t=AC.currentTime+.008,d=s.d/c.rate,hz=V.f*Math.pow(2,s.p/12),[f1,f2,f3]=VOW[s.v],g=N.env.gain,cg=N.cg.gain;
   N.o.frequency.setTargetAtTime(hz*.97,t,.018);N.o.frequency.setTargetAtTime(hz*Math.pow(2,s.g/12),t+d*.45,d*.3);
   [f1,f2,f3].forEach((f,i)=>N.F[i].frequency.setTargetAtTime(f*V.s,t,i?.022:.014));
   const A=1.2*s.a;let on=t;g.cancelScheduledValues(t);cg.cancelScheduledValues(t);cg.setTargetAtTime(0,t,.004);
   const hiss=(f,a,len)=>{N.cf.frequency.setValueAtTime(f,t);cg.setTargetAtTime(a,t,.006);cg.setTargetAtTime(0,t+len,.012)};
   if(s.c==='s'){g.setTargetAtTime(0,t,.01);hiss(5600,.3,.055);on=t+.045}else if(s.c==='sh'){g.setTargetAtTime(0,t,.01);hiss(2600,.36,.06);on=t+.05}else if(s.c==='h'){g.setTargetAtTime(0,t,.012);hiss(1500,.2,.04);on=t+.03}
   else if(s.c==='b'||s.c==='d'||s.c==='g'){g.setTargetAtTime(0,t,.007);on=t+.03;N.cf.frequency.setValueAtTime(s.c==='b'?620:s.c==='d'?3300:1900,t);cg.setTargetAtTime(.5,t+.024,.002);cg.setTargetAtTime(0,t+.032,.006)}
   else if(s.c==='r'){for(let i=0;i<3;i++){g.setTargetAtTime(A*.12,t+i*.026,.004);g.setTargetAtTime(A*.8,t+.013+i*.026,.004)}on=t+.07}else if(s.c==='m')g.setTargetAtTime(A*.4,t,.01);
   g.setTargetAtTime(A,Math.max(on,t+.002),.012);g.setTargetAtTime(s.k?0:A*.34,t+Math.max(.06,d*.7),s.k?.008:.03);if(s.k){N.cf.frequency.setValueAtTime(1700,t+d*.86);cg.setTargetAtTime(.26,t+d*.86,.002);cg.setTargetAtTime(0,t+d*.86+.01,.006)}
   // the next one takes over from here; if none comes, it dies away
   g.setTargetAtTime(0,t+d*1.02+.01,.03)}};
