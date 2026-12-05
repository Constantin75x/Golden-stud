/* ===================== FICHE DE VENTE : LECTURE AUTOMATIQUE =====================
   Après un achat, le joueur ajoute une capture (ou une photo) de la fiche de vente du cheval :
   page pedigree, photo, performances. Claude la lit et le jeu ajuste le potentiel et la valeur.
   La lecture marche dans la version Claude du jeu ; ailleurs, le bouton explique comment faire. */
const FW={dam:[-1.5,-.5,.5,1.8,3,4.5],prod:[-1.2,.3,1.8,3.2,5],fam:[-.6,1,2.5],mod:[-3,0,1.5,3]};
let _sample;const getSample=async()=>{if(_sample!==undefined)return _sample;try{_sample=window.claude&&window.claude.use?await window.claude.use('sample'):null}catch(e){_sample=null}return _sample};
const ficheNeeded=h=>!h.fiche&&/lot|Achat|vente|Sale|Arqana|Tattersalls|Goffs/i.test(h.origin||'');
function fichePanel(h){const f=h.fiche;
  if(f)return `<div class="panel"><span class="lbl">Fiche de vente (lue par Claude)</span><p class="small">${esc(f.resume||'')}</p>${f.items&&f.items.length?`<dl class="kv">${f.items.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`:''}<button class="link" onclick="openFiche(${h.id})">Ajouter une autre capture</button></div>`;
  return `<div class="panel"${ficheNeeded(h)?' style="border-color:var(--gold)"':''}><span class="lbl"${ficheNeeded(h)?' style="color:var(--gold)"':''}>Fiche de vente</span><p class="small">Ajoute une capture ou une photo de sa fiche de vente (pedigree, photo, performances) : elle est lue automatiquement et le jeu évalue ${esc(disp(h))} d'après ses vraies origines et son modèle.</p><button class="btn" onclick="openFiche(${h.id})">Ajouter la fiche de vente</button></div>`}
function openFiche(id){const h=H(id);if(!h)return;
  openSheet(`${tag('Fiche de vente')}<h2>${esc(disp(h))}</h2>
  <p class="small">Prends en capture (ou en photo) sa fiche sur le site de la vente : la page pedigree, et si possible sa photo. Tu peux en mettre plusieurs.</p>
  <label class="btn" style="display:block;text-align:center">Choisir les captures<input type="file" accept="image/*" multiple hidden onchange="readFiche(${h.id},this.files)"></label>
  <p id="fstat" class="small muted"></p>`)}
async function shrink(file){const img=await new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=URL.createObjectURL(file)});
  const k=Math.min(1,1600/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  return await new Promise(ok=>c.toBlob(ok,'image/jpeg',.85))}
