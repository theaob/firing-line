// Firing Line: hostages. Models, and following the player along the exact path the player walked.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
// o: coat, coat2 (sleeves, trim), shirt, skin, hair, trouser, style ('bun','short','curly','cap'), gown
function CIV(o){const c=Object.fromEntries(['coat','coat2','shirt','skin','hair','trouser'].map(k=>[k,k==='skin'?skinM(o[k]):sm(o[k])])),dk=sm(0x1c1c2c),eye=sm(0x2a2338),go=sm(0xffc23c);
 const arm=(g,s,el,ha)=>{seg(P3(s*.17,0,0),P3(...el),.055,.044,c.coat2,g);seg(P3(...el),P3(...ha),.043,.034,c.coat2,g);ell(.034,.042,.042,c.skin,...P3(...ha).toArray(),g);const q=P3(...el).lerp(P3(...ha),.88);ell(.041,.026,.041,c.shirt,q.x,q.y,q.z,g)};return{
 torso:bakePart(g=>{ell(.145,.1,.11,c.coat,0,0,0,g);seg(P3(0,.02,0),P3(0,.3,0),.13,.142,c.coat,g);for(const s of[-1,1])ell(.07,.062,.074,c.coat,s*.158,.415,0,g);ext([[-.1,.27],[.118,.27],[.104,.43],[-.085,.45]],.27,c.coat,g,.03);bm(.075,.22,.02,c.shirt,0,.35,-.128,g,-.1);seg(P3(0,.42,0),P3(0,.51,0),.046,.046,c.skin,g);
   if(o.gown){const q=new THREE.Mesh(new THREE.CylinderGeometry(.135,.25,.62,18),c.coat);q.position.y=-.3;q.scale.z=.85;g.add(q);const r=new THREE.Mesh(new THREE.CylinderGeometry(.252,.256,.03,18),go);r.position.y=-.6;r.scale.z=.85;g.add(r)}
   else if(o.apron){bm(.25,.36,.02,c.shirt,0,-.13,-.125,g,.06);const q=new THREE.Mesh(new THREE.CylinderGeometry(.148,.15,.045,18),c.shirt);q.position.y=.05;q.scale.z=.82;g.add(q);for(const s of[-1,1])bm(.075,.035,.02,c.shirt,s*.04,.05,.135,g,0,0,s*.35)}else{for(const s of[-1,1])bm(.03,.18,.012,c.coat2,s*.05,.36,-.142,g,-.1,0,s*.18)}}),
 head:bakePart(g=>{ell(.09,.117,.103,c.skin,0,.1,-.005,g);for(const s of[-1,1]){ell(.013,.019,.008,eye,s*.035,.1,-.102,g);bm(.034,.007,.01,c.hair,s*.036,.134,-.104,g,0,0,s*.12)}ell(.012,.015,.018,c.skin,0,.075,-.11,g);bm(.028,.006,.008,eye,0,.043,-.098,g);
   ell(.103,.1,.106,c.hair,0,.142,.022,g);if(o.style==='bun'){ell(.05,.05,.05,c.hair,0,.2,.105,g);for(const s of[-1,1]){ell(.024,.06,.05,c.hair,s*.088,.1,.005,g);ell(.009,.012,.009,go,s*.092,.055,-.01,g)}}
   if(o.style==='curly')for(let i=0;i<9;i++){const a=i/9*6.28;ell(.05,.05,.05,c.hair,Math.cos(a)*.08,.17+Math.sin(i*2.1)*.02,.03+Math.sin(a)*.075,g)}
   if(o.style==='long'){ell(.1,.14,.06,c.hair,0,.03,.08,g);for(const s of[-1,1])ell(.028,.1,.05,c.hair,s*.088,.05,.03,g)}
   if(o.style==='cap'){const q=new THREE.Mesh(new THREE.CylinderGeometry(.115,.1,.1,18),c.shirt);q.position.set(0,.235,.01);g.add(q);ell(.125,.045,.125,c.shirt,0,.285,.01,g)}},.006),
 arms:bakePart(g=>{arm(g,1,[.22,-.21,.04],[.2,-.34,.2]);arm(g,-1,[-.22,-.21,.04],[-.2,-.34,.2])},.0065),
 tied:bakePart(g=>{arm(g,1,[.22,-.22,-.1],[.03,-.34,-.17]);arm(g,-1,[-.22,-.22,-.1],[-.03,-.34,-.17]);bm(.11,.05,.08,go,0,-.33,.17,g)},.0065),
 thigh:bakePart(g=>{seg(P3(0,-.02,0),P3(0,-LEG+.03,0),.08,.058,c.trouser,g)}),
 shin:bakePart(g=>{seg(P3(0,0,0),P3(0,-LEG+.06,0),.057,.045,c.trouser,g);ext([[-.07,-LEG],[.14,-LEG],[.14,-LEG+.04],[.05,-LEG+.085],[-.065,-LEG+.085]],.08,dk,g,.012)})}}
