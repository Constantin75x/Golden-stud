/* ===================== MODE TEMPS RÉEL : LES VRAIES COURSES =====================
   Le jeu suit le vrai calendrier : 1 jour dans le jeu = 1 vrai jour.
   Le programme est celui des vraies courses (REALCARDS, courses.js, mis à jour chaque jour) :
   vrais noms de courses, vrais partants avec leurs jockeys, entraîneurs et poids.
   Tes chevaux s'ajoutent aux vrais partants. Quand l'arrivée officielle est connue,
   les vrais chevaux finissent dans leur ordre réel et ton cheval s'intercale selon sa course. */
const RT_ON=()=>S&&S.rt!==false;
const realCards=()=>(typeof window!=='undefined'&&window.REALCARDS)||(typeof REALCARDS!=='undefined'?REALCARDS:{});
const isoDay=d=>{const x=new Date(d);return x.getUTCFullYear()+'-'+String(x.getUTCMonth()+1).padStart(2,'0')+'-'+String(x.getUTCDate()).padStart(2,'0')};
const realToday=()=>{const n=new Date();return Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())};
const tmMin=s=>{const m=String(s||'').match(/(\d+)\D(\d+)/);return m?+m[1]*60+ +m[2]:14*60};
const titleName=s=>String(s||'').replace(/\.(?=\S)/g,'. ').toLowerCase().replace(/(^|[\s\-(.&])([a-zà-ÿ])/g,(m,a,b)=>a+b.toUpperCase()).replace(/(^|[\s\-(])([A-Za-z])(['’])([a-zà-ÿ])/g,(m,a,b,c,d)=>a+b+c+d.toUpperCase()).replace(/\b(Aa|Ire|Gb|Fr|Usa|Ger|Jpn|Chi|Aus|Nz|Brz|Arg|Saf)\b/g,x=>x.toUpperCase()).replace(/ (De|Du|Des|La|Le|Les|D'|Of|And)(?= )/g,x=>x.toLowerCase()).replace(/ L'(?=[A-ZÀ-Ý])/g," l'").replace(/ D'(?=[A-ZÀ-Ý])/g," d'").replace(/\(s\)/i,'').trim();
function realClass(type,disc){const t=String(type).toUpperCase();
  if(/GROUPE III|GROUPE 3/.test(t))return 'G3';if(/GROUPE II\b|GROUPE 2/.test(t))return 'G2';if(/GROUPE I\b|GROUPE 1/.test(t))return 'G1';
  if(/LISTED|LISTE/.test(t))return 'L';if(/HANDICAP/.test(t))return 'HA';if(/RECLAMER|RÉCLAMER|CLAIMING/.test(t))return 'RE';
  if(/MAIDEN|INEDITS|INÉDITS|DEBUTANTS|DÉBUTANTS/.test(t))return 'MA';if(/CLASSE 1/.test(t))return 'C1';return 'C2'}
function realLvl(c,disc,tot,type){const P=disc==='P';const t=String(type).toUpperCase();const cl=(t.match(/CLASSE (\d)/)||[])[1];
  const cond=P?{1:86,2:78,3:72,4:66,5:60}:{1:90,2:85,3:78,4:72,5:66};
  const base=P?{G1:113,G2:106,G3:100,L:94,C1:86,C2:cond[cl]||74,MA:60,RE:Math.min(62,44+tot/1000),HA:Math.max(45,Math.min(85,50+(tot-10000)/1000*1.2))}
              :{G1:116,G2:109,G3:103,L:96,C1:90,C2:cond[cl]||80,MA:70,RE:60,HA:Math.max(55,Math.min(95,60+(tot-15000)/1000))};
  let v=base[c];if(/LISTED/.test(t)&&/HANDICAP/.test(t))v=P?90:94;return Math.round(v)}
const parisOff=t=>{try{const d=new Date(t+12*3600e3);const p=new Date(d.toLocaleString('en-US',{timeZone:'Europe/Paris'}));const u=new Date(d.toLocaleString('en-US',{timeZone:'UTC'}));return Math.round((p-u)/60000)}catch(e){return 60}};
const rtKg=w=>{const m=String(w||'').match(/[\d.,]+/);return m?parseFloat(m[0].replace(',','.')):null};
/* Conditions officielles de la course (âge, sexe, inédits, maidens) lues dans le texte du programme */
function parseCond(c){const t=String(c||'');if(!t)return {};const o={};
  let m=t.match(/(\d+) ans et (?:au-dessus|plus)/i);if(m)o.age=m[1]+'+';else if((m=t.match(/de (\d+) ans/i)))o.age=m[1];
  const lo=t.toLowerCase();const fil=/pouliches|juments/.test(lo),col=/poulains|chevaux|entiers/.test(lo),gel=/hongres/.test(lo),all=/pour tous/.test(lo);
  if(!all){if(fil&&!col&&!gel)o.sex='F';else if(!fil&&(col||gel)&&gel&&!/juments/.test(lo))o.sex='MH';else if(fil&&col&&!gel&&/entiers/.test(lo))o.sex='noH'}
  if(/inédits|n'ayant jamais couru/i.test(t))o.inedit=1;if(/n'ayant jamais gagné/i.test(t))o.maiden=1;if(/ayant couru/i.test(t)&&!/n'ayant/i.test(t.match(/.{0,3}ayant couru/i)[0]))o.raced=1;
  return o}
/* Course à réclamer : prix de réclamation autorisés, lus dans les conditions officielles */
function parseClaims(cond,tot){const t=String(cond||'').replace(/\u00a0/g,' ');const num=x=>+String(x).replace(/[.\s]/g,'');
  let m=t.match(/minimum (?:pour |de )?([\d.\s]+?)\s*(?:€|euros)?\s+et au maximum (?:pour |de )?([\d.\s]+)/i);
  if(m){const a=num(m[1]),b=num(m[2]);if(a>=1000&&b>a){const st=b-a<=6000?1000:2000;const o=[];for(let v=a;v<=b;v+=st)o.push(v);if(o[o.length-1]!==b)o.push(b);return {opts:o,ok:1}}}
  m=t.match(/réclamer (?:pour |à )?((?:[\d.]+(?:\s*€)?(?:,\s*|\s+ou\s+|\s+et\s+)?)+)/i);
  if(m){const o=(m[1].match(/\d{1,3}(?:\.\d{3})+|\d{4,}/g)||[]).map(num).filter(v=>v>=1000);if(o.length)return {opts:[...new Set(o)].sort((a,b)=>a-b),ok:1}}
  const b=Math.max(5000,Math.round((tot||15000)*.35/1000)*1000);return {opts:[b,b+4000,b+8000,b+12000],ok:0}}
function raceFromCard(cd,date,id){const c=realClass(cd.type,cd.disc);const lvl=realLvl(c,cd.disc,cd.tot||20000,cd.type);
  const gg=cd.surf==='PSF'?['PSF',-.4]:goingFor(new Date(date).getUTCMonth(),'Gazon');
  const r={id,real:1,key:isoDay(date)+'|'+cd.t+'|'+cd.rn,n:/[a-z]/.test(cd.n)?cd.n:titleName(cd.n),t:cd.t,cty:cd.cty||'FR',reu:cd.reu||0,rn:cd.rn,tm:tmMin(cd.tm),disc:cd.disc==='C'?'C':cd.disc,d:cd.d,c,type:cd.type,
    age:cd.age||(cd.disc==='P'?'2+':'3+'),sex:cd.sex||null,band:null,lvl,tot:cd.tot||0,claim:0,date,surf:cd.surf==='PSF'?'PSF':'Gazon',going:cd.going||(gg[0]+' (estimé)'),gv:gg[1],prem:cd.reu===1,run:cd.run||[],arr:cd.arr||null,src:cd.src||''};
  const pc=parseCond(cd.cond);if(pc.age)r.age=pc.age;if(pc.sex)r.sex=pc.sex;if(pc.inedit)r.inedit=1;if(pc.maiden)r.maiden=1;if(pc.raced)r.raced=1;r.cond=cd.cond||'';
  if(c==='RE'){const pc2=parseClaims(cd.cond,r.tot);r.claims=pc2.opts;r.claimOk=pc2.ok;r.claim=pc2.opts[0]}
  r.fee=Math.max(150,Math.round(r.tot*(c==='G1'?.02:.012)/10)*10);return r}
/* Ajoute au programme de la semaine les vraies courses publiées (et met à jour les arrivées) */
/* Anciennes parties : clés de course à normaliser et doublons à retirer */
function dedupeReal(){if(!S||!S.races)return;S.races.forEach(r=>{if(r.real&&r.key&&/^\d{10,}\|/.test(r.key))r.key=isoDay(+r.key.split('|')[0])+r.key.slice(r.key.indexOf('|'))});
  const seen={},keep=[];S.races.forEach(r=>{const k=r.real&&r.key;if(k&&seen[k]!=null){const j=seen[k];const mineR=S.entries.some(e=>e.rid===r.id),mineJ=S.entries.some(e=>e.rid===keep[j].id);if(mineR&&!mineJ)keep[j]=r;else if(mineR&&mineJ)keep.push(r);return}if(k)seen[k]=keep.length;keep.push(r)});
  if(keep.length===S.races.length)return;const map={};keep.forEach((r,i)=>{map[r.id]=i;r.id=i});S.entries=S.entries.filter(e=>map[e.rid]!=null).map(e=>({...e,rid:map[e.rid]}));S.claims=(S.claims||[]).filter(c=>map[c.rid]!=null).map(c=>({...c,rid:map[c.rid]}));S.races=keep}
function refreshRealWeek(){if(!S||!RT_ON())return 0;dedupeReal();const C=realCards();const mon=now().getTime();let n=0;
  if(!S.rtInit){S.races=(S.races||[]).filter((r,i)=>S.entries.some(e=>e.rid===r.id)||r.real);S.races.forEach((r,i)=>{const old=r.id;r.id=i;S.entries.forEach(e=>{if(e.rid===old)e.rid=i})});S.rtInit=1}
  for(let i=0;i<14;i++){const d=mon+i*DAY;const L=C[isoDay(d)]||[];L.forEach(cd=>{const key=isoDay(d)+'|'+cd.t+'|'+cd.rn;const ex=S.races.find(r=>r.key===key);
    if(ex){if(cd.arr&&!ex.arr)ex.arr=cd.arr;if(cd.run&&cd.run.length&&(!ex.field||!ex.field.some(f=>!f.hid))){ex.run=cd.run;delete ex.field}if(cd.going&&!ex.ran)ex.going=cd.going;if(cd.cond&&!ex.cond){const pc=parseCond(cd.cond);ex.cond=cd.cond;if(pc.age)ex.age=pc.age;ex.sex=pc.sex||ex.sex;ex.inedit=pc.inedit;ex.maiden=pc.maiden;ex.raced=pc.raced;if(ex.c==='RE'){const q=parseClaims(cd.cond,ex.tot);if(q.ok){ex.claims=q.opts;ex.claimOk=1;ex.claim=q.opts[0]}}}
      if(ex.field&&cd.run)cd.run.forEach(x=>{const f=ex.field.find(y=>!y.hid&&y.no===x[0]);if(f&&x[6])f.claimP=+String(x[6]).replace(/\D/g,'')||0})}else{S.races.push(raceFromCard(cd,d,S.races.length));n++}})}
  // Grands Groupe 1 au Japon et à Hong Kong : la course apparaît, ses vrais partants arrivent quand ils sont publiés
  const y=yearOf(now());[y,y+1].forEach(Y=>FEATS.filter(f=>f.cty==='JP'||f.cty==='HK').forEach(f=>{const d=f.dt(Y).getTime();if(d<mon||d>=mon+7*DAY)return;
    const key=isoDay(d)+'|'+f.t+'|'+f.n;if(S.races.some(r=>r.key===key||(r.date===d&&r.n===f.n)))return;const cd=(C[isoDay(d)]||[]).find(x=>x.n===f.n);
    const r=raceFromCard(cd||{t:f.t,cty:f.cty,reu:0,rn:0,tm:f.cty==='JP'?'07:40':'08:40',n:f.n,disc:'P',d:f.d,type:'GROUPE I',tot:Math.round(f.tot),surf:'Gazon',run:[]},d,S.races.length);r.key=key;r.cty=f.cty;r.fee=Math.round(r.tot*.01/10)*10+TRAVEL[f.cty];S.races.push(r);n++}));
  return n}
/* Niveaux connus de grands chevaux internationaux (estimés d'après leurs victoires de Groupe 1) */
const INTL_V={'CALANDAGAN':123,'OMBUDSMAN':123,'MINNIE HAUK':119,'GOLIATH':118,'MASQUERADE BALL':121,'CROIX DU NORD':119,'DANON DECILE':119};
/* Partants : les vrais, avec leurs jockeys, entraîneurs et poids */
const jkSkill=name=>{const s=String(name||'').toUpperCase().replace(/[^A-Z]/g,'');const j=JOCKEYS.find(x=>{const p=x.n.toUpperCase().split(' ');return s.endsWith(p[p.length-1].replace(/[^A-Z]/g,''))});return j?j.skill:.6};
function realField(r){const ws=r.run.map(x=>rtKg(x[4])).filter(Boolean);const avg=ws.length?ws.reduce((a,b)=>a+b)/ws.length:0;const hcp=r.c==='HA';
  return r.run.map(x=>{const w=rtKg(x[4]);const adj=hcp&&w?(w-avg)*1.1:0;const nm=String(x[1]).replace(/\s*\([A-Z]{2,3}\)\s*$/,'').toUpperCase();const pool=(window.REALPOOL||[]).find(p=>p[0].toUpperCase()===nm);const crk=(typeof CRACKS!=='undefined'?CRACKS:[]).find(c=>c.n.toUpperCase()===nm);const intl=INTL_V[nm];
    const tr=(crk?crk.v:intl?intl:pool?(pool[2]*.5+r.lvl*.5):r.lvl)+adj+gauss()*2.5;
    return {name:titleName(x[1]),no:x[0],sire:'',silk:silkRand(),ci:rint(5),OR:tr,tr,mental:clamp(.65+gauss()*.12,.3,1),jks:jkSkill(x[2]),jk:titleName(x[2]),trn:titleName(x[3]),kg:x[4],sty:Math.random(),age:x[5]?+String(x[5]).replace(/\D/g,'')||null:null,sex:'',claimP:x[6]?+String(x[6]).replace(/\D/g,'')||0:0,real:{note:x[3]?'entr. '+titleName(String(x[3]).replace(/\s*\(S\)/,'')):(x[2]?'jockey '+titleName(x[2]):'')}}})}
/* Arrivée officielle : les vrais chevaux dans leur ordre réel, les tiens intercalés selon leur performance */
function applyRealArrival(r,field){if(!r.arr||!r.arr.length)return null;const byNo={};field.forEach(f=>{if(!f.hid&&f.no!=null)byNo[f.no]=f});
  const realOrder=r.arr.map(a=>typeof a==='number'?byNo[a]:field.find(f=>!f.hid&&f.name.toUpperCase()===String(a).toUpperCase())).filter(Boolean);
  field.filter(f=>!f.hid&&!realOrder.includes(f)).forEach(f=>realOrder.push(f));
  const realsByPerf=field.filter(f=>!f.hid).map(f=>f.perf).sort((a,b)=>b-a);let order=realOrder.slice();
  field.filter(f=>f.hid).forEach(m=>{const k=realsByPerf.filter(p=>p>m.perf).length;order.splice(Math.min(order.length,k+order.filter(x=>x.hid).length),0,m)});
  const top=Math.max(...field.map(f=>f.perf));order.forEach((f,i)=>{if(!f.hid)f.perf=top-i*1.1-Math.random()*.4});return order}
/* Courses passées où tu as un engagé : on les court dès que leur heure est passée */
function runDueRealRaces(){if(!RT_ON())return [];const nowMs=Date.now();const done=[];
  S.races.forEach(r=>{if(!r.real||r.ran)return;const mine=S.entries.filter(e=>e.rid===r.id);if(!mine.length)return;
    const start=r.date+(r.tm-parisOff(r.date))*60000; // heure de Paris (hiver UTC+1, été UTC+2)
    if(nowMs<start+45*60000)return;if(!(r.arr&&r.arr.length)&&nowMs<start+36*3600e3)return; /* on attend l'arrivée officielle, 36 h maximum */const res=runRace(r);applyResult(res);r.ran=1;S.entries=S.entries.filter(e=>e.rid!==r.id);(S.doneRes=S.doneRes||[]).push(res);done.push(res)});
  if(done.length){S.results=[...S.doneRes];save()}return done}
/* La semaine ne peut avancer que quand elle est vraiment finie */
function rtCanAdvance(){return !RT_ON()||realToday()>=now().getTime()+7*DAY}
