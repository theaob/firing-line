// Firing Line: water you can swim and dive in, and a ship that lists: the floor pulls, lamps hang askew, furniture comes sliding.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
Object.assign(sfx,{
 plunge(g=1){if(!AC)return;const t=AC.currentTime;nz(t,.9,'lowpass',900,.7,1.1*g,.8);nz(t+.04,.5,'bandpass',1700,.8,.4*g,.4);for(let i=0;i<7;i++)osc(t+.15+i*.07+Math.random()*.05,'sine',rnd(240,520),rnd(500,900),.05*g,.09)},
 stroke(u){if(!AC)return;const t=AC.currentTime;nz(t,.5,u?'lowpass':'bandpass',u?420:1100,.7,u?.3:.16,.42)},
 bubbles(){if(!AC)return;const t=AC.currentTime;for(let i=0;i<5;i++)osc(t+i*rnd(.05,.09),'sine',rnd(260,460),rnd(520,860),.11,.08)},
 gasp(){if(!AC)return;const t=AC.currentTime;nz(t,.55,'bandpass',1500,1.3,.34,.45);nz(t+.55,.5,'bandpass',800,1.2,.16,.4)},
 // a long hull giving way: one deep note bending, and plates knocking
 groan(g=1){if(!AC)return;const t=AC.currentTime,f=rnd(38,54);osc(t,'sawtooth',f,f*rnd(.66,.8),.3*g,2.3);osc(t+.2,'sawtooth',f*2.02,f*rnd(1.3,1.6),.1*g,1.9);nz(t,2.2,'bandpass',rnd(150,240),7,.5*g,2);for(let i=0;i<3;i++)nz(t+rnd(.2,1.6),.12,'lowpass',600,1,.5*g,.1)},
 scrape(g=1){if(!AC)return;const t=AC.currentTime;nz(t,.4,'bandpass',rnd(260,420),3,.4*g,.34)},
 thudS(g=1){if(!AC)return;const t=AC.currentTime;nz(t,.24,'lowpass',380,1,1.1*g,.2);osc(t,'sine',88,34,.8*g,.24);nz(t+.05,.2,'bandpass',1400,1,.24*g,.15)}});

