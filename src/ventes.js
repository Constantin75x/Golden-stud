/* ===================== VENTES SANS CATALOGUE DANS LE JEU =====================
   Le jeu n'invente plus aucun lot. Pour les ventes dont le vrai catalogue n'est pas intégré
   (Tattersalls, Goffs, Keeneland, Arqana 2027…), le joueur consulte le vrai catalogue sur le site officiel
   et, s'il achète, déclare le lot avec les informations du catalogue. */
const FX={'€':1,'gns':1.05*1.17,'£':1.17,'$':.92,'A$':.6};
const FXLAB={'€':'euros','gns':'guinées','£':'livres','$':'dollars US','A$':'dollars australiens'};
const saleCur=h=>h==='Tattersalls'?'gns':h==='Keeneland'||h==='Fasig-Tipton'?'$':h==='Magic Millions'||h==='Inglis'?'A$':h==='Goffs'||h==='Tattersalls Ireland'||h==='Arqana'?'€':'€';
/* On peut déclarer un achat du premier jour de la vente jusqu'à 24 h après la fin (vente de 5 jours au plus) */
const manualOpen=si=>{const t=Date.now();return t>=+si.d-12*3600e3&&t<=+si.d+6*864e5};
function viewManualSale(key){const si=saleInfo(key);const H_=HOUSES[si.s.h]||{url:'#'};const cur=saleCur(si.s.h);const mine=(S.lots[key]||[]).filter(l=>l.status==='mine');const op=manualOpen(si);
  return `<button class="link back" onclick="U.sale=null;go(renderMain)">‹ Toutes les ventes</button>
  ${tag((thisWeekSale(key)?'Vente en cours':'Vente')+' · '+si.s.h)}<h2>${si.s.n} ${si.y}</h2>
  <p class="muted">${fdl(si.d)} · ${si.s.t}${si.s.h!=='Arqana'?' · date habituelle, à confirmer sur le site officiel':''}</p>
  <a class="arqlink sm" href="${H_.url}" target="_blank" rel="noopener"><b>${si.s.h.toUpperCase()}</b><span>Le vrai catalogue : lots, pedigrees, vidéos et prix</span><i>›</i></a>
  <div class="panel"><p class="small">Le jeu n'invente pas de catalogue. Regarde les vrais lots sur le site officiel. Si tu en achètes un pour de vrai, déclare-le ici avec les informations du catalogue : il arrive dans ton écurie au prix d'adjudication + 1 000 €.</p></div>
  ${mine.length?`<div class="panel"><span class="lbl">Tes achats à cette vente</span>${mine.map(l=>`<button class="race" onclick="openLot('${key}',${l.no})"><div class="nm">Lot ${l.no} · ${esc(lotTitle(l))}</div><div class="meta">${esc(l.h.sire)} × ${esc(l.h.dam)}</div><div class="pz">${keur(l.price)}</div></button>`).join('')}</div>`:''}
  ${op?`<div class="panel decl"><span class="lbl" style="color:var(--gold)">Déclarer un achat</span>
   <div class="declrow"><input id="mn" inputmode="numeric" placeholder="N° de lot" style="max-width:110px"><select id="mk">${[['F','Foal'],['Y','Yearling'],['J','Jument (poulinière)'],['P','Pouliche / jument à l\'entraînement'],['T','Cheval à l\'entraînement (plat)'],['O','Cheval d\'obstacle / store'],['B','2 ans (breeze-up)']].map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></div>
   <label class="f"><span>Nom (vide pour un foal ou un yearling sans nom)</span><input id="mname"></label>
   <div class="declrow"><label class="f"><span>Sexe</span><select id="msx"><option value="M">Mâle</option><option value="F">Femelle</option><option value="H">Hongre</option></select></label><label class="f"><span>Année de naissance</span><input id="mborn" inputmode="numeric" placeholder="ex. 2025"></label></div>
   <div class="declrow"><label class="f"><span>Père</span><input id="msire"></label><label class="f"><span>Mère</span><input id="mdam"></label></div>
   <label class="f"><span>Pleine de (juments, sinon vide)</span><input id="mcov"></label>
   <div class="declrow"><label class="f"><span>Prix d'adjudication</span><input id="mprice" inputmode="numeric" placeholder="ex. 50 000"></label><label class="f"><span>Monnaie</span><select id="mcur">${Object.keys(FX).map(c=>`<option value="${c}" ${c===cur?'selected':''}>${FXLAB[c]}</option>`).join('')}</select></label></div>
   <button class="btn" onclick="manualDeclare('${key}')">Ajouter à mon écurie</button>
   <p class="small muted">Prix converti en euros au cours habituel (1 guinée = 1,05 £ ; 1 £ ≈ 1,17 € ; 1 $ ≈ 0,92 € ; 1 $ australien ≈ 0,60 €).</p></div>`:
   `<div class="panel"><p class="small">${Date.now()<+si.d?'Tu pourras déclarer tes achats à partir du premier jour de la vente.':'Cette vente est terminée : plus de déclaration possible.'}</p></div>`}`}
function manualDeclare(key){const si=saleInfo(key);if(!manualOpen(si))return alertMsg('Trop tard : la déclaration est possible jusqu\'à 24 h après la fin de la vente.');
  const v=id=>(document.getElementById(id).value||'').trim();const no=parseInt(v('mn'),10),kind=v('mk'),name=v('mname'),sx=v('msx'),born=parseInt(v('mborn'),10),sire=titleName(v('msire')),dam=titleName(v('mdam')),cov=titleName(v('mcov'));
  const p0=parseEur(v('mprice'));const cur=v('mcur');const y=curY();
  if(!no)return alertMsg('Indique le numéro du lot.');if((S.lots[key]||[]).some(l=>l.no===no&&l.status==='mine'))return alertMsg('Ce lot est déjà dans ton écurie.');
  if(!born||born>y||born<y-20)return alertMsg('Indique son année de naissance (sur le catalogue).');if(!sire||!dam)return alertMsg('Indique le père et la mère (sur le catalogue).');if(!p0)return alertMsg('Indique le prix d\'adjudication.');
  const eurP=nice(p0*(FX[cur]||1));const total=eurP+PREMIUM;if(S.cash<total)return alertMsg(`Il te faut ${eur(total)} : tu n'as que ${eur(S.cash)}.`);
  const J_=kind==='O'||sireJ(sire)>.55;const g=makeGenes(sire,82+gauss()*6,J_?2400:1800*Math.exp(gauss()*.15),J_?.7:.22);
  const h=newHorse({name:name?titleName(name):'',sex:kind==='J'||kind==='P'?'F':sx,born,sire,dam,g,origin:`${si.s.h} ${si.s.n} ${si.y} · lot ${no}`,status:'lot',bmare:kind==='J'});
  if(kind==='J'&&cov)h.preg={sire:cov,due:addDays(mkD(y+1,1,1),rint(100)).getTime()};
  if(h.name)realHistory(h);
  if(kind==='O')h.school=Math.max(h.school||0,2);
  const l=lotFromHorse(h,no,si.s.h,kind,key);l.manual=1;l.price=total;l.real={prixReel:eurP,cur,p0};
  (S.lots[key]=S.lots[key]||[]).push(l);const nh=buyLot(l,`Achat · ${si.s.h} lot ${no} (${eur(eurP)}${cur!=='€'?' = '+Math.round(p0).toLocaleString('fr-FR')+' '+FXLAB[cur]:''} + 1 000 €)`);l.status='mine';
  save();afterBuy(nh)}
