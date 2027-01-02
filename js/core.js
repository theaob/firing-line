// Firing Line: settings, renderer, textures, level helpers and the shooting range room.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
if(!window.THREE){document.querySelector('.lede').textContent='The 3D engine could not load. Check your connection and reload the page.'}

const $=i=>document.getElementById(i), DEG=Math.PI/180, V3=THREE.Vector3, W=window;

/* ---------- settings ---------- */
let saved={};try{saved=JSON.parse(localStorage.getItem('firingline')||'{}')}catch(e){}
// difficulty: normal is the game as tuned. dmg: what a hit costs you, acc: how often they hit, aim: how long they aim first,
// see: how fast they (and cameras) notice you, wait and rate: seconds out of fire before health comes back, and how fast
const DIFF={easy:{name:'Easy',dmg:.6,acc:.8,aim:1.35,see:.75,wait:3,rate:45,text:'Enemies aim slower, hit less often and hurt less, and you recover sooner.'},
  normal:{name:'Normal',dmg:1,acc:1,aim:1,see:1,wait:4,rate:34,text:'The standard game.'},
  hard:{name:'Hard',dmg:1.35,acc:1.15,aim:.8,see:1.3,wait:5,rate:28,text:'Enemies notice you sooner, aim faster and hit harder. Stay behind cover.'}},DIFFS=Object.keys(DIFF);
const MKEYS=['qual','ferry','glass','tide','rail','deep','wind','flood','train','snow','market','casino','inside','pier','liner','home']; // what each mission saves under
const S={diff:DIFF[saved.diff]?saved.diff:'normal',sens:+saved.sens||2,best:+saved.best||0,adsToggle:!!saved.adsToggle,full:saved.full!==false,voice:saved.voice!==false,bestCourse:+saved.bestCourse||0,...Object.fromEntries(MKEYS.map(k=>[k,saved[k]&&typeof saved[k]==='object'?saved[k]:{}])),touch:saved.touch&&typeof saved.touch==='object'?saved.touch:null,story:saved.story&&typeof saved.story==='object'?saved.story:{},gfx:saved.gfx&&typeof saved.gfx==='object'?saved.gfx:{}};
function save(){try{localStorage.setItem('firingline',JSON.stringify(S))}catch(e){}}
W.claude?.hot?.snapshot(()=>({diff:S.diff,sens:S.sens,best:S.best,adsToggle:S.adsToggle,full:S.full,voice:S.voice,bestCourse:S.bestCourse,...Object.fromEntries(MKEYS.map(k=>[k,S[k]])),touch:S.touch,gfx:S.gfx,story:S.story}));
let DF=DIFF[S.diff];
for(const id of['dif1','dif2']){$(id).innerHTML=`<legend>Difficulty</legend><div class="seg">${DIFFS.map(k=>`<label><input type="radio" name="${id}" value="${k}"><span>${DIFF[k].name}</span></label>`).join('')}</div><p></p>`;$(id).addEventListener('change',e=>setDiff(e.target.value))}
function showDiff(){for(const id of['dif1','dif2']){for(const r of $(id).querySelectorAll('input'))r.checked=r.value===S.diff;$(id).querySelector('p').textContent=DF.text+(A.on&&A.mode==='mission'?' It changes at once; the result counts at the easiest setting you used.':'')}STORY.menu()}
// takes effect at once, also in the middle of a mission
function setDiff(k){if(!DIFF[k])return;S.diff=k;DF=DIFF[k];MS.diffChanged();showDiff();save()}
const sensEl=$('sens');
function showSens(){showDiff();sensEl.value=S.sens;$('adst').checked=S.adsToggle;$('fsc').checked=S.full;$('vcb').checked=S.voice;$('sensv').textContent=S.sens.toFixed(2);$('bestv').textContent=S.best;$('bestc').textContent=S.bestCourse?S.bestCourse.toFixed(2)+' s':'–'}
$('adst').addEventListener('change',e=>{S.adsToggle=e.target.checked;adsWant=false;save()});
$('fsc').addEventListener('change',e=>{S.full=e.target.checked;save()});
$('vcb').addEventListener('change',e=>{S.voice=e.target.checked;VOICE.hush();save()});
sensEl.addEventListener('input',()=>{S.sens=+sensEl.value;$('sensv').textContent=S.sens.toFixed(2);save()});

