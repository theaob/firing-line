// Collects every spoken line of the game into voice/lines.csv, and lists the recordings that are in this folder in js/voices.js.
// Run it after adding recordings or changing lines: node voice/build.js
const fs=require('fs'),path=require('path'),vm=require('vm'),J=path.join(__dirname,'..','js'),read=f=>fs.readFileSync(path.join(J,f),'utf8');
// the same name for a line as the game works out
const src=read('voice.js'),pick=re=>{const m=src.match(re);if(!m)throw Error('voice.js has changed: '+re);return m[0]};
const voiceId=vm.runInNewContext(pick(/const vhash=[^\n]*/)+'\n'+pick(/const voiceId=[^\n]*/)+'\nvoiceId');
const order=['qual','ferry','glass','tide','switch','deep','wind','flood','train','snow','market','casino','hq','pier','liner','home'],title={qual:'Qualification',ferry:'Night Ferry',glass:'Glasshouse',tide:'Low Tide',switch:'Switchyard',deep:'Deep Line',wind:'Crosswind',flood:'Floodgate',train:'Night Express',snow:'Whiteout',market:'Night Market',casino:'House Edge',hq:'Inside Job',pier:'Last Ride',liner:'Black Tide',home:'Water Board'};
const names=vm.runInNewContext('('+read('mission.js').match(/const NAMES=(\{[^;]*\});/)[1]+')'),who=Object.keys(names);
const rows=[],seen=new Map(),key={switch:'rail',hq:'inside'};
// over the radio or in person: who is always there, and who is there in which mission. In the scenes of a chapter it stands with the line
const near=new Set(['dealer','door','talk_for','talk_lan','talk_noo','hat','marrow','broker','crane','bell','narrator','reyne','marr']),nearIn=new Set(['sable casino','halden hq']);
const how=(f,w,s,scene)=>w==='keeper'?'tape':w==='hare'||w==='commodore'||s.startsWith('(loudspeaker)')?'loudspeaker':f==='home'||(scene===undefined?near.has(w)||nearIn.has(w+' '+f):scene)?'in person':'radio';
const add=(f,w,s,scene)=>{const id=voiceId(w,s),k=title[f]?key[f]||f:'any';if(seen.has(id))seen.get(id).add(k);else{seen.set(id,new Set([k]));rows.push([title[f]||'Any mission',w==='narrator'?'Narrator':names[w].split(' · ')[0],how(f,w,s,scene),s,id+'.mp3'])}},un=s=>s.replace(/\\(.)/g,'$1');
// what stands somewhere else than behind a name
const odd=(f,t)=>{let m=t.match(/brief:\{text:'((?:[^'\\]|\\.)*)'/);if(m)add(f,'narrator',un(m[1]));
  for(m of t.matchAll(/\['(for|lan|noo|marrow)','[^']+',[-\d., ]+,'((?:[^'\\]|\\.)*)'\]/g))add(f,m[1]==='marrow'?'marrow':'talk_'+m[1],un(m[2]));
  for(m of t.matchAll(/say\('talk_'\+id,'((?:[^'\\]|\\.)*)'/g))for(const k of['for','lan','noo'])add(f,'talk_'+k,un(m[1]));
  for(m of t.matchAll(/(?:MS\.def\.cry\|\||\bcry:)\[((?:'[^']*',?)+)\]/g))for(const q of m[1].matchAll(/'([^']*)'/g))add(f,f==='pier'?'sable':'juno',q[1]);
  for(m of t.matchAll(/say\(ROOK\.pinned\?'wren':'rook','([^']*)'/g))add(f,'wren',m[1]);
  if((m=t.match(/ROU_RED=new Set\(\[([\d,]+)\]/)))for(let n=1;n<37;n++)add(f,'dealer',`${n}, ${m[1].split(',').includes(''+n)?'red':'black'}. The guest in the dinner jacket wins.`)};

// a chapter file holds the scenes of several missions: each block counts for its own mission
const block={FERRY:'ferry',GLASSH:'glass',TIDE:'tide',SWITCH:'switch',DEEP:'deep',WIND:'wind',FLOOD:'flood',TRAIN:'train',WHITEOUT:'snow',MARKET:'market',CASINO:'casino',INSIDE:'hq',PIER:'pier',LINER:'liner'},parts=new Map();
for(const f of fs.readdirSync(J).filter(f=>f.endsWith('.js'))){const t=read(f),n=f.slice(0,-3);if(!/^chapter\d/.test(n)){parts.set(n,[[t,false],...(parts.get(n)||[])]);continue}
  for(const q of t.split(/^(?=[A-Z]+\.sc=\{)/m)){const k=block[(q.match(/^([A-Z]+)\.sc=/)||[])[1]];if(k)parts.set(k,[...(parts.get(k)||[]),[q,true]])}}
for(const f of [...parts.keys()].sort((a,b)=>(order.indexOf(a)+99)%99-(order.indexOf(b)+99)%99))for(const[t,scene]of parts.get(f)){const re=new RegExp("'("+who.join('|')+")',",'g');let m;
  while(m=re.exec(t)){ // everything up to the end of this call or list, skipping the options in braces
    let i=re.lastIndex,d=0,b=0;const first=/\s/.test(t[i])?i+1:i;if(!/['\[(a-zA-Z]/.test(t[first]))continue;const found=[];
    for(;i<t.length;i++){const c=t[i];if(c==="'"){let s='';for(i++;t[i]!=="'";i++){if(t[i]==='\\'){i++;s+=t[i]}else s+=t[i]}if(!b&&/[.!?…]"?$/.test(s)&&/[a-z]/i.test(s)){found.push(s)}}
      else if(c==='`'){for(i++;t[i]!=='`';i++);}else if(c==='{')b++;else if(c==='}'){if(--b<0)break}else if('(['.includes(c))d++;else if(')]'.includes(c)){if(--d<0)break}else if(c===';'&&!d)break}
    for(const s of found)add(f,m[1],s,scene?m[1]!=='wren'&&!/radio:true/.test(t.slice(first,i+1)):undefined)}
  odd(f,t)}
const q=s=>/[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;fs.writeFileSync(path.join(__dirname,'lines.csv'),'\ufeff'+[['Mission','Who','How','Line','File name'],...rows].map(r=>r.map(q).join(',')).join('\n')+'\n');
const have=fs.readdirSync(__dirname).filter(f=>f.endsWith('.mp3')).map(f=>f.slice(0,-4)),lost=have.filter(f=>!seen.has(f));
// how loud each one is, 0 to 9, every 80 ms: the mouths follow it. Worked out once per file, with ffmpeg; without it they follow the text
const out=path.join(J,'voices.js'),old=fs.existsSync(out)?fs.statSync(out).mtimeMs:0,was=new Map([...(old?read('voices.js'):'').matchAll(/([a-z_]+-[0-9a-f]{6}):(\d+)/g)].map(m=>[m[1],m[2]]));
const loud=f=>{const p=path.join(__dirname,f+'.mp3');if(was.has(f)&&fs.statSync(p).mtimeMs<old)return was.get(f);let b;try{b=require('child_process').execFileSync('ffmpeg',['-v','error','-i',p,'-f','s16le','-ar','8000','-ac','1','-'],{maxBuffer:1e8})}catch(e){return''}
  const v=[];for(let i=0;i<b.length/2;i+=640){let q=0,n=0;for(let k=i;k<Math.min(i+640,b.length/2);k++,n++)q+=(b.readInt16LE(k*2)/32768)**2;v.push(Math.sqrt(q/n))}const top=[...v].sort((a,b)=>b-a)[v.length>>4]||1;return v.map(q=>Math.min(9,Math.round(q/top*9))).join('')};
// one file per mission with all of its lines behind each other, in voice/pack. The web page fetches that; opened from a disk, the game plays the single files
const packs=path.join(__dirname,'pack'),pack={};fs.rmSync(packs,{recursive:true,force:true});fs.mkdirSync(packs);
for(const f of have)if(seen.has(f))for(const k of seen.get(f))(pack[k]=pack[k]||[]).push(f);
for(const k in pack)if(k!=='any')pack[k].push(...(pack.any||[]).filter(f=>!pack[k].includes(f)));delete pack.any;
const list=k=>{const b=pack[k].map(f=>fs.readFileSync(path.join(__dirname,f+'.mp3')));fs.writeFileSync(path.join(packs,k+'.mp3'),Buffer.concat(b));return pack[k].map((f,i)=>f+':'+loud(f)+':'+b[i].length).join(' ')};
fs.writeFileSync(out,`// Firing Line: which spoken lines there are, by mission: the file, how loud it is from moment to moment, and its size in bytes.
// Written by voice/build.js; voice/README.md says how. Plain scripts sharing one global scope, loaded in the order listed in index.html.
const VOICE_PACK={${Object.keys(pack).map(k=>`\n ${k}:'${list(k)}'`).join(',')}\n};
const VOICE_FILES=new Map(Object.values(VOICE_PACK).join(' ').split(' ').filter(Boolean).map(q=>q.split(':')));
`);
console.log(rows.length+' lines, '+(have.length-lost.length)+' recorded'+(lost.length?', and these fit no line: '+lost.join(' '):''));
