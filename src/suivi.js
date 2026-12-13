/* ===================== SUIVI EN VRAI =====================
   Pour chaque cheval acheté pour de vrai à Arqana : liens vers ses fiches officielles,
   nouvelles réelles notées par Claude (tableau SUIVI dans real.js) et carnet personnel. */
function ensureIrl(){(S.horses||[]).forEach(h=>{if(h.irl||!h.origin||!/^Arqana .* lot /.test(h.origin))return;
  const m=h.origin.match(/lot (\d+)/);const key=Object.keys(S.lots||{}).find(k=>(S.lots[k]||[]).some(l=>l.no===+m[1]&&l.status==='mine'&&l.real));
  if(key){const l=S.lots[key].find(l=>l.no===+m[1]);h.irl={key,lot:l.no,prix:l.real.prixReel}}})}
const realHorses=()=>{ensureIrl();return S.horses.filter(h=>h.irl)};
const irlName=h=>h.name||`${h.sex==='F'?'Pouliche':h.sex==='H'?'Hongre':'Poulain'} par ${h.sire} et ${h.dam}`;
const gq=(q,site)=>'https://www.google.com/search?q='+encodeURIComponent(q+(site?' site:'+site:''));
function irlLinks(h){const q=h.name?`"${h.name}"`:`"${h.dam}" ${h.sire} ${h.born}`;
  return [['France Galop',gq(q,'france-galop.com')],['Equidia',gq(q,'equidia.fr')],['IFCE (papiers, origines)',gq(q,'infochevaux.ifce.fr')],['Racing Post',gq(q,'racingpost.com')],['Arqana',gq(`"${h.dam}" ${h.sire}`,'arqana.com')]]}
function irlNews(h){const lk=h.irl?h.irl.key+'-'+h.irl.lot:'';
  const c=(typeof SUIVI!=='undefined'?SUIVI:[]).filter(s=>(s.lot&&s.lot===lk)||(s.cheval&&h.name&&s.cheval.toLowerCase()===h.name.toLowerCase())).map(s=>({d:new Date(s.date).getTime(),t:s.texte,src:'claude',url:s.lien}));
  const m=(h.irlNotes||[]).map((n,i)=>({d:n.d,t:n.t,src:'moi',i}));
  return [...c,...m].sort((a,b)=>b.d-a.d)}
function viewSuivi(){const L=realHorses();
  if(!L.length)return `<div class="panel"><p>Ici, tu suivras la vraie vie des chevaux que tu achètes pour de vrai : leurs fiches officielles, leurs courses et leurs résultats.</p><p class="small muted">Aucun achat réel pour l'instant. Quand tu achètes un lot à Arqana, déclare-le dans Ventes (« Déclarer un achat ») : il apparaîtra ici.</p><button class="btn" onclick="U.tab='sales';go(renderMain)">Aller aux ventes</button></div>`;
  return `<p class="small muted">Les chevaux que tu as achetés pour de vrai. Leurs vraies nouvelles, ce que tu notes toi-même et ce que je trouve quand tu me demandes de faire le point.</p>
  ${L.map(h=>{const N=irlNews(h);const last=N[0];return `<button class="card irl-card" onclick="openIrl(${h.id})">${`<div class="pt">${horsePhoto(Object.assign(horseLook(h),{foal:ageAt(h)<=1}),{w:120,seed:h.id})}</div>`}<div class="irl-tx"><b>${esc(irlName(h))}</b><span class="small muted">Lot ${lot3(h.irl.lot)} · adjugé ${eur(h.irl.prix)}${h.irlTr?' · '+esc(h.irlTr):''}</span>${last?`<span class="small">${fd(last.d,{day:'numeric',month:'short'})} · ${esc(last.t.length>90?last.t.slice(0,88)+'…':last.t)}</span>`:'<span class="small muted">Pas encore de nouvelles.</span>'}</div></button>`}).join('')}`;
}
function openIrl(id){const h=H(id);if(!h||!h.irl)return;const N=irlNews(h);
  openSheet(`${tag('Suivi en vrai')}<h2>${esc(irlName(h))}</h2>
  <p class="small muted">${esc(h.sire)} × ${esc(h.dam)} · né${h.sex==='F'?'e':''} en ${h.born} · ${esc(h.origin||'')} · adjugé ${eur(h.irl.prix)}</p>
  <div class="panel"><span class="lbl">Ses fiches officielles</span><div class="irl-links">${irlLinks(h).map(([n,u])=>`<a class="btn ghost" href="${u}" target="_blank" rel="noopener">${n} ↗</a>`).join('')}</div>
   <p class="small muted">${h.name?'':'Tant qu\'il n\'a pas de nom officiel, la recherche se fait avec sa mère et son père. '}Ouvre France Galop ou Equidia pour voir ses engagements et ses résultats officiels.</p></div>
  <div class="panel"><span class="lbl">En vrai</span>
   <label class="f"><span>Entraîneur</span><input type="text" id="irlTr" value="${esc(h.irlTr||'')}" placeholder="ex. F.-H. Graffard"></label>
   <label class="f"><span>Prochain objectif</span><input type="text" id="irlGoal" value="${esc(h.irlGoal||'')}" placeholder="ex. débuts à Chantilly au printemps"></label>
   <button class="btn ghost" onclick="saveIrl(${h.id})">Enregistrer</button></div>
  <div class="panel"><span class="lbl">Ajouter une nouvelle</span><textarea id="irlNote" rows="3" placeholder="ex. 2e pour ses débuts à Deauville, bonne fin de course"></textarea><button class="btn" onclick="addIrlNote(${h.id})">Ajouter</button></div>
  <div class="panel"><span class="lbl">Fil des nouvelles</span>${N.length?N.map(n=>`<div class="irl-news"><span class="small muted">${fd(n.d,{day:'numeric',month:'long',year:'numeric'})} · ${n.src==='claude'?'noté par Claude':'noté par toi'}</span><p>${esc(n.t)}${n.url?` <a href="${n.url}" target="_blank" rel="noopener">Source ↗</a>`:''}</p>${n.src==='moi'?`<button class="x" aria-label="Supprimer cette nouvelle" onclick="delIrlNote(${h.id},${n.i})">✕</button>`:''}</div>`).join(''):'<p class="small muted">Rien pour l\'instant. Ajoute ici ses nouvelles (courses, résultats, santé) pour garder sa vraie histoire.</p>'}</div>`)}
