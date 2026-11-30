/* ===================== MON ÉQUIPE : entraîneurs et jockeys =====================
   Premier jockey (contrat à l'année, payé chaque semaine) en plat et en obstacle,
   jockey attitré par cheval, et choix des entraîneurs depuis une seule page. */
const tStars=s=>'★'.repeat(clamp(Math.round(s*5),1,5))+'<span class="muted">'+'★'.repeat(5-clamp(Math.round(s*5),1,5))+'</span>';
const retainFee=j=>Math.round((1500+j.skill*7500)/100)*100; // par mois
const firstJk=()=>S.firstJk||(S.firstJk={P:null,O:null});
const isRetained=id=>{const f=firstJk();return f.P===id||f.O===id};
const retainWeek=()=>{const f=firstJk();let c=0;['P','O'].forEach(k=>{const j=f[k]&&J(f[k]);if(j)c+=retainFee(j)*12/52});return Math.round(c)};
/* Le jockey choisi par défaut pour un cheval dans une course : son jockey attitré, sinon le premier jockey de l'écurie */
function prefJk(h,r){const L=jkChoice(r);const ok=id=>id&&L.some(j=>j.id===id)&&jkFree(J(id),r)&&!S.entries.some(e=>e.rid===r.id&&e.jk===id);
  if(h&&ok(h.jk))return h.jk;const f=firstJk()[isJ(r)?'O':'P'];if(ok(f))return f;return null}

