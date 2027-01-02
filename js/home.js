// Firing Line: "Water Board", the first mission of the last chapter. The launch comes home at dawn, and there is no home for long.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
const HOME_X=7200,HSEA=-1.25,HZ=-24; // HZ: the front of headquarters
const WBC={wall:0x5a6484,joint:0x363c5c,glass:0x141c34,sill:0x8a96b0,slab:0x6a6878,par:0x4c5474,fascia:0x1f3a4c,frame:0x9fb2c2,wood:0x6e4c3e,metal:0x4a5676,lit:0xe8c48a};
const signT=()=>ctex(1120,150,(g,w,h)=>{const drop=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,y-r*1.25);g.bezierCurveTo(x+r*.5,y-r*.5,x+r*.9,y-r*.1,x+r*.9,y+r*.35);g.arc(x,y+r*.35,r*.9,0,Math.PI);g.bezierCurveTo(x-r*.9,y-r*.1,x-r*.5,y-r*.5,x,y-r*1.25);g.fill()};
  g.fillStyle='#16233c';g.fillRect(0,0,w,h);g.strokeStyle='#c9d6e6';g.lineWidth=5;g.strokeRect(10,10,w-20,h-20);drop(78,80,38,'#5fd0d8');drop(66,86,12,'#16233c');g.fillStyle='#eef4fb';g.font='700 98px "Barlow Condensed",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('PORT ASTER WATER BOARD',w/2+44,h/2+5,w-210)});
const SHIP_IN=[[1.32,3.3],[1.38,-.7],[1.1,-2.2],[.5,-3.5],[0,-4.05]]; // half the outline of the launch, bow at -z

// Juno's launch. Its deck is at y 0, the water 35 cm below
function launchG(g){const E=Math.PI/2,pts=[...SHIP_IN.map(([x,z])=>[-x,z]),...SHIP_IN.slice(0,-1).reverse()],sh=new THREE.Shape();pts.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));
  const H=(k,h,y,c)=>{const q=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false}).rotateX(-E),mt(c));q.scale.set(k,1,k);q.position.y=y;g.add(q)};H(.8,.4,-.8,0x7a2432);H(.93,.42,-.45,0x24406a);H(.985,.05,-.05,0x8a6a4c);
  const wall=(a,b,y,h,t,c)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);bm(l+.04,h,t,mt(c),(a[0]+b[0])/2,y+h/2,(a[1]+b[1])/2,g,0,-Math.atan2(dz,dx))};
  const ring=[...pts,pts[0]];for(let i=0;i<ring.length-1;i++){wall(ring[i],ring[i+1],-.02,.5,.09,0xe9e2d2);wall(ring[i],ring[i+1],.46,.1,.17,0x24406a);wall(ring[i],ring[i+1],.2,.07,.13,0xff7a2a)}
  // covered bow, windscreen, wheel
  const bow=new THREE.Shape();[[-1.27,1.35],[-1.08,2.2],[-.5,3.48],[0,4],[.5,3.48],[1.08,2.2],[1.27,1.35]].forEach(([x,y],i)=>i?bow.lineTo(x,y):bow.moveTo(x,y));{const q=new THREE.Mesh(new THREE.ExtrudeGeometry(bow,{depth:.07,bevelEnabled:false}).rotateX(-E),mt(0x8a6a4c));q.position.y=.5;g.add(q)}bm(2.5,.56,.06,mt(0xd8d0c0),0,.26,-1.38,g);
  bm(.92,.96,.42,mt(0xd8d0c0),.34,.48,-1.18,g);bm(.96,.05,.5,mt(0x24406a),.34,.98,-1.16,g,.12);for(const[x,c]of[[.1,0x6affc0],[.3,0xffc23c],[.5,0x6ad8ff]])bm(.1,.1,.02,mb(c),x,.99,-.92,g,-.9);
  {const q=new THREE.Mesh(new THREE.TorusGeometry(.19,.021,8,22),mt(0x5e3a2a));q.position.set(.34,1.02,-.84);q.rotation.x=-.5;g.add(q);for(let i=0;i<3;i++)bm(.36,.02,.02,mt(0x5e3a2a),.34,1.02,-.84,g,-.5,0,i*1.047);segL(P3(.34,1,.86),P3(.34,.95,1),.025,.025,mt(0x3a3f5c),g)}
  for(const x of[-1.12,0,1.12])segL(P3(x,.55,1.5),P3(x*.96,1.28,1.34),.022,.022,mt(0xc8cede),g);bm(2.24,.045,.05,mt(0xc8cede),0,1.29,-1.33,g);
  // benches, engine box, mast with its lights, odds and ends
  for(const s of[-1,1]){bm(.52,.36,2.5,mt(0xe9e2d2),s*.98,.18,1.55,g);bm(.5,.09,2.46,mt(0xc8643a),s*.97,.405,1.55,g)}bm(1.3,.62,.62,mt(0x3a4262),0,.3,2.86,g);bm(1.36,.05,.68,mt(0x24406a),0,.63,2.86,g);
  segL(P3(0,.6,-3.05),P3(0,2.15,-3.05),.03,.022,mt(0xc8cede),g);ellL(.07,.07,.07,mb(0xfff0c8),0,2.2,3.05,g);ellL(.05,.05,.05,mb(0x6affa0),1.2,.66,-1.9,g);ellL(.05,.05,.05,mb(0xff5a4a),-1.2,.66,-1.9,g);
  {const q=new THREE.Mesh(new THREE.TorusGeometry(.25,.06,8,20),mt(0xff7a2a));q.position.set(-.6,.62,-2.15);q.rotation.x=E;g.add(q);const r=new THREE.Mesh(new THREE.TorusGeometry(.17,.035,6,16),mt(0xb8a684));for(const y of[0,.06]){const c=r.clone();c.position.set(.45,.6+y,-2.4);c.rotation.x=E;g.add(c)}}
  bm(.5,.3,.34,mt(0x3a4262),-.5,.15,-.95,g,0,.3);bm(.5,.05,.34,mt(0xffc23c),-.5,.32,-.95,g,0,.3)}

