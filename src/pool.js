/* ===================== VRAIS CHEVAUX AU DÉPART =====================
   REALPOOL (chevaux.js) : chevaux réellement partants dans de vraies courses, mis à jour chaque jour.
   Pour chaque course du jeu, on choisit d'abord de vrais chevaux du même pays, de la même discipline,
   de l'âge et du niveau qui conviennent ; un même cheval ne court pas deux fois le même jour.
   Les noms inventés ne servent qu'en dernier recours. */
function poolPick(r,names){const P=(typeof window!=='undefined'&&window.REALPOOL)||(typeof REALPOOL!=='undefined'?REALPOOL:[]);if(!P.length)return null;
  const c=r.cty||'FR',jump=r.disc!=='P',y=yearOf(new Date(r.date));const tgt=r.band?(r.band[0]+r.band[1])/2:r.lvl;const use=S.poolUse||(S.poolUse={});
  const m=String(r.age||'3+').match(/(\d+)(\+?)/);const a0=m?+m[1]:3,plus=m&&m[2]==='+';
  const C=P.filter(e=>e[5]===c&&(jump?e[1]!=='P':e[1]==='P')&&!names.has(e[0])&&use[e[0]]!==r.date&&(plus?y-e[3]>=a0:y-e[3]===a0)&&Math.abs(e[2]-tgt)<=10&&(!r.sex||!e[4]||e[4]===r.sex));
  if(!C.length)return null;const w={};C.forEach((e,i)=>w[i]=1/(1+Math.abs(e[2]-tgt)));const e=C[+wpick(w)];use[e[0]]=r.date;return e}
function trimPoolUse(){const u=S.poolUse;if(!u)return;const lim=now().getTime()-14*DAY;for(const k in u)if(u[k]<lim)delete u[k]}
