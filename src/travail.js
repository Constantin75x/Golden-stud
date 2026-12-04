/* ===================== TRAVAIL SPÉCIFIQUE : SUR QUOI LE CHEVAL TRAVAILLE =====================
   Vitesse (plat court), tenue (plat long), haies, steeple, cross, ou polyvalent.
   Le travail fait progresser une compétence (0 à 100 %) qui compte un peu en course :
   jusqu'à ±1 point de performance, et moins de fautes sur les obstacles travaillés. */
const WORK={
 poly:{l:'Polyvalent',d:'Un peu de tout : bon pour un jeune ou un cheval qu\'on découvre.',k:null},
 vitesse:{l:'Plat · vitesse',d:'Départs rapides, accélérations : pour les courses de 1 000 à 1 600 m.',k:'V',disc:'P'},
 tenue:{l:'Plat · tenue',d:'Longs canters, fond : pour 2 100 m et plus.',k:'T',disc:'P'},
 haies:{l:'Haies',d:'Scolarité sur les haies : sauter vite et bas.',k:'H',disc:'H',jump:1},
 steeple:{l:'Steeple-chase',d:'Gros obstacles fixes (rivière, bull-finch) : sauter juste et sûr.',k:'S',disc:'S',jump:1},
 cross:{l:'Cross-country',d:'Talus, banquettes, changements de terrain : agilité et endurance.',k:'C',disc:'C',jump:1},
};
const skl=h=>h.skl||(h.skl={V:.3,T:.3,H:h.school>=4?.5:0,S:h.school>=4?.4:0,C:0});
function workWeek(h){const w=WORK[h.work||'poly'];const s=skl(h);const t=T(h.trainer);const q=.6+.6*(t?t.skill:.4);
  Object.keys(s).forEach(k=>{if(w.k===k)s[k]=Math.min(1,s[k]+.09*q);else if(!w.k)s[k]=Math.min(1,s[k]+.025*q);else s[k]=Math.max(0,s[k]-.01)});
  if((w.jump||!w.k)&&t&&t.d.includes('O')&&ageAt(h)>=3&&h.school<4){h.school++;if(h.school===4)news(`${disp(h)} est qualifié${fe(h)} pour courir en obstacle.`)}}
/* Effet en course : +/- 1 point selon la compétence travaillée, et moins de fautes */
function workBonus(h,r){const s=skl(h);if(isJ(r)){const v=s[r.disc==='C'?'C':r.disc==='S'?'S':'H']||0;return (v-.5)*2}
  const v=r.d<=1600?s.V:r.d>=2100?s.T:(s.V+s.T)/2;return (v-.4)*1.6}
const fallAdj=(h,r)=>{const s=skl(h);const v=s[r.disc==='C'?'C':r.disc==='S'?'S':'H']||0;return -(v-.3)*.03};
function setWork(id,v){const h=H(id);h.work=v;save();const q=()=>sheet.querySelector('.sh-in');const st=q().scrollTop;openHorse(id);q().scrollTop=st}
const pct=v=>Math.round((v||0)*100);
function workPanel(h){const s=skl(h);const t=T(h.trainer);const jumpTr=t&&t.d.includes('O');
  return `<label class="f"><span>Travail spécifique</span><select onchange="setWork(${h.id},this.value)">${Object.entries(WORK).filter(([k,w])=>!w.jump||jumpTr).map(([k,w])=>`<option value="${k}" ${(h.work||'poly')===k?'selected':''}>${w.l}</option>`).join('')}</select></label>
  <p class="small muted">${WORK[h.work||'poly'].d}${!jumpTr?' Les haies, le steeple et le cross demandent un entraîneur d\'obstacle.':''}</p>
  <div class="wskills">${[['Vitesse',s.V],['Tenue',s.T],...(jumpTr||s.H>0?[['Haies',s.H],['Steeple',s.S],['Cross',s.C]]:[])].map(([n,v])=>`<div class="wsk"><div class="wsk-l">${n}</div><div class="wsk-t"><div class="wsk-f" style="width:${pct(v)}%"></div></div><div class="wsk-v">${pct(v)} %</div></div>`).join('')}</div>`}