function buildHome(){return buildLevel(HOME_X,B=>{const{b,d,solid,model,shade,rail,L}=B,Q=levelTools(B),{tx,tm,mast,glow}=Q,bl=(x1,z1,x2,z2,o={})=>solid(x1,-1,z1,x2,5,z2,{clear:true,rail:true,...o});
  const cobT=tx(256,256,(g,w,h)=>{speckle(g,w,h,'#434866',320,.06);for(let r=0;r<8;r++)for(let i=-1;i<5;i++){const x=i*64+(r%2)*32,c=Math.random();g.fillStyle=c<.35?'rgba(16,18,50,.2)':c<.62?'rgba(190,190,240,.06)':'rgba(0,0,0,0)';g.fillRect(x,r*32,64,32);g.strokeStyle='rgba(12,12,36,.5)';g.lineWidth=3;g.strokeRect(x,r*32,64,32)}}),
   plankT=tx(256,256,(g,w,h)=>{for(let i=0;i<8;i++){const k=Math.random();g.fillStyle=['#6a5a58','#5e504f','#75645e'][k*3|0];g.fillRect(0,i*32,w,32);g.fillStyle='rgba(14,12,34,.55)';g.fillRect(0,i*32,w,3);for(let j=0;j<9;j++){g.fillStyle='rgba(20,16,40,.14)';g.fillRect(Math.random()*w,i*32+4+Math.random()*24,30+Math.random()*80,2)}g.fillStyle='rgba(12,10,30,.6)';for(const x of[14,w-18])g.fillRect(x,i*32+14,4,4)}}),
   facH=(c,n)=>tx(256,256,(g,w,h)=>{speckle(g,w,h,c,260,.05);g.strokeStyle='rgba(12,12,40,.3)';g.lineWidth=2;for(let y=0;y<h;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}for(let r=0;r<2;r++)for(let i=0;i<2;i++){const x=30+i*128,y=22+r*128,on=i+r*2===n;g.fillStyle='rgba(12,12,36,.5)';g.fillRect(x-5,y-5,78,92);g.fillStyle=on?'#dcae6c':'#151d36';g.fillRect(x,y,68,82);g.fillStyle=on?'#3a2c3c':'#0d1226';g.fillRect(x+32,y,4,82);g.fillRect(x,y+30,68,4);g.fillStyle='#8a90aa';g.fillRect(x-8,y+86,84,7);if(!on){g.fillStyle='rgba(150,170,230,.13)';g.beginPath();g.moveTo(x+6,y+80);g.lineTo(x+34,y+4);g.lineTo(x+50,y+4);g.lineTo(x+22,y+80);g.fill()}}});
  const cob=(a,e)=>tm(cobT,a/4,e/4),f1=facH('#4a4a68',3),f2=facH('#5a4c5c',9),f3=facH('#3e4664',9);
  // the quay, the street, the pavement and the plot headquarters stands on
  b(-34,-3,-14,34,0,9.7,cob(68,23.7),{kind:'concrete'});b(-34,-3.4,9.68,34,.06,10.1,tm(cobT,18,.9),{kind:'concrete'});d(-34,.05,9.5,34,.16,10.14,0x6e7690);b(-44,-.4,-22,44,-.07,-14,0x2a2c46,{kind:'concrete'});d(-34,-.07,-14.18,34,.02,-14,0x6a7090,{hit:false});d(-34,-.07,-22,34,.02,-21.8,0x6a7090,{hit:false});for(let i=-9;i<10;i++)d(i*4-.9,-.07,-18.08,i*4+.9,-.055,-17.92,0xc8c8b0,{hit:false});
  b(-34,-.4,HZ,34,0,-22,cob(68,2),{kind:'concrete'});b(-34,-.4,-39,34,-.005,HZ,0x34384f,{kind:'concrete'});
  // the neighbours
  b(-36,0,-39,-17,15.4,HZ,tm(f1,3,2.6));d(-36.1,15.4,-39,-16.9,15.9,HZ+.25,0x363c5c);b(17,0,-39,36,18.2,HZ,tm(f2,3,3));d(16.9,18.2,-39,36.1,18.8,HZ+.25,0x46384c);d(-36,0,HZ,-17,3.3,HZ+.12,0x2b3054);d(17,0,HZ,36,3.3,HZ+.12,0x3a2a3c);
  for(const[x,w,c]of[[-33,3.4,0x16203a],[-28.6,3.4,0x16203a],[-24.2,3.4,0x1b2848],[19,4,0x16203a],[24.4,4,0x1b2848],[30,4,0x16203a]]){d(x,.5,HZ+.1,x+w,2.6,HZ+.17,c,{hit:false});d(x-.1,2.6,HZ+.1,x+w+.1,3,HZ+.6,x<0?0x3f6f80:0x9a4a42,{hit:false})}d(-20.2,0,HZ+.1,-18.9,2.5,HZ+.18,0x6a4a3c,{hit:false});d(28.6,0,HZ+.1,29.8,2.5,HZ+.18,0x3a4a6a,{hit:false});
  b(-50,0,-14,-30.6,10.5,11,tm(f3,4,2));d(-50,10.5,-14,-30.5,10.9,11.1,0x2b3054);b(30.6,0,-14,50,8.4,4,tm(f1,4,1.6));d(30.5,8.4,-14,50,8.8,4.1,0x2b3054);b(-70,0,-60,-36,13,-22,0x262c4c);b(36,0,-60,70,16,-22,0x262c4c);b(-16.9,0,-46,16.9,11,-41,tm(f3,5,2));
  for(const s of[-1,1]){for(let i=0;i<7;i++)d(s*15.5-1.4+i*.46,0,HZ-.1,s*15.5-1.36+i*.46,2.6,HZ-.06,0x232a4c,{hit:false});d(s*15.5-1.5,2.5,HZ-.12,s*15.5+1.5,2.62,HZ-.04,0x232a4c,{hit:false});solid(s*15.5-1.6,0,HZ-.4,s*15.5+1.6,4,HZ+.02)}
  // the edges of where you can go
  bl(-31,-30,-30.4,12);bl(30.4,-30,31,12);bl(-30.4,-14.4,-15.6,-13.9);bl(15.6,-14.4,30.4,-13.9);for(const s of[-1,1])for(let i=0;i<3;i++){const x=s*(18.6+i*4.4);d(x-.9,.55,-14.3,x+.9,.95,-14.1,i%2?0xe9e2d2:0xc8503a);for(const e of[-.8,.8])d(x+e-.05,0,-14.35,x+e+.05,.6,-14.05,0x3a3f5c)}
  rail(-30,9.55,-1.95,9.55,0,{see:true,c:0x8a94b4});rail(1.95,9.55,30,9.55,0,{see:true,c:0x8a94b4});
  // the jetty
  b(-1.9,-.28,10,1.9,0,25,tm(plankT,1,4),{kind:'wood'});d(-1.95,-.3,10,-1.75,.1,25,0x4a3c40);d(1.75,-.3,10,1.95,.1,25,0x4a3c40);for(const s of[-1,1])for(const z of[12,16,20,24.6]){d(s*1.85-.14,-3.4,z-.14,s*1.85+.14,z>24||s<0?.72:.3,z+.14,0x4a3c40);d(s*1.85-.16,z>24||s<0?.72:.3,z-.16,s*1.85+.16,z>24||s<0?.8:.38,z+.16,0x2b3054)}bl(-2.5,9.9,-1.8,25.4);bl(1.8,9.9,2.5,25.4);bl(-2.4,24.7,2.4,25.4);rail(1.85,10,1.85,24.6,0,{see:true,c:0x8a94b4,block:false});
  {const q=new THREE.Mesh(new THREE.TorusGeometry(.3,.075,8,20),mt(0xff7a2a));q.position.set(L.ox+1.72,1,14.2);q.rotation.y=Math.PI/2;q.userData.kind='wood';L.root.add(q);L.deco.push(q)}
  // lamps
  mast(-10,-5,0,1,{h:4.6,r:6.4});mast(10,-5,0,1,{h:4.6,r:6.4});mast(-22,-2,0,1,{h:4.6,r:5.6});mast(22,-2,0,1,{h:4.6,r:5.6});mast(-15.4,-13,0,-1,{h:4.8,r:6});mast(15.4,-13,0,-1,{h:4.8,r:6});mast(1.45,23.4,-1,0,{h:3.1,r:5.4,c:0xffd29a});glow(0,-22.4,0,5,0xffd6a8,1);glow(-4.6,-21.6,0,4,0xdfe8ff,.6);glow(4.6,-21.6,0,4,0xffe2b4,.7);glow(0,-28,0,7,0xe6f0ff,1.05);glow(0,9.5,0,4,0xffc27a,.35);
  // on the quay
  for(const x of[-26,-20,-14,-8,-4,4,8,14,20,26])model(x,0,8.7,0,g=>{const k=(r1,r2,h,y,c)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,12),mt(c));q.position.y=y;g.add(q)};k(.17,.22,.5,.25,0x2b3054);k(.26,.26,.09,.53,0x2b3054)});
  const bench=(x,z,r)=>{model(x,0,z,r,g=>{for(const y of[0,1,2])bm(1.8,.04,.12,mt(0x7a5a44),0,.45,-.14+y*.15,g);for(const y of[0,1])bm(1.8,.12,.04,mt(0x7a5a44),0,.66+y*.19,.24,g,-.14);for(const s of[-1,1]){bm(.06,.45,.42,mt(0x2b3054),s*.75,.22,.02,g);bm(.06,.5,.05,mt(0x2b3054),s*.75,.68,.26,g,-.14)}});solid(x-.95,0,z-.3,x+.95,.9,z+.3);shade(x,.012,z,2.4,1.1)};bench(-6.5,5.4,Math.PI);bench(6.5,5.4,Math.PI);bench(-17,4.6,Math.PI);
  Q.crate(-25.6,5,-24.2,6.4,1.15);Q.crate(-24.1,5.2,-22.9,6.4,1);Q.crate(-25.2,5.3,-24.3,6.2,.8,1.15,false);Q.drums(23.4,5.8);Q.drums(25.2,4.9,0,2);Q.crate(25.4,6.6,26.7,7.9,1.2);
  van(B,-12.4,-9.6,0,0x3f6f80);car(B,12.8,-9.8,1,0x6a3a40);car(B,18.4,-9.8,0,0x4a4f72);
  for(const s of[-1,1]){model(s*3.1,0,-22.9,0,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.24,.28,.62,10),mt(0x4a5270));q.position.y=.31;g.add(q);const r=new THREE.Mesh(new THREE.IcosahedronGeometry(.42,1),mt(0x26543e));r.position.y=1;g.add(r)});solid(s*3.1-.3,0,-23.2,s*3.1+.3,1.3,-22.6)}
  // a tea stall, shut: nobody is out at five
  b(-21.6,0,-9.6,-18.6,2.5,-7.6,0x2f6a70,{kind:'wood'});d(-21.8,2.5,-9.8,-18.4,2.66,-7.1,0xc8643a);d(-21.4,1.05,-7.62,-18.8,2.1,-7.55,0x1d3a44,{hit:false});for(let i=0;i<5;i++)d(-21.4+i*.52,1.05,-7.6,-21.37+i*.52,2.1,-7.5,0x3f8088,{hit:false});d(-21.7,.95,-7.7,-18.5,1.03,-7.2,0xd8d0c0);shade(-20.1,.012,-8.6,4.4,3.4)})}