function mkCiv(L,o){const F=o.F||CIV(o),c=mkFoe(L.ox,0,0,arenaZone,'raider',F);c.tied=new THREE.Group();c.tied.add(new THREE.Mesh(F.tied[0],c.mat),new THREE.Mesh(F.tied[1],inkMat));c.tied.position.y=.46;c.up.add(c.tied);for(const h of c.hit)h.userData={kind:'friend'};c.root.visible=false;c.name=o.name;c.id=o.id;c.mode=null;c.fear=0;return c}
// mode: null (not here), 'tied', 'follow', 'wait', 'safe'
function putCiv(c,mode,x,y,z,yaw=0){c.mode=mode;c.root.visible=!!mode&&mode!=='safe';c.pos.set(MS.L.ox+x,y,z);c.yaw=c.ty=yaw;c.spd=0;c.c=mode==='tied'?1.25:0;c.ready=0;c.fear=0;c.ci=null;c.tied.visible=mode==='tied';c.arms.visible=mode!=='tied';poseFoe(c,0)}
const withYou=()=>MS.people.filter(c=>c.mode==='follow'),freed=()=>MS.people.filter(c=>c.mode&&c.mode!=='tied');
function freeCiv(c){c.mode='follow';c.ci=null;c.tied.visible=false;c.arms.visible=true;sfx.twist();pop(c.name+' freed',true);MS.f['free_'+c.id]=1}
// what E does to the person in front of you
function peopleUses(){const o=[];for(const c of MS.people){const at={x:c.pos.x,y:c.pos.y,z:c.pos.z,id:c.id+c.mode};if(c.mode==='tied'&&MS.def.canFree&&MS.def.canFree(MS))o.push({...at,hold:1.2,label:'Untie '+c.name,fn:()=>freeCiv(c)});
  else if(c.mode==='follow'&&c.spd<.3&&!MS.danger&&clock-(c.told||0)>1)o.push({...at,hold:.35,label:`Tell ${c.name} to wait`,fn:()=>{c.mode='wait';c.told=clock;pop(c.name+' waits here')}});
  else if(c.mode==='wait'&&clock-(c.told||0)>1)o.push({...at,hold:.35,label:`Bring ${c.name} along`,fn:()=>{c.mode='follow';c.ci=null;c.told=clock;pop(c.name+' follows you')}})}return o}
