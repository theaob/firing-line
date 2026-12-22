// Firing Line: geometry of the combat test room.
// Plain scripts sharing one global scope, loaded in the order listed in index.html.
/* ---------- combat test room: grey box with cover, a hidden spawn corridor to the north ---------- */
const A={on:false,mode:'arena',state:'idle',wave:0,hp:100,ar:50,shots:0,hits:0,heads:0,kills:0,t:0,next:0,flinch:0,hurtA:0,seen:null},AX=62,ANZ=-22,AZ=14,foes=[];
const LOWC=[[-8,6,-5.4,7.2],[3.5,5.5,6.1,6.7],[-1.3,1,1.3,2.2],[-10.6,-2,-9.4,1],[9.2,-2,10.4,1],[-5.5,-5,-2.9,-3.8],[3.2,-6,5.8,-4.8],[-9.6,-11.2,-7,-10],[7,-12,9.6,-10.8],[-1.3,-11.8,1.3,-10.6]],PILL=[[-6.6,.6,-5.5,1.7],[5.6,-.2,6.7,.9],[-.55,-7.1,.55,-6]],LOWH=1.2,medkits=[];
{const g=c=>new THREE.MeshStandardMaterial({color:c}),wall=tmat(T.concrete,6,2),floorM=tmat(T.concrete,10,14),padM=g(0x7f89ab),lip=g(0xff7a2a),trim=g(0x47507c),dark=g(0x2b3054),pillM=g(0x8f98ba);
const b=(x1,y1,z1,x2,y2,z2,m,o)=>box(AX+x1,y1,z1,AX+x2,y2,z2,m,o),v={collide:false};
b(-14,-.2,ANZ,14,0,AZ,floorM);b(-14,HC,ANZ,14,HC+.3,AZ,g(0x5d6a9c));
b(-14.5,0,ANZ,-14,HC,AZ,wall);b(14,0,ANZ,14.5,HC,AZ,wall);b(-14.5,0,AZ,14.5,HC,AZ+.5,wall);b(-14.5,0,ANZ-.5,14.5,HC,ANZ,wall);
for(const[x1,x2]of[[-14,-10],[-8,-1],[1,8],[10,14]])b(x1,0,-18.4,x2,HC,-18,wall);
for(const x of[-9,0,9]){b(x-1,2.5,-18.4,x+1,HC,-18,wall);for(const sd of[-1,1])b(x+sd*1.06-.06,0,-18.45,x+sd*1.06+.06,2.6,-17.95,lip,v);b(x-1.12,2.5,-18.45,x+1.12,2.62,-17.95,lip,v)}
for(const[x1,z1,x2,z2]of LOWC){b(x1,0,z1,x2,LOWH,z2,padM);b(x1-.03,LOWH-.1,z1-.03,x2+.03,LOWH+.005,z2+.03,lip,v);b(x1-.02,0,z1-.02,x2+.02,.14,z2+.02,dark,v);scene.add(shadowBlob(AX+(x1+x2)/2,.009,(z1+z2)/2,(x2-x1)*1.5,(z2-z1)*1.5))}
for(const[x1,z1,x2,z2]of PILL){b(x1,0,z1,x2,HC,z2,pillM);b(x1-.04,0,z1-.04,x2+.04,.9,z2+.04,trim,v);b(x1-.05,.9,z1-.05,x2+.05,.98,z2+.05,lip,v)}
b(-14,0,-18,-13.97,1.05,AZ,trim,v);b(13.97,0,-18,14,1.05,AZ,trim,v);b(-14,0,AZ-.03,14,1.05,AZ,trim,v);
for(const z of[-14,-6,2,10])for(const x of[-7,7]){b(x-1.6,HC-.1,z-.3,x+1.6,HC-.01,z+.3,trim,v);b(x-1.45,HC-.12,z-.18,x+1.45,HC-.09,z+.18,strip,v);LAMPS.push([AX+x,z,0,5.4,0xfff0d8,1.15])}
for(const x of[-9,0,9])LAMPS.push([AX+x,-20,0,3.4,0xffb070,.7]);
sign('COMBAT TEST',AX,3.4,AZ-.05,Math.PI,2.6,.5,'#1a0d04','#ff6a1a');
for(const[x,z]of[[-12.6,-7],[12.6,5]]){const k=new THREE.Group();k.position.set(AX+x,0,z);k.add(shadowBlob(0,.01,0,.8,.7));const a=(w,h,d,m,y)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.y=y;k.add(q);q.add(new THREE.LineSegments(new THREE.EdgesGeometry(q.geometry),new THREE.LineBasicMaterial({color:0x1d1a30})));return q};
  a(.46,.26,.32,g(0xf4ead6),.33);const gr=g(0x35b56a);a(.2,.012,.06,gr,.466);a(.06,.012,.2,gr,.467);a(.47,.03,.33,gr,.33);k.visible=false;scene.add(k);medkits.push(k)}
}