/* ---------- renderer ---------- */
const canvas=$('c');
const IS_TOUCH=matchMedia('(pointer:coarse)').matches||('ontouchstart'in window&&!matchMedia('(pointer:fine)').matches);
// what draws the picture, as far as the browser tells; empty when it does not
const GPU=(()=>{try{const g=document.createElement('canvas').getContext('webgl'),e=g.getExtension('WEBGL_debug_renderer_info'),s=String(g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER)).toLowerCase(),x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext();return s}catch(e){return''}})();
const softG=g=>/swiftshader|llvmpipe|softpipe|basic render|software/.test(g),NO_GPU=softG(GPU); // no graphics chip in use: hardware acceleration is off or missing
// the level a device starts on. Anything not known to be quick starts low: a smooth plain picture beats a pretty slideshow
const gfxGuess=(g=GPU)=>softG(g)?'min':(navigator.hardwareConcurrency||4)<=2||(navigator.deviceMemory||8)<=2?'low':IS_TOUCH?(/apple|adreno[^\d]*[78]\d\d|immortalis|mali-g(7[1-9]|[67]1\d)|xclipse/.test(g)?'mid':'low'):/\brtx\b|radeon(\(tm\))? rx|arc\(tm\)|\barc a\d|apple m\d/.test(g)?'high':/gtx 1[06]\d\d|apple/.test(g)?'mid':'low';
const gfxLevel=()=>S.gfx.q||S.gfx.lv||(S.gfx.lv=gfxGuess());
// smoothed edges come with the canvas on Low; the higher levels smooth their own picture and the lowest goes without
const renderer=new THREE.WebGLRenderer({canvas,antialias:['low','own'].includes(gfxLevel()),powerPreference:'high-performance'});
const gfxRes=()=>{const q=gfxLevel(),t=IS_TOUCH?1.5:q==='high'||q==='own'?2:1.5;return Math.min(devicePixelRatio,q==='min'?1:t)*(S.gfx.rs||1)};
renderer.setPixelRatio(gfxRes());
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.NoToneMapping;
renderer.autoClear=false;
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x1c2348);
scene.fog=new THREE.Fog(0x1c2348,18,80);
const cam=new THREE.PerspectiveCamera(74,1,0.05,200);cam.rotation.order='YXZ';
const vmScene=new THREE.Scene();
const vmCam=new THREE.PerspectiveCamera(66,1,0.01,10);
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);cam.aspect=vmCam.aspect=w/h;cam.updateProjectionMatrix();vmCam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

