// Firing Line: looking through the building's security cameras, and working its doors, phones and lights from there.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
Object.assign(sfx,{camS(){if(!AC)return;const t=AC.currentTime;nz(t,.09,'bandpass',3200,.7,.22,.07);this.click(t+.05,1900)},
 phoneS(){if(!AC)return;const t=AC.currentTime;for(const o of[0,.42])for(let i=0;i<8;i++){osc(t+o+i*.04,'square',i%2?1180:940,0,.05,.045)}},
 lockS(ok=true){if(!AC)return;const t=AC.currentTime;osc(t,'square',ok?1320:300,0,.05,.07);osc(t+.09,'square',ok?1760:240,0,.05,.09)}});
// the outlines of the building as seen from above, drawn once from what you can bump into
function planOf(L,r,y){const c=document.createElement('canvas'),k=3;c.width=Math.round((r[2]-r[0])*k*2);c.height=Math.round((r[3]-r[1])*k*2);const g=c.getContext('2d');g.scale(k*2,k*2);g.translate(-r[0],-r[1]);g.fillStyle='rgba(120,226,214,.10)';g.fillRect(r[0],r[1],r[2]-r[0],r[3]-r[1]);
  for(const b of L.cols){if(b.max.y<y+.5||b.min.y>y+1.2||b.rail)continue;g.fillStyle=b.max.y>y+1.6?'rgba(150,240,228,.72)':'rgba(150,240,228,.26)';g.fillRect(b.min.x-L.ox,b.min.z,b.max.x-b.min.x,b.max.z-b.min.z)}return c}
