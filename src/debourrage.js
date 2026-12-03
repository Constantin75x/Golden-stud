/* ===================== DÉBOURRAGE AVANT L'ENTRAÎNEMENT =====================
   Comme en vrai : un jeune cheval est d'abord débourré (6 jours), chez un débourreur
   ou chez toi si tu as ton haras, puis il part chez son entraîneur. */
const BRK_PRO=1200; // débourreur professionnel, par mois
const BRK_DAYS=6;   // durée du débourrage, en vrais jours
const brkDays=h=>Math.min(BRK_DAYS,Math.floor((Date.now()-(h.brkT||Date.now()))/864e5));
STATUS.debourrage='Au débourrage';
function brkCostMonth(h){const F=typeof farmOf==='function'&&farmOf();if(h.brkWhere==='home'&&F)return perEff(F)+(fac().rond?150:300);return BRK_PRO}
/* Envoyer chez un entraîneur un cheval pas encore débourré : il passe d'abord au débourrage */
function toBreaking(h,tid,where){const F=typeof farmOf==='function'&&farmOf();h.nextTr=tid||h.nextTr||null;h.brkWhere=where||(F&&fac().rond?'home':'pro');h.status='debourrage';h.brkT=h.brkT||Date.now();
  news(`${disp(h)} part au débourrage ${h.brkWhere==='home'?'au '+S.farm.name:'chez un débourreur'} (6 jours)${h.nextTr?`, puis rejoindra ${T(h.nextTr).n}`:''}.`,'info')}
function breakingWeek(h,force){if(h.status!=='debourrage')return;if(!h.brkT)h.brkT=Date.now();
  if(force||brkDays(h)>=BRK_DAYS){h.broken=true;if(h.nextTr&&T(h.nextTr)){h.trainer=h.nextTr;h.status='training';h.fit=Math.max(h.fit||50,55);news(`${disp(h)} est débourré${fe(h)} : ${fe(h)?'elle':'il'} rejoint l'écurie de ${T(h.trainer).n}.`,'info')}else{h.status='repos';news(`${disp(h)} est débourré${fe(h)} : choisis-lui un entraîneur.`,'info')}delete h.nextTr}}
/* Parties en cours : les chevaux « à l'entraînement » pas encore débourrés passent au débourrage */
function fixBreaking(){(S.horses||[]).forEach(h=>{if(h.status==='training'&&h.broken===false){h.nextTr=h.trainer;h.brkWhere=h.brkWhere||'pro';h.status='debourrage'}if(h.status==='debourrage'&&!h.brkT)h.brkT=Date.now()})}
function checkBreaking(){let n=0;(S.horses||[]).forEach(h=>{if(h.status==='debourrage'&&brkDays(h)>=BRK_DAYS){breakingWeek(h);n++}});if(n)save();return n}
function setBrkWhere(id,w){const h=H(id);h.brkWhere=w;save();closeSheet(true);openHorse(id);renderMain()}
