/* ===================== ACHAT À L'AMIABLE : faire une offre sur un vrai cheval =====================
   Plus d'annonces inventées. Le joueur repère un vrai cheval (vu au départ d'une vraie course, ou crack connu),
   le jeu lui donne une valeur estimée, le joueur fait une offre et le propriétaire accepte, refuse ou fait une contre-offre. */
const AM_POOL=()=>(typeof window!=='undefined'&&window.REALPOOL)||(typeof REALPOOL!=='undefined'?REALPOOL:[]);
const amKey=n=>String(n||'').toUpperCase().replace(/\s*\([A-Z]{2,3}\)\s*$/,'').replace(/[^A-Z0-9À-Ý]/g,'');
const amHash=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))%100003;return h};
/* Tout ce que le jeu sait vraiment d'un cheval : niveau, âge, discipline, sexe, dernière course, entraîneur */
function amInfo(name){const k=amKey(name);if(!k)return null;
  const crk=(typeof CRACKS!=='undefined'?CRACKS:[]).find(c=>amKey(c.n)===k);
  const intl=typeof INTL_V!=='undefined'?INTL_V[k]:null;
  const p=AM_POOL().find(x=>amKey(x[0])===k);
  let last=null;const C=realCards();Object.keys(C).sort().forEach(d=>(C[d]||[]).forEach(cd=>(cd.run||[]).forEach(x=>{if(amKey(x[1])===k)last={d,cd,x}})));
  if(!crk&&!p&&!last&&!intl)return null;
  const disc=crk?(crk.d||'P'):p?p[1]:last?(last.cd.disc==='C'?'S':last.cd.disc):'P';
  const lvl=crk?crk.v:intl?intl:p?p[2]:realLvl(realClass(last.cd.type,last.cd.disc),last.cd.disc,last.cd.tot||20000,last.cd.type);
  const sa=last&&last.x[5]?String(last.x[5]):'';const ageL=+(sa.match(/\d+/)||[])[0]||null;
  const born=crk&&crk.born?crk.born:ageL&&last?+last.d.slice(0,4)-ageL:p&&p[3]&&!(p[3]===curY()-5&&!ageL)?p[3]:null;
  const sx=crk&&crk.sex?crk.sex:/^F/i.test(sa)?'F':/^H/i.test(sa)?'H':/^M/i.test(sa)?'M':p&&p[4]?p[4]:'';
  return {name:crk?crk.n:last?titleName(last.x[1]):p?p[0]:titleName(name),disc,lvl,born,sex:sx,note:crk?crk.note:'',
    trainer:crk?crk.t:last?titleName(String(last.x[3]).replace(/\s*\(S\)/,'')):'',last:last?{d:last.d,t:last.cd.t,n:last.cd.n}:null,crack:!!crk||!!intl}}
/* Valeur estimée sur le marché, d'après le niveau, l'âge, la discipline et le sexe */
function amValue(I){const J_=I.disc!=='P';const a=I.born?curY()-I.born:J_?6:4;
  let v=J_?6000*Math.exp((I.lvl-66)/10):4000*Math.exp((I.lvl-60)/9.5);
  if(J_)v*=a<=5?1.1:a<=8?1:a<=10?.65:.35;else v*=a<=3?1.15:a===4?1:a===5?.8:Math.max(.25,.6*Math.pow(.85,a-6));
  if(!J_&&I.sex==='F')v*=1.15;if(!J_&&I.sex==='H')v*=.85;return nice(Math.max(3000,v))}
/* Ce que le propriétaire attend vraiment (secret) : il peut sous-estimer son cheval… ou en demander bien trop */
function amAsk(I){const k=amKey(I.name);const u=(amHash(k)%1000)/1000,v=(amHash(k+'#')%1000)/1000;
  const z=Math.sqrt(-2*Math.log(Math.max(1e-6,u)))*Math.cos(2*Math.PI*v); // tirage normal propre au cheval
  let f=Math.exp(.05+.42*z);if(I.crack)f*=1.6;else if(I.lvl>=(I.disc==='P'?105:110))f*=1.3;return clamp(f,.4,3.5)}
