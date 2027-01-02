// Collects every spoken line of the game into voice/lines.csv, and lists the recordings that are in this folder in js/voices.js.
// Run it after adding recordings or changing lines: node voice/build.js
const fs=require('fs'),path=require('path'),vm=require('vm'),J=path.join(__dirname,'..','js'),read=f=>fs.readFileSync(path.join(J,f),'utf8');
// the same name for a line as the game works out
const src=read('voice.js'),pick=re=>{const m=src.match(re);if(!m)throw Error('voice.js has changed: '+re);return m[0]};
const voiceId=vm.runInNewContext(pick(/const vhash=[^\n]*/)+'\n'+pick(/const voiceId=[^\n]*/)+'\nvoiceId');
const order=['qual','ferry','glass','tide','switch','deep','wind','flood','train','snow','market','casino','hq','pier','liner','home'],title={qual:'Qualification',ferry:'Night Ferry',glass:'Glasshouse',tide:'Low Tide',switch:'Switchyard',deep:'Deep Line',wind:'Crosswind',flood:'Floodgate',train:'Night Express',snow:'Whiteout',market:'Night Market',casino:'House Edge',hq:'Inside Job',pier:'Last Ride',liner:'Black Tide',home:'Water Board'};
const names=vm.runInNewContext('('+read('mission.js').match(/const NAMES=(\{[^;]*\});/)[1]+')'),who=Object.keys(names);
const rows=[],seen=new Set();
for(const f of fs.readdirSync(J).filter(f=>f.endsWith('.js')).sort((a,b)=>(order.indexOf(a.slice(0,-3))+99)%99-(order.indexOf(b.slice(0,-3))+99)%99)){const t=read(f),re=new RegExp("'("+who.join('|')+")',",'g');let m;
  while(m=re.exec(t)){ // everything up to the end of this call or list, skipping the options in braces
    let i=re.lastIndex,d=0,b=0;const first=/\s/.test(t[i])?i+1:i;if(!/['\[(a-zA-Z]/.test(t[first]))continue;
    for(;i<t.length;i++){const c=t[i];if(c==="'"){let s='';for(i++;t[i]!=="'";i++){if(t[i]==='\\'){i++;s+=t[i]}else s+=t[i]}if(!b&&/[.!?…]"?$/.test(s)&&/[a-z]/i.test(s)){const id=voiceId(m[1],s);if(!seen.has(id)){seen.add(id);rows.push([title[f.slice(0,-3)]||'Any mission',names[m[1]].split(' · ')[0],s,id+'.mp3'])}}}
      else if(c==='`'){for(i++;t[i]!=='`';i++);}else if(c==='{')b++;else if(c==='}'){if(--b<0)break}else if('(['.includes(c))d++;else if(')]'.includes(c)){if(--d<0)break}else if(c===';'&&!d)break}}}
const q=s=>/[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;fs.writeFileSync(path.join(__dirname,'lines.csv'),'\ufeff'+[['Mission','Who','Line','File name'],...rows].map(r=>r.map(q).join(',')).join('\n')+'\n');
const have=fs.readdirSync(__dirname).filter(f=>f.endsWith('.mp3')).map(f=>f.slice(0,-4)),lost=have.filter(f=>!seen.has(f));
const v=read('voices.js'),i=v.indexOf('new Set([')+9;fs.writeFileSync(path.join(J,'voices.js'),v.slice(0,i)+have.filter(f=>seen.has(f)).map(f=>`\n '${f}'`).join(',')+'\n'+v.slice(v.indexOf(']);',i)));
console.log(rows.length+' lines, '+(have.length-lost.length)+' recorded'+(lost.length?', and these fit no line: '+lost.join(' '):''));