/* ---------- swimming ---------- */
// a mission that has deep water gives water(m, x, z): how high it stands there, or null. Everything else happens here
const SWIM={on:false,under:false,uw:0,air:1,S:0,mt:null,ph:0,hurt:0,hk:0,bt:0,vm:null,mot:null,
 top(){const D=A.on&&A.mode==='mission'&&MS.def;return D&&D.water?D.water(MS,P.pos.x-MS.L.ox,P.pos.z):null},
 get T(){return{easy:28,normal:21,hard:16}[S.diff]||21},
 reset(){this.on=this.under=false;this.air=1;this.mt=null;this.hurt=0;this.uw=0;this.hud()},
 look(){return this.under?'under':null},
 floor(y){let g=-1e9;for(const b of colliders)if(P.pos.x+RAD>b.min.x&&P.pos.x-RAD<b.max.x&&P.pos.z+RAD>b.min.z&&P.pos.z-RAD<b.max.z&&b.max.y<=y&&b.max.y>g)g=b.max.y;return g},
 begin(S0){const e=P.pos.y+P.h-.14+P.eye,fall=P.vel.y;this.on=true;this.S=S0;if(!P.ground&&fall<-3){P.pos.y=Math.min(P.pos.y,S0-.3);P.vel.y=Math.max(-7,fall*.55);this.splash(1.6)}else{P.pos.y=e-.76;this.splash(.5)}P.h=.9;P.eye=0;P.ground=false;TS.crouch&&touchCrouch(false);adsWant=false},
 end(y,ease){const e=P.pos.y+.76;this.on=false;this.under=false;P.pos.y=y+1e-4;P.h=blocked(P.pos,1.8)?1.3:1.8;P.eye=ease?e-(P.pos.y+P.h-.14):0;P.vel.y=0;P.ground=true;jumpQ=false},
 splash(k=1){WADE.ring(P.pos.x,this.S,P.pos.z,1.6*k);for(let i=0;i<8*k;i++)emit(worldFx,T.puff,new V3(P.pos.x+rnd(-.5,.5),this.S+.05,P.pos.z+rnd(-.5,.5)),new V3(rnd(-1.5,1.5),rnd(1.4,3.6)*Math.min(1.3,k),rnd(-1.5,1.5)),{s0:.1,s1:rnd(.3,.7)*k,life:rnd(.4,.9),g:8,c:0xbfd8ea,a:.55});sfx.plunge(Math.min(1,.5*k))},
 // something to climb onto, straight ahead: its top has to be within reach above the water
 ledge(){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);for(const d of[.45,.7]){const x=P.pos.x+fx*(RAD+d-.15),z=P.pos.z+fz*(RAD+d-.15);let t=-1e9;for(const b of colliders)if(!b.rail&&x>b.min.x&&x<b.max.x&&z>b.min.z&&z<b.max.z&&b.max.y<this.S+1.5&&b.max.y>this.S-.5&&b.max.y>t)t=b.max.y;if(t<-1e8)continue;for(const r of[1.05,.8]){const q=new V3(P.pos.x+fx*r,t+.002,P.pos.z+fz*r);if(!blocked(q,1.3))return q}}return null},
 // moves you while you are in deep water; true when it did
 step(dt){const S0=this.top();if(MS.held0||S0==null){if(this.on&&S0==null){this.on=this.under=false;this.end(Math.max(this.floor(P.pos.y+.1),P.pos.y),true)}this.calm(dt);return false}
  this.S=S0;
  if(this.mt){const q=this.mt;q.t+=dt/.62;const k=Math.min(1,q.t),u=sstep(0,.62,k),f=sstep(.38,1,k);P.pos.set(q.a.x+(q.b.x-q.a.x)*f,q.a.y+(q.b.y-q.a.y)*u,q.a.z+(q.b.z-q.a.z)*f);P.vel.set(0,0,0);this.under=false;this.breathe(dt);if(k>=1){this.mt=null;this.end(q.b.y,true);sfx.step()}return true}
  const dep=S0-P.pos.y;
  if(!this.on){if(dep>1.28||dep>.95&&!P.ground&&P.vel.y<-2)this.begin(S0);else{this.calm(dt);return false}}
  const jm=Math.min(1,Math.hypot(J.x,J.y)),fm=Math.max(-1,Math.min(1,(K.KeyW?1:0)-(K.KeyS?1:0)-J.y)),sm=Math.max(-1,Math.min(1,(K.KeyD?1:0)-(K.KeyA?1:0)+J.x)),down=!!(K.KeyC||K.ControlLeft||K.ControlRight||TS.crouch),up=!!(K.Space||TS.jumpId!=null||jumpQ);
  const eye=P.pos.y+.76,was=this.under,ed=S0-eye;this.under=ed>(was?-.02:.05);if(was!==this.under){this.ring=1;WADE.ring(P.pos.x,S0,P.pos.z,1);sfx.plunge(this.under?.45:.3);if(!this.under&&this.air<.55)sfx.gasp()}
  const top=ed<.1;if(top&&jumpQ&&!down){const q=this.ledge();if(q){this.mt={a:P.pos.clone(),b:q,t:0};this.splash(.5);jumpQ=false;if(TS.crouch)touchCrouch(false);return true}}jumpQ=false;
  // under water you go where you look; at the surface only if you look well down
  const pit=this.under||P.pitch<-.55?P.pitch:0,cp=Math.cos(pit),slow=(K.ShiftLeft||K.ShiftRight||J.on&&jm<.6)?.55:1,v=(this.under?2.95:2.7)*slow,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw);
  let wx=fx*fm*cp+rx*sm,wz=fz*fm*cp+rz*sm,wy=Math.sin(pit)*fm;const l=Math.hypot(wx,wy,wz);if(l>1){wx/=l;wy/=l;wz/=l}wx*=v;wy*=v;wz*=v;if(up)wy+=2.1;if(down)wy-=2.1;if(!up&&!down&&Math.abs(wy)<.25)wy+=this.air<.3?.9:.28;
  const C=MS.def.current&&MS.def.current(MS);if(C){wx+=C[0];wy+=C[1];wz+=C[2]}
  const e=1-Math.exp(-3.4*dt);P.vel.x+=(wx-P.vel.x)*e;P.vel.y+=(wy-P.vel.y)*e;P.vel.z+=(wz-P.vel.z)*e;
  // the same box against the same walls as on foot, one direction after the other
  const H=.9;for(const a of['x','y','z']){const d=P.vel[a]*dt;if(!d)continue;P.pos[a]+=d;for(const b of colliders)if(hits(P.pos,H,b)){if(a==='y'){P.pos.y=d>0?b.min.y-H-1e-4:b.max.y+1e-4}else{const q=d>0?b.min[a]-RAD-1e-4:b.max[a]+RAD+1e-4;if(Math.abs(q-P.pos[a])<.9)P.pos[a]=q;else if(b.max.y-P.pos.y<1.1)P.pos.y=b.max.y+1e-4;else P.pos[a]-=d}P.vel[a]=0}}
  const lim=Math.max(S0-.6,this.floor(P.pos.y+.05)+2e-4);if(P.pos.y>lim){P.pos.y+=(lim-P.pos.y)*Math.min(1,dt*7);if(P.vel.y>0)P.vel.y=0}
  // the bottom is close enough to stand on
  const g=this.floor(P.pos.y+.25);if(S0-g<1.16&&!down){const q=new V3(P.pos.x,g+.002,P.pos.z);if(!blocked(q,1.3)){this.end(g,true);return true}}
  const sp=Math.hypot(P.vel.x,P.vel.y,P.vel.z);this.ph+=dt*(.32+sp*.2);if(Math.floor(this.ph+.55)!==this.sn){this.sn=Math.floor(this.ph+.55);if(sp>.7){sfx.stroke(this.under);if(!this.under)WADE.ring(P.pos.x+fx*.5,S0,P.pos.z+fz*.5,.45)}}
  P.ground=false;P.eye=0;this.breathe(dt);return true},
 breathe(dt){if(A.state!=='fight'){return}if(this.under){this.air=Math.max(-.01,this.air-dt/this.T);if((this.bt-=dt)<=0){this.bt=rnd(.5,1.6);const d=cam.getWorldDirection(new V3());for(let i=0;i<3;i++)emit(worldFx,T.puff,cam.position.clone().addScaledVector(d,.5).add(new V3(rnd(-.16,.16),-.18,rnd(-.16,.16))),new V3(rnd(-.15,.15),rnd(.6,1.1),rnd(-.15,.15)),{s0:rnd(.02,.05),s1:rnd(.05,.09),life:rnd(.7,1.3),c:0xbfe6f6,a:.55});if(Math.random()<.5)sfx.bubbles()}
    if(this.air<=0&&(this.hurt-=dt)<=0){this.hurt=.75;if(A.hp<=13)MS.over(false,'You ran out of air');else hurtPlayer(13,P.pos)}}
   else this.air=Math.min(1,this.air+dt/1.5);this.hud()},
 calm(dt){if(this.air<1){this.air=Math.min(1,this.air+dt/1.5);this.hud()}},
 hud(){if(IS_TOUCH&&this.on!==this.lb){this.lb=this.on;const q=(i,t)=>{const s=$(i).querySelector('span');if(s)s.textContent=t};q('tJump',this.on?'Up':'Jump');q('tCrouch',this.on?'Dive':'Duck')}const a=this.air<.995&&(this.on||this.under),e=$('air');if(a!==this.ha){this.ha=a;e.style.display=a?'block':'none'}if(a){e.firstChild.style.width=(Math.max(0,this.air)*100).toFixed(1)+'%';e.className=this.air<.3?'low':''}},
 // head, hands and what is in the water, every frame
 view(dt){const on=this.on&&A.on,u=this.under&&on;this.uw+=((u?1:0)-this.uw)*Math.min(1,dt*(u?14:7));const o=this.uw<.01?0:this.uw;if(o!==this.ou){this.ou=o;$('uw').style.opacity=o}
  if(on&&A.state!=='dead'&&!CALM){cam.position.y+=(u?.02:.045)*Math.sin(clock*1.7);cam.rotation.z+=Math.sin(clock*.9)*(u?.016:.022)}
  if(A.state==='dead'&&on){P.pos.y-=dt*.35}
  if(u||this.mot&&this.mot.visible){if(!this.mot)this.mkMotes();this.mot.visible=u;if(u){const q=this.mot.material.uniforms;q.t.value=clock;q.c.value.copy(cam.position)}}
  this.hk+=((on&&!this.mt&&A.state!=='dead'?1:0)-this.hk)*Math.min(1,dt*5);if(this.hk>.02||this.vm&&this.vm.g.visible)this.pose(dt)},
 mkMotes(){const n=IS_TOUCH?90:170,p=new Float32Array(n*3);for(let i=0;i<n*3;i++)p[i]=Math.random();const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},c:{value:new V3()}},vertexShader:`uniform float t;uniform vec3 c;varying float a;void main(){vec3 s=vec3(11.,8.,11.),q=position*s+vec3(sin(t*.3+position.y*20.)*.3,t*.07*(position.x-.3),cos(t*.23+position.x*17.)*.3);q=mod(q-c,s)-s*.5+c;vec4 v=viewMatrix*vec4(q,1.);a=smoothstep(.25,1.2,-v.z)*(1.-smoothstep(3.,6.,-v.z));gl_PointSize=clamp(${IS_TOUCH?'16.':'20.'}*(.4+position.z)/max(.4,-v.z),1.,9.);gl_Position=projectionMatrix*v;}`,
   fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(.5,.78,.86,a*.42);}'});this.mot=new THREE.Points(g,m);this.mot.frustumCulled=false;scene.add(this.mot)},
 // breast stroke: forward together, out and back, in again
 hands(){if(this.vm)return this.vm;const g=new THREE.Group(),h=[new THREE.Group(),new THREE.Group()];hand(h[0],-1,[.12,.1,.12,.16],[[.034,.002,.03],[.054,-.002,.058],[.06,-.006,.086]],true);hand(h[1],1,[.12,.1,.12,.16],[[.034,.002,.03],[.054,-.002,.058],[.06,-.006,.086]]);g.add(...h);ink(g,.0016);toonify(g,false);g.visible=false;vmScene.add(g);return this.vm={g,h}},
 pose(dt){const q=this.hands();q.g.visible=this.hk>.03&&!CCTV.on;const sp=Math.hypot(P.vel.x,P.vel.y,P.vel.z),mv=this.mv=(this.mv||0)+((sp>.5?1:0)-(this.mv||0))*Math.min(1,dt*4),p=this.ph%1;
  // key frames: [time, out, up, forward, yaw, roll, pitch]
  const F=[[0,.055,-.135,-.5,.05,.25,.06],[.3,.05,-.12,-.56,.0,.12,.02],[.56,.3,-.11,-.43,-.55,.85,-.05],[.74,.25,-.2,-.27,-.35,.75,.35],[.88,.11,-.215,-.27,.1,.5,.35],[1,.055,-.135,-.5,.05,.25,.06]];let i=0;while(i<F.length-2&&p>F[i+1][0])i++;const a=F[i],b=F[i+1],t=sstep(0,1,(p-a[0])/(b[0]-a[0])),k=a.map((v,j)=>v+(b[j]-v)*t),w=[0,.23+.03*Math.sin(clock*1.6),-.2+.02*Math.sin(clock*2.1),-.34,-.3,.35,.1],m=k.map((v,j)=>w[j]+(v-w[j])*mv);
  q.h.forEach((h,n)=>{const s=n?1:-1;h.position.set(s*m[1],m[2]-(1-this.hk)*.35,m[3]);h.rotation.set(m[6],s*-m[4],s*-m[5],'YXZ')})}};
