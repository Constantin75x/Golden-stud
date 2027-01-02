/* ===================== MOTEUR ===================== */
const DAY=864e5;
const mkD=(y,m,d)=>new Date(Date.UTC(y,m,d));
const addDays=(d,n)=>new Date(d.getTime()+n*DAY);
function nthDow(y,m,dow,n){
  if(n>0){const f=mkD(y,m,1);return mkD(y,m,1+(dow-f.getUTCDay()+7)%7+7*(n-1))}
  const l=mkD(y,m+1,0);return mkD(y,m,l.getUTCDate()-(l.getUTCDay()-dow+7)%7);
}
const yearOf=d=>d.getUTCFullYear();
const fd=(d,o)=>new Date(d).toLocaleDateString('fr-FR',Object.assign({day:'numeric',month:'long',timeZone:'UTC'},o||{}));
const fdl=d=>{const s=new Date(d).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});return s[0].toUpperCase()+s.slice(1)};
const rand=(a,b)=>a+Math.random()*(b-a);
const rint=n=>Math.floor(Math.random()*n);
const pick=a=>a[rint(a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rint(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const wpick=o=>{const e=Object.entries(o);let t=e.reduce((s,x)=>s+x[1],0),r=Math.random()*t;for(const [k,w] of e){r-=w;if(r<=0)return k}return e[0][0]};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur=n=>Math.round(n).toLocaleString('fr-FR')+' €';
const keur=n=>{const a=Math.abs(n);return (n<0?'−':'')+(a>=1e6?(a/1e6).toFixed(a>=1e7?1:2).replace('.',',')+' M€':a>=1e4?Math.round(a/1000)+' k€':Math.round(a).toLocaleString('fr-FR')+' €')};
const nice=n=>n<20000?Math.round(n/500)*500:n<100000?Math.round(n/1000)*1000:n<1e6?Math.round(n/5000)*5000:Math.round(n/25000)*25000;
const kg=or=>or==null?'—':(Math.round(or)/2).toFixed(1).replace('.0','').replace('.',',');

let S=null;
const now=()=>new Date(S.wk);
const sunday=()=>addDays(now(),6);
const curY=()=>yearOf(sunday());
const ageRef=()=>{try{if(typeof RT_ON==='function'&&RT_ON())return new Date(Math.min(sunday().getTime(),Math.max(now().getTime(),realToday())))}catch(e){}return sunday()};
const ageAt=(h,d)=>yearOf(d||ageRef())-h.born;
const T=id=>TRAINERS.find(t=>t.id===id);
const J=id=>JOCKEYS.find(j=>j.id===id);
const H=id=>S.horses.find(h=>h.id===id);
const disp=h=>h.name||`${h.sex==='F'?'Pouliche':'Poulain'} ${h.sire} × ${h.dam}`;

function addLog(label,amount,cat){S.cash+=amount;S.log.unshift({d:S.wk,l:label,a:Math.round(amount),c:cat});if(S.log.length>400)S.log.length=400;S.tot[cat]=(S.tot[cat]||0)+Math.round(amount)}
function news(t,kind){S.news.unshift({d:S.wk,t,k:kind||''});if(S.news.length>120)S.news.length=120}

/* ---------- Génétique et chevaux ---------- */
function makeGenes(sire,damQ,damDist,damJ){
  const sq=80+sireT(sire)*6.5;
  const dist=clamp(Math.sqrt(sireD(sire)*damDist)*Math.exp(gauss()*.1),1000,3400);
  return {pot:clamp((sq+damQ+6)/2+gauss()*7,50,128),dist,jump:clamp((sireJ(sire)+damJ)/2+gauss()*.08,.05,1),
    prec:clamp(1-(dist-1100)/1700+gauss()*.15,0,1),mental:clamp(.65+gauss()*.15,.25,1),sound:clamp(.72+gauss()*.14,.3,1),
    going:clamp(gauss()*.5,-1,1),psf:clamp(gauss()*.5,-1,1),dq:damQ};
}
function curve(age,prec){
  if(age<=0)return .55;if(age===1)return .7;if(age===2)return .84+.08*prec;if(age===3)return .95+.02*prec;
  if(age<=5)return 1;if(age===6)return .985;if(age===7)return .965;if(age===8)return .945;return Math.max(.75,.93-.02*(age-9));
}

/* ---------- Génétique des robes ----------
   Trois gènes, comme en vrai : Gris (G dominant), Extension (E / e : ee = alezan), Agouti (A > At > a : bai, bai brun, noir).
   Robes : 0 bai, 1 alezan, 2 gris, 3 bai brun, 4 noir. */
const SIRE_COAT={'Frankel':0,'Dubawi':0,'Siyouni':0,'Sea The Stars':0,'Kingman':0,'Wootton Bassett':0,'Galileo':0,'Lope de Vega':1,'Night of Thunder':1,'Dark Angel':2,'Mastercraftsman':2};
function hashStr(s){let x=7;for(const c of s||'')x=(x*31+c.charCodeAt(0))%2147483647;return x}
function coatPick(r){return r<.55?0:r<.75?3:r<.93?1:r<.98?2:4}
function cgFromCoat(ci,r){r=r||Math.random;const al=(p)=>r()<p;
  const E=ci===1?['e','e']:['E',al(.45)?'e':'E'];
  const G=ci===2?['G',al(.15)?'G':'g']:['g','g'];
  let A;if(ci===4)A=['a','a'];else if(ci===3)A=['At',al(.5)?'a':'At'];else{const o=r();A=['A',o<.5?'A':o<.75?'At':'a']}
  return {E,A,G}}
function coatOf(cg){if(cg.G.includes('G'))return 2;if(!cg.E.includes('E'))return 1;if(cg.A.includes('A'))return 0;if(cg.A.includes('At'))return 3;return 4}
function sireCG(name){const own=(S&&S.horses||[]).find(h=>h.name===name&&h.cg);if(own)return own.cg;
  let s=hashStr(name);const r=()=>(s=(s*48271)%2147483647)/2147483647;const ci=SIRE_COAT[name]??coatPick(r());return cgFromCoat(ci,r)}
function inheritCG(a,b){const p=x=>x[Math.random()<.5?0:1];return {E:[p(a.E),p(b.E)],A:[p(a.A),p(b.A)],G:[p(a.G),p(b.G)]}}
/* Marques blanches : héritables (les alezans en ont plus), 0 aucune, 1 étoile, 2 liste, 3 belle face ; balzanes 0 à 4 */
function marksFrom(ci,base){const w=(ci===1?.6:0)+(base!=null?base:gauss()*.9);return {w,face:clamp(Math.round(w+gauss()*.5+.6),0,3),socks:clamp(Math.round(w*1.3+gauss()*.8+.7),0,4)}}
function sireMarks(name){const own=(S&&S.horses||[]).find(h=>h.name===name&&h.marks);if(own)return own.marks;let s=hashStr(name+'m');const r=(s%1000)/1000;return {w:(r-.5)*1.8}}
function ensureMarks(h){if(!h.marks){h.marks=marksFrom(h.ci,null)}return h.marks}
function ensureCoat(h){if(!h.cg){h.cg=h.ci!=null?cgFromCoat(h.ci):inheritCG(sireCG(h.sire),cgFromCoat(coatPick(Math.random())));}h.ci=coatOf(h.cg);return h}
function newHorse(o){
  const h=Object.assign({id:S.nid++,name:'',sex:'M',born:2024,sire:'',dam:'',ci:null,status:'haras',trainer:null,cur:0,fit:85,inj:0,
    runs:0,wins:0,places:0,jruns:0,jwins:0,earn:0,OR:null,ORj:null,perfs:[],bt:0,best:'',bestS:-1,school:0,wk:0,forSale:null,insp:false,
    homebred:false,origin:'',price:0,preg:null,cover:null,fee:0,book:0,foals:[]},o);
  if(o.broken==null)h.broken=(yearOf(sunday())-h.born)>=2;ensureTraits(h);ensureCoat(h);
  if(!h.cur)h.cur=h.g.pot*curve(ageAt(h),h.g.prec)-rand(1,5);
  return h;
}
const gradeOf=h=>{const x=h.g.pot+(h.gn||0);return x>=112?'A+':x>=104?'A':x>=96?'B+':x>=88?'B':x>=80?'C+':x>=72?'C':'D'};
function levelLabel(x){return x<58?'Réclamer':x<70?'Maiden / petit handicap':x<82?'Handicap':x<92?'Classe 1-2':x<99?'Listed':x<105?'Groupe 3':x<111?'Groupe 2':x<118?'Groupe 1':'Champion'}
function distLabel(d){return d<1300?'Sprinter (1000–1300 m)':d<1700?'Miler (1400–1700 m)':d<2150?'Intermédiaire (1800–2200 m)':d<2700?'Classique (2200–2600 m)':'Tenace (2800 m et +)'}
function goingLabel(g){return g<-.35?'Terrain bon / léger':g<.2?'Terrain indifférent':g<.6?'Aime le souple':'Spécialiste du lourd'}

/* ---------- Valeur marchande ---------- */
function pedValue(h){const d=h.g.dq+(h.dqn||0);return 7000*Math.pow(1.8,sireT(h.sire))*Math.exp((d-85)/12)*(1+((h.gn||0)+(h.g.pot-((86+sireT(h.sire)*6.5+h.g.dq)/2)))*0.01)}
/* Valeur marchande : le modèle (origines, âge, performances) est ancré sur le prix réellement payé à l'achat.
   L'ancre pèse lourd au début puis s'efface avec le temps et surtout quand le cheval a montré son niveau en course. */
function mkt(h,d){const m=mktModel(h,d);if(!h||!h.anchor||h.status==='lot')return m;const A=h.anchor;
  const runs=(h.runs||0)+(h.jruns||0);if(A.r0==null)A.r0=runs;if(A.z==null)A.z=buyZ(h,A.v);
  const weeks=Math.max(0,((d||sunday())-A.d)/(7*DAY));const rev=1-Math.exp(-weeks/16); // le travail du matin révèle peu à peu si l'achat était bon
  const w=Math.exp(-weeks/78)*Math.pow(.6,Math.max(0,runs-A.r0)); // chaque course courue pour toi compte plus que le prix payé
  return w*(A.vr||A.v*Math.exp(zK(A.v)*A.z*rev))*(A.pf||1)*(ageAt(h,d)<=1&&typeof farmBonus==='function'?farmBonus(h):1)+(1-w)*m}
/* Bonne affaire ou payé trop cher ? Comparé au potentiel caché attendu pour ce prix, plus une part de chance. Reste secret. */
function buyZ(h,price){const exp=91.5+4*Math.log(Math.max(2000,price)/40000);let z=.7*((h.g.pot-exp)/8)+.55*gauss();if(Math.random()<.05)z+=1.6; // de temps en temps, une vraie pépite
  return clamp(z,-2.3,2.9)}
const zK=v=>v<30000?.62:v<100000?.55:.48; // les chevaux bon marché ont le plus de marge de surprise
function buyVerdict(h){const A=h.anchor;if(A&&A.vr)return A.why||'Sa vraie valeur est connue.';if(!A||A.z==null)return '';const weeks=Math.max(0,(sunday()-A.d)/(7*DAY));const rev=1-Math.exp(-weeks/16);const e=A.z*rev;
  if(rev<.35)return 'Trop tôt pour savoir si ton achat était une bonne affaire : son entourage le découvre peu à peu.';
  return e>1.6?'Une vraie pépite : il vaut bien plus que ce que tu l\'as payé !':e>.7?'Il se révèle meilleur que prévu : tu l\'as payé moins cher qu\'il ne vaut.':e>.25?'Plutôt une bonne affaire pour l\'instant.':e<-.7?'Il déçoit son entourage : tu l\'as payé plus cher qu\'il ne vaut.':e<-.25?'Un peu payé cher, pour l\'instant.':'Payé à peu près son prix.'}
function mktModel(h,d){
  d=d||sunday();const age=ageAt(h,d);
  if(h.status==='stallion')return Math.max(30000,h.fee*55);
  if(h.status==='broodmare'||(h.sex==='F'&&age>=5&&h.status!=='training')){
    let v=pedValue(h)*.45;const best=Math.max(h.OR||0,h.ORj||0);
    if(best)v=Math.max(v,3000*Math.exp((best-60)/12));if(h.bt>=2)v*=1.4+(h.bt-2)*.3;
    v*=age>14?.35:age>11?.6:1;if(h.preg)v+=feeOf(h.preg.sire)*1.15;return Math.max(2500,v);
  }
  const r=Math.max(h.OR||0,h.ORj||0);
  if(!r){const k=age<=0?.75:age===1?1:age===2?(h.runs?.6:1.05):.45;return Math.max(3000,pedValue(h)*k*(age<=1?farmBonus(h):1))}
  let v=3500*Math.exp((r-60)/11);
  if(h.bt>=2)v*=1.3+(h.bt-2)*.25;
  if(h.sex==='M'&&h.bt>=6&&age<=5)v*=2.2;
  if(h.sex==='F'&&h.bt>=2)v=Math.max(v,pedValue(h)*1.4);
  if(h.ORj&&h.ORj>=r)v*=1.15;
  if(age>=7)v*=.65;if(h.sex==='H'&&age>=6)v*=.75;
  if(h.inj>0)v*=.6;
  return Math.max(2500,v);
}

/* ---------- Ventes ---------- */
const REAL_KEYS=['autumn-2026','elevage-2026'];
const PREMIUM=1000;
const saleDate=(s,y)=>s.dt(y);
function salesAround(){
  const y=curY(),out=[];
  [y,y+1].forEach(yy=>SALES.forEach(s=>{const d=saleDate(s,yy);out.push({key:s.k+'-'+yy,s,y:yy,d})}));
  return out.filter(x=>x.d>=addDays(now(),-1)&&x.d<addDays(now(),200)).sort((a,b)=>a.d-b.d);
}
const saleInfo=key=>{const [k,y]=key.split('-');const s=SALES.find(x=>x.k===k);return {key,s,y:+y,d:saleDate(s,+y)}};
const thisWeekSale=key=>{const d=saleInfo(key).d;return d>=now()&&d<=sunday()};
const BIDDERS=['Agent irlandais','Courtier anglais','Agent japonais','Haras normand','Écurie de Chantilly','Syndicat belge','Agent américain','Agent du Golfe','Haras allemand','Courtier italien','Entraîneur de Pau','Agent australien'];

function lotFromHorse(h,no,cons,kind,key){
  h.gn=gauss()*5;h.dqn=gauss()*4;
  const est=mkt(h,saleInfo(key).d);
  const heat=est>150000?3:est>40000?2:1;
  const nR=1+rint(2)+heat;
  return {key,no,h,cons,kind,est,start:Math.max(1000,nice(est*.3)),status:null,price:0,buyer:'',
    rivals:shuffle(BIDDERS).slice(0,nR).map(n=>({n,max:est*Math.exp(gauss()*.3)*rand(.8,1.25)}))};
}
function realHistory(h){
  // Pas de carrière inventée : seuls les chevaux dont on connaît vraiment les résultats en ont une
  const crk=(typeof CRACKS!=='undefined'?CRACKS:[]).find(c=>h.name&&c.n.toUpperCase()===h.name.toUpperCase());
  if(crk){h.OR=crk.v;h.best=crk.note;h.realNote=crk.note;if(crk.born)h.born=crk.born;h.ageEst=false;if(crk.v>=100)h.bt=crk.v>=108?3:2;h.cur=Math.max(h.cur||0,crk.v-2);h.g.pot=Math.max(h.g.pot,crk.v)}
  else h.histUnknown=true;
}
/* Autumn Sale 2026 : catalogue réel complet (846 lots, absents et wild cards exclus).
   Lun 1-244 chevaux à l'entraînement · Mar 245-342 yearlings plat, 343-420 stores, 421-481 yearlings obstacle · Mer 482-646 yearlings obstacle · Jeu 647-846 élevage obstacle (foals, juments). */
const AUT_DAY=no=>no<=244?'Lun':no<=481?'Mar':no<=646?'Mer':'Jeu';
function buildAutumn(){
  const where='Arqana Autumn Sale 2026';
  return AUT_LOTS.map(row=>{let [no,sx,kind,name,sire,dam,cons]=row;let cover=null;if(row.length>=8){cover=row[6];cons=row[7]}const fx=(typeof AGES!=='undefined'?AGES:[]).find(a=>a.lot==='autumn-2026-'+no);
    let h;const o={name,sex:sx,sire,dam,origin:`${where} · lot ${no}`,status:'lot'};
    const nhG=(dq)=>{const g=makeGenes(sire,dq,2500*Math.exp(gauss()*.08),.9);g.jump=Math.max(g.jump,clamp(.72+gauss()*.1,.55,1));g.dist=Math.max(g.dist,2200);return g};
    if(kind==='T'){
      const nh=sireJ(sire)>=.6;
      const age=nh?(Math.random()<.5?2:3):(Math.random()<.75?2:3);
      const g=nh?nhG(80+gauss()*7):makeGenes(sire,80+gauss()*7,1700*Math.exp(gauss()*.15),.22);
      h=newHorse(Object.assign(o,{born:2026-age,g}));
      realHistory(h);if(nh&&age>=3){h.school=4;h.jruns=rint(3)}
      kind=nh?'O':'T';
    }else if(kind==='Y'){
      h=newHorse(Object.assign(o,{name:'',sex:sx==='H'?'M':sx,born:2025,g:makeGenes(sire,81+gauss()*7,1800*Math.exp(gauss()*.15),.22)}));h.yname=name;
    }else if(kind==='YO'){
      h=newHorse(Object.assign(o,{name:'',sex:sx==='H'?'M':sx,born:2025,g:nhG(80+gauss()*7)}));h.yname=name;kind='YO';
    }else if(kind==='ST'){
      h=newHorse(Object.assign(o,{born:name?2023:2024,g:nhG(80+gauss()*7),broken:true}));
    }else if(kind==='F'){
      h=newHorse(Object.assign(o,{name:'',sex:sx==='H'?'M':sx,born:2026,g:nhG(81+gauss()*7)}));h.yname=name;
    }else{
      const age=fx?2026-fx.born:no<=244?3+rint(3):clamp(4+Math.floor(Math.abs(gauss())*4.5),4,16); // âge inconnu du catalogue enregistré : estimation
      h=newHorse(Object.assign(o,{sex:'F',born:2026-age,g:nhG(80+gauss()*7),bmare:true}));h.ageEst=!fx;
      if(cover&&cover!=='?'){h.preg={sire:cover,due:addDays(mkD(2027,1,1),rint(100)).getTime()}}else h.pregUnknown=true;
      h.histUnknown=true;
    }
    const l=lotFromHorse(h,no,cons,kind,'autumn-2026');l.day=AUT_DAY(no);return l;
  });
}
function buildRealSales(){
  S.lots['autumn-2026']=buildAutumn();
  S.lots['elevage-2026']=DEC_LOTS.map(decLot);S.decFix=2;
}
/* Vente d'Élevage : catalogue officiel Arqana (1 022 lots, absents retirés) */
function fixElevage(){const L=S.lots&&S.lots['elevage-2026'];if(!L||S.decFix>=2)return;
  const mine=L.filter(l=>l.status==='mine');S.lots['elevage-2026']=[...mine,...DEC_LOTS.filter(r=>!mine.some(l=>l.no===r[0])).map(decLot)].sort((a,b)=>a.no-b.no);S.decFix=2}
function decLot([no,sx,ty,name,sire,dam,cover,cons]){{
    const ct=cover?sireT(cover):0;
    let h;
    if(ty==='F'){
      const g=makeGenes(sire,82+gauss()*7,1800*Math.exp(gauss()*.15),.25);
      h=newHorse({name:'',sex:sx,born:2026,sire,dam,g,origin:`Arqana Vente d'Élevage 2026 · lot ${no}`,status:'lot'});
    }else if(ty==='J'){
      const age=6+rint(9);
      const g=makeGenes(sire,82+gauss()*7+(ct-3)*2.5,1800*Math.exp(gauss()*.15),.25);
      h=newHorse({name,sex:'F',born:2026-age,sire,dam,g,origin:`Arqana Vente d'Élevage 2026 · lot ${no}`,status:'lot',bmare:true});h.ageEst=true;
      if(cover==='?')h.pregUnknown=true;else if(cover)h.preg={sire:cover,due:addDays(mkD(2027,1,1),rint(100)).getTime()};
    }else{
      const age=Math.random()<.6?3:4;
      const g=makeGenes(sire,82+gauss()*7,1800*Math.exp(gauss()*.15),.22);
      h=newHorse({name,sex:sx==='M'?'M':'F',born:2026-age,sire,dam,g,origin:`Arqana Vente d'Élevage 2026 · lot ${no}`,status:'lot'});h.ageEst=true;
      realHistory(h);
    }
    return lotFromHorse(h,no,cons,ty==='F'?'F':ty==='J'?'J':'P','elevage-2026');
  }}
function genSaleLots(key){
  const {s,y,d}=saleInfo(key);const lots=[];let no=1;
  const n={feb:36,breeze:28,steeple:24,summer:36,august:40,arc:20,october:50,autumn:40,elevage:50,tatbook1:45,tatfoal:50,tatmares:50,gofforby:45,goffnov:50,gofflondon:18}[s.k]||36;
  const flat=Object.keys(SIRE).filter(k=>sireJ(k)<.55),nh=Object.keys(SIRE).filter(k=>sireJ(k)>=.6);
  const bySire=pool=>{const w={};pool.forEach(k=>w[k]=Math.pow(1.6,sireT(k)));return wpick(w)};
  for(let i=0;i<n;i++){
    const kind=pick(s.kinds);let h;const EN=s.h!=='Arqana';const dam=EN?oppNameX():pick(DAMN)+(Math.random()<.5?'':' II');
    const sire=kind==='O'?pick(nh):bySire(flat);
    const elite=kind==='YE'||kind==='TE';
    const dq=82+gauss()*7+(elite?6:0);
    const g=makeGenes(sire,dq,kind==='O'?2400:1800*Math.exp(gauss()*.15),kind==='O'?.75:.22);
    const sex=kind==='J'||kind==='P'?'F':pick(['M','M','F','H']);
    const born=kind==='F'?y:kind==='Y'||kind==='YE'?y-1:kind==='B'?y-2:kind==='J'?y-6-rint(8):kind==='P'?y-3-rint(2):y-3-rint(kind==='O'?4:2);
    h=newHorse({name:kind==='F'||kind==='Y'||kind==='YE'||kind==='B'?'':EN?oppNameX():pick(NS)+' '+pick(['','II','du Lys','de Brume','Royal','d\'Or']).trim(),sex:kind==='Y'||kind==='YE'||kind==='F'||kind==='B'?(sex==='H'?'M':sex):sex,born,sire,dam,g,origin:`${s.h} ${s.n} ${y} · lot ${no}`,status:'lot',gen:true});
    if(kind==='T'||kind==='TE'||kind==='O'||kind==='P'){realHistory(h);if(kind==='TE'){h.OR=Math.max(h.OR||0,88+rint(18))}}
    if(kind==='O'){h.school=4;h.jruns=2+rint(5);h.ORj=Math.round(h.cur*.92+h.g.jump*14-4+gauss()*3)}
    if(kind==='J'&&Math.random()<.8){const cs=bySire(flat);h.preg={sire:cs,due:addDays(mkD(y+1,1,1),rint(100)).getTime()}}
    lots.push(lotFromHorse(h,no++,s.h==='Arqana'?'Vendeur (catalogue simulé)':pick(s.h==='Goffs'?['Élevage du Kildare','Élevage du Tipperary','Élevage du Kilkenny','Élevage du Meath','Élevage du Limerick']:['Élevage du Suffolk','Élevage du Berkshire','Élevage du Yorkshire','Élevage du Hampshire','Élevage du Gloucestershire'])+' (simulé)',kind,key));
  }
  S.lots[key]=lots;
}
function ensureLots(key){if(!isRealKey(key)){S.lots[key]=(S.lots[key]||[]).filter(l=>l.status==='mine');return S.lots[key]}if(key==='autumn-2026'&&S.lots[key]&&S.lots[key].length<300&&!S.lots[key].some(l=>l.status)&&saleInfo(key).d>addDays(now(),-7)){S.lots[key]=buildAutumn()}if(!S.lots[key]){if(key==='autumn-2026'||key==='elevage-2026')buildRealSales();else genSaleLots(key)}return S.lots[key]}
function resolveSales(){
  Object.keys(S.lots).forEach(key=>{
    if(!thisWeekSale(key)||REAL_KEYS.includes(key))return;
    S.lots[key].forEach(l=>{if(l.status)return;const top=[...l.rivals].sort((a,b)=>b.max-a.max);
      if(top[0]&&top[0].max>=l.start){l.status='sold';l.buyer=top[0].n;l.price=nice(Math.min(top[0].max,Math.max(l.start,(top[1]?top[1].max:l.start)*1.05)))}else l.status='rav'});
  });
  // nos chevaux consignés
  S.horses.filter(h=>h.forSale&&thisWeekSale(h.forSale.key)).forEach(h=>{
    const si=saleInfo(h.forSale.key);
    const price=nice(mkt(h)*Math.exp(gauss()*.22));
    if(price<(h.forSale.reserve||0)){addLog(`${disp(h)} racheté à la ${si.s.n} (frais)`,-Math.max(500,h.forSale.reserve*.01),'ventes');news(`${disp(h)} n'a pas atteint ton prix de réserve à la ${si.s.n} : racheté.`,'sale');h.forSale=null;return}
    addLog(`Vente de ${disp(h)} · ${si.s.n}`,price*.95-800,'ventes');
    news(`${disp(h)} adjugé${fe(h)} ${eur(price)} à la ${si.s.n} (${pick(BIDDERS)}).`,'sale');
    removeHorse(h,'Vendu '+eur(price));
  });
}
function removeHorse(h,why){S.past.unshift({name:disp(h),why,d:S.wk,earn:h.earn,wins:h.wins});S.horses=S.horses.filter(x=>x!==h);S.entries=S.entries.filter(e=>e.hid!==h.id)}

/* ---------- Programme de courses ---------- */
const seasonOf=m=>m<=1||m===11?'w':m<=5?'sp':m<=7?'su':'au';
const CLF={MA:{l:'Maiden',lvl:62,tot:20000},RE:{l:'Réclamer',lvl:52,tot:14000},HA:{l:'Handicap',tot:26000},C2:{l:'Classe 2',lvl:80,tot:30000},C1:{l:'Classe 1',lvl:88,tot:40000},L:{l:'Listed',lvl:96,tot:55000},G3:{l:'Groupe 3',lvl:102,tot:80000},G2:{l:'Groupe 2',lvl:108,tot:130000},G1:{l:'Groupe 1',lvl:115,tot:400000}};
const CLO={MA:{l:'Débutants',lvl:72,tot:22000},RE:{l:'Réclamer',lvl:62,tot:15000},HA:{l:'Handicap',tot:32000},C2:{l:'Classe 2',lvl:88,tot:36000},C1:{l:'Classe 1',lvl:92,tot:45000},L:{l:'Listed',lvl:98,tot:55000},G3:{l:'Groupe 3',lvl:105,tot:85000},G2:{l:'Groupe 2',lvl:111,tot:130000},G1:{l:'Groupe 1',lvl:118,tot:350000}};
const CLRK={MA:0,RE:0,HA:1,C2:1,C1:1,L:2,G3:3,G2:4,G1:6};
const discLab={P:'Plat',H:'Haies',S:'Steeple-chase',C:'Cross-country'};
function goingFor(m,surf){if(surf==='PSF')return ['PSF',-.4];const s=seasonOf(m);const w={w:[0,1,3,3,2,2],sp:[1,3,3,2,1,.5],su:[3,3,2,1,.3,.2],au:[1,2,3,2,1,1]}[s];const i=+wpick(Object.fromEntries(w.map((x,i)=>[i,x])));return GOING[i]}
function genWeek(){if(typeof trimPoolUse==='function')trimPoolUse();if(RT_ON()){const keep=(S.races||[]).filter(r=>r.real&&!r.ran&&(r.date>=now().getTime()||S.entries.some(e=>e.rid===r.id)));const map={};keep.forEach((r,i)=>{map[r.id]=i;r.id=i});S.entries=S.entries.filter(e=>map[e.rid]!=null).map(e=>({...e,rid:map[e.rid]}));S.races=keep}else S.races=buildProgram();S.progV=2;S.claims=[];genAds();if(RT_ON())refreshRealWeek()}
function genAds(){S.ads=[];return; // plus d'annonces inventées : achat à l'amiable par offre sur de vrais chevaux (amiable.js)
  const out=[];const n=3+rint(3);const flat=Object.keys(SIRE).filter(k=>sireJ(k)<.55),nh=Object.keys(SIRE).filter(k=>sireJ(k)>=.6);
  for(let i=0;i<n;i++){const jump=Math.random()<.35;const sire=pick(jump?nh:flat);const age=jump?3+rint(5):2+rint(4);
    const g=makeGenes(sire,80+gauss()*6,jump?2400:1800*Math.exp(gauss()*.15),jump?.75:.22);
    const h=newHorse({name:pick(NS)+(Math.random()<.4?' '+pick(['II','Royal','d\'Or','du Lys','Star']):''),sex:pick(['M','F','H','H']),born:curY()-age,sire,dam:pick(DAMN),g,origin:'Annonce · vente à l\'amiable',status:'lot',broken:true});
    if(age>=2){realHistory(h);if(jump){h.school=4;h.jruns=2+rint(5);h.ORj=Math.round(h.cur*.92+h.g.jump*14-4+gauss()*3)}}
    S.nid--;out.push({h,price:nice(mkt(h)*rand(.95,1.3)),seller:pick(['Écurie de Chantilly','Propriétaire du Sud-Ouest','Entraîneur de Pau','Haras normand','Écurie belge','Agent anglais']),why:pick(['Changement de projet','Le propriétaire réduit son effectif','Cherche un nouveau challenge','Mieux adapté à un autre programme','Vente pour raisons familiales'])})}
  S.ads=out;
}
const PLACES2=['Prix de la Touques','Prix de Villers','Prix de Bénerville','Prix de Tourgéville','Prix de Lisieux','Prix de Honfleur','Prix de Cabourg','Prix de la Côte Fleurie','Prix de Houlgate','Prix de Dives','Prix de Beuvron','Prix de Cambremer','Prix de Livarot','Prix de Falaise','Prix de Bayeux','Prix de Trouville','Prix de Blonville','Prix de Saint-Gatien','Prix de Canapville','Prix de Gouvieux','Prix de Lamorlaye','Prix de Coye','Prix de Vineuil','Prix d\'Avilly','Prix de Senlis','Prix de la Seine','Prix des Lilas','Prix du Bois','Prix des Tuileries','Prix de la Muette','Prix de Saint-Germain','Prix de Rueil','Prix de Marly','Prix de Bagatelle','Prix du Ranelagh','Prix de Bourgogne','Prix du Béarn','Prix des Pyrénées','Prix de Biarritz','Prix du Médoc','Prix de Provence','Prix de la Camargue','Prix d\'Aquitaine','Prix du Limousin','Prix de Bretagne','Prix de Picardie','Prix de l\'Oise','Prix des Ardennes','Prix du Vexin','Prix de la Brie','Prix de Sologne','Prix du Perche','Prix de Normandie','Prix des Charentes','Prix de Touraine','Prix d\'Anjou','Prix du Berry','Prix de Gascogne','Prix du Quercy','Prix de Lorraine'];
function genFlat(t,m,se){
  const big=BIG_FLAT.includes(t);
  let cls=wpick(se==='w'?{MA:3,RE:2,HA:4,C2:2,L:.4}:{MA:3,RE:1.5,HA:3.5,C2:2,C1:1.2,L:1,G3:big?.7:0,G2:big?.35:0});
  const two=m>=4&&Math.random()<(m>=6?.35:.2);
  let age=two?'2':cls==='HA'?pick(['3','3+','4+']):cls==='MA'?'3':pick(['3','3+','4+','3+']);
  if(cls==='RE'&&!two)age=pick(['3+','4+']);
  const dist=two?pick([1000,1200,1200,1400,1600]):pick([1200,1400,1600,1600,1800,1900,2000,2100,2400,2400,2800,3000]);
  const C=CLF[cls];let lvl=C.lvl,band=null;
  if(cls==='HA'){const b=pick([[40,62],[52,72],[62,80],[72,88],[80,96]]);band=b;lvl=(b[0]+b[1])/2}
  if(two&&lvl)lvl-=6;
  const tot=C.tot*(big?1.25:t==='Deauville'||t==='Chantilly'?1.1:.8)*(cls==='HA'?(1+(lvl-60)/60):1);
  return {disc:'P',d:dist,c:cls,age,band,lvl,tot:nice(tot),claim:cls==='RE'?pick([8000,10000,12000,15000,20000]):0};
}
function genJump(t,m,se){
  const disc=wpick(t==='Auteuil'?{H:5,S:4,C:0}:t==='Pau'||t==='Compiègne'||t==='Fontainebleau'?{H:5,S:3,C:1.2}:{H:6,S:3,C:.4});
  const cls=wpick(t==='Auteuil'?{MA:2.5,HA:3,C2:2,L:1.2,G3:.7,G2:.4}:{MA:3,RE:1.4,HA:3,C2:2,L:.5});
  let age;
  if(disc==='H')age=m>=2&&m<=10&&Math.random()<.35?'3':pick(['4','4+','5+']);else if(disc==='S')age=pick(['4','5+','5+']);else age=pick(['4+','5+']);
  const d=disc==='H'?pick([3500,3600,3800,4000,4300]):disc==='S'?pick([3500,3800,4000,4400,4700]):pick([4500,5000,5500]);
  const C=CLO[cls];let lvl=C.lvl,band=null;
  if(cls==='HA'){const b=pick([[60,78],[70,88],[80,98],[90,108]]);band=b;lvl=(b[0]+b[1])/2}
  if(age==='3')lvl-=6;
  const tot=C.tot*(t==='Auteuil'?1.4:t==='Pau'?1.1:.9)*(cls==='HA'?(1+(lvl-70)/70):1);
  return {disc,d,c:cls,age,band,lvl,tot:nice(tot),claim:cls==='RE'?pick([10000,12000,15000]):0};
}
const isJ=r=>r.disc!=='P';
const RL=r=>(isJ(r)?CLO:CLF)[r.c].l;
function eligible(h,r){
  if(r.real&&typeof RT_ON==='function'&&RT_ON()&&!r.ran&&Date.now()>r.date+(r.tm-parisOff(r.date))*60000-ENTRY_H*3600e3)return 'Engagements clos : il faut engager au moins 48 h avant la course';
  if(h.status!=='training')return 'Pas à l\'entraînement';
  if(h.inj>0)return 'Blessé';
  if(!h.name)return 'Pas encore baptisé';
  if(h.broken===false)return 'En débourrage';
  if(S.entries.some(e=>e.hid===h.id))return 'Déjà engagé cette semaine';
  if(h.forSale&&thisWeekSale(h.forSale.key))return 'Passe en vente cette semaine';
  const a=ageAt(h,new Date(r.date)),tr=T(h.trainer);
  if(r.age==='2'&&a!==2)return 'Réservé aux 2 ans';
  if(r.age==='3'&&a!==3)return 'Réservé aux 3 ans';
  if(r.age==='4'&&a!==4)return 'Réservé aux 4 ans';
  if(r.age==='2+'&&a<2)return 'Trop jeune';
  if(r.age==='3+'&&a<3)return '3 ans et plus';
  if(r.age==='4+'&&a<4)return '4 ans et plus';
  if(r.age==='5+'&&a<5)return '5 ans et plus';
  if(r.sex==='M'&&h.sex!=='M')return 'Mâles entiers seulement';
  if(r.sex==='MH'&&h.sex==='F')return 'Mâles et hongres seulement';
  if(r.sex==='noH'&&h.sex==='H')return 'Hongres exclus';
  if(r.inedit&&h.runs>0)return 'Réservé aux chevaux qui n\'ont jamais couru';
  if(r.maiden&&(isJ(r)?h.jwins>0:h.wins>0))return 'Réservé aux chevaux qui n\'ont jamais gagné';
  if(r.raced&&!h.runs)return 'Il faut avoir déjà couru';
  {const m=String(r.age||'').match(/^(\d+)\+$/);if(m&&a<+m[1])return m[1]+' ans et plus';const n=String(r.age||'').match(/^(\d+)$/);if(n&&a!==+n[1])return 'Réservé aux '+n[1]+' ans'}
  if(r.sex==='F'&&h.sex!=='F')return 'Femelles seulement';
  if(r.c==='G1'&&(r.age==='2'||r.age==='3')&&h.sex==='H')return 'Hongres exclus des classiques';
  if(isJ(r)){if(!tr||!tr.d.includes('O'))return 'Il faut un entraîneur d\'obstacle';if(h.school<4)return 'Pas encore qualifié sur les obstacles';if(r.c==='MA'&&h.jwins>0)return 'Déjà gagnant en obstacle';if(r.band&&(h.ORj==null||h.ORj>r.band[1]+1))return h.ORj==null?'Pas de valeur obstacle (3 courses)':'Valeur trop élevée'}
  else{if(!tr||!tr.d.includes('P'))return 'Il faut un entraîneur de plat';if(r.c==='MA'&&h.wins-h.jwins>0)return 'Déjà gagnant';if(r.band&&(h.OR==null||h.OR>r.band[1]+1))return h.OR==null?'Pas de valeur (3 courses)':'Valeur trop élevée'}
  if(r.real&&r.c==='HA'){const v=isJ(r)?h.ORj:h.OR;if(v==null||!isFinite(v))return isJ(r)?'Pas de valeur obstacle : il faut 3 courses en obstacle pour courir un handicap':'Pas de valeur : il faut 3 courses pour courir un handicap'}
  if(r.real&&r.c==='MA'&&(isJ(r)?h.jwins>0:h.wins-h.jwins>0))return 'Déjà gagnant : les maidens sont pour les chevaux qui n\'ont jamais gagné';
  return '';
}
function abilityAt(h,r){
  const a0=h.cur,age=ageAt(h,new Date(r.date));let a;
  if(!isJ(r))a=a0-Math.abs(Math.log2(r.d/h.g.dist))*12;
  else{a=a0*.92+h.g.jump*14-5+Math.min(h.jruns,8)*.7+(age>=5?2:age===4?0:-4)-(age>=9?(age-8)*2:0);
    a-=Math.abs(Math.log2(r.d/(h.g.dist*2.1)))*8;if(r.disc==='S')a+=(h.g.jump-.6)*6}
  if(r.surf==='PSF')a+=h.g.psf*3;else a-=Math.abs(r.gv-h.g.going)*4;
  a-=(100-h.fit)*.12;
  return a;
}
/* ---------- Modèle de course ----------
   Performance du jour = niveau de base (pedigree → potentiel, âge, entraînement)
     + adéquation (distance, terrain, piste, forme, corde, hippodrome préféré, fraîcheur, lassitude, œillères)
     + jockey (−1,5 à +1,5) + entraîneur (−1 à +1, +1,5 en Groupe pour les grandes écuries)
     + scénario de course : train (lent / normal / rapide) selon le nombre de chevaux qui veulent mener,
       consigne donnée au jockey, risque d'être enfermé pour les chevaux qui attendent
     − poids en handicap (90 % de l'écart de valeur)
     + chance du jour, 7 % de « jour sans », 4 % de « course de sa vie », et une course sur six plus folle. */
const luckSd=(mental,jk)=>4.6+(1-mental)*2.4+(1-jk)*1.4;
const WADJ=.9;
const TACTICS={auto:'Laisser faire le jockey',front:'Aller devant',mid:'Suivre au milieu',hold:'Attendre à l\'arrière'};
const TACV={front:.05,mid:.5,hold:.95};
const styleLab=s=>s<.33?'Aime aller devant':s<.66?'Court au milieu du peloton':'Finisseur, aime attendre';
function ensureTraits(h){const g=h.g;
  if(g.style==null){g.style=Math.random();g.blink=gauss()*1.6;g.fresh=gauss();g.fav=pick(['Deauville','ParisLongchamp','Chantilly','Saint-Cloud','Compiègne','Auteuil','Pau','Clairefontaine','Lyon-Parilly','Cagnes-sur-Mer']);}
  if(!h.known)h.known={};if(h.broken==null)h.broken=true;if(!h.cg&&h.ci!=null&&h.sex)ensureCoat(h);return g}
function paceOf(stys){const lead=stys.filter(s=>s<.22).length;return lead<=1?-1:lead>=4?1:0}
const PACELAB={'-1':'Train lent attendu','0':'Train normal attendu','1':'Train rapide attendu'};
function drawPerf(x,hx,mad,pace){
  let p=x.base+gauss()*Math.hypot(luckSd(x.mental,x.jks)*(mad||1),hx||0);
  p+=(pace||0)*((x.sty??.5)-.5)*5;
  x.trouble=false;if(x.sty>.6&&Math.random()<.13*(1.35-x.jks)){p-=rand(2,6);x.trouble=true}
  const u=Math.random();if(u<.07)p-=rand(5,12);else if(u<.11)p+=rand(4,10);return p}
const ENTRY_H=48; /* engagement au plus tard 48 h avant le départ */
function ensureField(r){
  if(r.field)return r.field;
  if(r.real&&r.run&&r.run.length){r.field=realField(r);return r.field}
  if(r.real)return []; /* vraie course : on attend les vrais partants, on n'en invente pas */
  const ry=yearOf(new Date(r.date));const nO=isJ(r)?8+rint(7):7+rint(8)-(r.c==='G1'?2:0);
  const names=new Set(S.horses.map(h=>h.name));const sires=Object.keys(SIRE).filter(k=>isJ(r)?sireJ(k)>=.5:sireJ(k)<.55);
  const jpool=jkPool(r).filter(j=>!(S.firstJk&&(S.firstJk.P===j.id||S.firstJk.O===j.id)));const F=[];const X=(r.cty||'FR')!=='FR';
  const cr=(r.c[0]==='G'||r.feat)?shuffle(probables(r,true)).slice(0,r.c==='G1'?3:r.c==='G2'?2:1):[];
  cr.forEach(c=>{names.add(c.n);const age=ry-c.born;const v=c.v-(isJ(r)?(age>=10?(age-9)*2:0):(age>=6?(age-5)*2:age===3&&new Date(r.date).getUTCMonth()<6?3:0));
    const jk=JOCKEYS.find(j=>j.n===c.j);const taken=F.some(f=>f.jk===c.j);const alt=jpool.filter(q=>!F.some(f=>f.jk===q.n));
    F.push({name:c.n,real:c,sire:'',silk:silkRand(),ci:rint(5),OR:v,tr:v-Math.abs(Math.log2(r.d/c.dist))*10,mental:.85,jks:jk&&!taken?jk.skill:.8,jk:c.j&&!taken?c.j:(alt[0]?alt[0].n:''),sty:Math.random(),age})});
  const sd=r.c==='G1'?3:r.c[0]==='G'||r.c==='L'?3.5:4.5;
  const ageFor=()=>({'2':2,'3':3,'4':4,'2+':2+rint(4),'3+':3+rint(3),'4+':4+rint(3),'5+':5+rint(4)}[r.age]||4);
  for(let i=F.length;i<nO;i++){let n;const pe=poolPick(r,names);if(pe)n=pe[0];else do n=X?oppNameX():OPPN();while(names.has(n));names.add(n);
    const left=jpool.filter(q=>!F.some(f=>f.jk===q.n));const j=left.length?left[Math.min(left.length-1,Math.floor(Math.pow(Math.random(),1.4)*left.length))]:{n:'',skill:.35};
    const OR=r.band?rand(r.band[0],r.band[1]):null;
    const tr=r.band?OR+gauss()*3:pe?pe[2]+gauss()*3:r.lvl+gauss()*sd;
    F.push({name:n,sire:pick(sires),silk:silkRand(),ci:rint(5),OR:OR==null?tr:OR,tr:tr-Math.abs(gauss())*1.5,mental:clamp(.65+gauss()*.15,.3,1),jks:j.skill,jk:j.n,sty:Math.random(),age:pe?yearOf(new Date(r.date))-pe[3]:ageFor(),sex:r.sex||(pe&&pe[4])||pick(['M','F','H']),real:!!pe});}
  r.field=F;return F;
}
function oppBase(f,r){return f.tr+(f.jks*3-1.5)-(r.band?(f.OR-r.lvl)*WADJ:0)}
function weeksOff(h){return h.lastRun?(S.wk-h.lastRun)/(7*DAY):99}
function recentRuns(h){return h.perfs.filter(p=>p.d>S.wk-42*DAY).length}
function drawAdj(r,stall,n){if(isJ(r)||r.d>1600||!stall)return 0;return (.5-(stall-1)/Math.max(1,n-1))*(r.d<=1200?2:1.2)}
function myBase(h,r,jk,e){const g=ensureTraits(h);const tr=T(h.trainer);const off=isJ(r)?h.ORj:h.OR;e=e||{};
  let b=abilityAt(h,r)+(jk?jk.skill*3-1.5:0)+(tr?tr.skill*2-1+(tr.g&&r.c[0]==='G'?1.5:0):0)-(r.band&&off!=null?(off-r.lvl)*WADJ:0);
  if(e.tac&&e.tac!=='auto')b-=Math.abs(TACV[e.tac]-g.style)*5*(1.25-g.mental);
  if(e.blink)b+=g.blink;
  if(weeksOff(h)>=8)b+=g.fresh*1.5;
  if(r.t===g.fav)b+=2;
  const rr=recentRuns(h);if(rr>=3)b-=(rr-2)*2;
  b+=drawAdj(r,e.stall,(r.field?r.field.length:10)+1);
  return b}
const mySty=(h,e)=>e&&e.tac&&e.tac!=='auto'?TACV[e.tac]:ensureTraits(h).style;
function winOdds(r,extra){
  const F=ensureField(r);const xs=F.map(f=>({k:f.name,base:oppBase(f,r),mental:f.mental,jks:f.jks,sty:f.sty}));
  (extra||[]).forEach(x=>xs.push(x));
  const pace=paceOf(xs.map(x=>x.sty));
  const wins=new Array(xs.length).fill(0),N=500;
  const hx=r.band?2.2:0;for(let n=0;n<N;n++){const mad=Math.random()<.15?1.5:1;let b=-1e9,bi=0;xs.forEach((x,i)=>{const p=drawPerf(x,hx,mad,pace);if(p>b){b=p;bi=i}});wins[bi]++}
  return xs.map((x,i)=>({k:x.k,p:(wins[i]+.5)/(N+1)}));
}
const cote=p=>{const o=Math.max(1.1,.85/p);return o<2?o.toFixed(1).replace('.',',')+'/1':o<10?Math.round(o*2)/2+'/1':Math.round(o)+'/1'};
function bestJk(r){return jkPool(r).filter(j=>jkFree(j,r)).sort((a,b)=>b.skill-a.skill)[0]}
function prognosis(h,r,jkid,e){
  const jk=jkid?J(jkid):bestJk(r);e=e||{};
  const o=winOdds(r,[{k:'me',base:myBase(h,r,jk,e),mental:h.g.mental,jks:jk?jk.skill:.5,sty:mySty(h,e)}]);
  const me=o.find(x=>x.k==='me');const rank=o.filter(x=>x.p>me.p).length+1;
  const lab=rank===1&&me.p>.25?'Favori':me.p>.15?'Belle chance':me.p>.07?'Chance régulière':me.p>.025?'Outsider':'Mission difficile';
  return [r.real?lab:`${lab} · cote ≈ ${cote(me.p)}`,me.p>.15?'pos':me.p<.025?'neg':'',me.p];
}
function paceForecast(r,e,h){const F=ensureField(r);return paceOf([...F.map(f=>f.sty),...(h?[mySty(h,e)]:[])])}
const kgOf=(r,h)=>{const off=isJ(r)?h.ORj:h.OR;let k;
  if(r.band&&off!=null)k=(isJ(r)?62:51)+(off-r.band[0])/Math.max(1,r.band[1]-r.band[0])*(isJ(r)?10:9);
  else k=isJ(r)?(r.disc==='S'?67:66):(ageAt(h,new Date(r.date))===2?56:ageAt(h,new Date(r.date))===3?57:58);
  if(h.sex==='F')k-=isJ(r)?2:1.5;return (Math.round(k*2)/2).toFixed(1).replace('.0','').replace('.',',')+' kg'};

/* ---------- Course ---------- */
const OPPN=()=>Math.random()<.5?pick(NS):pick(NA)+' '+pick(NB);
const silkRand=()=>{const C=COLORS.map(c=>c[1]);const b=pick(C);let pc;do pc=pick(C);while(pc===b);return {b,s:Math.random()<.5?b:pick(C),c:pick(C),p:pick(BODYP)[0],sp:pick(SLEEVEP)[0],cp:pick(CAPP)[0],pc}};
function runRace(r){
  const F=ensureField(r);const mine=S.entries.filter(e=>e.rid===r.id);
  const hx=r.band?2.2:0;const mad=Math.random()<.15?1.5:1;r.mad=mad>1;
  const field=F.map(f=>({...f,base:oppBase(f,r)}));
  mine.forEach(e=>{const h=H(e.hid),jk=J(e.jk);
    field.push({name:h.name,sire:h.sire,hid:h.id,ci:h.ci,jk:jk?jk.n:'',mental:h.g.mental,jks:jk?jk.skill:.5,base:myBase(h,r,jk,e),sty:mySty(h,e),e,fitPre:h.fit,wOff:weeksOff(h),rr:recentRuns(h)})});
  const pace=paceOf(field.map(x=>x.sty));r.pace=pace;
  field.forEach(x=>{x.perf=drawPerf(x,hx,mad,pace);if(x.hid){const h=H(x.hid);x.perf+=workBonus(h,r);const off=isJ(r)?h.ORj:h.OR;x.raw=x.perf+(r.band&&off!=null?(off-r.lvl)*WADJ:0)}});
  if(isJ(r))field.forEach(f=>{const h=f.hid?H(f.hid):null;
    let p=.03+(r.disc==='S'?.025:r.disc==='C'?.02:0)-(f.jks-.5)*.02;if(h)p+=(1-h.g.jump)*.05+(h.jruns<2?.02:0)+(1-h.fit/100)*.03+fallAdj(h,r);p=Math.max(.005,p);
    if(Math.random()<p){f.fell=true;f.fallAt=rand(.15,.92)}});
  const odds=winOdds(r,mine.map(e=>{const h=H(e.hid),jk=J(e.jk);return {k:h.name,base:myBase(h,r,jk,e),mental:h.g.mental,jks:jk?jk.skill:.5,sty:mySty(h,e)}}));
  field.forEach(f=>{const o=odds.find(x=>x.k===f.name);f.cote=o&&!r.real?cote(o.p):''});
  let order=[...field].sort((a,b)=>(a.fell?1:0)-(b.fell?1:0)||b.perf-a.perf);
  if(r.real){field.filter(f=>!f.hid).forEach(f=>f.fell=false);const ro=applyRealArrival(r,field.filter(f=>!f.fell));if(ro)order=[...ro,...field.filter(f=>f.fell)]}
  const lanes=shuffle(field);lanes.forEach((f,i)=>f.no=i+1);
  const max=order[0].perf;
  order.forEach((f,i)=>{f.pos=f.fell?0:i+1;f.T=1+(max-f.perf)*.0013;f.a=(.5-f.sty)*22/r.d+rand(-.5,.5)*8/r.d;f.gap=f.fell?'Tombé':i?margin(order[i-1].perf-f.perf):''});
  // réclamations posées sur des adversaires
  (S.claims||[]).filter(c=>c.rid===r.id).forEach(c=>{const f=field.find(x=>x.name===c.name&&!x.hid);if(f)claimHorse(f,r,c.price)});
  return {r,lanes,order:order.map(f=>f.no)};
}
function claimHorse(f,r,price){
  if(f.real){const J_=isJ(r);const sire=Object.keys(SIRE).find(s=>J_?sireJ(s)>=.6:sireJ(s)<.4)||Object.keys(SIRE)[0];const g=makeGenes(sire,80,J_?2400:r.d,J_?.75:.2);g.pot=f.tr+rand(0,3);if(J_)g.jump=Math.max(g.jump,.75);
    const h=newHorse({name:f.name,sex:'H',born:curY()-(f.age||4),sire:'',dam:'',g,ci:f.ci,origin:`Réclamé · ${r.n} (${r.t})${f.trn?' · ex-'+f.trn:''}`,status:'repos',price,broken:true});
    h.cur=f.tr;if(J_){h.ORj=Math.round(f.tr);h.school=6}else h.OR=Math.round(f.tr);h.pedUnknown=true;h.histUnknown=true;h.ageEst=!f.age;h.anchor={v:price,d:sunday().getTime(),z:clamp(gauss()*.5,-2,2)};
    ensureTraits(h);S.horses.push(h);addLog(`Réclamation de ${f.name} · ${r.n}`,-price,'achats');news(`Tu as réclamé ${f.name} pour ${eur(price)} après le ${r.n}. Choisis-lui un entraîneur.`,'sale');return}
  const age=f.age||4;const sire=f.sire||pick(Object.keys(SIRE));
  const g=makeGenes(sire,80,isJ(r)?2400:r.d,isJ(r)?.7:.25);g.dist=isJ(r)?g.dist:r.d*Math.exp(gauss()*.1);
  const tr=f.tr;g.pot=Math.max(tr+rand(0,4),g.pot*0+tr+1);
  const h=newHorse({name:f.name,sex:f.sex||'H',born:curY()-age,sire,dam:pick(DAMN),g,ci:f.ci,origin:`Réclamé · ${r.n} (${r.t})`,status:'repos',price,broken:true});
  h.cur=tr;h.OR=isJ(r)?null:Math.round(f.OR);h.ORj=isJ(r)?Math.round(f.OR):null;h.runs=5+rint(10);h.wins=rint(3);h.simulated=true;if(isJ(r)){h.school=4;h.jruns=h.runs}
  ensureTraits(h);S.horses.push(h);addLog(`Réclamation de ${f.name} · ${r.n}`,-price,'achats');
  news(`Tu as réclamé ${f.name} pour ${eur(price)} après le ${r.n}. Choisis-lui un entraîneur.`,'sale');
}
function margin(d){return d<.35?'nez':d<.7?'courte tête':d<1.1?'tête':d<1.7?'encolure':d<2.6?'1/2 longueur':d<3.6?'3/4 de longueur':(Math.round(d/3.2*2)/2).toString().replace('.',',')+' long.'}
function applyResult(res){
  const r=res.r;
  res.lanes.filter(f=>f.hid).forEach(f=>{
    const h=H(f.hid);if(!h)return;const e=S.entries.find(x=>x.hid===h.id);const jk=J(e.jk);
    const J_=isJ(r);
    h.runs++;if(J_)h.jruns++;h.fit=Math.max(15,h.fit-(J_?35:28));h.lastRun=S.wk;
    const prize=f.pos>=1&&f.pos<=5?r.tot*SHARE[f.pos-1]:0;f.prize=prize;
    if(prize){const net=prize*.775;addLog(`${f.pos===1?'Victoire':f.pos+'e'} de ${h.name} · ${r.n} (après 8,5 % jockey et 14 % entraîneur)`,net,'gains');h.earn+=net;S.stats.earn+=net;
      if(h.homebred){addLog(`Prime à l'éleveur · ${h.name}`,prize*.13,'gains');}}
    ensureTraits(h);const e0=f.e||{};const kn0=JSON.stringify(h.known||{});f.orB=isJ(r)?h.ORj:h.OR;f.fitA=h.fit;f.bestB=h.bestRaw==null?-1:h.bestRaw;
    if(e0.blink&&!h.known.blink)h.known.blink=true;
    if(f.wOff>=8&&f.wOff<99)h.known.fresh=true;
    if(r.t===h.g.fav)h.known.fav=true;
    if(h.runs>=2)h.known.style=true;
    f.comment=jockeyComment(h,r,f,res,jk);h.perfs.unshift({d:r.date,n:r.n,t:r.t,c:r.c,disc:r.disc,dist:r.d,going:r.going,pos:f.fell?'T':f.pos,of:res.lanes.length,jk:jk?jk.n:'',feat:!!r.feat,com:f.comment});
    if(h.perfs.length>40)h.perfs.length=40;
    if(f.pos===1){h.wins++;if(J_)h.jwins++;S.stats.wins++;const rk=CLRK[r.c];h.bt=Math.max(h.bt,rk);if(r.c==='G1')S.stats.g1++;
      news(`${h.name} gagne le ${r.n} (${RL(r)}) à ${r.t}${r.c==='G1'?' !':''}`,'win')}
    else if(f.fell)news(`${h.name} est tombé dans le ${r.n}.`,'bad');
    else if(f.pos<=3)news(`${h.name} ${f.pos}e du ${r.n} à ${r.t}.`,'place');
    if(f.pos>=1&&f.pos<=3){h.places+=f.pos>1?1:0;const sc=CLRK[r.c]*10-f.pos+(r.feat?5:0);if(sc>h.bestS){h.bestS=sc;h.best=`${f.pos===1?'1er':f.pos+'e'} ${r.n} (${RL(r)}${r.c[0]==='G'||r.c==='L'?'':''}) ${yearOf(new Date(r.date))}`}}
    // valeur officielle
    if(!f.fell){const key=J_?'ORj':'OR';const nRuns=J_?h.jruns:h.runs-h.jruns;const pr=f.raw;
      if(h[key]==null){if(nRuns>=3||f.pos===1)h[key]=Math.round(clamp(pr,40,130))}
      else h[key]=Math.round(h[key]+clamp((pr-h[key])*.4,-4,f.pos===1?7:5))}
    f.orA=J_?h.ORj:h.OR;if(!f.fell&&f.raw!=null){f.pr=Math.round(f.raw);if(f.pr>(h.bestRaw==null?-1:h.bestRaw))h.bestRaw=f.pr}
    f.newKnown=Object.keys(h.known||{}).filter(k=>h.known[k]&&!JSON.parse(kn0)[k]);
    // blessure
    const pInj=.015+(100-h.fit)*.0004+(1-h.g.sound)*.03+(f.fell?.25:0);
    if(Math.random()<pInj){const w=3+rint(f.fell?16:10);h.inj=w;const vet=nice(1500+w*400);addLog(`Frais vétérinaires · ${h.name}`,-vet,'frais');news(`${h.name} s'est blessé${fe(h)} : ${w} semaines d'arrêt.`,'bad')}
    // réclamer
    {const ce=S.entries.find(e=>e.rid===r.id&&e.hid===h.id);const cp=(ce&&ce.claim)||r.claim;if(cp){const v=mkt(h);const p=clamp((v-cp)/cp*.5+.1,.02,.6);if(Math.random()<p){addLog(`${h.name} réclamé`,cp,'ventes');news(`${h.name} a été réclamé${fe(h)} pour ${eur(cp)} après le ${r.n}.`,'sale');removeHorse(h,'Réclamé '+eur(cp))}}}
  });
}

/* ---------- Élevage ---------- */
const inSeason=()=>{const d=sunday(),m=d.getUTCMonth(),dd=d.getUTCDate();return (m===1&&dd>=10)||(m>=2&&m<=5)};
function cover(mare,sire){
  const own=S.horses.find(h=>h.status==='stallion'&&h.name===sire);
  const fee=own?0:feeOf(sire);
  if(fee)addLog(`Saillie de ${mare.name} par ${sire}`,-fee,'elevage');
  mare.cover={sire,date:S.wk,check:addDays(now(),21).getTime()};
  news(`${mare.name} saillie par ${sire}${fee?' ('+eur(fee)+')':''}. Échographie dans 3 semaines.`,'breed');
}
/* Réservation de saillie : on inscrit la jument hors saison, la saillie est faite (et payée) à l'ouverture de la monte. */
function bookCover(mare,sire){mare.resa={sire,at:now().getTime()};news(`Saillie de ${mare.name} par ${sire} réservée : elle sera faite dès l'ouverture de la monte.`,'breed')}
function doResa(h){
  if(!h.resa||h.status!=='broodmare'||h.preg||h.cover||!inSeason())return;
  const sire=h.resa.sire;h.resa=null;
  const own=S.horses.find(x=>x.status==='stallion'&&x.name===sire);
  if(!own&&!canPay(feeOf(sire))){news(`Saillie de ${h.name} par ${sire} annulée : pas assez d'argent pour payer ${eur(feeOf(sire))}.`,'bad');return}
  cover(h,sire);
}
function stallionBook(h){
  const q=Math.max(h.OR||0,h.ORj||0)+h.bt*2+sireT(h.sire)*2;
  const demand=clamp((q-95)*2.2+20,4,140);const fair=mkt(h)/55;const k=clamp(fair/Math.max(1000,h.fee),.15,1.6);
  return Math.round(demand*k*rand(.8,1.15));
}

/* ---------- Semaine ---------- */
function weekCost(h){
  if(h.status==='debourrage')return brkCostMonth(h)*12/52;
  if(h.status==='training'){const t=T(h.trainer);return (t?t.fee:2000)*12/52}
  const F=typeof farmOf==='function'&&farmOf();if(F&&inFarm(h))return perEff(F)*12/52;
  if(h.status==='stallion')return 3000*12/52;
  return 750*12/52;
}
/* Catalogues des ventes passées : on ne garde que tes lots (sinon la sauvegarde grossit sans fin). */
function pruneLots(force){Object.keys(S.lots||{}).forEach(k=>{const si=saleInfo(k);if(!si.s)return;const age=(now()-si.d)/DAY;
  if(age>(isRealKey(k)?42:14)||(force&&age>0)){S.lots[k]=S.lots[k].filter(l=>l.status==='mine').map(l=>({key:l.key,no:l.no,kind:l.kind,status:l.status,price:l.price,real:l.real,h:{name:l.h.name,sire:l.h.sire,dam:l.h.dam,sex:l.h.sex,born:l.h.born}}))}})}
const fe=h=>h&&(h.sex==='F'||h.sex==='J')?'e':'';
const isRealKey=k=>REAL_KEYS.includes(k);
function advanceWeek(){
  if(S.over)return;
  const results=[];
  pruneLots();
  S.races.forEach(r=>{if(S.entries.some(e=>e.rid===r.id)){const res=runRace(r);applyResult(res);results.push(res)}});
  resolveSales();
  let pens=0;S.horses.forEach(h=>pens+=weekCost(h));if(pens)addLog('Pensions de la semaine (entraînement, haras)',-pens,'pension');farmWeek();{const rw=retainWeek();if(rw)addLog('Contrats de premier jockey',-rw,'courses')}
  const mon=now(),sun=sunday();
  S.horses.slice().forEach(h=>{
    const age=ageAt(h);
    if(h.inj>0){h.inj--;if(!h.inj&&h.status==='training')news(`${disp(h)} a repris l'entraînement.`)}
    breakingWeek(h,!RT_ON());
    if(h.status==='training'){
      const t=T(h.trainer);const raced=h.lastRun===S.wk;const P=PLANS[h.plan||'normal'];
      if(!raced){if(h.inj)h.fit=Math.max(40,h.fit-3);else if(P.fit>0)h.fit=Math.min(P.cap,h.fit+P.fit);else h.fit=Math.max(55,h.fit+P.fit)}
      if(!h.inj){const tgt=h.g.pot*curve(age,h.g.prec);h.cur+=(tgt-h.cur)*.05*P.prog*(.7+.6*(t?t.skill:.4))+(raced?.15:0);
        if(!raced&&Math.random()<P.risk*(1.6-h.g.sound)){const w=2+rint(6);h.inj=w;addLog(`Frais vétérinaires · ${h.name}`,-nice(900+w*350),'frais');news(`${h.name} s'est blessé${fe(h)} à l'entraînement : ${w} semaines d'arrêt.`,'bad')}}
      h.wk++;ensureTraits(h);if(!h.broken){h.brk=(h.brk||0)+1;if(h.brk>=6){h.broken=true;news(`${h.name} est débourré${fe(h)} : ${fe(h)?'elle':'il'} peut commencer le vrai travail.`,'info')}}
      h.report=h.broken?trainerReport(h,t,raced):`${t?t.n:'L\'entraîneur'} : « Débourrage en cours : selle, filet, premiers canters. »`;
      if(!raced||true)workWeek(h);
      if(h.wk===6&&!h.runs)news(`L'entraîneur de ${h.name} : « Niveau estimé ${levelLabel(h.cur+gauss()*4)}, ${distLabel(h.g.dist*Math.exp(gauss()*.08)).toLowerCase()}. »`,'info');
    }else if(h.status!=='stallion'){
      const tgt=h.g.pot*curve(age,h.g.prec);h.cur+=(tgt*.96-h.cur)*.03;h.fit=Math.min(h.status==='repos'?70:60,h.fit+5);
    }
    // élevage
    if(h.cover&&!h.preg&&h.cover.check<=sun.getTime()&&h.cover.check>=mon.getTime()-DAY){
      const ok=Math.random()<(ageAt(h)>16?.65:.86);
      if(ok){h.preg={sire:h.cover.sire,due:addDays(new Date(h.cover.date),340).getTime()};news(`Échographie positive : ${h.name} est pleine de ${h.cover.sire}.`,'breed')}
      else news(`${h.name} est vide après la saillie de ${h.cover.sire}. Tu peux la faire saillir à nouveau.`,'bad');
      h.cover=null;
    }
    if(h.preg&&h.preg.due<=sun.getTime()){
      const sire=h.preg.sire;h.preg=null;
      if(Math.random()<.04){news(`Triste nouvelle : ${h.name} a perdu son poulain par ${sire}.`,'bad')}
      else{
        const sx=Math.random()<.5?'M':'F';
        const dq=.6*h.g.pot+.4*h.g.dq;
        const g=makeGenes(sire,dq,h.g.dist,h.g.jump);const cg=inheritCG(sireCG(sire),ensureCoat(h).cg);const mk0=(sireMarks(sire).w+ensureMarks(h).w)/2;
        const f=newHorse({name:'',sex:sx,born:yearOf(sun),sire,dam:h.name,g,cg,origin:`Né au haras · ${S.stable}`,marks:null,mk0,status:'haras',homebred:true});
        f.marks=marksFrom(f.ci,mk0+gauss()*.35);delete f.mk0;f.mare=h.id;if(S.farm){f.bredAt=S.farm.name;if(fac().poul){f.g.sound=Math.min(1,f.g.sound+.03);f.g.pot+=.6}}(S.events=S.events||[]).push({type:'birth',id:f.id});S.horses.push(f);h.foals.push(f.id);
        news(`Naissance : ${sx==='F'?'une pouliche':'un poulain'} par ${sire} et ${h.name} !`,'breed');
      }
    }
    doResa(h);
  });
  // étalons : saison de monte
  const d=sun;
  if(d.getUTCMonth()===1&&d.getUTCDate()>=10&&d.getUTCDate()<17)S.horses.filter(h=>h.status==='stallion').forEach(h=>{h.book=stallionBook(h);news(`${h.name} : ${h.book} juments réservées à ${eur(h.fee)} pour la saison.`,'breed')});
  if(d.getUTCMonth()===6&&d.getUTCDate()<=7)S.horses.filter(h=>h.status==='stallion'&&h.book).forEach(h=>{const inc=h.book*h.fee*.88;addLog(`Saillies de la saison · ${h.name} (${h.book} juments)`,inc,'elevage');h.book=0});
  // nouvelle année
  const prevY=yearOf(sunday());
  S.entries=[];
  S.wk=addDays(now(),7).getTime();
  if(yearOf(sunday())!==prevY)news(`Bonne année ${curY()} ! Tous les chevaux prennent un an.`,'info');
  Object.keys(S.lots).forEach(k=>{if(!REAL_KEYS.includes(k)&&saleInfo(k).d<addDays(now(),-8))delete S.lots[k]});
  genWeek();
  S.results=[...(S.doneRes||[]),...results];S.doneRes=[];S.week++;
  checkDebt();
  return results;
}

/* ---------- Entraînement ---------- */
const PLANS={
 repos:{l:'Au box, marcheur',fit:-6,cap:60,prog:.3,risk:0,d:'Récupération. La forme baisse, les petits bobos guérissent.'},
 leger:{l:'Léger (canters)',fit:6,cap:85,prog:.75,risk:.002,d:'Entretien. Bien après une course ou pour un cheval fragile.'},
 normal:{l:'Normal (canters + travail)',fit:11,cap:100,prog:1,risk:.004,d:'Le programme classique d\'un cheval en compétition.'},
 intensif:{l:'Intensif (deux travaux par semaine)',fit:15,cap:100,prog:1.35,risk:.011,d:'Progrès plus rapides, mais plus de risques de blessure.'},
};
function trainerReport(h,t,raced){
  const tn=t?t.n:'L\'entraîneur';
  /* Tirage propre au cheval et au jour : le rapport change chaque jour (temps réel) ou chaque semaine (mode rapide) */
  const day=(typeof RT_ON==='function'&&RT_ON())?Math.floor(Date.now()/864e5):S.week*7;let sd=(h.id*7919+day*104729)%2147483647||1;
  const R=()=>(sd=(sd*16807)%2147483647)/2147483647;const P=a=>a[Math.floor(R()*a.length)];
  const mo=new Date(Date.now()).getUTCMonth();const winter=mo<=1||mo===11;const jump=h.g.jump>.6&&h.school>=4;
  const w=h.work||'poly';const sk=typeof skl==='function'?skl(h):{};const prev=h.lastSkl||{};const up=k=>(sk[k]||0)-(prev[k]||0)>.015;
  if(h.inj)return `${tn} : « ${P(['Il est soigné tous les jours','Le vétérinaire passe deux fois par semaine','On le soigne au box et à la main'])}. ${P(['On reprendra doucement, sans rien brusquer.','Il marche au pas en main, c\'est la première étape.','Pas question de le presser : on veut le retrouver à 100 %.'])} »`;
  if(raced)return `${tn} : « ${P(['Il a bien récupéré de sa course','Il est rentré de sa course en bon état','Il a mangé toute sa ration dès le soir de la course'])}. ${P(['On le laisse souffler quelques jours, au pas et au paddock.','Petite semaine tranquille avant de reprendre le travail.','Quelques jours de détente, puis on refait le point.'])} »`;
  const L=[];
  // 1. Condition
  const f=h.fit;
  L.push(f<55?P(['Il manque encore beaucoup de condition','Il est loin d\'être prêt, il a besoin de travail','Il est encore rond, il faut du fond'])
   :f<70?P(['La condition vient doucement','Il prend de la condition semaine après semaine','Il commence à se muscler'])
   :f<85?P(['Il est en bonne voie','Il a pris un bon niveau de condition','Il est presque à point'])
   :f<92?P(['Encore une petite semaine et il sera prêt','Il sera prêt à courir très bientôt','Encore un ou deux bons galops et il sera prêt'])
   :P(['Il est affûté, prêt à courir','Il est au top de sa forme','On peut l\'engager quand tu veux, il est prêt']));
  // 2. Le travail de la semaine, selon le programme choisi
  const surf=winter?P(['sur la piste en sable fibré','sur le sable','sur la piste en sable']):P(['sur l\'herbe','sur la piste en gazon','sur le sable puis sur l\'herbe']);
  const WK={poly:[`Il a fait deux canters ${surf} et un travail en double avec un compagnon`,`Cette semaine : canters, un travail sur 1 600 m et des promenades en forêt`,`Travail varié : canter le matin, trotting dans les allées, un galop ${surf}`],
    vitesse:[`Il a fait deux accélérations sur 800 m ${surf}`,`Travail de vitesse : départs en ligne et finish sur 600 m`,`Il a galopé derrière le leader puis l\'a débordé sur la fin`],
    tenue:[`Longs canters de 2 400 m pour le fond`,`Il a fait un long travail ${surf}, il a fini en soufflant peu`,`Deux remontées de côte et un canter de 3 000 m`],
    haies:[`Il a sauté une série de haies à l\'entraînement`,`Séance de saut sur les haies avec un vieux cheval pour le guider`,`Il a fait un travail en ligne droite puis quatre haies à bonne allure`],
    steeple:[`Séance sur les gros obstacles : rivière et bull-finch`,`Il a sauté le open-ditch et la haie de steeple avec un compagnon`,`Travail de saut sur les obstacles fixes, au petit galop`],
    cross:[`Sortie sur le parcours de cross : talus et banquettes`,`Il a travaillé les changements de terrain et les montées`,`Travail en extérieur, sur les talus et le parcours de cross`]};
  L.push(P(WK[w]||WK.poly));
  if(winter&&R()<.35)L.push(P(['Avec la pluie, on préserve l\'herbe et on travaille sur le sable','Le terrain est lourd en ce moment, on adapte le travail','Il fait froid le matin, on prend le temps de bien l\'échauffer']));
  // 3. Ce qui progresse
  if(w==='haies'&&up('H')||w==='steeple'&&up('S')||w==='cross'&&up('C'))L.push(P(['Il saute de mieux en mieux','Son saut s\'améliore à chaque séance','Il prend confiance sur les obstacles']));
  else if(w==='vitesse'&&up('V'))L.push(P(['Il a gagné en vitesse','Il est plus vif au départ','Son accélération s\'améliore']));
  else if(w==='tenue'&&up('T'))L.push(P(['Il a plus de fond qu\'avant','Il tient mieux la distance','Il finit ses galops beaucoup plus frais']));
  else if(jump&&w!=='haies'&&w!=='steeple'&&w!=='cross'&&R()<.4)L.push('Si on vise l\'obstacle, il faudra reprendre le travail de saut');
  // 4. Caractère et physique, quand on le connaît
  if(h.plan==='intensif'&&h.g.sound<.6)L.push('Il encaisse le travail, mais je le trouve un peu juste aux membres : je lèverais le pied');
  else if(R()<.45)L.push(P(h.g.mental>.7?['Il a un très bon mental, il est sérieux le matin','Rien ne le perturbe, c\'est un vrai pro','Il est calme et appliqué']
    :h.g.mental<.45?['Il est encore un peu chaud le matin, on le fait travailler en tête','Il tire un peu, on le canalise','Il est nerveux, on le sort au calme avant les autres']
    :['Il est sérieux à l\'entraînement','Il travaille bien, sans faire d\'histoires','Il a bon appétit et le poil brillant']));
  // 5. Débutant ou objectif
  if(!h.runs&&f>=85)L.push(`Il est prêt à débuter, plutôt sur ${(Math.round(h.g.dist*Math.exp(((h.id%5)-2)*.04)/100)*100).toLocaleString('fr-FR')} m`);
  if(h.target){try{const tg=goalFeats(h,true).find(x=>x.f.n===h.target);if(tg){const wk=Math.round((+tg.d-Date.now())/(7*864e5));if(wk>0)L.push(wk<=3?`Le ${h.target}, c\'est dans ${wk} semaine${wk>1?'s':''} : on affine`:wk<=10?`On prépare le ${h.target} tranquillement, il reste ${wk} semaines`:`Le ${h.target} est encore loin : on construit petit à petit`)}}catch(x){}}
  h.lastSkl={...sk};
  return `${tn} : « ${L.map(s=>s.replace(/[.\s]+$/,'')).join('. ')}. »`;
}
/* Galop d'essai : un tous les 3 jours (vrais jours en mode temps réel), une fois par semaine en mode rapide */
const TRIAL_MS=3*864e5;
function trialWait(h){if(!RT_ON())return h.lastWork===S.wk?1:0;return Math.max(0,(h.trialT||0)+TRIAL_MS-Date.now())}
function trialGallop(h){
  const t=T(h.trainer);const est=h.cur-(100-h.fit)*.12+gauss()*3;h.lastWork=S.wk;h.trialT=Date.now();h.fit=Math.max(30,h.fit-3);
  const mate=Math.round(est+gauss()*4);const J_=h.g.jump>.6&&h.school>=4;const tn=t?t.n.split(' ').slice(-1)[0]:'L\'entraîneur';
  const pk=(k,a)=>{h.trialSeen=h.trialSeen||{};let c=a.filter(x=>x!==h.trialSeen[k]);if(!c.length)c=a;const v=pick(c);h.trialSeen[k]=v;return v};
  const where=J_?pk('w',['sur les obstacles d\'entraînement','sur la piste de haies du centre','sur les petits obstacles, puis en ligne droite','sur la piste des steeple-chases de l\'entraînement','sur une série de six obstacles']):
    pk('w',['sur 1 400 m en ligne droite','sur 1 600 m, en tournant','sur 1 200 m sur le sable','sur 1 800 m sur la piste en herbe','sur 1 000 m, finish appuyé','sur 2 000 m à un bon rythme']);
  const comp=pk('c',['à côté d\'un compagnon de valeur','avec un leader de valeur','botte à botte avec un cheval de valeur','derrière un lièvre de valeur','en paire avec un cheval de valeur']);
  const what=!isFinite(est)?'Galop':est>=110?pk('a',['Il a impressionné tout le monde','Un galop exceptionnel','Il a littéralement survolé son galop','Énorme impression ce matin']):est>=98?pk('a',['Excellent travail','Très beau galop','Son galop a été remarquable','Il a fini très fort']):est>=85?pk('a',['Bon travail','Galop satisfaisant','Il a bien répondu','Il a fait ce qu\'on attendait']):est>=72?pk('a',['Travail correct','Galop moyen','Il a fait le job, sans plus','Rien d\'exceptionnel']):pk('a',['Travail laborieux','Galop décevant','Il a peiné','Il n\'a pas suivi']);
  const res=isFinite(est)&&isFinite(mate)?(est-mate>3?pk('r',['il l\'a laissé sur place à la fin','il a pris le dessus facilement','il a fini une longueur devant sans être sollicité']):est-mate<-3?pk('r',['il a dû s\'employer pour le suivre','il a été un peu battu à la fin','il a terminé derrière, mais sans se désunir']):pk('r',['ils ont fini ensemble','ils sont arrivés à hauteur','rien ne les séparait à l\'arrivée'])):'';
  const det=[];
  if(h.fit<80)det.push(pk('f',['Il a encore besoin de travail pour être affûté.','Il a soufflé un peu à la fin, il manque de condition.','Il n\'est pas encore à 100 %, ça viendra.']));
  else if(h.fit>=92)det.push(pk('f',['Sa condition est excellente.','Il a récupéré très vite après le galop.','Physiquement, tout va bien.']));
  if(J_)det.push(h.g.jump>.85?pk('j',['Il saute vite et bien.','Il gagne du terrain à chaque obstacle.','Il saute avec beaucoup de franchise.']):h.g.jump>.7?pk('j',['Il saute proprement.','Bon sauteur, sans prendre de risque.']):pk('j',['Il saute encore un peu à plat.','Il hésite parfois avant les obstacles.']));
  else if(Math.random()<.6)det.push(h.g.dist>2000?pk('d',['Il a l\'air de vouloir de la distance.','Plus ça dure, meilleur il est.','C\'est un cheval de tenue.']):h.g.dist<1500?pk('d',['Il a beaucoup de vitesse.','Il a énormément de vitesse sur une courte distance.','Il a une belle pointe de vitesse.']):pk('d',['Il semble à l\'aise sur une distance moyenne.','Il a une bonne accélération.','Il se déplace bien, sans tirer.']));
  if(Math.random()<.45)det.push(h.g.style<.35?pk('s',['Il aime aller devant.','Il va toujours de l\'avant.']):h.g.style>.65?pk('s',['Il faut l\'attendre, il finit fort.','Il aime être caché et venir à la fin.']):pk('s',['Il se place où on veut.','Il se laisse très bien piloter.']));
  const quote=isFinite(est)?(est>=98?pk('q',['Je suis très content de lui.','On tient peut-être un bon cheval.','On peut viser un bel objectif.']):est>=85?pk('q',['On peut viser une jolie course.','Je suis plutôt satisfait.','Il progresse bien.']):est>=72?pk('q',['Il faudra choisir ses courses.','Il lui faut une course à sa portée.','On va continuer le travail.']):pk('q',['Il faut être patient avec lui.','Je ne suis pas inquiet, mais il doit progresser.','Il lui faut du temps.'])):'';
  return `${what} ${where}, ${comp} ${kg(mate)}${res?' : '+res:''}. ${det.join(' ')} ${tn} : « ${quote} » Niveau estimé : ${levelLabel(est).toLowerCase()} (valeur ≈ ${kg(est)}).`.replace(/\s+/g,' ');
}
function jockeyComment(h,r,f,res,jk){
  const n=jk?jk.n.split(' ').slice(-1)[0]:'Le jockey';
  if(f.fell)return `${n} : « Il a pris la faute à un obstacle. ${h.g.jump<.55?'Il saute trop à plat, il faut le rescoler.':'Rien de grave, ça arrive.'} »`;
  const ls=[];const dd=Math.log2(r.d/(isJ(r)?h.g.dist*2.1:h.g.dist));const fit=f.fitPre!=null?f.fitPre:h.fit;const g=h.g,e0=f.e||{};
  const extra=[];
  if(f.trouble)extra.push('J\'ai été enfermé dans la ligne droite, il avait encore des ressources.');
  if(r.pace===1&&f.sty<.3&&f.pos!==1)extra.push('Ça a roulé trop vite devant, on l\'a payé à la fin.');
  if(r.pace===-1&&f.sty>.7&&f.pos!==1)extra.push('Le train était trop lent, impossible de revenir.');
  if(e0.tac&&e0.tac!=='auto'&&Math.abs(TACV[e0.tac]-g.style)>.5)extra.push(g.style<.4?'Il n\'aime pas être retenu, il s\'est battu avec moi.':'On l\'a trop exposé, il préfère être caché.');
  if(e0.blink&&h.known.blink&&!h.blinkSaid){h.blinkSaid=true;extra.push(g.blink>.6?'Les œillères l\'ont bien concentré.':g.blink<-.6?'Les œillères l\'ont énervé, je les enlèverais.':'Les œillères n\'ont pas changé grand-chose.')}
  if(f.wOff>=99&&h.runs<=1&&!h.realNote&&!h.histUnknown)extra.push(f.pos<=3?'Pour ses débuts, c\'est très prometteur.':'C\'était sa première course, il va apprendre.');
  else if(f.wOff>=8&&f.wOff<99&&Math.abs(g.fresh)>.7)extra.push(g.fresh>0?'Il court très bien frais, après une coupure.':'Il avait besoin de cette course, il sera meilleur la prochaine fois.');
  if(r.t===g.fav&&f.pos<=3)extra.push(`Il adore ${r.t}, il se sent bien ici.`);
  if(f.rr>=3)extra.push('Il commence à être fatigué, il a beaucoup couru. Il lui faut une coupure.');
  if(f.pos===1){ls.push(r.lvl-h.cur>3?'Je n\'y croyais pas, il a couru la course de sa vie !':r.c==='G1'?pick(['Quel cheval ! C\'est un vrai champion.','Il a été extraordinaire, je n\'ai rien eu à faire.']):h.cur-r.lvl>6?'Il a gagné facilement, il peut monter de catégorie.':'Il s\'est bien battu, belle victoire.')}
  else{
    if(dd<-.22)ls.push('Ça allait trop vite pour lui, il faut l\'allonger.');
    else if(dd>.22)ls.push('Il a manqué de tenue à la fin, le parcours était trop long.');
    if(r.surf!=='PSF'&&Math.abs(r.gv-h.g.going)>.7)ls.push(r.gv>h.g.going?'Il n\'a pas aimé ce terrain lourd.':'Le terrain était trop sec pour lui.');
    if(fit<75)ls.push('Il manquait de condition, il sera mieux la prochaine fois.');
    if(!ls.length)ls.push(r.lvl-h.cur>6?'La marche était trop haute pour lui aujourd\'hui.':f.pos<=3?'Bonne course, il n\'a pas été loin.':'Il a fait sa course, sans plus.');
  }
  const all=f.pos===1?[...ls,...extra.filter(x=>!x.startsWith('J\'ai été'))]:[...extra,...ls];
  return `${n} : « ${all.slice(0,2).join(' ')} »`;
}
function upcomingFeats(n){
  const out=[];const y=curY();[y,y+1].forEach(yy=>FEATS.forEach(f=>{const d=f.dt(yy);if(d>sunday())out.push({f,d})}));
  return out.sort((a,b)=>a.d-b.d).slice(0,n||12);
}