/* ---------- textures ---------- */
function ctex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=renderer.capabilities.getMaxAnisotropy();if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t}
function speckle(g,w,h,base,n,a){g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){const l=Math.random()<.5;g.fillStyle=l?`rgba(255,255,255,${Math.random()*a})`:`rgba(0,0,0,${Math.random()*a*1.4})`;const s=1+Math.random()*3;g.fillRect(Math.random()*w,Math.random()*h,s,s)}}
// irregular filled polygon, the building block for the hand-drawn impact sprites
function blob(g,x,y,r,jag,n,c){g.fillStyle=c;g.beginPath();for(let i=0;i<n;i++){const a=i/n*Math.PI*2,q=r*(1-jag/2+Math.random()*jag);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill()}
const BODY_PTS=[[-.19,.6],[.19,.6],[.225,.6,.225,.64],[.21,.88],[.28,1.1],[.28,1.2],[.28,1.31,.17,1.34],[.07,1.385],[-.07,1.385],[-.17,1.34],[-.28,1.31,-.28,1.2],[-.28,1.1],[-.21,.88],[-.225,.64],[-.225,.6,-.19,.6]];
const T={
 concrete:ctex(256,256,(g,w,h)=>{speckle(g,w,h,'#9aa4c2',500,.04);g.strokeStyle='rgba(40,40,80,.25)';g.lineWidth=2;g.strokeRect(0,0,w,h)},1),
 block:ctex(256,256,(g,w,h)=>{speckle(g,w,h,'#f4ead6',300,.03);g.fillStyle='rgba(150,120,120,.55)';for(let r=0;r<4;r++){g.fillRect(0,r*64,w,3);const o=r%2?64:0;for(let x=o;x<w+128;x+=128)g.fillRect(x,r*64,3,64)}},1),
 mat:ctex(128,128,(g,w,h)=>{speckle(g,w,h,'#5b6488',200,.04);g.fillStyle='rgba(30,30,70,.3)';for(let i=0;i<w;i+=16)g.fillRect(i,0,2,h)},1),
 wood:ctex(512,256,(g,w,h)=>{const c=['#d99a5b','#cf8f52','#e0a565'];for(let r=0;r<4;r++){let x=-[90,350,210,460][r],i=r;while(x<w){const l=512;g.fillStyle=c[i++%3];g.fillRect(x,r*64,l,64);g.strokeStyle='rgba(110,60,30,.35)';g.lineWidth=2;for(let k=0;k<3;k++){const y=r*64+14+k*17;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*.3,y+9,x+l*.65,y-8,x+l,y);g.stroke()}g.fillStyle='rgba(80,40,25,.6)';g.fillRect(x,r*64,3,64);x+=l}g.fillStyle='rgba(80,40,25,.6)';g.fillRect(0,r*64,w,3)}},1),
 crate:ctex(256,256,(g,w,h)=>{for(let i=0;i<5;i++){g.fillStyle=['#86b46a','#7aa95f','#8dbb70','#76a35c','#83b066'][i];g.fillRect(0,i*h/5,w,h/5+1);g.fillStyle='rgba(38,60,50,.55)';g.fillRect(0,i*h/5,w,3);g.strokeStyle='rgba(50,85,60,.35)';g.lineWidth=2;for(let k=0;k<2;k++){const y=(i+.3+k*.35)*h/5;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+7,w*.6,y-7,w,y);g.stroke()}}
  g.fillStyle='#4f7d58';for(const x of[0,w-34])g.fillRect(x,0,34,h);for(const y of[0,h-30])g.fillRect(0,y,w,30);g.strokeStyle='rgba(28,40,50,.6)';g.lineWidth=3;g.strokeRect(34,30,w-68,h-60);g.strokeRect(1,1,w-2,h-2);
  g.fillStyle='#e9efdc';for(const x of[17,w-17])for(const y of[15,h/2,h-15]){g.beginPath();g.arc(x,y,4.5,0,7);g.fill()}g.font='700 44px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillStyle='rgba(240,245,225,.8)';g.fillText('FL-17',w/2,h/2+15)},1),
 slab:ctex(256,256,(g,w,h)=>{g.fillStyle='#7fb069';g.fillRect(0,0,w,h);g.fillStyle='#8dbd75';for(let i=0;i<w;i+=64)g.fillRect(i+4,0,30,h);g.fillStyle='#5a8a5c';g.fillRect(0,0,w,26);g.fillRect(0,h-22,w,22);g.fillStyle='#ff7a2a';g.fillRect(0,26,w,12);g.fillStyle='rgba(40,60,55,.6)';for(let i=0;i<w;i+=64)g.fillRect(i,38,3,h-60);g.fillStyle='#e9efdc';for(let i=32;i<w;i+=64){g.beginPath();g.arc(i,13,4,0,7);g.fill()}},1),
 foam:ctex(128,128,(g,w,h)=>{g.fillStyle='#6f7cb0';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle='#8391c6';g.fillRect(i*16+2,8,7,h-16);g.fillStyle='#5a669a';g.fillRect(i*16+11,8,4,h-16)}},1),
 lam:ctex(128,128,(g,w,h)=>{g.fillStyle='#323a66';g.fillRect(0,0,w,h);for(let i=0;i<4;i++){g.fillStyle='#434d80';g.fillRect(0,i*32+3,w,13);g.fillStyle='#232a50';g.fillRect(0,i*32+27,w,5)}g.fillStyle='rgba(20,22,50,.5)';g.fillRect(0,0,3,h)},1),
 haz:ctex(128,32,(g,w,h)=>{g.fillStyle='#ffc23c';g.fillRect(0,0,w,h);g.fillStyle='#1d1a30';for(let i=-1;i<5;i++){g.beginPath();g.moveTo(i*32+16,0);g.lineTo(i*32+32,0);g.lineTo(i*32+16,h);g.lineTo(i*32,h);g.fill()}},1),
 gong:ctex(128,128,(g)=>{for(const[r,c]of[[64,'#f4f1ea'],[58,'#dfe3ee'],[44,'#f4f1ea'],[24,'#ff7a2a'],[9,'#f4f1ea']]){g.fillStyle=c;g.beginPath();g.arc(64,64,r,0,7);g.fill()}}),
 // impact decals: one per surface
 hConcrete:ctex(128,128,(g)=>{g.translate(64,64);g.strokeStyle='rgba(60,50,80,.75)';g.lineCap='round';for(let i=0;i<7;i++){let a=i*.9+Math.random()*.5,x=Math.cos(a)*20,y=Math.sin(a)*20;g.lineWidth=3.5;g.beginPath();g.moveTo(x,y);for(let k=0;k<2;k++){a+=(Math.random()-.5)*.8;x+=Math.cos(a)*15;y+=Math.sin(a)*15;g.lineTo(x,y);}g.stroke()}
  blob(g,0,0,34,.3,13,'#fff8ea');blob(g,3,3,25,.28,11,'#b9a9ac');blob(g,-1,-1,14,.2,9,'#2a2338')}),
 hWood:ctex(128,128,(g)=>{g.translate(64,64);for(let i=0;i<13;i++){const y=(Math.random()-.5)*36,l=24+Math.random()*32,x=(Math.random()-.5)*12;g.fillStyle=i%3?'#ffd9a0':'#6d3c22';g.beginPath();g.moveTo(x-l,y);g.lineTo(x,y-5);g.lineTo(x+l,y+1);g.lineTo(x,y+5);g.fill()}blob(g,0,0,17,.22,10,'#7a4426');blob(g,0,0,12,.18,9,'#24152a')}),
 hPaper:ctex(64,64,(g)=>{g.translate(32,32);for(let i=0;i<7;i++){const a=i*.9+Math.random()*.4;g.fillStyle='#fff9ec';g.beginPath();g.moveTo(Math.cos(a-.3)*13,Math.sin(a-.3)*13);g.lineTo(Math.cos(a)*(22+Math.random()*8),Math.sin(a)*(22+Math.random()*8));g.lineTo(Math.cos(a+.3)*13,Math.sin(a+.3)*13);g.fill()}blob(g,0,0,17,.1,14,'#fff9ec');blob(g,0,0,12,.1,12,'#171226')}),
 hSteel:ctex(128,128,(g)=>{g.translate(64,64);for(let i=0;i<18;i++){const a=i*.35+Math.random()*.2,l=30+Math.random()*30;g.fillStyle='rgba(70,76,104,.85)';g.beginPath();g.moveTo(Math.cos(a-.09)*16,Math.sin(a-.09)*16);g.lineTo(Math.cos(a)*l,Math.sin(a)*l);g.lineTo(Math.cos(a+.09)*16,Math.sin(a+.09)*16);g.fill()}blob(g,0,0,22,.14,14,'#5a6180');blob(g,-2,-2,14,.12,12,'#dfe6f5')}),
 // particle sprites, drawn white so each burst can tint them
 puff:ctex(128,128,(g)=>{const c=[[64,72,34],[40,68,22],[88,70,23],[54,46,24],[78,48,21]];g.fillStyle='rgba(180,180,200,.95)';for(const[x,y,r]of c){g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.fillStyle='#fff';for(const[x,y,r]of c){g.beginPath();g.arc(x-3,y-7,r*.84,0,7);g.fill()}}),
 chip:ctex(32,32,(g)=>{g.fillStyle='#fff';g.beginPath();g.moveTo(5,18);g.lineTo(14,4);g.lineTo(28,11);g.lineTo(23,27);g.closePath();g.fill();g.fillStyle='rgba(30,25,60,.4)';g.beginPath();g.moveTo(5,18);g.lineTo(23,27);g.lineTo(28,11);g.lineTo(18,20);g.fill()}),
 sliver:ctex(64,64,(g)=>{g.fillStyle='#fff';g.beginPath();g.moveTo(2,32);g.lineTo(26,27);g.lineTo(62,31);g.lineTo(28,37);g.fill()}),
 star:ctex(128,128,(g)=>{g.translate(64,64);const st=(n,R,r,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n,q=i%2?r:(i%4?R*.62:R);g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.fill()};st(8,62,15,'#ffb23e');st(8,44,12,'#fff3c4')}),
 // muzzle flash: three front frames and three side jets, picked at random per shot
 flash:[0,1,2].map(k=>ctex(256,256,(g)=>{g.translate(128,128);const n=[5,6,7][k],ph=k*.5,rad=[...Array(n)].map((_,i)=>.72+.28*Math.abs(Math.sin(i*2.4+k)));
  const petal=(R,w,c)=>{g.fillStyle=c;for(let i=0;i<n;i++){const a=ph+i*Math.PI*2/n,l=R*rad[i];g.beginPath();g.moveTo(Math.cos(a-w)*R*.2,Math.sin(a-w)*R*.2);g.quadraticCurveTo(Math.cos(a-w*.7)*l*.6,Math.sin(a-w*.7)*l*.6,Math.cos(a)*l,Math.sin(a)*l);g.quadraticCurveTo(Math.cos(a+w*.7)*l*.6,Math.sin(a+w*.7)*l*.6,Math.cos(a+w)*R*.2,Math.sin(a+w)*R*.2);g.fill()}g.beginPath();g.arc(0,0,R*.3,0,7);g.fill()};
  petal(124,.5,'#e8461e');petal(108,.44,'#ff9426');petal(84,.38,'#ffd95a');petal(54,.4,'#fffbe6')})),
 jet:[0,1,2].map(k=>ctex(256,128,(g)=>{const j=(L,h,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(8,64);g.quadraticCurveTo(L*.2,64-h,L*.52,64-h*.55);g.lineTo(L*(.62+.06*k),64-h*.75);g.lineTo(L*.76,64-h*.24);g.lineTo(L,64);g.lineTo(L*.72,64+h*.28);g.lineTo(L*(.6-.05*k),64+h*.7);g.lineTo(L*.48,64+h*.5);g.quadraticCurveTo(L*.2,64+h,8,64);g.fill()};j(250,56,'#e8461e');j(222,46,'#ff9426');j(176,34,'#ffd95a');j(120,20,'#fffbe6')})),
 // silhouette target print; canvases cover x -.3...3, y .58..1.42 (body) and x -.15...15, y 1.36..1.74 (head)
 body:ctex(420,588,(g,w,h)=>{const X=x=>(x+.3)*700,Y=y=>(1.42-y)*700;g.fillStyle='#fbf3df';g.fillRect(0,0,w,h);
  const trace=pts=>{g.beginPath();g.moveTo(X(pts[0][0]),Y(pts[0][1]));for(const q of pts.slice(1))q.length===4?g.quadraticCurveTo(X(q[0]),Y(q[1]),X(q[2]),Y(q[3])):g.lineTo(X(q[0]),Y(q[1]));g.closePath()};
  trace(BODY_PTS);g.fillStyle='#2d3a66';g.fill();g.save();g.clip();g.fillStyle='#3d4d80';g.beginPath();g.moveTo(0,0);g.lineTo(w*.62,0);g.lineTo(w*.3,h);g.lineTo(0,h);g.fill();g.restore();trace(BODY_PTS);g.strokeStyle='#fbf3df';g.lineWidth=30;g.stroke();
  const cx=X(0),cy=Y(1.1);for(const[r,lw]of[[128,4],[88,4]]){g.strokeStyle='#fbf3df';g.lineWidth=lw;g.beginPath();g.ellipse(cx,cy,r*.92,r,0,0,7);g.stroke()}
  g.fillStyle='#fbf3df';g.beginPath();g.ellipse(cx,cy,50,54,0,0,7);g.fill();g.fillStyle='#f04a2c';g.beginPath();g.ellipse(cx,cy,42,46,0,0,7);g.fill();g.fillStyle='#fbf3df';g.fillRect(cx-2,cy-14,4,28);g.fillRect(cx-14,cy-2,28,4);
  g.font='700 26px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillText('9',cx,cy-64);g.fillText('8',cx,cy-101);g.font='700 22px "Barlow Condensed",sans-serif';g.fillText('FL-01',cx,Y(.67))}),
 head:ctex(210,266,(g,w,h)=>{const X=x=>(x+.15)*700,Y=y=>(1.74-y)*700;g.fillStyle='#fbf3df';g.fillRect(0,0,w,h);const cx=X(0),cy=Y(1.55);g.fillStyle='#2d3a66';g.beginPath();g.ellipse(cx,cy,70,94,0,0,7);g.fill();g.fillRect(X(-.045),Y(1.44),63,80);g.fillStyle='#3d4d80';g.beginPath();g.ellipse(cx,cy,70,94,0,1.9,4.6);g.fill();
  g.fillStyle='#fbf3df';g.beginPath();g.ellipse(cx,cy,37,40,0,0,7);g.fill();g.fillStyle='#f04a2c';g.beginPath();g.ellipse(cx,cy,30,33,0,0,7);g.fill();g.fillStyle='#fbf3df';g.beginPath();g.arc(cx,cy,5,0,7);g.fill()}),
 start:ctex(512,192,(g,w,h)=>{g.fillStyle='#1f7a3c';g.fillRect(0,0,w,h);g.strokeStyle='#e9f5e9';g.lineWidth=8;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#fff';g.textAlign='center';g.font='700 70px "Barlow Condensed",sans-serif';g.fillText('SHOOT TO START',w/2,102,w-64);g.font='600 38px "Barlow Condensed",sans-serif';g.fillText('60 second round',w/2,152)})
};
function tmat(tex,rx,ry,opt={}){const t=tex.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return new THREE.MeshStandardMaterial(Object.assign({map:t,roughness:.92,metalness:0},opt))}
function label(text,w,h,fg,bg,size){return ctex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font=`700 ${size}px "Barlow Condensed",sans-serif`;g.fillText(text,w/2,h/2+2)})}

/* ---------- level ---------- */
// the world being built or played: box() and sign() add to these, levels swap them
let colliders=[],statics=[],buildRoot=scene;
function box(x1,y1,z1,x2,y2,z2,mat,o={}){
  const sx=x2-x1,sy=y2-y1,sz=z2-z1;
  if(o.collide!==false)colliders.push({min:new V3(x1,y1,z1),max:new V3(x2,y2,z2)});
  if(!mat)return null;
  const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat);m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);buildRoot.add(m);
  if(o.hit!==false)statics.push(m);
  m.userData.kind=o.kind||'concrete';return m}
const XW=10, ZB=-52, ZF=8, HC=4.6;
box(-XW,-.2,-2,XW,0,ZF,tmat(T.mat,10,5),{kind:'mat'});
box(-XW,-.2,ZB,XW,0,-2,tmat(T.concrete,10,25));
box(-XW-.5,0,ZB,-XW,HC,ZF,tmat(T.block,30,2.3));
box(XW,0,ZB,XW+.5,HC,ZF,tmat(T.block,30,2.3));
const ZC=60,DX0=6.6,DX1=9.4,DH=2.7;
box(-XW,0,ZF,DX0,HC,ZF+.5,tmat(T.block,8.3,2.3));
box(DX1,0,ZF,XW,HC,ZF+.5,tmat(T.block,.3,2.3));
box(DX0,DH,ZF,DX1,HC,ZF+.5,tmat(T.block,1.4,.95));
box(-XW,HC,ZB,XW,HC+.3,ZF,new THREE.MeshStandardMaterial({color:0x5d6a9c}));
box(-XW,0,ZB-1,XW,HC,ZB,new THREE.MeshStandardMaterial({color:0x3f4778}),{kind:'berm'});
// angled rubber berm
{const m=new THREE.Mesh(new THREE.BoxGeometry(2*XW,4,1.2),tmat(T.lam,14,2.5));m.position.set(0,1.3,ZB+.9);m.rotation.x=-.55;scene.add(m);statics.push(m);m.userData.kind='berm'}
// firing line counter
box(-XW,0,-1.6,XW,1.05,-1.0,tmat(T.wood,6,1),{kind:'wood'});
box(-XW,1.05,-1.65,XW,1.1,-0.95,new THREE.MeshStandardMaterial({color:0x8a5a3a}),{kind:'wood'});
box(-XW,0,-2.1,XW,HC,-1.6,null); // invisible blocker past the line
const stallMat=new THREE.MeshStandardMaterial({color:0x4a5380});
for(let i=1;i<8;i++){const x=-XW+i*2.5;box(x-.025,1.1,-1.6,x+.025,1.38,-1.0,stallMat,{kind:'wood'})}
// booth crates for movement
const crateM=tmat(T.crate,1,1);
box(5.2,0,2.6,6.4,1.2,3.8,crateM,{kind:'wood'});
box(5.4,1.2,2.8,6.2,2.0,3.6,crateM,{kind:'wood'});
box(-7.2,0,4.2,-6.0,1.0,5.4,crateM,{kind:'wood'});
box(-2.5,0,5.6,2.5,.55,6.2,new THREE.MeshStandardMaterial({color:0xe7a35a}));
// ceiling baffles and light strips
const baffle=tmat(T.foam,14,1);
const strip=new THREE.MeshBasicMaterial({color:0xfff1d6});
for(let z=-6;z>ZB+2;z-=7){box(-XW,HC-.9,z-.15,XW,HC,z+.15,baffle,{collide:false});}

// lane numbers and distance signs
for(let i=0;i<8;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(.7,.42),new THREE.MeshBasicMaterial({map:label(String(i+1),128,76,'#1a0d04','#ff6a1a',64)}));p.position.set(-8.75+i*2.5,3.25,-2.08);scene.add(p)}
for(const d of[10,20,30,40]){for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.5),new THREE.MeshBasicMaterial({map:label(d+' m',220,100,'#f3efe8','#2b2722',72)}));p.position.set(s*(XW-.21),2.4,-1.6-d);p.rotation.y=-s*Math.PI/2;scene.add(p)}
  const ln=new THREE.Mesh(new THREE.PlaneGeometry(2*XW,.06),new THREE.MeshBasicMaterial({color:0xc9b48a}));ln.rotation.x=-Math.PI/2;ln.position.set(0,.005,-1.6-d);scene.add(ln)}
