/* ===================== ORIGINES ET MODÈLE (d'après la vraie fiche de vente) =====================
   Le jeu ne peut pas lire les fiches Arqana, Tattersalls ou Goffs. Après un achat, le joueur recopie
   ce que dit la page pedigree et ce qu'il voit sur la photo : le jeu s'en sert pour évaluer le cheval. */
const PED_Q=[
  ['dam',"Sa mère en course",[['?','Je ne sais pas'],['0','Inédite ou jamais placée'],['1','Placée'],['2','Gagnante'],['3','Placée de Listed ou de Groupe'],['4','Gagnante de Listed ou de Groupe 3'],['5','Gagnante de Groupe 1 ou 2']]],
  ['prod',"Les produits de sa mère (frères et sœurs)",[['?','Je ne sais pas / premier produit'],['0','Aucun gagnant'],['1','Des gagnants'],['2','Un gagnant de Listed ou placé de Groupe'],['3','Un gagnant de Groupe'],['4','Un gagnant de Groupe 1']]],
  ['fam',"La famille (2e et 3e mères, cousins)",[['?','Je ne sais pas'],['0','Pas de black type proche'],['1','Black type (Listed, Groupe 3)'],['2','Gagnants de Groupe 1 ou 2']]],
  ['mod',"Le modèle, d'après la photo et la vidéo",[['?','Pas vu'],['0','Faible : défauts d\'aplombs, petit, manque d\'ossature'],['1','Correct'],['2','Bon : bien construit, bonne épaule, bon dos'],['3','Très bon : athlète, puissant et équilibré']]]];
const PED_W={dam:[-1.5,-.5,.5,1.8,3,4.5],prod:[-1.2,.3,1.8,3.2,5],fam:[-.6,1,2.5],mod:[-3,0,1.5,3]};
const pedDone=h=>!!h.ped;
const pedNeeded=h=>!h.ped&&/lot|Achat|vente|Sale|Arqana|Tattersalls|Goffs/i.test(h.origin||'');
function pedScore(p){let s=0;for(const k in PED_W){const v=p[k];if(v!=null&&v!=='?')s+=PED_W[k][+v]||0}return s}
function openPed(id){const h=H(id);if(!h)return;const p=h.ped||{};const mare=h.status==='broodmare'||h.bmare;
  const L=k=>mare?{dam:'Elle-même en course',prod:'Ses produits (ses poulains déjà en course)',fam:'Sa famille (sa mère, sa 2e mère, ses frères et sœurs)'}[k]:null;
  openSheet(`${tag('Origines et modèle')}<h2>${esc(disp(h))}</h2>
  <p class="small">Ouvre sa fiche sur le site de la vente (page « pedigree » et photo) et recopie ce que tu y vois. Le jeu ne peut pas lire ces fiches : ces réponses lui permettent d'évaluer vraiment ${esc(disp(h))}.</p>
  ${h.sire?`<p class="small muted">Par ${esc(h.sire)}${h.dam?' et '+esc(h.dam):''}</p>`:''}
  ${PED_Q.map(([k,lab,opts])=>`<label class="f"><span>${L(k)||lab}</span><select id="ped_${k}">${opts.map(([v,t])=>`<option value="${v}" ${String(p[k]??'?')===v?'selected':''}>${t}</option>`).join('')}</select></label>`).join('')}
  <label class="f"><span>Remarques (facultatif)</span><input id="ped_note" value="${esc(p.note||'')}" placeholder="ex. demi-sœur d'un gagnant de Groupe 1"></label>
  <button class="btn" onclick="savePed(${h.id})">Enregistrer</button>
  <p class="small muted">Tu peux corriger ces réponses quand tu veux depuis sa fiche.</p>`)}
function savePed(id){const h=H(id);if(!h)return;const p={};PED_Q.forEach(([k])=>{p[k]=document.getElementById('ped_'+k).value});p.note=(document.getElementById('ped_note').value||'').trim();
  const old=h.ped?pedScore(h.ped):0;const s=pedScore(p);const d=s-old;
  // Effet sur le potentiel caché : jusqu'à environ ±6 points selon les origines et le modèle
  h.g.pot=clamp(h.g.pot+d*0.55,40,128);if(p.mod!=null&&p.mod!=='?'){const ms=[-.06,0,.03,.06][+p.mod];h.g.sound=clamp(h.g.sound+ms-(h.ped&&h.ped.mod!=null&&h.ped.mod!=='?'?[-.06,0,.03,.06][+h.ped.mod]:0),.2,1)}
  h.dqn=(h.dqn||0)+d*0.8; // valeur d'élevage (pedValue) : la qualité de la famille compte pour une jument ou un foal
  h.ped=p;save();closeSheet();renderMain();
  alertMsg(s>=6?'Très belles origines : le jeu revoit sa valeur à la hausse.':s>=2?'Bonnes origines, c\'est noté.':s<=-2?'Origines modestes : le jeu en tient compte.':'C\'est noté.')}
function pedPanel(h){if(h.ped){const p=h.ped;const lab=(k)=>{const q=PED_Q.find(x=>x[0]===k);const o=q[2].find(x=>x[0]===String(p[k]));return o?o[1]:'—'};
    return `<div class="panel"><span class="lbl">Origines et modèle (d'après sa fiche)</span><dl class="kv"><dt>${h.status==='broodmare'||h.bmare?'En course':'Mère'}</dt><dd>${lab('dam')}</dd><dt>Produits</dt><dd>${lab('prod')}</dd><dt>Famille</dt><dd>${lab('fam')}</dd><dt>Modèle</dt><dd>${lab('mod')}</dd>${p.note?`<dt>Note</dt><dd>${esc(p.note)}</dd>`:''}</dl><button class="link" onclick="openPed(${h.id})">Modifier</button></div>`}
  if(pedNeeded(h))return `<div class="panel" style="border-color:var(--gold)"><span class="lbl" style="color:var(--gold)">À compléter : origines et modèle</span><p class="small">Recopie sa page pedigree et ton avis sur sa photo : sans ça, le jeu l'évalue seulement d'après son père et sa mère.</p><button class="btn" onclick="openPed(${h.id})">Compléter</button></div>`;
  return `<button class="link" onclick="openPed(${h.id})">Ajouter ses origines et son modèle</button>`}