// what is left of it
function buildRuin(){return buildLevel(HOME_X,B=>{const{b,d,solid,model,shade,L}=B,Q=levelTools(B),cs=[WBC.wall,WBC.wall,0x6a7290,WBC.slab,0x5c5a6c,0x787488,0x4a4a60,WBC.wood,0x3c4260,0x8a8494];
  const heap=(cx,cz,rx,rz,h,n,o={})=>{model(cx,0,cz,0,g=>{for(let i=0;i<n;i++){const a=rnd(0,6.28),r=Math.sqrt(Math.random())*.98,y=h*(1-r*r)*rnd(.55,1),k=rnd(.35,1)*(i<n*.3?1.5:.85);bm(rnd(.5,1.7)*k,rnd(.2,.7)*k,rnd(.4,1.3)*k,mt(cs[Math.random()*cs.length|0]),Math.cos(a)*r*rx,Math.max(.06,y),Math.sin(a)*r*rz,g,rnd(-.7,.7),rnd(0,6),rnd(-.7,.7))}
     for(let i=0;i<n/6;i++){const a=rnd(0,6.28),r=Math.random()*.8,x=Math.cos(a)*r*rx,z=Math.sin(a)*r*rz,y=h*(1-r*r);segL(P3(x,y*.6,-z),P3(x+rnd(-.5,.5),y+rnd(.4,1.2),-z+rnd(-.5,.5)),.022,.018,mt(0x8a4a38),g)}
     for(let i=0;i<9;i++){const a=i/9*6.283,q=new THREE.Mesh(new THREE.IcosahedronGeometry(1,0),mt(0x55526a));q.scale.set(rx*.42,h*.5,rz*.42);q.position.set(Math.cos(a)*rx*.45,h*.06,Math.sin(a)*rz*.45);q.userData.noInk=true;g.add(q)}},'concrete');if(o.block!==false)solid(cx-rx*.86,0,cz-rz*.86,cx+rx*.86,Math.max(3,h),cz+rz*.86,{clear:true})};
  const slab=(x,y,z,w,dp,rx,ry,rz,c=WBC.slab)=>model(x,y,z,0,g=>{bm(w,.26,dp,mt(c),0,0,0,g,rx,ry,rz)},'concrete');
  heap(-9.6,-19.4,5.4,3.6,1.9,46);heap(10,-19,5.2,3.4,1.7,42);heap(-5,-24.2,3.7,1.8,1.35,34);heap(5.1,-24.2,3.8,1.7,1.25,32);heap(-10.2,-28.4,5,4.6,3.9,60);heap(11.6,-28.6,4,4.9,3.8,54);heap(0,-35.2,13.5,4.2,5,84);
  // scraps thrown across the street and the quay
  model(0,0,0,0,g=>{for(let i=0;i<95;i++){const z=-21+Math.pow(Math.random(),1.5)*24,x=rnd(-17,17),k=rnd(.14,.5);if(Math.abs(x-.5)<1.6&&z<-12)continue;bm(k*rnd(1,2),k*.6,k*rnd(.8,1.6),mt(cs[Math.random()*cs.length|0]),x,z<-14&&z>-22?.02:.09,z,g,rnd(-.3,.3),rnd(0,6),rnd(-.3,.3))}for(let i=0;i<70;i++){const q=bm(.21,.004,.3,mt(i%4?0xd8d2c8:0xb8c4d8),rnd(-15,15),.012+(i%3)*.003,rnd(-13.6,6),g,0,rnd(0,6));q.userData.noInk=true}});
  // two pieces of the front are still up, and so is the door frame
  const shard=(x0,n,tops)=>{for(let i=0;i<n;i++)for(let f=0;f<tops[i];f++){const x=x0+i*1.44,y=f?4.2+(f-1)*2.2:0,h=f?2.2:4.2,top=f===tops[i]-1;b(x,y,HZ-.3,x+1.44,y+h*(top?rnd(.45,.8):1),HZ,mt(WBC.wall),{kind:'concrete'});if(f&&!top&&i%2){d(x+.2,y+.35,HZ-.02,x+1.24,y+1.75,HZ+.02,0x0c1020,{hit:false});d(x+.12,y+.25,HZ,x+1.32,y+.35,HZ+.1,WBC.sill,{hit:false})}d(x,y+.02,HZ-.02,x+1.44,y+.09,HZ+.01,WBC.joint,{hit:false})}};shard(-14,4,[5,4,4,2]);shard(9.7,3,[1,2,4]);b(-14,0,-29,-13.7,7.2,HZ-.3,mt(WBC.wall));b(13.7,0,-27.4,14,5.1,HZ-.3,mt(WBC.wall));
  slab(-11.8,4.3,-26.4,4,4.4,.16,0,-.2);slab(-10.6,6.3,-26.1,3.2,3.4,.3,.1,-.34);slab(12,3.9,-26.2,3.2,3.6,.2,0,.42);
  for(const s of[-1,1]){b(s<0?-1.5:1.34,0,HZ-.14,s<0?-1.34:1.5,2.95,HZ+.14,0x9fb2c2)}b(-1.5,2.9,HZ-.14,1.5,3.1,HZ+.14,0x9fb2c2);model(-1.1,0,HZ+.02,0,g=>{const q=bm(.06,2.7,1.2,mt(0xb4c2ce),-.16,1.36,-.56,g,0,.18,.05);q.userData.kind='metal'});
  // the lobby: half a ceiling leaning over the desk
  d(-4.4,-.004,-31.6,8.4,.02,HZ-.2,0x5c6880);slab(6.4,2.75,-28.4,5.6,5.4,.08,.12,.36);slab(1.4,3.5,-31,4.4,3,-.5,-.2,.1);slab(-5.2,1.9,-29.4,3.6,3,.3,.4,-.72);b(3.1,0,-29,6.9,1.02,-28.35,0x6e4c3e,{kind:'wood'});d(3,1.02,-29.1,7,1.1,-28.2,0x8ea4b4);d(3.1,.16,-28.36,6.9,.22,-28.32,0x1f6f73,{hit:false});model(5.1,1.1,-28.7,.4,g=>{bm(.56,.36,.05,mt(0x232a4c),0,.19,0,g,-1.2)});
  model(6.1,1.1,-28.6,-.5,g=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.12,.14,.17,14),mt(0x3f78a8));q.position.y=.085;g.add(q);const l=new THREE.Mesh(new THREE.SphereGeometry(.12,12,6,0,6.283,0,1.57),mt(0x3f78a8));l.scale.y=.45;l.position.y=.17;g.add(l);segL(P3(.11,.07,0),P3(.22,.15,0),.03,.018,mt(0x3f78a8),g);ellL(.025,.025,.025,mt(0xffc23c),0,.24,0,g)}); // the teapot made it
  model(1.9,0,-30.3,.5,g=>{bm(.9,.5,.5,mt(0x2f5a6a),0,.3,0,g,.1,0,.25)});model(-2.9,0,-27.4,0,g=>{bm(.5,1.4,.55,mt(WBC.metal),0,.28,0,g,1.4,.5,0);bm(.46,.1,.5,mt(0x8a94b4),.3,.1,.8,g,.2,.2,0)});solid(-3.4,0,-28.2,-2.4,.8,-26.8);solid(-4.9,0,-31.8,8.6,3,-31,{clear:true});solid(7.1,0,-31,8.6,3,-25.4,{clear:true});solid(-5.4,0,-31,-4.2,3,-25.6,{clear:true});
  // the street is open: that was the main
  const hole=new THREE.Mesh(new THREE.CircleGeometry(1.15,9).rotateX(-Math.PI/2),mt(0x0c0e1c));hole.position.set(L.ox-5.6,-.05,-15.6);hole.userData.noInk=true;L.root.add(hole);L.deco.push(hole);model(-5.6,-.06,-15.6,0,g=>{for(let i=0;i<9;i++){const a=i*.7;bm(.6,.12,.44,mt(0x3a3c56),Math.cos(a)*1.25,.1,Math.sin(a)*1.25,g,rnd(-.3,.3),-a,.5)}});solid(-6.6,-.1,-16.6,-4.6,2,-14.6,{clear:true});
  for(const[x,z,r,s]of[[-8.5,-24.6,7,1.1],[10.4,-22,6.5,1.05],[-3.2,-30,5,.95],[7.6,-31.4,5,.8],[-12.6,-17,5,.9],[4.4,-27,3.4,.5]])Q.glow(x,z,0,r,0xff8a3c,s,true);for(const x of[-10,10])Q.glow(x,-4.3,0,6,0xffc27a,.5,true);Q.glow(0,8,0,5,0xffc27a,.3)})}