const spotFree=(x,y,z)=>{for(const b of colliders)if(x+.28>b.min.x&&x-.28<b.max.x&&z+.28>b.min.z&&z-.28<b.max.z&&y+1.6>b.min.y&&y+.35<b.max.y)return false;return true};
function updatePeople(dt){const T0=MS.crumbs,l=T0[T0.length-1];
  if(P.ground&&(!l||Math.hypot(P.pos.x-l.x,P.pos.z-l.z)>.35||Math.abs(P.pos.y-l.y)>.6))T0.push(P.pos.clone());
  // shooting nearby: everyone gets down and stays down until it has been quiet for a moment
  MS.fearT=(MS.fearT||0)-dt;let near=false;for(const e of foes){if(e.state==='dead'||e.state==='patrol'||e.off)continue;if(e.see||e.burst>0||e.state==='rope'){for(const c of MS.people)if(c.mode==='follow'&&c.pos.distanceTo(e.pos)<26){near=true;break}}if(near)break}
  if(!near&&MS.def.escort)near=foes.some(e=>e.tg&&e.state!=='dead');if(near)MS.fearT=1.6;MS.danger=MS.fearT>0;
  let order=0;for(const c of MS.people){if(!c.mode||c.mode==='safe')continue;const e=c;e.flinch=0;
    if(c.mode==='tied'){c.head.rotation.x=.3+Math.sin(clock*1.3+c.pos.x)*.06;continue}
    let want=0,tx=0,tz=0,low=0;
    const es=MS.def.escort&&c.mode==='follow'?ESC.move(c,dt):null;if(es){order++;want=es[0];low=es[1]}
    else if(c.mode==='follow'){order++;if(MS.danger){low=1}else{
      // join the path at the point nearest to them, never by cutting across to where you are now
      if(c.ci==null){let b=0,bd=1e9;for(let i=0;i<T0.length;i++){const d=c.pos.distanceTo(T0[i])+(T0.length-i)*.002;if(d<bd){bd=d;b=i}}c.ci=b}
      const goal=T0.length-1-Math.round((1.1+order*1.0)/.35);
      if(c.ci<goal||(c.lag&&c.ci<goal+1)){const q=T0[c.ci];const dx=q.x-c.pos.x,dz=q.z-c.pos.z,d=Math.hypot(dx,dz);if(d<.25){c.ci++;c.pos.y+=(q.y-c.pos.y)*.9}else{const far=goal-c.ci;want=far>9?5.4:far>3?4.2:2.4;tx=dx/d;tz=dz/d;const s=Math.min(d,Math.max(c.spd,.8)*dt);c.pos.x+=tx*s;c.pos.z+=tz*s;c.pos.y+=(q.y-c.pos.y)*Math.min(1,s/d*1.15);c.ty=Math.atan2(-tx,-tz)}}
      else{c.ty=Math.atan2(-(P.pos.x-c.pos.x),-(P.pos.z-c.pos.z));
        // make room when the player backs into them
        const dx=c.pos.x-P.pos.x,dz=c.pos.z-P.pos.z,d=Math.hypot(dx,dz);if(d<.85&&d>.01&&Math.abs(c.pos.y-P.pos.y)<.5){const s=2.2*dt,nx=c.pos.x+dx/d*s,nz=c.pos.z+dz/d*s;if(spotFree(nx,c.pos.y,nz)&&groundAt(nx,nz,c.pos.y+.3)>c.pos.y-.35){c.pos.x=nx;c.pos.z=nz;want=1.2}}}}}
    else if(c.mode==='run')continue;
    else{c.ty=c.yaw;if(c.mode==='duck'||MS.def.escort&&MS.danger)low=1}
    c.fear+=((low||0)-c.fear)*Math.min(1,dt*7);c.c=c.fear*1.15;c.spd+=(want-c.spd)*Math.min(1,dt*9);c.ph+=c.spd*dt*2.9;c.yaw+=angD(c.ty,c.yaw)*Math.min(1,dt*9);poseFoe(c,dt);
    c.arms.rotation.x+=c.fear*2.1+Math.sin(c.ph)*.12*Math.min(1,c.spd/3);c.head.rotation.x-=c.fear*.35}
  const n=MS.people.length,k=freed().length,e=$('ppl');if(MS.def.pplText){const t=MS.def.pplText(MS);if(e.textContent!==t)e.textContent=t;return}e.textContent=k?`${k} of ${n} hostages freed`+(MS.people.some(c=>c.mode==='wait')?` · ${MS.people.filter(c=>c.mode==='wait').length} waiting`:''):''}
