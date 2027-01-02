// Firing Line: the mission runner (stages, checkpoints, radio, use prompts, waypoint, briefing, weather, results).
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
Object.assign(sfx,{
 radio(){if(!AC)return;const t=AC.currentTime;nz(t,.07,'bandpass',2600,3,.16,.06);osc(t+.05,'square',1350,0,.035,.05)},
 powerDown(){if(!AC)return;const t=AC.currentTime;osc(t,'sawtooth',150,28,.3,1.1);nz(t,.12,'lowpass',900,1,.5,.1);this.click(t+.02,300)},
 doorS(){if(!AC)return;const t=AC.currentTime;nz(t,.45,'bandpass',500,1.2,.3,.4);osc(t+.32,'sine',110,50,.4,.16)},
 creak(){if(!AC)return;const t=AC.currentTime,f=rnd(70,110);osc(t,'sawtooth',f,f*rnd(1.2,1.5),.035,rnd(.7,1.2));nz(t+.1,.8,'bandpass',rnd(300,480),9,.1,.7)},
 horn(){if(!AC)return;const t=AC.currentTime;for(const f of[98,131,165])osc(t,'sawtooth',f,f*.99,.13,2.6)},
 splash(){if(!AC)return;const t=AC.currentTime;nz(t,.6,'lowpass',1400,.7,.7,.5)}});

/* ---------- people: the captain's body, and radio portraits ---------- */
const CAPC={coat:sm(0x27346b),coat2:sm(0x1e2856),shirt:sm(0xf3efe8),skin:sm(0xd99a72),hair:sm(0x7a3b2e),cap:sm(0xf3efe8),gold:sm(0xffc23c),dark:sm(0x1c1c2c),eye:sm(0x2a2338)};
const CAP=()=>{const arm=(g,s,el,ha)=>{seg(P3(s*.18,0,0),P3(...el),.058,.047,CAPC.coat,g);seg(P3(...el),P3(...ha),.046,.036,CAPC.coat2,g);ell(.036,.04,.045,CAPC.skin,...P3(...ha).toArray(),g);const q=P3(...el).lerp(P3(...ha),.86);ell(.044,.03,.044,CAPC.gold,q.x,q.y,q.z,g)};return{
 torso:bakePart(g=>{ell(.15,.1,.11,CAPC.dark,0,0,0,g);seg(P3(0,.02,0),P3(0,.3,0),.14,.15,CAPC.coat,g);for(const s of[-1,1])ell(.075,.065,.078,CAPC.coat,s*.165,.42,0,g);ext([[-.11,.28],[.125,.28],[.11,.44],[-.09,.46]],.29,CAPC.coat,g,.03);bm(.07,.2,.02,CAPC.shirt,0,.37,-.135,g,-.1);bm(.026,.16,.02,CAPC.dark,0,.36,-.147,g,-.1);for(const s of[-1,1])for(const y of[.12,.2,.28])ell(.013,.013,.01,CAPC.gold,s*.065,y,-.15,g);for(const s of[-1,1])bm(.1,.022,.075,CAPC.gold,s*.165,.482,0,g,0,0,s*-.3);bm(.27,.04,.03,CAPC.dark,0,.09,.135,g);bm(.05,.035,.012,CAPC.gold,0,.09,.152,g);bm(.012,.24,.012,CAPC.coat2,0,.26,.152,g);seg(P3(0,.42,0),P3(0,.51,0),.05,.05,CAPC.skin,g)}),
 head:bakePart(g=>{ell(.092,.118,.105,CAPC.skin,0,.1,-.005,g);ell(.104,.11,.108,CAPC.hair,0,.115,.022,g);ell(.05,.05,.05,CAPC.hair,0,.03,.12,g);for(const s of[-1,1]){ell(.013,.02,.008,CAPC.eye,s*.036,.1,-.104,g);bm(.035,.007,.01,CAPC.hair,s*.037,.135,-.106,g,0,0,s*-.12)}ell(.012,.015,.018,CAPC.skin,0,.075,-.112,g);bm(.03,.006,.008,CAPC.eye,0,.045,-.1,g);
   const q=new THREE.Mesh(new THREE.CylinderGeometry(.135,.108,.055,18),CAPC.cap);q.position.set(0,.205,.0);g.add(q);const r=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.04,18),CAPC.coat2);r.position.set(0,.168,0);g.add(r);ext([[.08,.15],[.17,.135],[.17,.145],[.08,.162]],.15,CAPC.dark,g,.004);ell(.022,.022,.01,CAPC.gold,0,.18,-.112,g)},.006),
 arms:bakePart(g=>{arm(g,1,[.24,-.2,.05],[.2,-.12,.33]);arm(g,-1,[-.24,-.2,.05],[-.2,-.12,.33])},.007),
 tied:bakePart(g=>{arm(g,1,[.23,-.22,-.1],[.03,-.34,-.17]);arm(g,-1,[-.23,-.22,-.1],[-.03,-.34,-.17]);bm(.11,.05,.08,CAPC.gold,0,-.33,.17,g)},.007),
 thigh:bakePart(g=>{seg(P3(0,-.02,0),P3(0,-LEG+.03,0),.082,.06,CAPC.dark,g)}),
 shin:bakePart(g=>{seg(P3(0,0,0),P3(0,-LEG+.06,0),.06,.048,CAPC.dark,g);ext([[-.075,-LEG],[.15,-LEG],[.15,-LEG+.045],[.05,-LEG+.09],[-.07,-LEG+.09]],.085,CAPC.dark,g,.012)})}};