function saveIrl(id){const h=H(id);h.irlTr=$('#irlTr').value.trim();h.irlGoal=$('#irlGoal').value.trim();save();alertMsg('Enregistré.');renderMain()}
function addIrlNote(id){const h=H(id);const t=$('#irlNote').value.trim();if(!t)return alertMsg('Écris la nouvelle d\'abord.');(h.irlNotes=h.irlNotes||[]).push({d:Date.now(),t});save();openIrl(id);renderMain()}
function delIrlNote(id,i){const h=H(id);h.irlNotes.splice(i,1);save();openIrl(id);renderMain()}

/* Annuler un achat : possible pendant 24 heures (heure réelle), tant que le cheval n'a pas couru pour toi */
const CANCEL_MS=24*3600*1000;
const lotOfHorse=h=>{for(const k in S.lots||{}){const l=(S.lots[k]||[]).find(x=>x.status==='mine'&&x.buy&&x.buy.hid===h.id);if(l)return l}return null};
const canCancel=l=>{if(!l||!l.buy||l.status!=='mine')return false;if(Date.now()-l.buy.t>CANCEL_MS)return false;const h=H(l.buy.hid);if(!h)return false;
  return ((h.runs||0)+(h.jruns||0))===(l.buy.runs||0)};
function cancelBtn(l){if(!canCancel(l))return '';const left=Math.max(1,Math.ceil((CANCEL_MS-(Date.now()-l.buy.t))/3600000));
  return `<button class="btn ghost danger" onclick="cancelBuy('${l.key}',${l.no})">Annuler l'achat (encore ${left} h)</button>`}
async function cancelBuy(key,no){const l=S.lots[key].find(x=>x.no===no);if(!canCancel(l))return alertMsg('Ce n\'est plus possible : le délai de 24 heures est passé ou le cheval a déjà couru.');
  const h=H(l.buy.hid);if(!await askC(`Annuler l'achat de ${disp(h)} ? Tu récupères ${eur(l.buy.paid)} et le cheval quitte ton écurie.`))return;
  addLog(`Annulation d'achat · lot ${lot3(no)} · ${saleInfo(key).s.n}`,l.buy.paid,'achats');
  S.horses=S.horses.filter(x=>x!==h);S.entries=(S.entries||[]).filter(e=>e.hid!==h.id);
  const doc=l.buy.doc;if(doc){S.applied=(S.applied||[]).filter(x=>x!==doc);REAL.docs=REAL.docs.filter(d=>d._id!==doc||!/^joueur-/.test(doc));if(!/^joueur-/.test(doc))(S.cancelled=S.cancelled||[]).push(doc)}
  l.status=null;l.price=0;delete l.real;delete l.buy;l.h=Object.assign({},l.h,{status:'lot'});
  news(`Achat annulé : ${disp(h)} (lot ${lot3(no)}).`,'sale');save();closeSheet(true);renderMain();alertMsg('Achat annulé, tu as été remboursé.')}

/* Parties en cours : ancre les chevaux déjà achetés sur leur prix d'achat */
function anchorOld(){(S.horses||[]).forEach(h=>{if(h.anchor||!h.price||!/lot/.test(h.origin||''))return;h.anchor={v:Math.max(1000,h.price-PREMIUM),d:sunday().getTime(),m0:mktModel(h)}})}

/* Applique les valeurs réelles fixées par Claude (tableau VALEURS de real.js) */
function applyValeurs(){if(typeof VALEURS==='undefined')return;ensureIrl();VALEURS.forEach(v=>{const h=S.horses.find(x=>x.irl&&(x.irl.key+'-'+x.irl.lot)===v.lot);if(!h)return;
  if(!h.anchor)h.anchor={v:Math.max(1000,(h.price||v.valeur)-PREMIUM),d:sunday().getTime(),m0:mktModel(h)};
  if(v.pot&&h.potSet!==v.pot){h.g.pot=v.pot-(h.gn||0);h.potSet=v.pot;if(h.cur)h.cur=Math.min(h.cur,h.g.pot*curve(ageAt(h),h.g.prec))}
  if(h.anchor.vr!==v.valeur){h.anchor.vr=v.valeur;h.anchor.why=v.pourquoi;news(`${disp(h)} : sa vraie valeur est estimée à ${eur(v.valeur)}.`,'sale')}})}