/* ===================== ONGLET ENTRAÎNEMENT =====================
   Tous les chevaux au travail sur une page : travail spécifique, programme, galop d'essai, compétences. */
function trainSet(id,k,v){const h=H(id);if(k==='work')h.work=v;else h.plan=v;save();renderMain()}
function trainTrial(id){const h=H(id);if(h.inj||trialWait(h))return;h.trial=trialGallop(h);save();renderMain()}
function viewTraining(){const L=S.horses.filter(h=>h.status==='training'||h.status==='debourrage').sort((a,b)=>(a.status>b.status?1:-1)||a.id-b.id);
  if(!L.length)return `<div class="panel"><p>Aucun cheval à l'entraînement pour l'instant.</p><p class="small muted">Confie un cheval à un entraîneur depuis sa fiche ou depuis l'onglet Équipe. Un jeune passe d'abord 6 jours au débourrage.</p></div>`;
  return L.map(h=>{const t=T(h.trainer);
    if(h.status==='debourrage')return `<div class="panel trc"><div class="trh"><b onclick="openHorse(${h.id})">${esc(disp(h))}</b><span class="pill">Débourrage ${brkDays(h)}/6 j</span></div><p class="small muted">${h.brkWhere==='home'?'Chez toi':'Chez un débourreur'}${h.nextTr&&T(h.nextTr)?' · puis '+esc(T(h.nextTr).n):''}</p></div>`;
    const s=skl(h);const jumpTr=t&&t.d.includes('O');const w=trialWait(h);
    return `<div class="panel trc"><div class="trh"><b onclick="openHorse(${h.id})">${esc(disp(h))}</b><span class="muted small">${t?esc(t.n):''}${h.inj?' · <span class="neg">blessé</span>':''}</span></div>
     <div class="trstats"><span>Forme <b>${Math.round(h.fit)}</b></span><span>${isFinite(h.OR)&&h.OR?'Valeur plat <b>'+kg(h.OR)+'</b>':''}${h.ORj?' · obstacle <b>'+kg(h.ORj)+'</b>':''}</span>${h.target?`<span>Objectif <b>${esc(h.target)}</b></span>`:''}</div>
     ${freshReport(h)?`<p class="quote small">${esc(freshReport(h))}</p>`:''}
     <div class="trsel"><label class="f"><span>Travail</span><select onchange="trainSet(${h.id},'work',this.value)">${Object.entries(WORK).filter(([k,x])=>!x.jump||jumpTr).map(([k,x])=>`<option value="${k}" ${(h.work||'poly')===k?'selected':''}>${x.l}</option>`).join('')}</select></label>
     <label class="f"><span>Programme</span><select onchange="trainSet(${h.id},'plan',this.value)">${Object.entries(PLANS).map(([k,p])=>`<option value="${k}" ${(h.plan||'normal')===k?'selected':''}>${p.l}</option>`).join('')}</select></label></div>
     <div class="wskills">${[['Vitesse',s.V],['Tenue',s.T],...(jumpTr||s.H>0?[['Haies',s.H],['Steeple',s.S],['Cross',s.C]]:[])].map(([n,v])=>`<div class="wsk"><div class="wsk-l">${n}</div><div class="wsk-t"><div class="wsk-f" style="width:${pct(v)}%"></div></div><div class="wsk-v">${pct(v)} %</div></div>`).join('')}</div>
     ${h.trial&&h.trialT?`<p class="quote small">${esc(h.trial)}<br><span class="muted">Galop du ${new Date(h.trialT).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}</span></p>`:''}
     ${w?`<p class="small muted">Prochain galop d'essai ${RT_ON()?'dans '+Math.ceil(w/864e5)+' j':'la semaine prochaine'}.</p>`:`<button class="btn ghost" ${h.inj?'disabled':''} onclick="trainTrial(${h.id})">Galop d'essai</button>`}</div>`}).join('')}

/* En temps réel, l'entraîneur donne des nouvelles chaque jour */
function freshReport(h){try{if(RT_ON()&&h.status==='training'&&h.broken!==false&&h.trainer){const d=Math.floor(Date.now()/864e5);if(h.repDay!==d){h.repDay=d;h.report=trainerReport(h,T(h.trainer),false)}}}catch(e){}return h.report}