// a voice on the line and no picture: hat, collar, two lenses catching the light
function brokerFace(g){const F=(c,f)=>{g.fillStyle=c;g.beginPath();f();g.fill()};g.fillStyle='#3a1f3a';g.fillRect(0,0,160,160);F('#54284a',()=>{g.moveTo(0,160);g.lineTo(0,90);g.lineTo(160,16);g.lineTo(160,160)});F('#14111f',()=>{g.moveTo(6,160);g.quadraticCurveTo(14,120,56,112);g.lineTo(104,112);g.quadraticCurveTo(146,120,154,160)});F('#1b1629',()=>g.ellipse(80,84,31,40,0,0,7));F('#14111f',()=>{g.ellipse(80,56,62,13,-.06,0,7)});F('#14111f',()=>{g.moveTo(44,56);g.lineTo(50,18);g.quadraticCurveTo(80,8,110,18);g.lineTo(116,54)});F('#a83c44',()=>{g.moveTo(45,52);g.lineTo(47,42);g.lineTo(113,40);g.lineTo(115,50)});F('#231b33',()=>{g.moveTo(40,160);g.lineTo(52,104);g.lineTo(76,134);g.lineTo(62,160)});F('#231b33',()=>{g.moveTo(120,160);g.lineTo(108,104);g.lineTo(84,134);g.lineTo(98,160)});for(const x of[66,95]){F('#ffb04a',()=>g.ellipse(x,82,10,8,0,0,7));F('#fff0c8',()=>g.ellipse(x-3,79,3.4,2.4,-.5,0,7))}g.strokeStyle='#ffb04a';g.lineWidth=2.4;g.beginPath();g.moveTo(76,82);g.lineTo(85,82);g.stroke();g.strokeStyle='#1d1a30';g.lineWidth=6;g.strokeRect(0,0,160,160)}
const FACES={};
function drawFace(id){const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d');if(id==='broker'){brokerFace(g);return c.toDataURL()}if(FACE_X[id]){FACE_X[id](g);return c.toDataURL()}const F=(col,f)=>{g.fillStyle=col;g.beginPath();f();g.fill()},L=(col,w,f)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();f();g.stroke()};
  const h=id==='halden',m=id==='marr'||h,r=id==='reyne',k=id==='rook',j=id==='juno',ink='#1d1a30',skin=j?'#c98e66':k?'#8a5a40':m?'#dfa078':r?'#a9714f':'#f2c9a6',sh=j?'#a06a4a':k?'#6a4230':m?'#c07f5c':r?'#85533a':'#d9a27f',hair=j?'#33222f':k?'#2a2030':h?'#9aa3b8':m?'#7a3b2e':r?'#d5d8e4':'#2f8f97',top=j?'#4a74d8':k?'#4f6a58':h?'#2b2f3f':m?'#27346b':r?'#1f6f73':'#3b4a86';
  g.fillStyle=j?'#8a4a6a':k?'#2f4a5a':h?'#5a2a48':m?'#c8503a':r?'#3b4a86':'#ff7a2a';g.fillRect(0,0,160,160);F(j?'#b0627c':k?'#416578':h?'#7a3a5c':m?'#e0704f':r?'#5364a8':'#ffa04e',()=>{g.moveTo(0,160);g.lineTo(0,80);g.lineTo(160,10);g.lineTo(160,160)});
  F(hair,()=>g.ellipse(80,78,m?46:52,m?50:56,0,0,7));if(!m)F(hair,()=>{g.moveTo(30,80);g.lineTo(24,128);g.lineTo(48,120);g.lineTo(112,120);g.lineTo(136,128);g.lineTo(130,80)});
  F(top,()=>{g.moveTo(10,160);g.quadraticCurveTo(18,126,62,122);g.lineTo(98,122);g.quadraticCurveTo(142,126,150,160)});F(sh,()=>{g.moveTo(66,100);g.lineTo(94,100);g.lineTo(96,128);g.lineTo(80,140);g.lineTo(64,128)});if(m)F('#f3efe8',()=>{g.moveTo(60,124);g.lineTo(80,146);g.lineTo(100,124);g.lineTo(108,130);g.lineTo(88,160);g.lineTo(72,160);g.lineTo(52,130)});
  F(skin,()=>{g.moveTo(46,66);g.quadraticCurveTo(44,98,62,112);g.quadraticCurveTo(80,126,98,112);g.quadraticCurveTo(116,98,114,66);g.quadraticCurveTo(80,36,46,66)});
  for(const s of[-1,1]){const x=80+s*17;F('#fff',()=>g.ellipse(x,82,9.5,m?7.5:10.5,0,0,7));F(m?'#4a7a4a':r?'#5a3a2a':'#d0562a',()=>g.ellipse(x+1,83,5.5,m?6.5:8.5,0,0,7));F(ink,()=>g.ellipse(x+1,84,2.8,4.4,0,0,7));F('#fff',()=>g.arc(x+3,79,2,0,7));L(ink,3.4,()=>{g.moveTo(x-10*s*-1,77);g.quadraticCurveTo(x,m?71:67,x+11*s,76)});L(hair,3.4,()=>{g.moveTo(x-8*s,m?66:62);g.lineTo(x+9*s,m?64:60)})}
  L(sh,2.4,()=>{g.moveTo(80,90);g.lineTo(77,97);g.lineTo(81,98)});L(ink,2.4,()=>{g.moveTo(73,107);g.quadraticCurveTo(80,110,88,106)});
  if(m){L(sh,2,()=>{g.moveTo(54,98);g.lineTo(60,103);g.moveTo(106,98);g.lineTo(100,103)});if(h){F(hair,()=>{g.moveTo(36,78);g.quadraticCurveTo(32,26,80,24);g.quadraticCurveTo(128,26,124,78);g.lineTo(114,62);g.quadraticCurveTo(104,44,80,46);g.quadraticCurveTo(56,44,46,62)});L('#c9d1e4',4,()=>{g.moveTo(54,40);g.quadraticCurveTo(70,30,96,34)});for(const s of[-1,1]){L(ink,3,()=>g.rect(80+s*17-12,72,24,18))}L(ink,3,()=>{g.moveTo(75,79);g.lineTo(85,79)});F('#ffc23c',()=>{g.rect(28,138,18,5);g.rect(114,138,18,5)})}else{F('#f3efe8',()=>g.ellipse(80,34,54,20,0,0,7));F('#1e2856',()=>g.rect(40,40,80,13));F(ink,()=>{g.moveTo(40,52);g.quadraticCurveTo(80,72,120,52);g.quadraticCurveTo(80,60,40,52)});F('#ffc23c',()=>g.arc(80,45,7,0,7))}}
  else{F(hair,()=>{g.moveTo(40,74);g.quadraticCurveTo(42,28,82,26);g.quadraticCurveTo(122,28,120,74);g.lineTo(108,56);g.lineTo(98,66);g.lineTo(88,50);g.lineTo(74,66);g.lineTo(64,52);g.lineTo(52,70)});L(j?'#5a3e50':r?'#f4f6fb':'#56c0c6',5,()=>{g.moveTo(58,42);g.quadraticCurveTo(72,32,88,34)});if(r){for(const s of[-1,1])F('#ffc23c',()=>g.arc(80+s*38,98,4.5,0,7));L(sh,2,()=>{g.moveTo(54,97);g.lineTo(60,102);g.moveTo(106,97);g.lineTo(100,102)})}else if(j){for(let i=0;i<11;i++){const a=Math.PI*(1.02+i*.096);F(i%2?'#33222f':'#412c3c',()=>g.arc(80+Math.cos(a)*47,72+Math.sin(a)*44,14,0,7))}for(const s of[-1,1])L('#ffc23c',3.4,()=>g.arc(80+s*18,82,14.5,0,7));L('#ffc23c',3,()=>{g.moveTo(76,80);g.lineTo(84,80)})}else{L(ink,6,()=>{g.arc(80,74,52,Math.PI*1.08,Math.PI*1.92)});F(ink,()=>g.ellipse(30,82,10,15,0,0,7));F('#ffc23c',()=>g.ellipse(28,82,5,9,0,0,7));L(ink,3.4,()=>{g.moveTo(32,94);g.quadraticCurveTo(38,112,60,110)});F(ink,()=>g.ellipse(62,109,6,4,0,0,7))}}
  if(k){F('#4f6a58',()=>{g.moveTo(24,132);g.quadraticCurveTo(12,18,80,14);g.quadraticCurveTo(148,18,136,132);g.lineTo(116,120);g.quadraticCurveTo(124,44,80,42);g.quadraticCurveTo(36,44,44,120)});L('#3b5246',4,()=>{g.moveTo(45,112);g.quadraticCurveTo(38,46,80,43);g.quadraticCurveTo(122,46,115,112)});F('#c9d1e4',()=>{g.moveTo(42,106);g.quadraticCurveTo(80,128,118,106);g.lineTo(126,142);g.quadraticCurveTo(80,156,34,142)});L('#8f98ba',3,()=>{g.moveTo(46,122);g.quadraticCurveTo(80,140,114,121)})}
  g.strokeStyle=ink;g.lineWidth=6;g.strokeRect(0,0,160,160);return c.toDataURL()}