/* Corrige une partie en cours : gestations du catalogue d'automne et âges connus */
function fixAutumn(){const L=S.lots&&S.lots['autumn-2026'];if(!L)return;const V=S.autFix||0;
  AUT_LOTS.forEach(row=>{if(row[2]!=='J')return;const no=row[0];const l=L.find(x=>x.no===no);const cover=row.length>=8?row[6]:null;const fx=AGES.find(a=>a.lot==='autumn-2026-'+no);
    const hs=[l&&l.h,...S.horses.filter(h=>h.origin&&h.origin.endsWith('lot '+no)&&/Autumn/.test(h.origin))].filter(Boolean);
    hs.forEach(h=>{if(V<1&&cover&&cover!=='?'&&!h.preg&&!h.foals?.length){h.preg={sire:cover,due:addDays(mkD(2027,1,1),rint(100)).getTime()};h.pregUnknown=false}
      if(fx&&h.born!==fx.born){h.born=fx.born;h.ageEst=false}else if(V<1&&!fx&&!(S.horses.includes(h))&&h.born<2026-12&&no>244){h.born=2026-clamp(4+Math.floor(Math.abs(gauss())*4.5),4,16)}})});
  S.autFix=1}
function setBorn(id,y){const h=H(id);y=parseInt(y,10);if(!(y>1995&&y<=yearOf(sunday())))return alertMsg('Année invalide.');h.born=y;h.ageEst=false;save();closeSheet(true);openHorse(id);renderMain()}

function applyPleines(){if(typeof PLEINES==='undefined')return;PLEINES.forEach(p=>{const [k,no]=[p.lot.replace(/-\d+$/,''),+p.lot.split('-').pop()];
  const l=(S.lots&&S.lots[k]||[]).find(x=>x.no===no);const hs=[l&&l.status!=='mine'?l.h:null,...S.horses.filter(h=>(h.irl&&h.irl.key===k&&h.irl.lot===no)||(h.origin&&h.origin.endsWith('lot '+no)&&/Autumn/.test(h.origin)))].filter(Boolean);
  hs.forEach(h=>{if(h.preg&&h.preg.sire===p.sire)return;if((h.foals||[]).length&&!h.preg&&!h.pregUnknown)return;
    h.preg={sire:p.sire,due:(h.preg&&h.preg.due)||addDays(mkD(2027,1,1),rint(100)).getTime()};h.pregUnknown=false;if(S.horses.includes(h))news(`${disp(h)} est bien pleine de ${p.sire}.`,'breed')})})}

/* Délai pour déclarer un achat : au plus tard 24 heures après la fin de la vacation où le lot est passé.
   Heures estimées : début 10 h (heure de Paris), environ 2 min 30 par lot. */
const RING_DELAY=24*3600e3;
function saleDays(key){if(key==='autumn-2026')return [1,245,482,647,800];if(key==='elevage-2026')return [1,238,548,851,1023];const L=(S&&S.lots&&S.lots[key])||[];const mx=Math.max(230,...L.map(l=>l.no||0));const r=[];for(let n=1;n<=mx;n+=230)r.push(n);r.push(mx+1);return r}
function saleEnd(key,no){const si=saleInfo(key);if(!si||!isRealKey(key))return null;const st=saleDays(key);let day=0;while(day<st.length-2&&no>=st[day+1])day++;
  const n=st[day+1]-st[day];const h0=key==='elevage-2026'?[10,10,11,11][day]:10;return +si.d+day*864e5+((h0-1)*60+n*2)*60000} /* début officiel : Élevage 10 h, 10 h, 11 h, 11 h */ // 10 h à Paris = 9 h UTC en hiver
const hParis=t=>new Date(t).toLocaleString('fr-FR',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Paris'});
function ringInfo(key,no){const t=saleEnd(key,no);if(!t)return '';const end=t+RING_DELAY;const late=Date.now()>end;
  return `<p class="small ${late?'neg':'muted'}">Fin de la vacation estimée ${hParis(t)} · ${late?'délai de 24 h dépassé, achat impossible':'déclaration possible jusqu\'au '+hParis(end)+' · ensuite 24 h pour annuler'}</p>`}
/* Exception accordée une seule fois à la partie du créateur du jeu (partie d'avant l'identifiant de joueur), Vente d'Élevage 2026 */
const lateOk=key=>S&&!S.pid&&key==='elevage-2026'&&Date.now()<Date.UTC(2026,11,6,22,59,59); // jusqu'au dimanche 6 décembre, 23 h 59 (Paris)
const ringLate=(key,no)=>{const t=saleEnd(key,no);return t&&Date.now()>t+RING_DELAY&&!lateOk(key)};