const CM_ICO={door:'M5 21V3h11v18M3 21h18M12.500 12h.01',phone:'M6 3l3 1 1 4-2 2a12 12 0 0 0 6 6l2-2 4 1 1 3a3 3 0 0 1-3 3C10 21 3 14 3 6a3 3 0 0 1 3-3z',light:'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.800V16h7v-2.200A6 6 0 0 0 12 3z',go:'M5 12h13M12 5l7 7-7 7',shut:'M5 21V3h14v18zM5 9h14M5 15h14'};
// cameras: {id,name,x,y,z,yaw,pitch,pan,fov}. marks: {id,x,y,z,icon,cams:[ids],label:m=>text or null,fn:m=>…}
const CCTV={on:false,i:0,list:[],marks:[],sel:null,el:[],k:{},t:0,mt:0,eye:{pos:new V3(),get yaw(){return P.yaw}},
 open(m,list,marks){this.list=list;this.marks=marks;this.on=true;this.keep=[P.yaw,P.pitch];EYEP=this.eye;P.vel.set(0,0,0);adsWant=false;document.body.classList.add('cctv');this.seen=new Set();this.go(0,true);m.useAt=null},
 close(now){if(!this.on)return;this.on=false;EYEP=null;[P.yaw,P.pitch]=this.keep;document.body.classList.remove('cctv');for(const e of this.el)e.style.display='none';if(!now)sfx.camS();mouseDown=false},
 go(i,now){const n=this.list.length;this.i=(i+n)%n;const c=this.list[this.i];this.cam=c;P.yaw=c.yaw;P.pitch=c.pitch;this.eye.pos.set(MS.L.ox+c.x,c.y,c.z);this.seen.add(c.id);this.sel=null;if(!now)sfx.camS();$('cname').textContent=`CAM ${String(this.i+1).padStart(2,'0')}  ${c.name}`;const s=$('cstat');s.style.animation='none';void s.offsetWidth;s.style.animation=''},
 // after the head has been put where it belongs: the eye goes to the camera on the wall instead
 aim(){const c=this.cam,a=c.pan??.7,b=c.tilt??.3;P.yaw=Math.max(c.yaw-a,Math.min(c.yaw+a,P.yaw));P.pitch=Math.max(c.pitch-b,Math.min(c.pitch+b,P.pitch));cam.position.copy(this.eye.pos);cam.rotation.set(P.pitch,P.yaw,0);const f=c.fov||66;if(Math.abs(cam.fov-f)>.01){cam.fov=f;cam.updateProjectionMatrix()}},
 edge(n,v){const r=v&&!this.k[n];this.k[n]=v;return r},
 use(m,k){if(!k||k.cd>clock)return;k.cd=clock+.35;k.fn(m)},
 hud(m,dt){for(const id of['use','way'])$(id).style.display='none';if(m.tipT>0&&!IS_TOUCH){$('use').style.display='block';$('uset').textContent=m.tipS;$('useb').style.width='0'}document.body.classList.remove('canuse');m.useNow=false;
  if(A.state!=='fight')return;if(this.edge('l',!!(K.KeyA||K.ArrowLeft)))this.go(this.i-1);if(this.edge('r',!!(K.KeyD||K.ArrowRight)))this.go(this.i+1);
  const hitB=this.edge('m',mouseDown&&!shotThisPress&&!IS_TOUCH),hitE=this.edge('e',!!K.KeyE);let n=0,best=null,bd=IS_TOUCH?0:Math.min(innerWidth,innerHeight)*.24;const v=new V3(),vis=[];
  for(const k of this.marks){if(!k.cams.includes(this.cam.id))continue;const t=k.label(m);if(!t)continue;v.set(m.L.ox+k.x,k.y,k.z).applyMatrix4(cam.matrixWorldInverse);if(v.z>-.5)continue;v.applyMatrix4(cam.projectionMatrix);if(Math.abs(v.x)>.97||Math.abs(v.y)>.95)continue;const x=(v.x+1)/2*innerWidth,y=(1-v.y)/2*innerHeight,d=Math.hypot(x-innerWidth/2,y-innerHeight/2);vis.push([k,t,x,y]);if(d<bd){bd=d;best=k}}
  this.sel=best;for(const[k,t,x,y]of vis){const e=this.el[n]||(this.el[n]=this.mk(n));n++;e.k=k;e.style.display='flex';e.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px) translate(-22px,-22px)`;const s=(k===best?1:0)+k.icon+t;if(e.s!==s){e.s=s;e.classList.toggle('sel',k===best);e.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${CM_ICO[k.icon]}"/></svg><span>${k===best&&!IS_TOUCH?'<kbd>E</kbd> ':''}${t}</span>`}}
  for(;n<this.el.length;n++)this.el[n].style.display='none';
  if(best&&(hitE||hitB)){K.KeyE=false;this.use(m,best)}
  if((this.mt-=dt)<=0){this.mt=.1;this.map(m)}},
 mk(){const e=document.createElement('button');e.className='cm';e.tabIndex=-1;e.addEventListener('pointerdown',q=>{q.preventDefault();q.stopPropagation();if(locked&&A.state==='fight'&&e.k){buzz(10);this.use(MS,e.k)}});$('cmarks').appendChild(e);return e},
 map(m){const w=m.def.w,r=w.planR,c=$('cmap'),g=c.getContext('2d'),W0=c.width,H=c.height,k=Math.min(W0/(r[2]-r[0]),H/(r[3]-r[1]));if(!w.plan)w.plan=planOf(m.L,r,0);g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W0,H);g.fillStyle='rgba(8,22,30,.72)';g.fillRect(0,0,W0,H);g.setTransform(k,0,0,k,(W0-k*(r[2]-r[0]))/2-r[0]*k,(H-k*(r[3]-r[1]))/2-r[1]*k);this.mk0=[k,g.getTransform()];
  g.drawImage(w.plan,r[0],r[1],r[2]-r[0],r[3]-r[1]);for(const D of Object.values(m.L.doors)){if(D.home.y>1||D.col.min.y<-.5)continue;const b=D.col;g.fillStyle=D.open?'#5affa0':'#ff6a5a';const x=b.min.x-m.L.ox,z=b.min.z,l=Math.max(.5,b.max.x-b.min.x),h=Math.max(.5,b.max.z-b.min.z);g.globalAlpha=D.open?.5:1;g.fillRect(x-.05,z-.05,l,h);g.globalAlpha=1}
  const arrow=(x,z,y,s,col)=>{g.save();g.translate(x,z);g.rotate(-y);g.beginPath();g.moveTo(0,-s);g.lineTo(s*.72,s*.8);g.lineTo(-s*.72,s*.8);g.closePath();g.fillStyle=col;g.fill();g.restore()};
  this.list.forEach((q,i)=>{const on=i===this.i;if(on){const a=P.yaw;g.beginPath();g.moveTo(q.x,q.z);g.arc(q.x,q.z,8,-a-Math.PI/2-.55,-a-Math.PI/2+.55);g.closePath();g.fillStyle='rgba(255,226,140,.28)';g.fill()}g.fillStyle=on?'#ffe28c':'#7fb8d0';g.beginPath();g.arc(q.x,q.z,on?1:.72,0,7);g.fill()});
  for(const e of foes)if(e.state!=='dead'&&!e.off&&e.pos.y>-.5)arrow(e.pos.x-m.L.ox,e.pos.z,e.yaw,1.25,'#ff9a4a');for(const q of m.people)if(q.mode&&q.mode!=='safe'&&q.mapC)arrow(q.pos.x-m.L.ox,q.pos.z,q.yaw,1.35,q.mapC)},
 // a tap on the plan picks the camera nearest to it
 tap(e){if(!this.on||!this.mk0)return;const c=$('cmap'),b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*c.width,y=(e.clientY-b.top)/b.height*c.height,t=this.mk0[1],X=(x-t.e)/t.a,Z=(y-t.f)/t.d;let n=0,bd=1e9;this.list.forEach((q,i)=>{const d=Math.hypot(q.x-X,q.z-Z);if(d<bd){bd=d;n=i}});this.go(n)}};
for(const[id,d]of[['cprev',-1],['cnext',1]])$(id).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(CCTV.on&&locked){buzz(8);CCTV.go(CCTV.i+d)}});
$('cmap').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(locked)CCTV.tap(e)});
