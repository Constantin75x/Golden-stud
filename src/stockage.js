/* ===================== SAUVEGARDE COMPACTE =====================
   Les catalogues des ventes réelles (près de 1 700 lots) pesaient plus de 2 Mo dans la sauvegarde :
   la mémoire du navigateur du téléphone saturait. On ne garde plus dans la sauvegarde que les lots
   achetés, vendus ou marqués ; le reste du catalogue est reconstruit à l'identique à l'ouverture
   (tirages déterministes par vente). Les partants des courses sont aussi recalculés au besoin. */
function seeded(seed,fn){const R=Math.random;let s=seed%2147483646+1;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;try{return fn()}finally{Math.random=R}}
const lotSeed=k=>{let h=11;for(const c of k)h=(h*31+c.charCodeAt(0))%2147483000;return h};
/* Catalogues réels reconstruits toujours de la même façon */
const _buildAutumn=buildAutumn,_decLot=decLot;
buildAutumn=function(){return seeded(lotSeed('autumn-2026'),()=>_buildAutumn())};
decLot=function(row){return seeded(lotSeed('elevage-2026#'+row[0]),()=>_decLot(row))};
const keepLot=(key,l)=>l.status||l.price||l.manual||(S.wish||[]).includes(wishKey(key,l.no));
function compactState(){const o=Object.assign({},S);o.lots={};o.lotsPart={};
  Object.keys(S.lots||{}).forEach(k=>{const L=S.lots[k]||[];if(isRealKey(k)&&L.length>40){o.lots[k]=L.filter(l=>keepLot(k,l));o.lotsPart[k]=1}else o.lots[k]=L});
  o.races=(S.races||[]).map(r=>{if(!r.field||r.ran||S.entries.some(e=>e.rid===r.id))return r;const c=Object.assign({},r);delete c.field;return c});
  return o}
/* À l'ouverture : on recrée les catalogues et on y remet les lots sauvegardés */
function restoreLots(){if(!S||!S.lotsPart)return;Object.keys(S.lotsPart).forEach(k=>{const kept=S.lots[k]||[];
  const full=k==='autumn-2026'?buildAutumn():k==='elevage-2026'?DEC_LOTS.map(decLot):null;if(!full)return;
  S.lots[k]=full.map(l=>kept.find(x=>x.no===l.no)||l).concat(kept.filter(x=>!full.some(l=>l.no===x.no)))});delete S.lotsPart}
save=function(){try{localStorage.setItem(SAVE,JSON.stringify(compactState()));U.saveErr=false}catch(e){
  try{pruneLots(true);localStorage.setItem(SAVE,JSON.stringify(compactState()));U.saveErr=false}catch(e2){if(!U.saveErr){U.saveErr=true;setTimeout(()=>alertMsg('Sauvegarde impossible : la mémoire du navigateur est pleine. Utilise « Transférer ma partie » dans le menu pour la mettre à l\'abri.'),50)}}}};
load=function(){try{const s=JSON.parse(localStorage.getItem(SAVE));return s}catch(e){return null}};
