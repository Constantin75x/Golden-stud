/* ===================== CROISSANCE : LA VALEUR ÉVOLUE AVEC LE TEMPS =====================
   Un foal, un yearling ou un 2 ans qui n'a pas encore couru prend de la valeur en grandissant
   (foal → yearling → 2 ans à l'entraînement), selon son développement : modèle, croissance, santé.
   Ce développement évolue chaque semaine (un peu de chance, son potentiel, les soins du haras)
   et agit aussi sur son niveau de course. Dès qu'il court, ce sont ses performances qui comptent. */
/* âge réel en années depuis le 1er janvier de la naissance ; points du marché : foal de décembre 1, yearling d'août-octobre ×1,45, 2 ans au printemps ×1,6, 3 ans sans avoir couru ×0,8 */
const GROW=[[0,.75],[.9,1],[1.7,1.45],[2.3,1.6],[2.75,1.45],[3.2,.8],[5,.6]];
const ageF=(h,d)=>{const x=new Date(d||sunday());return x.getUTCFullYear()-h.born+(x-Date.UTC(x.getUTCFullYear(),0,1))/(365.25*DAY)};
function growAt(f){if(f<=GROW[0][0])return GROW[0][1];for(let i=1;i<GROW.length;i++){const [a,va]=GROW[i-1],[b,vb]=GROW[i];if(f<=b)return va+(vb-va)*(f-a)/(b-a)}return GROW[GROW.length-1][1]}
function devWeek(h){const age=ageAt(h);if(h.status==='stallion'||h.status==='broodmare'||(h.runs||0)+(h.jruns||0)>0||age>2)return;
  const care=(S.farm&&typeof fac==='function'&&fac().poul?.0015:0)+(h.status==='training'&&T(h.trainer)?(T(h.trainer).skill-.5)*.003:0);
  const noise=gauss()*.03-(h.inj?.04:0);const drift=.001+((h.g.pot+(h.gn||0))-95)/9000+care;
  const old=h.devS||0;h.devS=clamp(old+drift+noise,-.7,.7);h.g.pot=clamp(h.g.pot+noise*5,40,128);
  const lab=devLab(h.devS),lab0=devLab(old);if(lab!==lab0&&h.name!==undefined)news(`${disp(h)} : développement ${lab.toLowerCase()} (${h.devS>old?'en progrès':'un peu en retrait'}).`,h.devS>old?'breed':'info')}
function devLab(s){s=s||0;return s>.35?'Exceptionnel':s>.15?'Très bon':s>-.1?'Bon':s>-.3?'Moyen':'Décevant'}
function devTxt(h){const a=ageAt(h);if((h.runs||0)+(h.jruns||0)>0||a>2||h.status==='stallion'||h.status==='broodmare')return '';
  return `<p class="small muted">Développement : <b>${devLab(h.devS)}</b> · ${a<=0?'foal : il prendra de la valeur en yearling s\'il grandit bien':a===1?'yearling : sa valeur dépend de son modèle et de sa croissance, puis de son travail à 2 ans':'2 ans : sa valeur dépend maintenant de son travail du matin, puis de ses courses'}.</p>`}
(function(){const _mkt=mkt;
  mkt=function(h,d){if(!h||h.status==='lot'||h.status==='stallion'||h.status==='broodmare')return _mkt(h,d);
    const age=ageAt(h,d);const runs=(h.runs||0)+(h.jruns||0);const dv=Math.exp(h.devS||0);
    if(!h.anchor){const m=_mkt(h,d);return runs||age>2?m:m*dv}
    const A=h.anchor;if(A.a0==null)A.a0=ageAt(h,new Date(A.d));if(A.a0>2)return _mkt(h,d);
    if(A.r0==null)A.r0=runs;if(A.z==null)A.z=buyZ(h,A.v);
    const weeks=Math.max(0,((d||sunday())-A.d)/(7*DAY));const rev=1-Math.exp(-weeks/16);
    const base=(A.vr||A.v*Math.exp(zK(A.v)*A.z*rev))*(A.pf||1);
    const young=base*growAt(ageF(h,d))/growAt(ageF(h,A.d))*dv*(age<=1&&typeof farmBonus==='function'?farmBonus(h):1);
    const ran=Math.max(0,runs-A.r0);if(!ran&&age<=2)return young;
    const w=Math.pow(.6,ran)*(age>2?Math.exp(-Math.max(0,weeks-52*(3-A.a0))/40):1);return w*young+(1-w)*mktModel(h,d)};
  const _aw=advanceWeek;advanceWeek=function(){const r=_aw.apply(this,arguments);try{S.horses.forEach(devWeek)}catch(e){}return r}})();