const amPrice=I=>nice(amValue(I)*amAsk(I));
const amAsking=I=>nice(amPrice(I)*(1.08+(amHash(amKey(I.name)+'p')%15)/100));
const amOffers=()=>S.amiable||(S.amiable={});
function viewAmiable(){const q=U.amq||'';const res=q.length>=2?amSearch(q):[];const O=amOffers();
  const mine=Object.entries(O).filter(([k,o])=>o.status==='counter'||o.status==='refused'&&Date.now()-o.t<7*864e5).slice(-6);
  return `<div class="panel"><p class="small">Tu as repéré un cheval ? Cherche-le par son nom : tous les vrais chevaux vus au départ des courses sont là. Le jeu te donne sa valeur estimée, tu fais ton offre et son propriétaire accepte, refuse ou te fait une contre-offre.</p>
  <label class="f"><span>Nom du cheval</span><input id="amq" type="search" placeholder="Nom du cheval" value="${esc(q)}" oninput="U.amq=this.value;clearTimeout(window.__amt);window.__amt=setTimeout(()=>{renderMain();const e=document.getElementById('amq');if(e){e.focus();e.setSelectionRange(e.value.length,e.value.length)}},250)" autocomplete="off"></label>
  ${q.length>=2?(res.length?`<div class="tight">${res.map(n=>`<button class="race" onclick="openAmiable('${esc(n.replace(/'/g,"\\'"))}')"><div class="nm">${esc(n)}</div><div class="meta">${(()=>{const I=amInfo(n);return I?`${discLab[I.disc]||'Plat'}${I.born?' · '+(curY()-I.born)+' ans':''}${I.trainer?' · entr. '+esc(I.trainer):''}`:''})()}</div><div class="pz">›</div></button>`).join('')}</div>`:'<p class="small muted">Aucun cheval de ce nom dans les courses suivies par le jeu.</p>'):''}
  ${mine.length?`<span class="lbl">Tes offres en cours</span>${mine.map(([k,o])=>`<button class="race" onclick="openAmiable('${esc(o.name.replace(/'/g,"\\'"))}')"><div class="nm">${esc(o.name)}</div><div class="meta">${o.status==='counter'?'Contre-offre à '+eur(o.counter):'Offre de '+eur(o.offer)+' refusée'}</div><div class="pz">›</div></button>`).join('')}`:''}</div>`}
function amSearch(q){const k=amKey(q);const out=new Map();const add=n=>{const kk=amKey(n);if(kk.includes(k)&&!out.has(kk))out.set(kk,titleName(n))};
  (typeof CRACKS!=='undefined'?CRACKS:[]).forEach(c=>add(c.n));AM_POOL().forEach(x=>add(x[0]));
  const C=realCards();Object.values(C).forEach(L=>L.forEach(cd=>(cd.run||[]).forEach(x=>add(String(x[1]).replace(/\s*\([A-Z]{2,3}\)\s*$/,'')))));
  const mine=new Set(S.horses.map(h=>amKey(h.name)));return [...out.entries()].filter(([kk])=>!mine.has(kk)).sort((a,b)=>(a[0].startsWith(k)?0:1)-(b[0].startsWith(k)?0:1)||a[1].localeCompare(b[1])).slice(0,12).map(x=>x[1])}