// lights
const hemi=new THREE.HemisphereLight(0xb9c4f2,0x474c86,.34);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffe9cc,.34);sun.position.set(3,10,6);scene.add(sun);
const flashLight=new THREE.PointLight(0xffb060,0,9,2);scene.add(flashLight);let flashOwn=1;const FLASH_K=matchMedia('(prefers-reduced-motion:reduce)').matches?.4:1; // lights the room for a moment; gentler if the system asks for less motion

// start board
const startBoard=new THREE.Mesh(new THREE.BoxGeometry(2.6,.98,.06),[0,0,0,0,0,0].map((_,i)=>i===4?new THREE.MeshBasicMaterial({map:T.start}):new THREE.MeshStandardMaterial({color:0x1b5f2f})));
startBoard.position.set(0,2.75,-9);startBoard.userData.kind='start';scene.add(startBoard);

// steel gongs (always live, for warm-up)
const gongs=[];
const steelM=new THREE.MeshStandardMaterial({color:0xb9c1d6}),gongFace=new THREE.MeshStandardMaterial({map:T.gong}),gongMats=[steelM,gongFace,gongFace];
const chainM=new THREE.MeshStandardMaterial({color:0x3a3f5c});
for(const [x,r] of[[-6,.32],[-2,.22],[2,.16],[6,.26]]){
  const pv=new THREE.Group();pv.position.set(x,2.5,-46);scene.add(pv);
  const ch=new THREE.Mesh(new THREE.BoxGeometry(.03,.9,.03),chainM);ch.position.y=-.45;pv.add(ch);
  const d=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.035,28),gongMats);d.rotation.x=Math.PI/2;d.position.y=-.9-r;pv.add(d);
  d.userData.kind='steel';const gg={pv,d,a:0,v:0,r};d.userData.gong=gg;gongs.push(gg);
}