const NAMES={wren:'Wren · control',marr:'Captain Marr',reyne:'Ambassador Reyne',halden:'Commander Halden',rook:'Rook · overwatch',juno:'Juno Farrow',broker:'The Broker',marrow:'Marrow',hat:'Under the hat',talk_lan:'Lantern seller',talk_for:'Fortune teller',talk_noo:'Noodle cook',sable:'Sable',dealer:'Dealer',door:'Doorman',crane:'Director Crane',bell:'Bell · front desk',hare:'The Hare · loudspeaker',commodore:'The Commodore'};
// the gun is out of sight and stays there (walking among people)
const handsFree=()=>A.on&&A.mode==='mission'&&(SCN.hold||!!MS.def.hands&&MS.def.hands(MS));
// a mission can start you with nothing: then only the guns picked up so far can be drawn
const hasGun=w=>A.on&&A.mode==='mission'&&MS.guns?MS.guns.has(w):!w.only,canSil=()=>!(A.on&&A.mode==='mission'&&MS.guns);

/* ---------- runner ---------- */
// light for each part of the level: background/fog colour, fog far, fill from above/below, fill level, key colour, key level, light on the gun
const LOOKS={out:[0x0c1229,120,0x7f98ea,0x20275a,.27,0xa9c0ff,.3,.5],car:[0x0c1229,75,0x93a2ea,0x333a78,.24,0xffe2bd,.17,.62],lounge:[0x0c1229,90,0xc2b2dc,0x4a3e6e,.26,0xffdcaa,.19,.68],dark:[0x060919,45,0x5f78dc,0x191b48,.2,0x7088ea,.14,.4],bridge:[0x0c1229,140,0x7f98ea,0x262e66,.26,0xa4bcff,.24,.58],
 garden:[0x0d1630,110,0x86a4e0,0x1f3040,.27,0xb4ccff,.36,.52],hall:[0x0d1226,70,0xd0b8c8,0x4a3a58,.27,0xffd8a4,.17,.66],atrium:[0x0c1428,100,0x9cb8dc,0x2c4048,.27,0xb8d0ff,.27,.6],blackout:[0x070c1e,80,0x7090d8,0x18263a,.22,0x9cbcff,.3,.42],
 shore:[0x0b1330,95,0x86a0e4,0x24305a,.27,0xb0c6ff,.36,.5],yard:[0x0b1128,85,0x8e9cdc,0x30305a,.26,0xb4c4ff,.28,.56],ware:[0x090e20,70,0xa8b0d8,0x3a3a5a,.25,0xffdcae,.13,.6],train:[0x12172c,120,0xb4bae0,0x4a4668,.28,0xffe2b8,.2,.68],qdark:[0x080c1c,70,0x7c90d8,0x22284a,.23,0xa8bcff,.2,.46],
 dawn:[0x12132c,105,0x8c94e0,0x3a2a4c,.27,0xffb4a0,.3,.54],shed:[0x0b0f20,75,0xb4b0d0,0x3c3650,.25,0xffdcae,.13,.62],cabin:[0x101228,95,0xb8b0d8,0x46385a,.27,0xffd0a4,.2,.64],
 hush:[0x04060d,46,0x7084c4,0x20264a,.17,0x8098d8,.08,.3],plat:[0x04070e,52,0x6c88bc,0x1c2838,.17,0x86a4d0,.09,.3],tube:[0x03070b,44,0x6496ac,0x18282e,.17,0x7cb0c4,.09,.28],pump:[0x080b14,70,0xa4acd4,0x3a3a50,.24,0xffdcae,.1,.56],ctrl:[0x070b1a,75,0x9cb0e4,0x2e3054,.25,0xb8ccff,.12,.58],
 dusk:[0x15132f,125,0x8a86dc,0x3e264a,.27,0xffa480,.33,.54],pent:[0x0d0d20,75,0xbcaad0,0x483650,.25,0xffd0a0,.16,.64],roofs:[0x100f2a,115,0x8286d8,0x302248,.26,0xd09ad0,.28,.5],
 storm:[0x0a1026,88,0x7a90dc,0x222c50,.25,0xa0b8f0,.27,.48],gates:[0x080d1c,72,0xa0a8d0,0x363850,.24,0xffd8a8,.13,.6],tower:[0x0a1024,85,0x9aace4,0x30355a,.25,0xc4d6ff,.13,.58],
 rails:[0x0b1024,112,0x7f92e0,0x252b52,.26,0xb4c6ff,.34,.5],mail:[0x090d1f,95,0xb4acc8,0x3a3450,.24,0xffdcae,.1,.6],salon:[0x0c0c1d,95,0xc8aca8,0x4a3242,.25,0xffd0a0,.12,.64],
 snow:[0x141c3a,60,0x8c9cda,0x343d68,.26,0xb8c6f4,.2,.5,5],gust:[0x2b3759,22,0x92a0d4,0x3e476e,.28,0xb0bce8,.1,.48,.5],lodge:[0x0c0b1a,80,0xbeaaa4,0x6a4c50,.26,0xffd0a0,.1,.62],clear:[0x0b1330,230,0x8ea2ea,0x26305c,.27,0xcad8ff,.42,.55,34],
 market:[0x0d0a20,90,0x9c8cdc,0x3c2650,.26,0xb4a8f4,.2,.56],house:[0x0f0a18,80,0xcca89c,0x6a444a,.27,0xffcc98,.13,.62],fish:[0x080e1a,80,0x9cc0d4,0x34485a,.27,0xc8e4ff,.12,.58],canal:[0x0c0c24,120,0x8c90e0,0x2e2852,.26,0xb8b8ff,.28,.52],
 court:[0x0c0c22,115,0x9490dc,0x3a2c50,.26,0xb4b0f8,.26,.56],lobby:[0x100c18,80,0xd0b4a4,0x6a4a4a,.27,0xffd2a0,.13,.64],casino:[0x0e0a18,85,0xd8b498,0x6c3a3c,.27,0xffcc98,.13,.62],private:[0x100a14,70,0xc89c90,0x6a3640,.24,0xffc890,.11,.6],count:[0x090d1c,75,0xa4b4d8,0x363e5e,.25,0xd4e4ff,.12,.58],
 hqout:[0x0c1028,105,0x8a98de,0x2c2c52,.26,0xb0b8f4,.24,.54],foyer:[0x0a0f20,85,0x9cb0dc,0x34405c,.26,0xd4e2ff,.14,.58],ops:[0x080d1e,75,0x8ca8dc,0x2c3a5c,.25,0xbcd8ff,.11,.56],desks:[0x090d1d,75,0x98aad4,0x323c5c,.25,0xd0dcf8,.12,.57],files:[0x080b16,65,0xa0a8c8,0x3a3a50,.24,0xe0dcd0,.1,.57],lanes:[0x090c18,90,0x98a4c8,0x383c54,.25,0xe4e0d8,.13,.58],rdark:[0x050812,55,0x6a80c8,0x1a2040,.2,0x8ca4f0,.14,.38],cctv:[0x0a1418,95,0x9cc8cc,0x3a5458,.34,0xcfe8e4,.2,.5],nv:[0x04140c,80,0x6cf0a0,0x1c5a38,.5,0x8cffb0,.3,.4],
 arcade:[0x090c1c,70,0x98a4d0,0x322c50,.24,0xffdcae,.12,.56],pier:[0x0a1024,105,0x7c8ed8,0x22264c,.25,0xa6b8f4,.3,.5],mirrors:[0x0a0812,60,0xc8a088,0x4a2c34,.25,0xffcc94,.12,.62],ghost:[0x04060f,52,0x7488c8,0x1e2444,.2,0x9ab0e8,.1,.42],fair:[0x0c1026,115,0x9a90d8,0x3a2848,.26,0xc8b0e0,.26,.56],wreck:[0x0a1024,125,0x8492dc,0x22284e,.26,0xb0c0f8,.36,.52],
 swell:[0x0a1024,125,0x7f92d8,0x20264e,.26,0xa8bcf8,.32,.52],under:[0x06303c,21,0x58b0b8,0x0c3440,.3,0x9ce4e0,.26,.5,.6],dock:[0x080e1e,85,0x9cb0d8,0x2c4050,.25,0xd0e4ff,.12,.58],crewd:[0x0a0c18,70,0xb8b0c0,0x443e4c,.25,0xffe0b0,.11,.6],engine:[0x0c0a10,70,0xc0a090,0x4a3430,.24,0xffc890,.1,.58],ballr:[0x0e0a18,85,0xd8b498,0x6c3a3c,.27,0xffcc98,.13,.62],helm:[0x080c1c,120,0x86a0d8,0x2a3050,.24,0xb8ccf8,.16,.54],flares:[0x10060c,70,0xc06058,0x401c24,.24,0xff7a5a,.16,.46],sink:[0x0a1026,135,0x8492dc,0x222850,.26,0xb0c0f8,.36,.52],founder:[0x0b1330,230,0x8a98e0,0x262c54,.34,0xc0d0ff,.9,.58],
 homesea:[0x161a3c,150,0x8a8ad8,0x33284c,.27,0xd8b0c8,.36,.5,20],harbor:[0x14173a,130,0x8c8cd8,0x30284c,.26,0xd4b0cc,.34,.52,18],morn:[0x1b1d42,170,0x9692da,0x3c2e4c,.34,0xe8b8b0,.5,.55,30],blaze:[0x241826,100,0xb08a90,0x402430,.27,0xffa070,.34,.5,12],ashes:[0x1d1628,62,0x9c88ac,0x3c2634,.25,0xe89a88,.28,.5,7],
 wdark:[0x060a1a,60,0x6a86d8,0x181e40,.21,0x8cacff,.2,.4]};
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ropeG=new THREE.CylinderGeometry(.018,.018,10.6,6);
const MS={def:null,L:null,Z:null,zones:[],i:0,S:null,f:{},people:[],crumbs:[],timer:null,count:null,goal:null,power:true,lines:[],line:null,useAt:null,held:0,stats:null,dmg:0,deaths:0,lx:0,ly:0,lz:0,cap:null,capHits:0,turn:0,mix:null,
 /* -- called by the script -- */
 foe(z,x,zz,o={}){const e=mkFoe(this.L.ox+x,zz,o.yaw??Math.PI,this.Z[z],o.t);e.look=o.look;e.st=this.i;if(o.route){e.route=o.route.map(([a,b])=>new V3(this.L.ox+a,e.pos.y,b));e.ri=-1;e.wait=rnd(.2,1)}if(o.awake)setState(e,'react',rnd(.05,.4)+(o.slow||0));if(o.off)e.off=true;return e},
 deckCrew(off){for(const[x,z,r,t,look]of this.def.crew)this.foe('deck',x,z,{t,yaw:look,route:r,look,off})},
 // enemies left behind in a part of the level you have finished with
 drop(zone){const Z=this.Z[zone];for(let i=foes.length;i--;){const e=foes[i];if(e.z!==Z)continue;claim(e,null);scene.remove(e.root);if(e.beam){scene.remove(e.beam);e.beam.material.dispose()}e.mat.dispose();foes.splice(i,1)}},
 // those who count for the stage you are in: its own people, and whoever followed you into it. Guards you slipped past earlier do not
 mine(e){return e.state!=='dead'&&!e.off&&e.st===this.i},
 alive(){return foes.filter(e=>this.mine(e)).length},
 // everybody who is up and about, wherever they came from
 about:()=>foes.filter(e=>e.state!=='dead'&&!e.off).length,
 open(id,now){const D=this.L.doors[id];if(D.open)return;D.open=true;if(now)D.k=1;this.cols()},
 // after a retry, what a stage opens with is only said again if you did not hear it out
 heard:new Set(),again:false,
 say(who,text){if(this.again&&this.heard.has(text))return;this.lines.push([who,text,this.i,A.t])},
 tip(t){this.tipT=9;this.tipS=t},
 obj(t){$('objt').textContent=t;$('obj').classList.remove('new');void $('obj').offsetWidth;$('obj').classList.add('new')},
 use(x,z,y,label,hold,fn){this.held=0;return this.useAt={x:this.L.ox+x,y,z,label,hold,fn}},
 captain(mode){let c=this.cap;if(!c){const F=CAP();c=this.cap=this.def.w.cap=mkFoe(this.L.ox,-58.7,0,this.Z.bridge,'raider',F);c.tied=new THREE.Group();c.tied.add(new THREE.Mesh(F.tied[0],c.mat),new THREE.Mesh(F.tied[1],inkMat));c.tied.position.y=.46;c.up.add(c.tied);for(const h of c.hit)h.userData={kind:'friend'}}
   c.root.visible=!!mode;c.mode=mode;if(!mode)return;const t=mode==='tied';c.tied.visible=t;c.arms.visible=!t;c.c=t?1.25:0;c.yaw=t?Math.PI:0;c.pos.set(this.L.ox,7.8,t?-58.5:-59.28);c.ready=0;poseFoe(c,0)},
 // one more gun in your hands
 give(k){const w=WEP[k];if(this.guns)this.guns.add(w);if(cur!==w){prev=cur;cur=w}cur.rl=cur.cyc=cur.silT=0;drawT=w.draw;sfx.draw();pop(w.name,true);hudAmmo();touchUI()},
 win(){arenaOver(true)},
 /* -- engine -- */
 // an enemy who runs from one zone into the next, along the points given in the second
 cross(e,to,pts){GN=e.z;const v=pts.map(([x,y,z])=>new V3(this.L.ox+x,y,z)),p=navPath(e.pos,v[0]);e.way=[...(p||[]),...v];e.z2=this.Z[to];setState(e,'cross',14);return e},
 // down a rope from the roof, through whatever pane is there
 rope(x,z,zone,t){const e=this.foe(zone,x,z,{t});e.pos.y=e.z.y+8.4;setState(e,'rope');e.see=false;const G=this.L.glass;if(G){let b=null,bd=9;for(const q of G.list)if(q.tag==='roof'&&!q.gone){const d=Math.hypot(q.p[0]-e.pos.x,q.p[2]-z);if(d<bd){bd=d;b=q}}if(b)G.hit(b.i)}
  const r=new THREE.Mesh(ropeG,mt(0x2b3054));r.position.set(e.pos.x,e.z.y+5.6,z-.12);scene.add(r);this.ropes.push({r,t:7});poseFoe(e,0);return e},
 ropes:[],extra:[],alarm:null,alarms:0,sirenT:0,
 cols(){colliders=this.L.cols.concat(Object.values(this.L.doors).filter(d=>!d.open).map(d=>d.col),this.L.glass?this.L.glass.cols():[],this.L.dyn?this.L.dyn():[])},
 shootable(){const o=[];for(const d of Object.values(this.L.doors))o.push(...d.parts);if(this.cap&&this.cap.mode)o.push(...this.cap.hit);for(const c of this.people)if(c.root.visible)o.push(...c.hit);for(const c of ALLY.list)o.push(...c.hit);if(this.L.crowd)o.push(this.L.crowd.hit);if(this.L.props)for(const q of this.L.props)if(!q.gone)o.push(...q.hit);if(this.L.glass)o.push(this.L.glass.mesh);if(this.L.cams)for(const c of this.L.cams)if(!c.dead)o.push(...c.parts);if(this.L.cards)for(const t of this.L.cards)if(t.state==='up'||t.state==='rise')o.push(t.body,t.head);return o},
 friendHit(){if(A.state!=='fight'||this.def.spare&&this.def.spare(this)||this.L.crowd&&clock-(this.f.ff??-9)<.8)return;this.f.ff=clock;this.capHits++;if(this.capHits>(this.def.ffMax||1))this.over(false,this.def.friend);else pop('Check your fire!',true)},
 foeDown(){this.kills++},
 load(def){this.def=def;const w=def.w||(def.w=def.make());this.L=w.L;this.Z=w.Z;this.zones=Object.values(w.Z);this.light=w.light;this.cap=w.cap||null;this.people=w.people||[];
  this.keep={colliders,statics,bg:scene.background.clone(),fog:[scene.fog.color.clone(),scene.fog.near,scene.fog.far],hemi:[hemi.color.clone(),hemi.groundColor.clone(),hemi.intensity],sun:[sun.color.clone(),sun.intensity]};lightWorld(this.light);
  statics=this.L.statics;this.cols();this.L.root.visible=true;this.mix=null},
 unload(){if(!this.keep)return;SCN.stop();clearActors();SWIM.reset();TILT.reset();TILT.things=[];TILT.hang=[];CCTV.close(true);ALLY.clear();clearDarts();const k=this.keep;colliders=k.colliders;statics=k.statics;scene.background.copy(k.bg);scene.fog.color.copy(k.fog[0]);scene.fog.near=k.fog[1];scene.fog.far=k.fog[2];hemi.color.copy(k.hemi[0]);hemi.groundColor.copy(k.hemi[1]);hemi.intensity=k.hemi[2];sun.color.copy(k.sun[0]);sun.intensity=k.sun[1];vmLevel=.72;lightWorld(RANGE_LIGHT);
  this.keep=null;this.busy=false;this.guns=null;dress('field');ROOK.off();this.L.root.visible=false;if(this.cap)this.captain(null);for(const c of this.people)c.root.visible=false;for(const q of this.ropes)scene.remove(q.r);this.ropes=[];clearNades();nades=0;hudNade();this.lines=[];this.line=null;$('radio').style.display='none';$('ppl').textContent='';document.body.classList.remove('mission','over','nogun');this.noGun=false;for(const w of Object.values(WEP)){w.ammo=w.mag;w.reserve=w.res;w.sil=false;w.silT=0}},
 brief(def=FERRY){this.pick=def;const s=S[def.key]||{},B=def.brief;$('btitle').textContent=def.title;$('btext').textContent=B.text;$('bsteps').innerHTML=B.steps.map(t=>`<li>${t}</li>`).join('');$('bgo').textContent=B.go;for(const e of document.querySelectorAll('#bcard svg'))e.style.display=e.id==='map-'+def.key?'':'none';const cp=s.cp>0&&this.stagesOf()[s.cp]?.cp?s.cp:0;$('bcont').style.display=cp?'':'none';if(cp)$('bcont').textContent='Continue: '+this.stagesOf()[cp].name;this.showBest();$('menu').style.display='none';$('brief').style.display='grid';$('bgo').focus({preventScroll:true});$('brief').scrollTop=0},
 // each difficulty keeps its own best result; normal is stored on the record itself, as it was before there was a choice
 best(k,d){return(d==='normal'||S[k].medal==='seen'?S[k]:S[k][d])||{}},
 showBest(){const b=this.best(this.pick.key,S.diff);$('bmedal').innerHTML=b.medal==='seen'?'You have played this one to the end':b.medal?`Best on ${DIFF[S.diff].name}: <b>${b.medal}</b> in ${fmtT(b.time)}`:`Not completed on ${DIFF[S.diff].name} yet`},
 // a run counts at the easiest setting used in it
 diffChanged(){if(this.pick)this.showBest();if(A.on&&A.mode==='mission'&&A.state!=='won'&&DIFFS.indexOf(S.diff)<DIFFS.indexOf(this.diff))this.diff=S.diff},
 stagesOf(){return this.pick.stages},
 start(i,def=FERRY){this.pick=def;$('brief').style.display='none';if(A.on)arenaLeave();quitRange();this.load(def);A.on=true;A.mode='mission';document.body.classList.remove('course');document.body.classList.add('arena','mission');
  Object.assign(A,{shots:0,hits:0,heads:0,kills:0,t:0});this.deaths=0;this.kills=0;this.dmg=0;this.alarms=0;this.fromStart=i===0;this.diff=S.diff;this.fell=[];this.snap=null;this.heard.clear();this.goCp(i);IS_TOUCH?touchStart():lock()},
 // stand at a checkpoint with the level as it was when the player first reached it
 goCp(i){SCN.stop();clearActors();CCTV.close(true);SWIM.reset();TILT.reset();clearFoes();clearDarts();ALLY.clear();resetSneak();const s=this.def.stages[i],sn=this.snap,c=s.cp;this.busy=false;this.held0=null;this.shake=0;ROOK.off();FL.on=false;this.guns=this.def.guns?new Set(this.def.guns(i,sn).map(k=>WEP[k])):null;if(this.guns&&this.guns.size&&!this.guns.has(cur))cur=[...this.guns].pop();dress(this.def.outfit||'field');Object.assign(A,{state:'fight',hp:100,calm:9,told:0,hurtA:0,flinch:0,queue:0,camp:0,blind:0,anchor:null});
  P.pos.set(this.L.ox+c.pos[0],c.pos[1],c.pos[2]);P.vel.set(0,0,0);P.yaw=c.yaw;P.pitch=0;P.h=1.8;P.eye=0;
  for(const[k,w]of Object.entries(WEP)){w.ammo=w.mag;w.reserve=Math.max(sn?sn[k]:w.res,w.least);w.rl=0;w.recoil=0;w.silT=0;w.sil=!!w.SL&&(i<this.def.quiet||w.sil);w.cyc=0}
  for(const q of this.ropes)scene.remove(q.r);this.ropes=[];clearNades();nades=Math.max(sn?sn.nades:0,c.nades||0);hudNade();this.crumbs=[];if(this.L.glass)this.L.glass.reset();if(this.L.leaks)this.L.leaks.reset()
  for(const D of Object.values(this.L.doors)){D.open=(s.open||[]).includes(D.id);D.k=D.open?1:0;D.fly=null;D.g.rotation.set(0,0,0);if(D.open&&D.blast)restDoor(D)}this.cols();BREACH.b=null;
  for(const it of this.L.items)it.g.visible=it.stage>=Math.min(i,6);
  this.power=this.def.sneak&&sn&&sn.power!=null&&i===this.cp?sn.power:this.def.powerAt(i);this.capHits=0;if(this.cap)this.captain(null);this.turn=0;this.lines=[];this.line=null;this.lineT=0;$('radio').style.display='none';this.tipT=0;document.body.classList.remove('over');$('res').style.display='none';msg('');
  this.enter(i,true);hudAmmo();touchUI()},
 enter(i,retry){const s=this.def.stages[i];this.i=i;this.S=s;this.f={};this.timer=null;this.count=null;this.useAt=null;this.goal=s.goal?s.goal.slice():null;this.quiet=0;this.obj(s.obj);if(!retry)for(const e of foes)if(e.state!=='dead'&&e.state!=='patrol'&&!e.off&&e.see&&Math.abs(e.pos.y-P.pos.y)<2.5&&e.pos.distanceTo(P.pos)<16)e.st=i;
  if(s.cp){this.cp=i;if(!retry){this.snap={nades,power:this.power,guns:this.guns&&Object.keys(WEP).filter(k=>this.guns.has(WEP[k]))};for(const[k,w]of Object.entries(WEP))this.snap[k]=w.reserve;pop('Checkpoint')}const k=this.def.key;if(!(S[k].cp>=i)||!this.fromStart){S[k]={...S[k],cp:i};save()}}
  this.again=!!retry;s.enter(this,retry);this.again=false},
 retry(){if(A.state==='won'){this.deaths=0;this.alarms=0;this.dmg=0;this.fromStart=true;this.diff=S.diff;this.fell=[];this.snap=null;this.heard.clear();Object.assign(A,{shots:0,hits:0,heads:0,kills:0,t:0});this.goCp(0)}else this.goCp(this.cp)},
 endT:-9,
 over(win,why){if(SCN.on)SCN.stop();SCN.ft=0;SCN.fv=.7;CCTV.close(true);this.endT=clock;A.state=win?'won':'dead';document.body.classList.add('over');msg('');this.tipT=Math.min(this.tipT,.01);this.useAt=null;const e=$('res'),acc=A.shots?Math.round(A.hits/A.shots*100):0,go=t=>IS_TOUCH?'':'Press E '+t;
  if(!win){this.deaths++;const n=this.fell[this.cp]=(this.fell[this.cp]||0)+1;mouseDown=false;adsWant=false;cur.rl=0;sfx.buzz();e.innerHTML=`<h2>${why||'You went down'}</h2><p>${IS_TOUCH?`Checkpoint: ${this.def.stages[this.cp].name.toLowerCase()}.`:`Press E to go again from ${this.def.stages[this.cp].name.toLowerCase()}.`}${n>2&&S.diff!=='easy'?` Too tough? You can change the difficulty${IS_TOUCH?'':' in the pause menu'}.`:''}</p>`}
  else if(this.def.story){const k=this.def.key;S[k]={...S[k],cp:0,medal:'seen',time:+A.t.toFixed(1)};save();e.innerHTML=`<h2>${this.def.title}</h2><p>${this.def.end||''} ${go('to play it again.')}</p>`}
  else{const full=this.fromStart,medal=full&&!this.deaths&&(this.def.sneak||this.def.faults?!this.alarms:acc>=50)&&A.t<this.def.goldT?'gold':this.deaths<=2&&full&&!(this.def.faults&&this.alarms>2)?'silver':'bronze',rank={gold:3,silver:2,bronze:1},k=this.def.key,d=this.diff,o=this.best(k,d);
   S[k]={...S[k],cp:0};if(!o.medal||rank[medal]>rank[o.medal]||(medal===o.medal&&A.t<o.time)){const r={medal,time:+A.t.toFixed(1)};d==='normal'?Object.assign(S[k],r):S[k][d]=r}save();
   const col={gold:'#ffc23c',silver:'#cfd6ea',bronze:'#d08a56'}[medal];
   e.innerHTML=`<h2><svg width="34" height="40" viewBox="0 0 34 40" style="vertical-align:-10px;margin-right:10px"><path d="M8 0h7l5 14h-7zM19 0h7l-5 14h-7z" fill="#ff7a2a"/><circle cx="17" cy="26" r="13" fill="${col}"/><circle cx="17" cy="26" r="8.5" fill="none" stroke="#1d1a30" stroke-opacity=".45" stroke-width="2"/></svg>${this.def.title} complete: ${medal} · ${DIFF[d].name}</h2><div class="g"><div><b>${fmtT(A.t)}</b><span>time</span></div><div><b>${acc}%</b><span>accuracy</span></div><div><b>${this.def.sneak||this.def.faults?this.alarms:A.heads}</b><span>${this.def.sneak?'alarms':this.def.faults||'headshots'}</span></div><div><b>${this.deaths}</b><span>deaths</span></div></div><p>${full?this.def.par:'Start from the beginning to earn silver or gold.'} ${go('to play again.')}</p>`}
  resButtons();if(win&&!IS_TOUCH&&nextMission())e.insertAdjacentHTML('beforeend',`<p class="nx">Press N for the next mission: ${nextMission().title}</p>`);
  e.style.display='block';touchUI()},
 update(dt){const L=this.L;this.lx=P.pos.x-L.ox;this.ly=P.pos.y;this.lz=P.pos.z;
  this.ropes=this.ropes.filter(q=>(q.t-=dt)>0||(scene.remove(q.r),false));
  this.scenery(dt);if(this.people.length)updatePeople(dt);if(ALLY.list.length)ALLY.step(this,dt);
  for(const D of Object.values(L.doors)){if(D.fly){flyDoor(D,dt);continue}const t=D.open?1:0;if(D.k!==t){D.k+=Math.sign(t-D.k)*Math.min(Math.abs(t-D.k),dt*2.2)}const k=D.k*D.k*(3-2*D.k);D.g.position.set(D.home.x+D.slide[0]*k,D.home.y,D.home.z+D.slide[1]*k)}
  // radio, one line at a time
  if(!SCN.on||SCN.o.free&&!VOICE.cur&&!SCN.wait){if(this.line){this.lineT-=dt;if(this.lineT<=0&&!VOICE.rec()){this.heard.add(this.line[1]);this.line=null;$('radio').style.display='none'}}
  if(!this.line&&this.lines.length){
   // what was meant for a part you have already run through is not worth hearing any more
   if(this.lines.some(q=>q[2]===this.i))while(this.lines[0][2]<this.i&&A.t-this.lines[0][3]>6)this.lines.shift();const[w,t]=this.line=this.lines.shift();this.lineT=Math.max(2.8,1.2+t.length*.052);$('rface').src=FACES[w]||(FACES[w]=drawFace(w));$('rname').textContent=NAMES[w];$('rtext').textContent=t;$('radio').style.display='flex';sfx.radio();VOICE.say(w,t,{radio:true,fit:this.lineT-.35})}}
  if(this.tipT>0){this.tipT-=dt;if(!IS_TOUCH&&!this.useNow){$('use').style.display='block';$('uset').textContent=this.tipS}}
  if(IS_TOUCH)touchTip(this.tipT>0?this.tipS:'');
  if(A.state==='fight'){
   if(this.def.fall){this.def.fall(this);if(A.state!=='fight')return}
   for(const it of L.items)if(it.g.visible&&Math.abs(it.pos.y-P.pos.y)<1.2&&Math.hypot(it.pos.x-P.pos.x,it.pos.z-P.pos.z)<1){
     if(it.type==='flash'){if(nades>=NADE_MAX)continue;nades=Math.min(NADE_MAX,nades+2);sfx.magIn();pop('Flashbangs');hudNade()}
     else{if(Object.values(WEP).every(w=>w.reserve>=w.res))continue;for(const w of Object.values(WEP))w.reserve=Math.min(w.res,w.reserve+w.crate);sfx.magIn();pop('Ammo');hudAmmo()}it.g.visible=false}
   for(const e of foes)if(e.state==='dead'&&!e.loot&&Math.abs(e.pos.y-P.pos.y)<1&&Math.hypot(e.pos.x-P.pos.x,e.pos.z-P.pos.z)<1.3){e.loot=1;if(this.guns){for(const w of this.guns)w.reserve=Math.min(w.res,w.reserve+Math.ceil(w.mag*.6));sfx.magOut();pop('Picked up rounds');hudAmmo()}else if(WEP.rifle.reserve<90||WEP.sniper.reserve<WEP.sniper.res||WEP.shotgun.reserve<WEP.shotgun.res){for(const[k,n]of[['rifle',18],['sniper',3],['shotgun',3]])WEP[k].reserve=Math.min(WEP[k].res,WEP[k].reserve+n);sfx.magOut();pop('Picked up rounds');hudAmmo()}}
   if(this.S.tick(this,dt))this.enter(this.i+1,false)}
  this.hud(dt)},
 hud(dt){
  if(SCN.hold){this.busy=true;this.tap=false;this.held=0;this.useNow=false;$('use').style.display=$('way').style.display='none';document.body.classList.remove('canuse');if(!this.noGun)document.body.classList.toggle('nogun',this.noGun=true);return}
  $('objc').textContent=this.timer!=null?this.def.clock?fmtT(Math.ceil(this.timer)):Math.ceil(this.timer):this.count?`${this.count} left`:'';
  if(CCTV.on){this.busy=true;CCTV.hud(this,dt);return}
  // use prompt: near it and looking its way
  const reach=q=>{const dx=q.x-P.pos.x,dz=q.z-P.pos.z,d=Math.hypot(dx,dz);return d<2.1&&Math.abs(P.pos.y-q.y)<1.2&&(d<.9||(-Math.sin(P.yaw)*dx-Math.cos(P.yaw)*dz)/d>.35)};
  const facing=q=>{const dx=q.x-P.pos.x,dz=q.z-P.pos.z;return(-Math.sin(P.yaw)*dx-Math.cos(P.yaw)*dz)/(Math.hypot(dx,dz)||1)}; // things side by side on a table: the one you look at
  let u=this.useAt,near=A.state==='fight'&&!!u&&reach(u);if(A.state==='fight'){const q=(near?takedowns():[...takedowns(),...ALLY.uses(),...this.extra,...(this.people.length?peopleUses():[])]).filter(reach).sort((a,b)=>(b.first||0)-(a.first||0)||(a.aim&&b.aim?facing(b)-facing(a):0)||Math.hypot(a.x-P.pos.x,a.z-P.pos.z)-Math.hypot(b.x-P.pos.x,b.z-P.pos.z))[0];if(q){u=q;near=true}}
  if(!near&&A.state==='fight'&&this.def.calls){const q=this.def.calls(this);if(q){u=q;near=true}}
  if(near&&(u.id!==this.useId||u.keep&&u!==this.useU)){this.useId=u.id;this.useU=u;this.held=u.keep?u.k||0:0}
  this.busy=!!(near&&u.keep&&K.KeyE&&P.ground)||handsFree();if(this.noGun!==handsFree())document.body.classList.toggle('nogun',this.noGun=handsFree());
  if(IS_TOUCH&&near!==this.useNow){if(near)buzz(12);else touchUse(null)}this.useNow=near;document.body.classList.toggle('canuse',near);
  if(near){$('use').style.display='block';$('uset').innerHTML=`<kbd>E</kbd> ${u.hold?'Hold: ':''}${u.label}`;if(K.KeyE||this.tap){this.held+=dt;if(u.keep){u.k=this.held;const n=Math.floor(this.held/u.hold*3);if(n>u.snips&&n<3){u.snips=n;sfx.snip()}}if(this.held>=u.hold){if(u===this.useAt)this.useAt=null;this.extra=this.extra.filter(q=>q!==u);this.held=0;this.busy=false;K.KeyE=false;u.fn()}}else if(!u.keep)this.held=0;$('useb').style.width=(u.hold?Math.min(1,this.held/u.hold)*100:0)+'%';if(IS_TOUCH)touchUse(u,u.hold?Math.min(1,this.held/u.hold):0)}
  else{this.held=0;this.useU=null;$('useb').style.width='0';if(!(this.tipT>0))$('use').style.display='none'}
  this.tap=false; // a press that was over before this frame came round still counts
  // waypoint
  const w=$('way'),last=!this.goal&&A.state==='fight'&&this.straggler(dt);if(!this.goal&&!last||A.state!=='fight'){w.style.display='none';return}
  w.classList.toggle('foe',!!last);const g=last?new V3(last.pos.x,last.pos.y+1.9,last.pos.z):new V3(this.L.ox+this.goal[0],this.goal[1],this.goal[2]),d=g.distanceTo(cam.position),v=g.applyMatrix4(cam.matrixWorldInverse),back=v.z>-.1;v.applyMatrix4(cam.projectionMatrix);let x=v.x,y=v.y;if(back){x=-x;y=-.7;const m=Math.max(Math.abs(x),.01);x=x/m*.92}
  x=Math.max(-.92,Math.min(.92,x));y=Math.max(-.62,Math.min(.66,y));w.style.display='block';w.style.transform=`translate(${(x+1)/2*innerWidth}px,${(1-y)/2*innerHeight}px)`;w.style.opacity=Math.max(.25,Math.min(1,(d-2)/4))*(ads>.5?.35:1);$('wayd').textContent=Math.round(d)+' m'},
 // a stage that wants everybody down, and nobody seen or heard for a while: the nearest one left gets the marker
 quiet:0,
 straggler(dt){if(!this.count&&!this.S.hunt||this.timer!=null){this.quiet=0;return null}let b=null,bd=1e9;for(const e of foes){if(!this.mine(e))continue;if(e.see||e.burst>0||e.state==='rope'||e.state==='cross'){this.quiet=0;return null}const d=e.pos.distanceTo(P.pos);if(d<bd){bd=d;b=e}}
  if(mouseDown)this.quiet=Math.min(this.quiet,4);this.quiet+=dt;return this.quiet>(S.diff==='easy'?7:S.diff==='hard'?18:11)?b:null},
 scenery(dt){const k=SWIM.look()||this.def.look(this),t=LOOKS[k],c=(h)=>new THREE.Color(h),f=this.mix?k!==this.mix&&(k==='under'||this.mix==='under')?1:Math.min(1,dt*(k==='dark'||k==='blackout'||k==='wdark'?9:4)):1;this.mix=k;
  scene.background.lerp(c(t[0]),f);scene.fog.color.lerp(c(t[0]),f);scene.fog.near+=((t[8]??16)-scene.fog.near)*f;scene.fog.far+=(t[1]-scene.fog.far)*f;hemi.color.lerp(c(t[2]),f);hemi.groundColor.lerp(c(t[3]),f);hemi.intensity+=(t[4]-hemi.intensity)*f;sun.color.lerp(c(t[5]),f);sun.intensity+=(t[6]-sun.intensity)*f;vmLevel=t[7]+FL.k*.14;
  const on=this.power?1:0;if(this.L.lampM)this.L.lampM.color.setRGB(.03+.97*on,.03+.82*on,.06+.56*on);const bl=!this.power&&(clock%1.4)<.8;if(this.L.redM)this.L.redM.color.setRGB(bl?1:.06,bl?.06:.01,bl?.04:.01);LT.ltK.value+=(on-LT.ltK.value)*Math.min(1,dt*14);LT.ltEm.value.setRGB(1,.16,.1).multiplyScalar((this.power?0:bl?1.15:.12)*(this.def.red||1));
  const D=this.def;D.scenery&&D.scenery(this,dt,D.w)},
 // the ship rolls (rockR, about its length) and pitches (rockP); the head goes with it, turned only about the line of sight so aim is never moved
 rockR:0,rockP:0,
 rock(){const q=clock,k=CALM||!this.def.rock?0:1;this.rockR=k*(Math.sin(q*.62)*.021+Math.sin(q*.29+1.3)*.012);this.rockP=k*(Math.sin(q*.47+.6)*.009+Math.sin(q*.21)*.005);
  cam.rotation.z-=.75*(this.rockR*Math.cos(P.yaw)+this.rockP*Math.sin(P.yaw));cam.position.y+=k*Math.sin(q*.47)*.022;if(CCTV.on)CCTV.aim(.016);
  if(this.def.sway&&!CALM){const v=this.def.w.land.v/27;cam.rotation.z+=(Math.sin(q*2.3)*.0042+Math.sin(q*5.7+1)*.0018)*v;cam.position.y+=Math.sin(q*8.6)*.0045*v}
  if(this.shake>0){const s=this.shake;cam.rotation.x+=Math.sin(q*61)*s;cam.rotation.z+=Math.sin(q*47+1)*s*.7;this.shake=s<.002?0:s*Math.pow(.02,Math.min(.05,this.shT?q-this.shT:.016))}this.shT=q;
  if(k&&q>(this.creakT||0)){this.creakT=q+rnd(7,15);if(locked)sfx.creak()}},
 // rain and engine beds; silent when paused or away
 ambience(){if(!AC)return;const on=A.on&&A.mode==='mission'&&locked;if(!this.amb){if(!on)return;const mk=(type,f,q)=>{const s=AC.createBufferSource();s.buffer=noiseB;s.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=AC.createGain();g.gain.value=0;s.connect(fl).connect(g).connect(master);s.start();return g};this.amb={rain:mk('highpass',2400,.4),low:mk('lowpass',420,.7),eng:mk('lowpass',95,3)}}
  const k=on?SWIM.look()||this.def.look(this):null,v=on?{out:[.05,.1,.25],car:[.012,.05,.7],lounge:[.01,.03,.35],dark:[.012,.04,.2],bridge:[.018,.05,.25],garden:[.004,.09,0],hall:[0,.025,.05],atrium:[0,.045,.05],blackout:[.004,.08,0],shore:[.022,.1,.02],yard:[.008,.09,.08],ware:[0,.03,.16],wdark:[0,.05,.02],train:[0,.016,.05],qdark:[0,.022,.03],dawn:[0,.085,.05],shed:[0,.035,.12],cabin:[0,.03,.06],hush:[0,.02,.02],plat:[0,.03,.03],tube:[0,.045,.03],pump:[0,.04,.2],ctrl:[0,.02,.08],dusk:[.006,.13,.02],pent:[0,.02,.06],roofs:[.01,.16,.05],storm:[.085,.2,.12],gates:[.022,.07,.26],tower:[.03,.07,.12],rails:[.03,.3,.42],mail:[.004,.11,.34],salon:[.002,.07,.26],snow:[.014,.2,.07],gust:[.075,.52,.16],lodge:[.002,.12,.1],clear:[.004,.1,.03],market:[.006,.12,.05],house:[0,.05,.05],fish:[.004,.05,.12],canal:[.008,.12,.05],court:[.008,.11,.05],lobby:[0,.03,.05],casino:[0,.045,.07],private:[0,.018,.06],count:[0,.015,.1],hqout:[.006,.1,.05],foyer:[0,.03,.06],ops:[0,.015,.13],desks:[0,.02,.07],files:[0,.02,.12],lanes:[0,.03,.08],rdark:[0,.035,.03],cctv:[.004,.01,.12],nv:[.006,.01,.12],pier:[.014,.14,.02],arcade:[0,.05,.09],mirrors:[0,.02,.07],ghost:[0,.03,.1],fair:[.012,.12,.05],wreck:[.03,.2,.04],swell:[.01,.2,.03],under:[0,.05,.16],dock:[0,.06,.12],crewd:[0,.025,.16],engine:[0,.05,.34],ballr:[0,.03,.12],helm:[.004,.06,.16],flares:[0,.05,.08],sink:[.03,.2,.06],founder:[.02,.22,0],homesea:[.006,.15,.3],harbor:[.006,.11,.03],morn:[.01,.13,.02],blaze:[.01,.2,.1],ashes:[.02,.14,.09]}[k]:[0,0,0];['rain','low','eng'].forEach((n,i)=>this.amb[n].gain.setTargetAtTime(v[i],AC.currentTime,.25))}
};
// every mission in playing order, and its button in the menu
const MISSIONS=()=>[QUAL,FERRY,GLASSH,TIDE,SWITCH,DEEP,WIND,FLOOD,TRAIN,WHITEOUT,MARKET,CASINO,INSIDE,PIER,LINER,HOME];
for(const d of MISSIONS()){d.btn='m-'+d.key;$(d.btn).addEventListener('click',()=>MS.brief(d))}
const fmtT=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
$('bgo').addEventListener('click',()=>MS.start(0,MS.pick));$('bcont').addEventListener('click',()=>MS.start(S[MS.pick.key].cp,MS.pick));$('bback').addEventListener('click',()=>{$('brief').style.display='none';$('menu').style.display='grid'});