const touchCrouch=v=>{TS.crouch=v;touchUI()};
// the surface seen from below: a bright moving skin
function underSea(mesh){const t=ctex(256,256,(g,w,h)=>{g.fillStyle='#0d2a3c';g.fillRect(0,0,w,h);g.lineCap='round';for(let i=0;i<70;i++){const x=Math.random()*w,y=Math.random()*h,l=8+Math.random()*26;for(const a of[0,-w,w])for(const b of[0,-h,h]){g.strokeStyle=i%5?'rgba(70,138,160,.5)':'rgba(190,236,240,.7)';g.lineWidth=i%5?6:2.4;g.beginPath();g.moveTo(x+a-l,y+b);g.quadraticCurveTo(x+a,y+b-9,x+a+l,y+b+3);g.stroke()}}},1);
  t.repeat.copy(mesh.material.map.repeat).multiplyScalar(1.6);const q=new THREE.Mesh(mesh.geometry,new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide}));q.position.y=-.01;q.userData.noInk=true;mesh.add(q);return q}

/* ---------- a ship that lists ---------- */
// r: over to starboard (+x goes down), p: down by the head (-z goes down), both in radians. The decks stay where they are for the engine;
// everything that obeys gravity turns instead: your head, the sea and sky, lamps on chains, the water in the hold, people's stance
const TILT={r:0,p:0,vr:0,vp:0,tr:0,tp:0,k:1.5,jx:0,jz:0,jt:0,roll:0,pen:[1.5,2.3,3.4].map(k=>({k,a:0,va:0,b:0,vb:0})),hang:[],things:[],
 reset(r=0,p=0){this.r=this.tr=r;this.p=this.tp=p;this.vr=this.vp=this.jt=0;this.roll=0;for(const q of this.pen){q.a=r;q.b=p;q.va=q.vb=0}for(const s of this.things)s.home();this.hangs()},
 to(r,p=this.tp,k=1.5){this.tr=r;this.tp=p;this.k=k},
 // a sudden heave that throws things about
 push(x,z,t){this.jx=x;this.jz=z;this.jt=this.j0=t},
 get j(){return this.jt>0?Math.sin(Math.PI*this.jt/this.j0):0},
 step(dt){const c=1.5*Math.sqrt(this.k);this.vr+=((this.tr-this.r)*this.k-this.vr*c)*dt;this.vp+=((this.tp-this.p)*this.k-this.vp*c)*dt;this.r+=this.vr*dt;this.p+=this.vp*dt;if(this.jt>0)this.jt=Math.max(0,this.jt-dt);
  const ax=9.8*Math.sin(this.r)+this.jx*this.j,az=-9.8*Math.sin(this.p)+this.jz*this.j;if(P.ground&&!SWIM.on&&!MS.held0&&A.state==='fight'){P.vel.x+=ax*dt;P.vel.z+=az*dt}
  for(const q of this.pen){const j=this.j;q.va+=((this.r+this.jx*j*.06-q.a)*q.k*3-q.va*.55)*dt;q.a+=q.va*dt;q.vb+=((this.p-this.jz*j*.06-q.b)*q.k*3-q.vb*.55)*dt;q.b+=q.vb*dt}this.hangs();
  for(const s of this.things)s.step(dt,ax,az);if(this.things.length)for(const e of foes){if(e.state==='dead'||e.state==='cross'||e.off)continue;for(const s of this.things){const o=s.o;if(!s.on||Math.abs(e.pos.y-o.y)>1)continue;const dx=e.pos.x-MS.L.ox-s.x,dz=e.pos.z-s.z,ox=o.hw+.3-Math.abs(dx),oz=o.hd+.3-Math.abs(dz);if(ox<=0||oz<=0)continue;const u=Math.min(1,dt*9);if(ox<oz)e.pos.x+=(dx<0?-1:1)*ox*u;else e.pos.z+=(dz<0?-1:1)*oz*u}}
  for(const e of foes){if(e.state==='rope')continue;const c2=Math.cos(e.yaw),s2=Math.sin(e.yaw),k=e.state==='dead'?0:.9;e.root.rotation.z=(this.r*c2+this.p*s2)*k;e.root.rotation.x=(this.p*c2-this.r*s2)*k}},
 hangs(){for(const[g,i]of this.hang){const q=this.pen[i%3];g.rotation.z=q.a;g.rotation.x=q.b}},
 view(){const k=CALM?.25:.86;this.roll=A.state==='dead'||!this.live?0:k*(this.r*Math.cos(P.yaw)+this.p*Math.sin(P.yaw));if(this.roll)cam.rotation.z+=this.roll},
 get live(){return A.on&&A.mode==='mission'&&!!MS.def.lists},
 // hand movement goes along the tilted view, not along the floor
 aim(x,y){const r=this.live?this.roll:0;if(!r)return[x,y];const c=Math.cos(r),s=Math.sin(r);return[x*c+y*s,y*c-x*s]},
 sea(H,x,z,z0=0){return H+Math.tan(this.r)*x-Math.tan(this.p)*(z-z0)}};