function viewTeam(){
  const f=firstJk(),dk=U.tmd||'P',ck=U.tmc||'FR';
  const fj=k=>{const j=f[k]&&J(f[k]);return `<div class="card team-first"><span class="lbl">Premier jockey · ${k==='P'?'plat':'obstacle'}</span>${j?`<b>${esc(j.n)}</b><span class="small">${tStars(j.skill)} · ${eur(retainFee(j))}/mois</span><span class="small muted">Il monte tes chevaux en priorité et reste toujours disponible pour toi.</span><button class="btn ghost" onclick="dropFirst('${k}')">Mettre fin au contrat</button>`:`<span class="muted small">Aucun. Choisis-en un dans la liste ci-dessous : il sera toujours libre pour tes chevaux.</span>`}</div>`};
  const mine=id=>S.horses.filter(h=>h.trainer===id&&h.status==='training').length;
  const JL=JOCKEYS.filter(j=>j.d===dk&&j.c===ck).sort((a,b)=>b.skill-a.skill);
  const tr=TRAINERS.filter(t=>t.d.includes(dk)).sort((a,b)=>mine(b.id)-mine(a.id)||b.skill-a.skill);
  return `<div class="opts filter">${[['P','Plat'],['O','Obstacle']].map(([k,n])=>`<button class="opt" aria-pressed="${dk===k}" onclick="U.tmd='${k}';renderMain()">${n}</button>`).join('')}</div>
  <div class="grid team-firsts">${fj('P')}${fj('O')}</div>
  ${retainWeek()?`<p class="small muted">Contrats de premier jockey : ${eur(retainWeek()*52/12)} par mois, prélevés chaque semaine.</p>`:''}
  <span class="lbl">Jockeys · ${dk==='P'?'plat':'obstacle'}</span>
  <div class="opts filter">${[['FR','France'],['GB','Royaume-Uni'],['IE','Irlande'],['DE','Allemagne'],['US','États-Unis']].map(([k,n])=>`<button class="opt" aria-pressed="${ck===k}" onclick="U.tmc='${k}';renderMain()">${n}</button>`).join('')}</div>
  <div class="panel tight">${JL.map(j=>{const att=S.horses.filter(h=>h.jk===j.id);return `<button class="race" onclick="openJockey('${j.id}')"><div class="nm">${esc(j.n)}${isRetained(j.id)?' <span class="pill l">1er jockey</span>':''}</div><div class="meta">${tStars(j.skill)}${j.c==='FR'?' · '+j.w+' victoires en 2026':''}${att.length?' · monte '+att.map(h=>esc(h.name)).join(', '):''}</div><div class="pz">${eur(j.fee)}<small class="muted"> /monte</small></div></button>`}).join('')}</div>
  <span class="lbl">Entraîneurs · ${dk==='P'?'plat':'obstacle'}</span>
  <div class="panel tight">${tr.map(t=>`<button class="race" onclick="openTrainer('${t.id}')"><div class="nm">${esc(t.n)}${mine(t.id)?` <span class="pill l">${mine(t.id)} cheva${mine(t.id)>1?'ux':'l'}</span>`:''}</div><div class="meta">${tStars(t.skill)}${t.d==='PO'?' · plat et obstacle':''}</div><div class="pz">${eur(t.fee)}<small class="muted"> /mois</small></div></button>`).join('')}</div>`;
}
const myRunners=()=>S.horses.filter(h=>h.name&&(h.status==='training'||h.status==='repos'||(h.status==='haras'&&ageAt(h)>=1)));
function openJockey(id){const j=J(id);const k=j.d;const f=firstJk();
  const hs=myRunners().filter(h=>h.status==='training');
  openSheet(`${tag(k==='P'?'Jockey de plat':'Jockey d\'obstacle')}<h2>${esc(j.n)}</h2>
   <div class="kpis"><div><span>Niveau</span><b>${tStars(j.skill)}</b></div><div><span>${j.c==='FR'?'Victoires 2026':'Pays'}</span><b>${j.c==='FR'?j.w:CTY[j.c].n}</b></div><div><span>La monte</span><b>${eur(j.fee)}</b></div></div>
   <div class="panel"><span class="lbl" style="color:var(--gold)">Premier jockey ${k==='P'?'plat':'obstacle'}</span>
    ${f[k]===id?`<p class="pos">C'est ton premier jockey. Contrat : ${eur(retainFee(j))} par mois.</p><button class="btn ghost" onclick="dropFirst('${k}');closeSheet()">Mettre fin au contrat</button>`:
    `<p class="small">Contrat à ${eur(retainFee(j))} par mois. Il est toujours disponible pour tes chevaux et il est choisi d'office quand tu engages un cheval qui n'a pas de jockey attitré.${f[k]?` Il remplacera ${esc(J(f[k]).n)}.`:''}</p><button class="btn" onclick="setFirst('${id}')">Signer comme premier jockey</button>`}</div>
   <div class="panel"><span class="lbl">Jockey attitré d'un cheval</span>
    ${hs.length?`<p class="small">Il sera proposé d'office pour ce cheval à chaque engagement, s'il est libre.</p>${hs.map(h=>`<label class="chk"><input type="checkbox" ${h.jk===id?'checked':''} onchange="setHorseJk(${h.id},this.checked?'${id}':null)"> ${esc(h.name)}${h.jk&&h.jk!==id?` <small class="muted">(aujourd'hui ${esc(J(h.jk)?J(h.jk).n:'')})</small>`:''}</label>`).join('')}`:'<p class="small muted">Aucun de tes chevaux n\'est à l\'entraînement pour l\'instant.</p>'}</div>
   ${j.c!=='FR'?'<p class="small muted">Jockey basé au Royaume-Uni ou en Irlande : il monte aussi en France, mais il est surtout proposé pour les courses là-bas.</p>':''}`)}
function setFirst(id){const j=J(id);firstJk()[j.d]=id;news(`${j.n} devient ton premier jockey ${j.d==='P'?'en plat':'en obstacle'}.`);save();closeSheet();renderMain();alertMsg(`${j.n} est ton premier jockey.`)}
function dropFirst(k){const f=firstJk();const j=f[k]&&J(f[k]);f[k]=null;if(j)news(`Fin du contrat de ${j.n}.`);save();renderMain()}
function setHorseJk(hid,id){const h=H(hid);h.jk=id||null;save();renderMain()}
function openTrainer(id){const t=T(id);const hs=myRunners();
  openSheet(`${tag('Entraîneur')}<h2>${esc(t.n)}</h2>
   <div class="kpis"><div><span>Niveau</span><b>${tStars(t.skill)}</b></div><div><span>Spécialité</span><b>${t.d==='PO'?'Plat et obstacle':t.d==='P'?'Plat':'Obstacle'}</b></div><div><span>Pension</span><b>${eur(t.fee)}/mois</b></div></div>
   ${t.w?`<p class="small muted">${t.w} victoires en 2026${t.r?' · '+String(t.r).replace('.',',')+' % de réussite':''}.</p>`:''}
   <div class="panel"><span class="lbl">Lui confier un cheval</span>
   ${hs.length?hs.map(h=>`<div class="hl"><div><b>${esc(h.name)}</b><br><span class="muted small">${h.trainer?(h.trainer===id?'déjà chez lui':'chez '+esc(T(h.trainer).n)):'pas d\'entraîneur'}</span></div>${h.trainer===id&&h.status==='training'?'<span class="pos small">✓</span>':`<button class="btn ghost" onclick="giveTrainer(${h.id},'${id}')">Confier</button>`}</div>`).join(''):'<p class="small muted">Aucun cheval à confier : il faut un cheval baptisé d\'au moins un an.</p>'}</div>
   <p class="small muted">Changer d'entraîneur fait perdre un peu de condition au cheval pendant qu'il s'adapte.</p>`)}
function giveTrainer(hid,tid){const h=H(hid);if(!h.name){alertMsg('Baptise ton cheval d\'abord.');return}
  if(h.broken===false&&h.status!=='training'){toBreaking(h,tid);save();openTrainer(tid);renderMain();return}
  const was=h.trainer;h.trainer=tid;h.status='training';if(was&&was!==tid){h.fit=Math.max(40,h.fit-15);const nt=T(tid);if(!nt.d.includes('O'))h.school=Math.min(h.school,h.school>=4?4:0)}
  news(`${disp(h)} rejoint l'écurie de ${T(tid).n}.`);save();openTrainer(tid);renderMain()}