async function readFiche(id,files){const h=H(id);const st=document.getElementById('fstat');const say=t=>{if(st)st.textContent=t};
  if(!files||!files.length)return;const s=await getSample();
  if(!s){say('');return alertMsg('La lecture automatique marche dans la version Claude du jeu (claude.ai). Dans l\'appli du téléphone, envoie la capture à Claude dans votre conversation.')}
  try{const lim=await s.limits();if(!lim.images){say('');return alertMsg('La lecture d\'images n\'est pas disponible pour le moment.')}}catch(e){}
  say('Lecture de la fiche…');
  try{const imgs=[];for(const f of [...files].slice(0,4))imgs.push(await shrink(f));
    const q=`Tu es expert en pur-sang (courses de galop et élevage). Voici la ou les captures de la fiche de vente du cheval « ${h.name||''} » (${h.sex==='F'?'femelle':h.sex==='H'?'hongre':'mâle'}, né en ${h.born}, par ${h.sire||'?'} et ${h.dam||'?'}${h.status==='broodmare'?', poulinière':''}).
Lis tout ce qui est visible : performances du cheval, de sa mère, produits de la mère (frères et sœurs), 2e et 3e mères, black type (Groupe, Listed), et sur la photo le modèle (aplombs, épaule, dos, arrière-main, ossature). N'invente rien : ce qui n'est pas visible vaut null.
Réponds UNIQUEMENT avec un objet JSON : {"dam":0-5|null (performances de ${h.status==='broodmare'||h.bmare?'la jument elle-même':'la mère'} : 0 inédite/jamais placée, 1 placée, 2 gagnante, 3 placée de Listed ou de Groupe, 4 gagnante de Listed ou Groupe 3, 5 gagnante de Groupe 1 ou 2),"prod":0-4|null (meilleur produit de la mère : 0 aucun gagnant, 1 gagnants, 2 gagnant de Listed ou placé de Groupe, 3 gagnant de Groupe, 4 gagnant de Groupe 1),"fam":0-2|null (famille proche : 0 pas de black type, 1 black type Listed/Groupe 3, 2 gagnants de Groupe 1 ou 2),"mod":0-3|null (modèle sur la photo : 0 faible, 1 correct, 2 bon, 3 très bon ; null sans photo),"born":année ou null,"pleine":"étalon dont elle est pleine" ou null,"resume":"3 phrases en français : ce qui compte dans ce pedigree et ce modèle","items":[["Mère","…"],["Meilleur frère ou sœur","…"],["Famille","…"],["Modèle","…"]]}`;
    const r=await s.json?await s.json(q,{images:imgs,modelTier:'default'}):JSON.parse((await s(q,{images:imgs,modelTier:'default'})).text.match(/\{[\s\S]*\}/)[0]);
    const v0=Math.round(mkt(h));applyFiche(h,r||{});const v1=Math.round(mkt(h));say('');closeSheet();renderMain();openHorse(h.id);alertMsg(`Fiche lue. Valeur estimée : ${eur(nice(v0))} → ${eur(nice(v1))}.`)}
  catch(e){say('');alertMsg(e&&e.code==='rate_limited'?'Trop de lectures d\'un coup : réessaie dans un moment.':e&&e.code==='not_granted'?'Lecture refusée : autorise Claude à lire la capture pour l\'utiliser.':'Impossible de lire cette capture. Essaie avec une image plus nette de la page pedigree.')}}
function applyFiche(h,r){const sc=p=>{let s=0;for(const k in FW){const v=p&&p[k];if(v!=null&&FW[k][v]!=null)s+=FW[k][v]}return s};
  const old=h.fiche?sc(h.fiche.sc):0;const p={dam:r.dam,prod:r.prod,fam:r.fam,mod:r.mod};const d=sc(p)-old;
  h.g.pot=clamp(h.g.pot+d*.55,40,128);h.dqn=(h.dqn||0)+d*.8;
  if(h.anchor)h.anchor.pf=clamp((h.anchor.pf||1)*Math.exp(d*.05),.4,2.5); /* la valeur bouge tout de suite selon la fiche */
  if(r.mod!=null&&(!h.fiche||h.fiche.sc.mod==null))h.g.sound=clamp(h.g.sound+[-.06,0,.03,.06][r.mod]||0,.2,1);
  if(r.born&&h.ageEst&&r.born>1990&&r.born<=curY()){h.born=r.born;h.ageEst=false}
  if(r.pleine&&h.status==='broodmare'&&!h.preg&&typeof setPreg==='function'){try{h.preg={sire:titleName(r.pleine),due:addDays(mkD(curY()+1,1,1),60).getTime()}}catch(e){}}
  const items=Array.isArray(r.items)?r.items.filter(x=>Array.isArray(x)&&x.length===2&&x[1]&&x[1]!=='…').map(x=>[String(x[0]).slice(0,40),String(x[1]).slice(0,200)]):[];
  h.fiche={pv:1,sc:p,resume:String(r.resume||'').slice(0,600),items,t:Date.now()};save()}

function fixFicheValue(){(S.horses||[]).forEach(h=>{if(h.fiche&&h.anchor&&!h.fiche.pv){let s=0;for(const k in FW){const v=h.fiche.sc&&h.fiche.sc[k];if(v!=null&&FW[k][v]!=null)s+=FW[k][v]}h.anchor.pf=clamp((h.anchor.pf||1)*Math.exp(s*.05),.4,2.5);h.fiche.pv=1}})}