// furniture that slides once the floor is steep enough. o: x y z, hw hd h, mu, lim [x0, z0, x1, z1], make(g), kind, heavy
function mkSlide(L,o){const g=new THREE.Group();o.make(g);g.traverse(q=>{if(q.isMesh)q.userData.noInk=true});fuse(g);toonify(g);casts(g);L.live.add(g);
  const s={g,o,x:o.x,z:o.z,vx:0,vz:0,sl:0,hT:0,on:true,top:o.y+o.h,col:boxC(0,0,0,0,0,0),hit:moveHit(g,o.kind||'wood'),get gone(){return!s.on||!g.visible},
   place(){g.position.set(L.ox+s.x,o.y,s.z);s.col.min.set(L.ox+s.x-o.hw,o.y,s.z-o.hd);s.col.max.set(L.ox+s.x+o.hw,o.y+o.h,s.z+o.hd)},home(){s.x=o.x;s.z=o.z;s.vx=s.vz=0;s.place()},
   step(dt,ax,az){if(!s.on)return;let mv=false;for(const[v,a,c,lo,hi]of[['vx',ax,'x',o.lim[0]+o.hw,o.lim[2]-o.hw],['vz',az,'z',o.lim[1]+o.hd,o.lim[3]-o.hd]]){const f=o.mu*9.8;if(Math.abs(s[v])<.03&&Math.abs(a)<f*1.25){s[v]=0;continue}const sg=s[v]?Math.sign(s[v]):Math.sign(a);let n=s[v]+(a-sg*f)*dt;if(s[v]&&Math.sign(n)!==sg&&Math.abs(a)<f)n=0;n=Math.max(-5.5,Math.min(5.5,n));s[v]=n;if(!n)continue;
      const was=s[c];s[c]+=n*dt;let hit=s[c]<lo||s[c]>hi;s[c]=Math.max(lo,Math.min(hi,s[c]));
      if(!hit)for(const b of(o.obst||[]))if(s.x+o.hw>b[0]&&s.x-o.hw<b[2]&&s.z+o.hd>b[1]&&s.z-o.hd<b[3]){hit=true;break}
      if(!hit)for(const q of TILT.things)if(q!==s&&q.on&&Math.abs(q.o.y-o.y)<1&&Math.abs(q.x-s.x)<q.o.hw+o.hw&&Math.abs(q.z-s.z)<q.o.hd+o.hd){hit=true;if(Math.abs(n)>1)q[v]+=n*.35;break}
      if(hit){if(s[c]!==lo&&s[c]!==hi)s[c]=was;if(Math.abs(n)>1.3){const k=Math.min(1,Math.abs(n)/4);at(g.position,()=>sfx.thudS(k),10);if(o.hitS)at(g.position,()=>o.hitS(k),10);MS.shake=Math.max(MS.shake,.012*k);for(let i=0;i<5;i++)emit(worldFx,T.chip,new V3(L.ox+s.x+rnd(-1,1)*o.hw,o.y+rnd(.1,o.h),s.z+rnd(-1,1)*o.hd),new V3(rnd(-1.4,1.4),rnd(.5,2.4),rnd(-1.4,1.4)),{s0:rnd(.05,.12),life:rnd(.4,.8),g:9,c:o.chip||0x8a5a3a,spin:rnd(-9,9)})}s[v]*=-.12}else mv=true}
    if(!mv)return;s.place();const V=Math.hypot(s.vx,s.vz);if((s.sl-=dt*V)<=0){s.sl=.55;at(g.position,()=>sfx.scrape(Math.min(1,V/3)),7)}
    // it takes you along, and hurts when it comes fast
    s.hT-=dt;if(!SWIM.on&&hits(P.pos,P.h,s.col)){const dx=P.pos.x-L.ox-s.x,dz=P.pos.z-s.z,ox=o.hw+RAD-Math.abs(dx),oz=o.hd+RAD-Math.abs(dz),q=P.pos.clone();if(ox<oz)q.x+=Math.sign(dx)*ox;else q.z+=Math.sign(dz)*oz;if(!colliders.some(c=>c!==s.col&&hits(q,P.h,c)))P.pos.copy(q);else if(P.pos.y<s.top)P.pos.y=Math.min(s.top+.001,P.pos.y+dt*4);if(V>1.8&&s.hT<=0){s.hT=.8;hurtPlayer((o.heavy?34:17)*Math.min(1.3,V/3),g.position);MS.shake=.03}}
    if(V>1.5)for(const e of foes)if(e.state!=='dead'&&!e.K.boss&&Math.abs(e.pos.y-o.y)<1&&Math.abs(e.pos.x-L.ox-s.x)<o.hw+.25&&Math.abs(e.pos.z-s.z)<o.hd+.25){const h=e.hp;e.hp=0;A.kills++;downFoe(e,new V3(Math.sign(s.vx),0,Math.sign(s.vz)),o.says||'Out of the way',false);at(e.pos,()=>sfx.body(),7)}}};
  s.place();(L.props=L.props||[]).push(s);return s}