function openAmiable(name){const I=amInfo(name);if(!I)return alertMsg('Le jeu ne connaît pas encore ce cheval : il apparaîtra dès qu\'il sera au départ d\'une course suivie.');
  const v=amValue(I);const o=amOffers()[amKey(I.name)];const wait=o&&o.status==='refused'&&Date.now()-o.t<864e5;
  openSheet(`${tag('Achat à l\'amiable')}<h2>${esc(I.name)}</h2>
  <div class="kpis"><div><span>Discipline</span><b>${discLab[I.disc]||'Plat'}</b></div><div><span>Âge</span><b>${I.born?(curY()-I.born)+' ans':'non publié'}</b></div><div><span>Prix demandé</span><b>≈ ${eur(amAsking(I))}</b></div></div>
  <div class="panel"><dl class="kv">${I.note?`<dt>Palmarès</dt><dd>${esc(I.note)}</dd>`:''}${I.trainer?`<dt>Entraîneur</dt><dd>${esc(I.trainer)}</dd>`:''}${I.last?`<dt>Dernière course</dt><dd>${esc(titleName(I.last.n))} · ${esc(I.last.t)} · ${fd(Date.parse(I.last.d),{day:'numeric',month:'short'})}</dd>`:''}<dt>Niveau estimé</dt><dd>${levelLabel(I.lvl)}</dd><dt>Sexe</dt><dd>${I.sex==='F'?'femelle':I.sex==='H'?'hongre':I.sex==='M'?'mâle':'non publié'}</dd></dl>
  <p class="small muted">Le prix demandé, c'est ce que veut son propriétaire, pas ce que le cheval vaut vraiment : il peut être bien en dessous ou bien au-dessus. Négocie : il descendra peut-être un peu. Sa vraie valeur, tu la découvriras en le faisant travailler et courir.</p></div>
  ${o&&o.status==='counter'?`<div class="panel"><span class="lbl" style="color:var(--gold)">Contre-offre du propriétaire</span><p>Il accepte de vendre pour <b>${eur(o.counter)}</b>.</p><button class="btn" onclick="amBuy('${esc(I.name.replace(/'/g,"\\'"))}',${o.counter})" ${canPay(o.counter)?'':'disabled'}>Accepter · ${eur(o.counter)}</button></div>`:''}
  ${wait?`<p class="warnbox">Le propriétaire a refusé ton offre de ${eur(o.offer)}. Tu pourras en refaire une demain.</p>`:
  `<div class="panel"><label class="f"><span>Ton offre (en euros)</span><input id="amoff" inputmode="numeric" placeholder="ex. 25 000" value="${o&&o.offer?o.offer:''}"></label><button class="btn" onclick="amOffer('${esc(I.name.replace(/'/g,"\\'"))}',parseEur(document.getElementById('amoff').value))">Envoyer l'offre</button><p class="small muted">Une offre par jour et par cheval.</p></div>`}`)}
function amOffer(name,p){const I=amInfo(name);{const o=I&&amOffers()[amKey(I.name)];if(o&&o.status==='refused'&&Date.now()-o.t<864e5)return alertMsg('Le propriétaire a déjà refusé une offre aujourd\'hui. Réessaie demain.')}if(!I||!p||p<1000)return alertMsg('Entre un montant.');if(!canPay(p))return alertMsg(payMsg(p));
  const v=amPrice(I);const thr=1+(amHash(amKey(I.name)+new Date().toDateString())%11-5)/100;const r=p/v;const k=amKey(I.name);const O=amOffers();
  if(r>=thr){O[k]={name:I.name,offer:p,counter:p,status:'counter',t:Date.now()};save();return amBuy(I.name,p,true)}
  if(r>=thr*.85){O[k]={name:I.name,offer:p,counter:nice(v*thr),status:'counter',t:Date.now()};save();news(`${I.name} : son propriétaire refuse ${eur(p)} mais propose ${eur(O[k].counter)}.`,'sale');return openAmiable(I.name)}
  O[k]={name:I.name,offer:p,status:'refused',t:Date.now()};save();news(`${I.name} : offre de ${eur(p)} refusée par son propriétaire.`,'sale');openAmiable(I.name)}
/* Achat : on demande ce que la liste ne publie pas (sexe, année de naissance) pour ne rien inventer */
function amBuy(name,p,accepted){const I=amInfo(name);if(!I)return;
  openSheet(`${tag(accepted?'Offre acceptée':'Achat')}<h2>${esc(I.name)} · ${eur(p)}</h2>${accepted?`<p class="pos">Le propriétaire accepte ton offre !</p>`:''}
  <p class="small">Vérifie ces informations sur sa fiche France Galop : le jeu s'en sert pour tout le reste.</p>
  <label class="f"><span>Sexe</span><select id="amsx">${[['M','Mâle'],['F','Femelle'],['H','Hongre']].map(([k,n])=>`<option value="${k}" ${I.sex===k?'selected':''}>${n}</option>`).join('')}</select></label>
  <label class="f"><span>Année de naissance</span><input id="amby" inputmode="numeric" value="${I.born||''}" placeholder="ex. 2021"></label>
  <button class="btn" onclick="amConfirm('${esc(I.name.replace(/'/g,"\\'"))}',${p},document.getElementById('amsx').value,parseInt(document.getElementById('amby').value,10))">Confirmer l'achat · ${eur(p)}</button>`)}
function amConfirm(name,p,sx,born){const I=amInfo(name);if(!I)return;const y=curY();if(!born||born<y-15||born>y-2)return alertMsg('Indique son année de naissance (il doit avoir au moins 2 ans).');
  if(!canPay(p))return alertMsg(payMsg(p));
  const J_=I.disc!=='P';const sire=Object.keys(SIRE).find(s=>J_?sireJ(s)>=.6:sireJ(s)<.4)||Object.keys(SIRE)[0];
  const g=makeGenes(sire,80,J_?2400:2000,J_?.75:.2);g.pot=Math.max(I.lvl+rand(0,3),I.lvl+1);if(J_)g.jump=Math.max(g.jump,.75);
  const h=newHorse({name:I.name,sex:sx,born,sire:'',dam:'',g,origin:`Achat à l'amiable${I.trainer?' · ex-'+I.trainer:''}`,status:'repos',price:p,broken:true});
  h.anchor={v:p,d:sunday().getTime(),z:clamp(Math.log(amValue(I)/p)/zK(p),-3,3)}; /* sa vraie valeur se révèle peu à peu : au-dessus ou en dessous du prix payé */h.cur=I.lvl;if(J_){h.ORj=Math.round(I.lvl);h.school=6}else h.OR=Math.round(I.lvl);h.histUnknown=!I.note;if(I.note)h.realNote=I.note;h.pedUnknown=true;
  ensureTraits(h);S.horses.push(h);addLog(`Achat à l'amiable · ${I.name}`,-p,'achats');delete amOffers()[amKey(I.name)];
  news(`Tu as acheté ${I.name} à l'amiable pour ${eur(p)}. Choisis-lui un entraîneur.`,'sale');save();closeSheet();renderMain();alertMsg(`${I.name} est à toi ! Il t'attend dans ton écurie : choisis-lui un entraîneur.`)}