/* ---------- the mission ---------- */
// how the light at sea blinks: on, off, on... in seconds; the last one is the wait
const KEEPER=[1.15,.38,.34,.36,.34,.38,1.15,3.3];
const HOME={id:'home',key:'home',title:'Water Board',story:true,quiet:0,red:.6,goldT:1e9,par:'',powerAt:()=>true,friend:'',end:'The first piece of the last chapter. The next one is being built.',guns:()=>[],hands:()=>true,pace:()=>.8,pplText:()=>'',
 brief:{text:'The Aster Queen is on the bottom, the Commodore is in handcuffs, and Juno is taking you home. It is five in the morning. Wren has come down to the water to meet you, which Wren never does, and the kettle is on.',steps:['Ride home with Juno and Sable','Meet Wren on the quay','Drink the tea while it is hot'],go:'Go home'},
 make(){const L=buildHome(),R=buildRuin(),o=L.ox,w={L,Z:{},R,st:0,bz:96,bx:5,bv:0,ac:{},k:0};L.root.add(R.root);R.root.visible=false;
  const Y=w.sky=new THREE.Group();Y.position.set(o,-6,20);L.root.add(Y);const n=nightSky(Y);n.moon.visible=false;n.sk.geometry=new THREE.CylinderGeometry(178,178,30,48,1,true,Math.PI*.46,Math.PI*1.08);n.sk.material.map.repeat.set(1,1);n.sk.material.color.setRGB(.62,.42,.26);
  // first light over the sea
  const t=ctex(512,128,(g,W2,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(90,70,150,0)');q.addColorStop(.42,'rgba(150,80,140,.3)');q.addColorStop(.74,'rgba(232,116,86,.72)');q.addColorStop(.97,'rgba(255,186,112,.95)');q.addColorStop(1,'rgba(255,200,130,.95)');g.fillStyle=q;g.fillRect(0,0,W2,h);g.globalCompositeOperation='destination-in';const r=g.createLinearGradient(0,0,W2,0);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(.35,'#000');r.addColorStop(.6,'#000');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,W2,h)});
  w.dawn=new THREE.Mesh(new THREE.CylinderGeometry(180,180,70,48,1,true,-1.75,3.3),new THREE.MeshBasicMaterial({map:t,transparent:true,side:THREE.BackSide,fog:false,depthWrite:false}));w.dawn.position.y=36.5;w.dawn.renderOrder=-2;Y.add(w.dawn);
  w.sea=new THREE.Mesh(new THREE.PlaneGeometry(520,420).rotateX(-Math.PI/2),seaMat(waveT()));w.sea.material.map.repeat.set(44,36);w.sea.position.set(o,HSEA,212);L.root.add(w.sea);
  // the light that is on no map
  const gt=ctex(64,64,(g,a)=>{const q=g.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.18,'rgba(255,240,200,.9)');q.addColorStop(.45,'rgba(255,200,120,.22)');q.addColorStop(1,'rgba(255,180,90,0)');g.fillStyle=q;g.fillRect(0,0,a,a)});
  w.far=[[8,8,7.6],[2.6,11,1.2]].map(([a,b,y])=>{const q=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,opacity:0}));q.scale.set(a,b,1);q.position.set(-62,y,148);Y.add(q);return q});
  const few=['min','low'].includes(gfxLevel());w.few=few;w.sm=new Smoke(L.live,few?75:170);w.ash=makeAsh(few?130:320);L.root.add(w.ash);
  const bays=[[-14,2.875,'wall'],[-11.125,2.875,'wall'],...[0,1,2,3,4].map(i=>[-8.25+i*3.3,3.3,'shop']),[8.25,2.875,'wall'],[11.125,2.875,'wall']],LIT=new Set(['0,5','2,3','4,6','5,4','3,2']);
  w.tw=new Tower(L,{x1:-14,x2:14,zb:-38,zf:HZ,g:4.2,h:2.2,n:7,bays,lit:(f,i)=>LIT.has(f+','+i),cols:WBC});
  // behind the glass: the front desk and a lamp or two
  w.shell=liveG(L,g=>{bm(16.4,.05,7,mt(0x5c6880),0,.01,-27.8,g);bm(16.4,4.2,.1,mt(0x4a5a80),0,2.1,-31.3,g);for(const s of[-1,1])bm(.1,4.2,7,mt(0x4a5a80),s*8.2,2.1,-27.8,g);bm(16.4,.1,7,mt(0x2b3054),0,4.12,-27.8,g);for(const[x,c]of[[-4.4,0xe6f0ff],[.2,0xe6f0ff],[4.7,0xffe2b4]])bm(2.2,.05,.2,mb(c),x,4.02,-27.4,g);
    bm(4.2,1.02,.6,mt(0x6e4c3e),4.7,.51,-28.7,g);bm(4.5,.08,.8,mt(0x8ea4b4),4.75,1.06,-28.6,g);bm(4.2,.06,.04,mt(0x1f6f73),4.7,.2,-28.38,g);bm(.5,.34,.05,mt(0x232a4c),5.7,1.33,-28.75,g);bm(3.3,1.7,.05,mt(0xd8cfae),-3.6,2.1,-31.2,g);bm(1,1.5,.06,mt(0x7a3a3c),1.2,1.9,-31.2,g);for(const x of[-6.9,7.2]){const q=new THREE.Mesh(new THREE.IcosahedronGeometry(.55,1),mt(0x2f6a4e));q.position.set(x,1.2,-25.4);g.add(q);bm(.5,.7,.5,mt(0x6a7494),x,.35,-25.4,g)}bm(.7,.5,2.2,mt(0x2f5a6a),-7.6,.3,-28.4,g)});
  w.leaf=[-1,1].map(s=>liveG(L,g=>{bm(1.28,2.8,.07,mt(0x2f5f70),0,1.4,0,g);bm(1,2.2,.09,mb(0x1e2b47),0,1.56,0,g);for(const k of[-.22,.16])bm(.05,2,.1,mb(0x2c3d60),k,1.56,0,g,0,0,.16);bm(1,.05,.11,mt(0x2f5f70),0,1.1,0,g);bm(.05,1,.16,mt(0xe9edf7),s*-.52,1.3,0,g)},s*.66,0,HZ-.06));
  {const q=w.glass=new THREE.Group(),gm=new THREE.MeshBasicMaterial({map:glassT(),transparent:true,depthWrite:false,opacity:.8});gm.map.wrapS=THREE.RepeatWrapping;gm.map.repeat.set(3,1);for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(6.8,2.72),gm);p.userData.noInk=true;p.position.x=s*4.85;q.add(p)}q.position.set(o,1.62,HZ-.02);L.live.add(q)}
  const st=signT();w.sign=new THREE.Mesh(new THREE.BoxGeometry(6.6,.86,.08),new THREE.MeshBasicMaterial({map:st}));{const u=w.sign.geometry.attributes.uv;for(let i=0;i<16;i++)u.setXY(i,.02,.02);for(let i=20;i<24;i++)u.setXY(i,.02,.02)}L.live.add(w.sign);w.sign2=w.sign.clone();w.sign2.material=w.sign.material.clone();w.sign2.position.set(o+6.6,1.25,-21.3);w.sign2.rotation.set(-.5,.24,-.3);w.sign2.rotation.order='YXZ';R.live.add(w.sign2);
  w.beam=liveG(L,g=>{bm(3.3,.24,.24,mt(0x8a4a38),0,0,0,g);for(const s of[-1,1])bm(3.3,.05,.34,mt(0x8a4a38),0,s*.13,0,g);bm(.7,.3,.6,mt(WBC.slab),1.2,.28,.05,g,.1,.3,.1)},0,0,0);
  w.boat=liveG(L,launchG);{const q=w.wake=new THREE.Mesh(new THREE.PlaneGeometry(7.5,15).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:ctex(128,256,(g,a,h)=>{for(let i=0;i<260;i++){const v=Math.pow(Math.random(),1.3),s=Math.random()<.5?-1:1,x=a/2+s*(5+v*50+(Math.random()-.5)*12*v);g.fillStyle=`rgba(214,224,255,${.55*(1-v)*Math.random()})`;g.beginPath();g.ellipse(x,v*h,2+v*5,1.5+v*3,0,0,7);g.fill()}for(let i=0;i<90;i++){const v=Math.random();g.fillStyle=`rgba(190,205,250,${.3*(1-v)})`;g.fillRect(a/2+(Math.random()-.5)*26,v*h,5,2)}}),transparent:true,depthWrite:false}));q.userData.noInk=true;L.live.add(q)}
  const all=L.cols.filter(c=>!c.clear),dir=new V3(.34,.8,.62).normalize(),box=[o-32,-39,o+32,26];
  w.light={lamps:bakeLamps(L.lamps,all.concat([boxC(o-14,0,-38,o-8.25,9,HZ),boxC(o+8.25,0,-38,o+14,9,HZ)]),...box,4.25,[2.4,60]),dir,casters:[casterFrom(L.shapes,b=>b.max.y>.1&&b.max.y<5&&b.min.z>-24.5)]};
  w.light2={lamps:bakeLamps(R.lamps,all.concat(R.cols.filter(c=>!c.clear)),...box,50,[2.4,60]),dir,casters:[casterFrom(L.shapes.concat(R.shapes),b=>b.max.y>.1&&b.max.y<11&&b.min.z>-31&&b.max.x-b.min.x<20)]};
  w.block=[boxC(o-14,-1,-38,o+14,20,HZ)];L.dyn=()=>w.st===2?R.cols:w.block;
  L.root.updateMatrixWorld(true);return w},
 /* the people: made once, when they are first needed */
 cast(w){if(w.ac.wren)return w.ac;const a=w.ac,o=w.L.ox;for(const k of['wren','juno','sable','bell','kestrel'])a[k]=new Actor(k);a.junoB=new Actor('juno',{on:w.boat});a.sableB=new Actor('sable',{on:w.boat});a.kesB=new Actor('kestrel',{on:w.boat});a.staff=(w.few?[0,1,2,3]:[0,1,2,3,4,5,6]).map(i=>new Actor('staff'+'ABC'[i%3]));for(const c of[a.junoB,a.sableB,a.kesB])c.noSh=true;return a},
 // the level as it stands at the start of stage i
 set(m,i){const w=m.def.w,o=m.L.ox,a=HOME.cast(w);clearActors();SCN.cast={wren:a.wren,juno:a.juno,sable:a.sable,bell:a.bell};for(const c of[a.wren,a.juno,a.sable,a.bell,a.kestrel,...a.staff])c.set({mood:'calm',gest:'idle',look:null,mode:'stand',crouch:0,rest:null,dirt:0});w.sm.clear();w.spark=0;
  HOME.ruin(m,i>1);w.bz=i?17.2:96;w.bx=i?-3.5:5;w.bv=i?0:5;w.want=w.bz;w.fd=0;w.bell=0;w.deaf=0;
  if(!i){a.junoB.put(.34,0,-.5,0);a.junoB.set({gest:'wheel',rest:'wheel',mood:'grin',look:null});a.sableB.put(-.98,0,1.1,-Math.PI/2);a.sableB.set({mode:'sit',gest:'cross',rest:'cross',mood:'wry',seat:.38});a.kesB.put(.98,0,1.7,Math.PI/2);a.kesB.set({mode:'sit',gest:'knees',seat:.38});return}
  if(i===1)HOME.quay(m);
  if(i===2){a.wren.put(o+1.4,0,-4.6,Math.PI*.9).set({dirt:1,mood:'worry',look:'you',gest:'idle'});a.juno.put(o-4.2,0,3.4,.5).set({dirt:1,mood:'shock',gest:'cover'});a.sable.put(o-2.6,0,4.4,.2).set({dirt:1,mood:'sad',gest:'hug',rest:'hug'});a.staff.forEach((c,n)=>c.put(o-15+n*4.6+(n>2?4:0),0,1.2+(n*5%3),rnd(-.5,.5)).set({dirt:1,mood:n%2?'shock':'sad',gest:['cover','mouth','hug','idle','hug','mouth','cover'][n]}));a.bell.put(o+3.5,0,-26.9,Math.PI-.5).set({mode:'ground',gest:'hug',rest:'hug',dirt:1,mood:'hurt',look:'you',turn:false})}},
 quay(m){const w=m.def.w,o=m.L.ox,a=w.ac;a.junoB.hide();a.sableB.hide();a.juno.put(o-1.15,0,18.9,Math.PI/2).set({crouch:1,gest:'pull',look:null,mood:'calm'});a.sable.put(o+.95,0,19.6,.3).set({gest:'hips',rest:'hips',mood:'wry',look:null});a.wren.put(o+2.1,0,-4.4,Math.PI).set({mood:'smile',gest:'hug',rest:'idle',look:'you'});a.bell.put(o+4.6,0,-29.5,Math.PI).set({mood:'calm',gest:'idle'})},
 ruin(m,on){const w=m.def.w,o=m.L.ox;w.st=on?2:0;w.R.root.visible=on;w.tw.reset();w.tw.show(!on);w.shell.visible=w.glass.visible=w.sign.visible=!on;w.leaf.forEach((q,i)=>{q.visible=!on;q.position.x=o+(i?.66:-.66)});w.op=0;w.sign.position.set(o,3.62,HZ+.08);w.sign.rotation.set(0,0,0);w.sign.material.color.setHex(0xffffff);w.sv=0;w.beam.visible=on;w.beam.position.set(o+3.3,.42,-26.15);w.beam.rotation.set(0,.12,.06);w.lift=w.away=w.aw=0;w.ash.visible=on;lightWorld(on?w.light2:w.light);m.cols();
  if(on)for(const[x,y,z,k]of[[-8.5,2,-25.2,1.5],[10.4,1.5,-21.2,1.25],[-3.2,.3,-30.2,1],[7.6,2.2,-32,1.2],[-12.6,.3,-17.2,.9]])w.sm.fire(o+x,y,z,k)},
 look(m){const w=m.def.w;if(SCN.cut&&SCN.cut.sky)return SCN.cut.sky;if(w.st===2)return w.fd?'morn':'ashes';if(w.st===1)return w.tw.t>=0?'blaze':'harbor';return m.i===0?'homesea':'harbor'},
 scenery(m,dt,w){const o=m.L.ox,b=w.boat;w.k+=dt;w.sky.position.set(cam.position.x,-6,cam.position.z);w.sea.material.map.offset.y=(w.sea.material.map.offset.y+dt*.006)%1;
  // the launch: fast out at sea, slower near the city, and it stops at the jetty
  if(m.i===0){const near=w.bz<40,go=w.want;w.bv+=((w.bz>go+.02?Math.min(near?3.2:5,.25+(w.bz-go)*.55):0)-w.bv)*Math.min(1,dt*1.3);w.bz=Math.max(go,w.bz-w.bv*dt);const u=Math.min(1,Math.max(0,(56-w.bz)/34));w.bx=5-8.5*sEase(u)}else w.bv=0;
  const v=w.bv/5,c=CALM?.25:1;b.position.set(o+w.bx,HSEA+.35+Math.sin(w.k*1.25)*.05*c+Math.sin(w.k*3.1)*.03*v*c,w.bz);b.rotation.set((Math.sin(w.k*1.25+1)*.012+.035*v+Math.sin(w.k*2.7)*.012*v)*c,m.i===0?-.16*Math.sin(Math.min(1,Math.max(0,(56-w.bz)/34))*3.14)*-1:0,Math.sin(w.k*.9)*.03*c);b.updateMatrixWorld(true);w.wake.position.set(o+w.bx,HSEA+.06,w.bz+9.2);w.wake.material.opacity=Math.min(1,v*1.2);w.wake.visible=v>.05;
  // the light at sea
  let q=w.k%KEEPER.reduce((a,e)=>a+e,0),n=0;while(q>KEEPER[n]){q-=KEEPER[n];n++}const on=n%2===0?1:0;w.lk=(w.lk||0)+(on-(w.lk||0))*Math.min(1,dt*16);w.beat=n;const f=(w.fd||0)*w.lk;w.far[0].material.opacity=f;w.far[1].material.opacity=f*.4;
  // doors, sign, tower
  if(w.leaf[0].visible){const t=w.op?1:0,x=w.leaf[1].position.x-o-.66;w.ld=(w.ld||0)+(t-(w.ld||0))*Math.min(1,dt*4);w.leaf.forEach((l,i)=>l.position.x=o+(i?1:-1)*(.66+w.ld*1.22))}
  if(w.st===1){if(!w.tw.charges(dt)&&w.go){w.go=0;w.tw.fall();at(new V3(o,4,HZ),()=>sfx.fall(5.5),40);m.shake=Math.max(m.shake,.03)}w.tw.step(dt);
   if(w.tw.ch&&w.tw.ch.length<14||w.tw.t>=0)w.sign.material.color.setScalar(w.tw.t>.5?.16:Math.random()<.5?1:.2);if(w.tw.t>=0){const u=Math.max(0,w.tw.t-.15),y=3.62-3.4*u*u;w.sign.position.set(o+u*.3,Math.max(.5,y),HZ+.08+u*1.6);w.sign.rotation.set(Math.min(1.3,u*1.1),0,Math.min(.35,u*.5));w.shell.visible=w.glass.visible=w.tw.t<.7;for(const l of w.leaf)l.visible=w.tw.t<.7;m.shake=Math.max(m.shake,w.tw.t<3.4?.022:0)}}
  w.sm.step(dt);w.ash.visible=w.st===2||w.st===1&&w.tw.t>2;if(w.ash.visible){const u=w.ash.material.uniforms;u.t.value=w.k;u.c.value.copy(cam.position);u.a.value+=((w.st===2?.6:.3)-u.a.value)*Math.min(1,dt)}
  if(w.st===2){LT.ltK.value=.82+.13*Math.sin(w.k*9.1)+.08*Math.sin(w.k*23.7);const p=Math.random();w.sg=(w.sg||0)-dt;if(w.sg<0){w.sg=rnd(.05,p<.2?1.8:.3);w.sign2.material.color.setScalar(p<.5?.95:.12);if(p<.14){const s=new V3(o+5,1.5,-21);for(let i=0;i<5;i++)emit(worldFx,T.sliver,s,new V3(rnd(-2,2),rnd(1,3.4),rnd(-.5,2)),{s0:.09,life:rnd(.3,.7),g:9,c:0xffe2a0});at(s,()=>sfx.click(AC.currentTime,3200),5)}}
   // the burst main
   if((w.jt=(w.jt||0)-dt)<0){w.jt=w.few?.07:.03;const s=new V3(o-5.6+rnd(-.1,.1),0,-15.6),q=Math.random()<.45;emit(worldFx,q?T.puff:T.sliver,s,new V3(rnd(-.55,.55),rnd(6.6,8.8),rnd(-.55,.55)),q?{s0:.1,s1:.38,life:rnd(.9,1.25),g:10.5,c:0x8ea6cc,a:.5}:{s0:.2,s1:.16,life:rnd(1,1.4),g:10.5,c:0xa8c0e4,a:.7})}
   if((w.ht2=(w.ht2||0)-dt)<0&&AC&&locked){w.ht2=.9;at(new V3(o-5.6,1,-15.6),()=>nz(AC.currentTime,1.1,'highpass',1700,.5,.13,1),4);if(Math.random()<.16)at(new V3(o+rnd(-9,9),1,-28),()=>sfx.rubble(.7),8)}
   if(w.smk=(w.smk||0)-dt,w.smk<0){w.smk=w.few?1:.5;w.sm.add(new V3(o+rnd(-8,8),2.6,-31+rnd(-3,2)),new V3(rnd(.2,.5),rnd(.8,1.3),rnd(.1,.4)),{s0:.9,s1:rnd(3,4.6),life:rnd(7,10),tint:rnd(.1,.35),drag:.05})}
   w.aw=(w.aw||0)+((w.away?1:0)-(w.aw||0))*Math.min(1,dt*3.4);w.beam.rotation.set(0,.12+w.aw*.9,.06-w.lift*(1-w.aw)*.34);w.beam.position.set(o+3.3+w.aw*2.6,.42+w.lift*(1-w.aw)*.5-w.aw*.2,-26.15+w.aw*1.1)}},
 /* ---------- the scenes ---------- */
 *ride(s,m){const w=m.def.w,o=m.L.ox,a=w.ac,c=SCN.cast;c.juno=a.junoB;c.sable=a.sableB;s.me=a.kesB;w.bz=w.want=96;w.want=34;
  const seat=new V3();s.ride=()=>{seat.set(.9,0,1.72);w.boat.localToWorld(seat);P.pos.copy(seat);P.vel.set(0,0,0);m.held0={h:1.3}};s.stand(6,0,97,.7,1.3);s.fk=1;s.fade(0,1.6);
  s.shot({from:[-9,1.1,74],to:[-6.5,1,70],look:()=>_hv.copy(w.boat.position).setY(.6),fov:34,d:8,sky:'homesea'});yield 1;s.title('Water Board','Five in the morning. Port Aster.');yield 4.4;
  s.shot({on:w.boat,from:[-3.5,.95,-1.5],to:[-3.3,1,-.6],look:[.35,.92,.3],fov:42,d:9});a.sableB.look=a.junoB;yield .5;
  yield s.line('juno','Sorry about that last wave.',{gest:'wheel'});yield s.line('juno','And the one before it.',{gest:'wheel',gap:.5});
  s.shot({on:w.boat,from:[-.2,1.34,-.2],to:[-.15,1.3,-.05],look:()=>a.sableB.eyes(_hv),fov:36,d:8});
  yield s.line('sable','You steer the way you play cards.',{gest:'talk',mood:'wry'});yield s.line('juno','I have never lost a boat at cards.',{gest:'wheel'});
  s.shot({from:[9,3.6,w.bz+9],to:[8,4.2,w.bz-3],look:[0,7,-24],fov:40,d:7,me:true});yield s.line('juno','There she is. Look, somebody left a light on for us.',{gest:'wheel',gap:1});
  s.first();P.yaw=.95;P.pitch=-.04;s.face(a.sableB,1.2);a.sableB.look='you';yield .8;
  yield s.line('sable','It was never the ship, you know.',{mood:'calm',gest:'talk'});yield s.line('sable','The ship was the purse. I am telling you about the hand.',{gest:'both'});
  a.junoB.look='you';s.face(a.junoB,.8);yield s.line('juno','Does Sable always talk like this?',{gest:'shrug',mood:'grin'});a.junoB.look=null;s.face(a.sableB,.9);
  yield s.line('sable','Every month a boat went out, full of money. It came back empty, and it came back polite.',{mood:'stern',gest:'talk'});yield s.line('sable','Nobody is polite to an empty sea.',{gap:.6});
  const k=yield s.ask(['Who was out there?','Did you ever go along?','(Say nothing)']);
  if(k===0){yield s.line('sable','I never got a name. Only a light, far out, where the map has no lighthouse.',{gest:'point'});a.junoB.look='you';yield s.line('juno','I have sailed past there a hundred times. There is nothing there.',{gest:'shrug',mood:'worry'});a.junoB.look=null;yield s.line('sable','Yes. That is what it looks like from the outside.',{mood:'wry'})}
  else if(k===1){yield s.line('sable','Once. They told me to stay below and count to a thousand.',{gest:'chin',mood:'worry'});yield s.line('sable','I counted. Above me somebody was laughing, and then somebody was not.',{mood:'sad'});yield s.line('juno','I liked the one about the purse better.',{gest:'wheel',mood:'worry'})}
  else{yield s.line('sable','Good. Juno talks enough for three.',{mood:'wry',gest:'cross'});yield s.line('juno','I heard that.',{gest:'wheel'})}
  w.want=17.2;a.junoB.mood=MOODS.smile;s.face([0,6,-24],1.1);yield s.line('wren','Launch, this is control. I can see you. Juno, that is a jetty and not a finish line.',{radio:true});
  yield s.line('juno','I have never crashed a boat! I have parked some of them hard.',{gest:'wheel',mood:'grin'});yield s.line('wren','I am coming down to meet you. Bell has the kettle on.',{radio:true});
  yield{t:0,until(dt){return w.bz<18.4||(this.t+=dt)>14},ff(){w.bz=w.want=17.2}};
  sfx.thudS&&!s.ff&&sfx.thudS(.6);if(!s.ff)m.shake=.02;yield .5;yield s.line('juno','There. Like a feather.',{gest:'both',mood:'grin'});yield s.line('sable','A feather. Of course.',{mood:'wry',gest:'cross'});
  yield s.fade(1,.5);s.ride=null;w.bz=w.want=17.2;w.bv=0;w.bx=-3.5;c.juno=a.juno;c.sable=a.sable;s.me=null;HOME.quay(m);s.stand(-.5,0,16.9,.02);yield .35;s.fade(0,.6);m.f.done=1},
 *meet(s,m){const w=m.def.w,o=m.L.ox,a=w.ac;s.me=a.kestrel;a.wren.set({look:'you',gest:'idle'});s.face(a.wren,1.2);{const dx=P.pos.x-a.wren.pos.x,dz=P.pos.z-a.wren.pos.z,d=Math.hypot(dx,dz)||1;yield s.walk(a.wren.pos.x-o+dx/d*1.75,a.wren.pos.z+dz/d*1.75,.8)}a.kestrel.put(P.pos.x,0,P.pos.z,P.yaw);
  yield s.line('wren','You came the long way round.',{mood:'smile',gest:'hug'});yield s.line('wren','When that ship went down, every radio went quiet at once. I counted. Yours came back after eleven minutes.',{mood:'worry',gest:'talk'});
  const k=yield s.ask(['Is it over?','You look tired.','What about the light out there?']);
  if(k===0){yield s.line('wren','I wrote "over" in the log. Then I rubbed it out again.',{gest:'shrug',mood:'worry'});yield s.line('wren','A ship that size has an owner. Nobody has come to ask where she is.',{gest:'chin',mood:'stern'})}
  else if(k===1){yield s.line('wren','I slept. In June, I think.',{mood:'wry',gest:'shrug'});yield s.line('wren','You have half the sea in your shoes, and you ask about me. Come in.',{mood:'smile',gest:'hips'})}
  else{yield s.line('wren','Sable told you, then. It is in the ship\'s log. One bearing, every night, for eleven years.',{gest:'chin',mood:'stern'});yield s.line('wren','I looked it up on every map I have. There is nothing there.',{gest:'shrug',mood:'worry'})}
  a.wren.set({gest:'ear'});yield s.line('bell','Front desk here. Are you two coming in? The tea is getting ideas.',{radio:true});
  yield s.line('wren','Two minutes, Bell. Did anything come for us tonight?',{gest:'ear',mood:'smile'});yield s.line('bell','Only somebody for the meter. Read the water meter, very polite, went home.',{radio:true,gap:.5});
  a.wren.look=()=>_hv.set(o,5,HZ);yield s.line('wren','Bell. We are the Water Board.',{gest:'ear',mood:'stern'});yield s.line('bell','Yes?',{radio:true});yield s.line('wren','We do not have a water meter.',{gest:'ear',mood:'worry',gap:.9});
  yield s.line('bell','... They left their bags.',{radio:true,gap:.5});yield s.line('wren','How many bags?',{gest:'ear',mood:'shock'});yield s.line('bell','One on every floor.',{radio:true,gap:.5});
  yield s.line('wren','Out! Everybody out! Ring it, Bell, ring it now!',{gest:'ear',mood:'shock',gap:.1});
  // everybody out
  w.op=1;w.bell=.01;a.wren.ty=0;a.kestrel.put(P.pos.x,0,P.pos.z,0);a.wren.set({gest:'wave',look:null});s.shot({from:[-8.8,1.1,-19.8],to:[-8.2,1.15,-18.6],look:[.2,1.7,-23.4],lookTo:[-.4,1.4,-20],fov:42,d:8});
  const n=a.staff.length;s.also(function*(){for(let i=0;i<n;i++){const c=a.staff[i],e=i%2?1:-1,x=e*(5+i*1.7);c.put(o+e*.45,0,-26.4,Math.PI);c.set({mood:i%2?'shock':'worry',gest:i===2?'cover':'idle'});c.w0=c.go([[o+e*.4,-23.6],[o+e*2.6,-17],[o+x,-8+i%3*2],[o+x*1.3,2+i%3]],rnd(4.2,5));yield .42}});
  yield 1.3;yield s.line('wren','Six. Seven. Eight. Come on, come on.',{gest:'wave',mood:'worry',gap:.1});yield s.line('wren','Nine, ten... that is everybody from upstairs. Bell! Where are you?',{gest:'ear',mood:'worry'});
  // over their shoulders
  a.wren.put(o+1.9,0,-5.2,.1);a.wren.set({gest:'ear',rest:'ear'});a.kestrel.put(o+.3,0,-4.2,-.05);a.kestrel.set({gest:'idle'});P.pos.set(o+.3,0,-4.2);s.shot({from:[2.9,1.25,.2],to:[2.4,1.3,-1],look:[-.4,6.4,-24],fov:56,d:11});
  yield s.line('bell','One moment. I have to fetch the book.',{radio:true});yield s.line('wren','What book?');yield s.line('bell','The visitors\' book. They signed it.',{radio:true,gap:.15});w.bell=0;yield s.line('wren','Leave the book, Bell! Leave the b...',{gap:0});
  for(const c of a.staff)c.w0&&c.w0.ff();if(!s.ff){AC&&sfx.click(AC.currentTime,1800);yield .55;w.st=1;w.tw.arm(w.sm);w.go=0;
   a.wren.set({gest:'cover',rest:'cover'});yield()=>!w.tw.ch.length;s.rate=.3;a.kestrel.set({gest:'cover'});yield .17;s.rate=1;w.go=1;yield .6;
   s.shot({from:[-19,20,2],to:[-20,19,3.4],look:[0,10.5,-29],lookTo:[.5,5,-25],fov:48,d:2.4,hand:3});yield 1.5;dustFront(w.sm,o,-20,12,.8);yield .65;
   a.juno.put(o-.6,0,17.6,.05).set({gest:'cover',crouch:.6});a.sable.put(o+.9,0,18.4,.05).set({gest:'mouth',mood:'shock'});s.shot({from:[3.2,3.1,25],to:[3.6,2.8,26],look:[-.5,5,-24],lookTo:[-.5,4,-20],fov:46,d:3});yield 1.5;
   s.first();P.yaw=0;P.pitch=.05;dustFront(w.sm,o,-13,7,.8);m.shake=.03;yield .5;s.fade(1,.16);yield .3;sfx.ears(9);SCN.deaf=1.15}
  m.f.done=1},
 // flat on your back
 *wake(s,m){const w=m.def.w,o=m.L.ox,a=w.ac;s.fk=s.ft=1;$('sfade').style.opacity=1;s.stand(.5,0,-3.6,-.42,.5);P.h=.5;P.pitch=.62;if(!s.ff&&SCN.deaf<.5){SCN.deaf=1.1;sfx.ears(8)}
  a.wren.put(o+1.15,0,-4.75,Math.PI*.82).set({mode:'kneel',mood:'shock',gest:'both',look:'you',lean:.35});yield 1.5;s.fade(0,2.6);yield s.line('wren','Kestrel. Kestrel! Can you hear me?',{mood:'shock',gest:'wave',gap:.9});
  s.face(a.wren,1);yield s.line('wren','How many fingers? No, do not count. Just look at me.',{mood:'worry',gest:'both',gap:.6});yield s.line('wren','Nothing broken. Good. Up.',{mood:'calm',gest:'pull',gap:.1});
  m.held0={h:1.8};a.wren.set({mode:'stand',lean:0,gest:'idle'});s.face([0,2.4,-24],1.4);yield 1.2;a.wren.look=()=>_hv.set(o,2,HZ);yield s.line('wren','Ten people came out of that door. Eleven work nights.',{mood:'sad',gest:'hug',gap:.5});yield s.line('wren','Bell is in there. Come on!',{mood:'stern',gest:'point',gap:0})},
 *book(s,m){const w=m.def.w,o=m.L.ox,a=w.ac;s.me=a.kestrel;w.lift=w.away=1;a.bell.set({look:'you'});a.wren.put(o+2.5,0,-27.95,-2.36).set({mode:'kneel',look:a.bell,mood:'worry',gest:'idle'});s.face(a.bell,1.3);yield s.walk(.7,-26);
  yield s.line('bell','Mind the tea. I think it is still hot.',{gest:'hug',mood:'hurt'});yield s.line('wren','You went back for a book.',{mood:'sad',gest:'shrug'});yield s.line('bell','You always save the book. First day, first rule.',{gest:'hug',mood:'calm'});
  yield s.line('bell','Last page. The somebody with the meter. They signed.',{gest:'hug',mood:'stern'});a.wren.set({gest:'book',look:null});yield .9;yield s.line('wren','There is no company. Only a name, if that is a name.',{gest:'book',rest:'book',mood:'stern'});yield s.line('wren','"The Keeper."',{gest:'book',rest:'book',mood:'worry',gap:.8});
  yield s.line('bell','Lovely handwriting, I thought.',{gest:'hug',mood:'wry',gap:.5});yield s.fade(1,.6);
  // back at the water, all five
  a.bell.put(o-6.4,0,5.3,Math.PI).set({mode:'sit',seat:.42,gest:'hug',rest:'hug',look:null,mood:'tired'});a.juno.put(o-4.7,0,4.9,Math.PI*.86).set({gest:'idle',rest:'idle',mood:'worry',look:null});a.sable.put(o+2.9,0,6.4,Math.PI*1.1).set({gest:'cross',rest:'cross',mood:'stern',look:null});a.wren.put(o-.5,0,8.4,Math.PI*.9).set({mode:'stand',gest:'book',rest:'book',look:null,mood:'sad'});a.kestrel.put(o+.9,0,7.1,Math.PI*.9).set({gest:'idle'});a.staff.forEach(c=>c.hide());s.stand(.9,0,7.1,Math.PI*.9);w.fd=1;w.k=-.6;
  s.shot({from:[3.3,1.5,1.9],to:[2.5,1.5,2.9],look:[-7,2.9,40],fov:54,d:10,me:true});s.fade(0,1);yield 2.4;yield s.line('sable','So that is what they call the hand.',{gest:'cross',mood:'stern',gap:.5});
  s.first();P.yaw=Math.PI*.98;P.pitch=.02;s.face([-60,3,165],1.6);a.wren.look=()=>_hv.set(o-62,4,168);yield 1;yield s.line('wren','That is the bearing in the log.',{gest:'point',mood:'stern',gap:.4});
  yield{until:()=>w.beat===7,ff(){}};a.wren.set({gest:'tap',rest:'tap',look:null,mood:'worry'});a.wren.ty=-1.35;s.face(a.wren,1.2);yield s.line('wren','Long. Short, short. Long.',{gest:'tap',mood:'worry',gap:.9});yield s.line('wren','I knew what was coming before it came.',{gest:'hug',rest:'hug',mood:'shock',gap:.5});
  const k=yield s.ask(['How did you know?','Who is out there?','(Put a hand on Wren\'s shoulder)']);a.wren.look='you';
  if(k===0)yield s.line('wren','Somebody used to tap it on my door. Every night, so that I knew who was coming home.',{gest:'hug',mood:'sad',gap:.9});
  else if(k===1){yield s.line('wren','Nobody. The sea took them thirty years ago. That is what I was told.',{gest:'hug',mood:'sad',gap:.5});yield s.line('wren','They used to tap that on my door.',{gest:'tap',mood:'sad',gap:.9})}
  else yield s.line('wren','When I was small, somebody used to tap that on my door.',{gest:'hug',mood:'sad',gap:1});
  a.wren.ty=Math.PI*.9;a.wren.look=()=>_hv.set(o-62,4,168);yield s.line('wren','We are going to need a new office. And a boat.',{gest:'idle',rest:'idle',mood:'stern',gap:.3});a.juno.look='you';yield s.line('juno','I have a boat!',{gest:'wave',mood:'grin',gap:.4});
  s.shot({from:[4.6,2.3,-.6],to:[6.4,7.4,-9.5],look:[-2.5,1.3,9],lookTo:[-9,1.5,40],fov:48,d:8,me:true});yield 3.2;s.title('To be continued','Next: the old town, house by house.');yield 4.6;yield s.fade(1,1.2);m.f.done=1},
 stages:[
 {name:'The ride home',obj:'Ride home with Juno and Sable',cp:{pos:[6,-.9,97],yaw:.7},enter(m){HOME.set(m,0);SCN.play(m,HOME.ride)},tick:m=>!!m.f.done&&!SCN.on},
 {name:'The quay',obj:'Go and meet Wren',cp:{pos:[-.5,0,16.9],yaw:.02},
  enter(m){if(m.def.w.st||!m.def.w.ac.wren||!m.def.w.ac.wren.root.visible||m.again)HOME.set(m,1);const o=m.L.ox,a=m.def.w.ac;m.goal=[2.1,2.1,-4.4];a.wren.gesture('wave');m.def.w.ac.bell.set({gest:'idle'});
   m.extra=[{id:'hj',x:o-1.15,y:0,z:18.9,label:'Talk to Juno',hold:0,fn:()=>HOME.bark(m,'juno',['Go on ahead. I will tie up.','I am good at knots. I am good at some knots.'],{gest:'pull'})},{id:'hs',x:o+.95,y:0,z:19.6,label:'Talk to Sable',hold:0,fn:()=>HOME.bark(m,'sable',['That is your Wren? They sound taller on the radio.','I have not seen a sunrise in eleven years. It is a little loud.'],{gest:'hips',mood:'wry'})}];
   m.use(2.1,-4.4,0,'Talk to Wren',0,()=>{m.goal=null;m.extra=[];SCN.play(m,HOME.meet,{black:true})})},
  tick(m,dt){const w=m.def.w,f=m.f,a=w.ac;if(!SCN.on&&!f.hi&&m.lz<7){f.hi=1;a.wren.gesture('hug')}if(!SCN.on&&!f.by&&m.lz<-11){f.by=1;HOME.bark(m,'wren',['Kestrel! I am over here. The building can wait.'],{gest:'wave',mood:'smile'})}if(!SCN.hold&&a.juno.root.visible&&!SCN.on)a.juno.gesture('pull');if(w.bell>0&&(w.bell-=dt)<=0){w.bell=1.05;at(new V3(m.L.ox,3,HZ),()=>sfx.fireBell(),14)}return!!f.done&&!SCN.on}},
 {name:'Ashes',obj:'Find Bell',cp:{pos:[.5,0,-3.6],yaw:-.2},
  enter(m){HOME.set(m,2);m.goal=[0,1.7,-23.6];m.f.kn=2;SCN.play(m,HOME.wake,{done(){const a=m.def.w.ac,o=m.L.ox;a.wren.put(a.wren.pos.x,0,a.wren.pos.z,a.wren.yaw).set({mode:'stand',lean:0,look:null,gest:'idle',rest:'idle'});SCN.deaf=Math.min(SCN.deaf,.5);m.f.w=0}})},
  tick(m,dt){const w=m.def.w,f=m.f,a=w.ac,o=m.L.ox;if(f.done&&!SCN.on){m.win();return false}if(SCN.hold||f.w==null)return false;
   // Wren goes ahead and waits for you
   const W1=[[1.3,-11.5],[.2,-20.4],[.5,-25.2],[1.7,-27.2]],d=Math.hypot(a.wren.pos.x-P.pos.x,a.wren.pos.z-P.pos.z);if(!a.wren.way){if(f.w===0||f.w<W1.length&&(d<5.5||P.pos.z<a.wren.pos.z)){const[x,z]=W1[f.w++];a.wren.look=null;a.wren.go([[o+x,z]],f.w<2?3.4:2.6)}else a.wren.look=f.w>=W1.length?a.bell:'you'}
   if(!f.a&&m.lz<-8&&!SCN.on){f.a=1;HOME.bark(m,'wren',['Bell! Say something!'],{mood:'worry',gest:'mouth'})}
   if(!f.b&&f.a&&m.lz<-12.5&&!SCN.on){f.b=1;HOME.bark(m,'wren',['That is the water main. Somebody should call the Water Board.'],{mood:'wry',gest:'shrug'})}
   if(m.lz<-16&&!f.hit&&(f.kn-=dt)<0){f.kn=2.6;at(a.bell.pos,()=>sfx.knock(3),9)}
   if(!f.c&&f.b&&m.lz<-18.6&&!SCN.on){f.c=1;HOME.bark(m,'wren',['Ssh. Listen... knocking!'],{mood:'shock',gest:'ear'})}
   if(!f.u&&m.lz<-22.6){f.u=1;m.goal=[3.3,1.2,-26.2];m.obj('Get Bell out');m.use(3.1,-26,0,'Lift the beam',2.4,()=>{f.hit=1;m.goal=null;w.lift=1;sfx.groan&&sfx.groan(.6);sfx.rubble(1);SCN.play(m,HOME.book,{black:true})})}
   if(f.u&&!f.hit){const k=m.useAt&&m.held>0?Math.min(1,m.held/2.4):0;w.lift+=(k-w.lift)*Math.min(1,dt*6);if(k>0&&!f.gr){f.gr=1;sfx.rubble(.8);sfx.groan&&sfx.groan(.4)}if(!f.d&&m.lz<-24.4&&!SCN.on){f.d=1;HOME.bark(m,'bell',['Good morning. I am under this.'],{gest:'wave',mood:'hurt'})}}
   if(f.done&&!SCN.on)m.win();return false}}],
 // a word in passing: you can go on walking
 bark(m,who,lines,o){if(SCN.hold)return;m.f.bk=(m.f.bk||0)+1;SCN.play(m,function*(s){for(const t of lines)yield s.line(who,t,o)},{free:true})}};
const _hv=new V3();
