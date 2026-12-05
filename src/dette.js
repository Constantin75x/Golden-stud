/* ===================== DÉCOUVERT : 100 000 € MAXIMUM, 6 MOIS MAXIMUM =====================
   On peut acheter même sans assez d'argent, tant que le compte ne descend pas sous −100 000 €.
   Le compte ne doit pas rester dans le rouge plus de 6 mois d'affilée : sinon le haras est liquidé
   (chevaux, domaine, tout est vendu) et la partie s'arrête. */
const DEBT_MAX=100000;
const DEBT_MS=182*864e5,DEBT_WEEKS=26;
const canPay=x=>S.cash-x>=-DEBT_MAX;
const payMsg=x=>`Impossible : ton compte passerait à ${eur(S.cash-x)}. Le découvert est limité à −${eur(DEBT_MAX)}.`;
const rtMode=()=>typeof RT_ON==='function'&&RT_ON();
/* Date limite pour revenir au positif */
function debtDeadline(){if(!S.debt)return null;return rtMode()?S.debt.t+DEBT_MS:S.debt.w+DEBT_WEEKS}
function debtLeft(){const d=debtDeadline();if(d==null)return null;return rtMode()?Math.max(0,Math.ceil((d-Date.now())/864e5))+' jours':Math.max(0,d-S.week)+' semaines'}
function debtInfo(){if(S.cash>=0||!S.debt)return '';const d=debtDeadline();
  return `<div class="warnbox"><b>Découvert : ${eur(S.cash)}</b> (maximum −${eur(DEBT_MAX)}).<br>Tu dois revenir au positif ${rtMode()?'avant le '+fd(d,{day:'numeric',month:'long',year:'numeric'}):'dans les '+debtLeft()} (encore ${debtLeft()}), sinon ton haras sera liquidé et tu perdras tout. Vends un cheval, fais-les gagner, ou attends une vente.</div>`}
/* Contrôle à chaque passage de semaine et à chaque ouverture */
function checkDebt(){if(!S||S.over)return;
  if(S.cash>=0){if(S.debt){news('Ton compte est revenu au positif : découvert remboursé.','info');S.debt=null}return}
  if(!S.debt){S.debt={t:Date.now(),w:S.week,warn:0};news(`Ton compte est à découvert (${eur(S.cash)}). Tu as 6 mois pour revenir au positif, sinon ton haras sera liquidé.`,'injury');return}
  const left=rtMode()?(debtDeadline()-Date.now())/864e5:(debtDeadline()-S.week)*7;
  if(S.cash<-DEBT_MAX*1.0001)return liquidate(`ton découvert a dépassé −${eur(DEBT_MAX)}`);
  if(left<=0)return liquidate('ton compte est resté à découvert plus de 6 mois');
  const lv=left<=14?3:left<=30?2:left<=90?1:0;
  if(lv>S.debt.warn){S.debt.warn=lv;news(`Découvert de ${eur(S.cash)} : il te reste ${debtLeft()} pour revenir au positif, sinon liquidation du haras.`,'injury');if(typeof alertMsg==='function'&&U.screen==='main')alertMsg('Attention : il te reste '+debtLeft()+' pour rembourser ton découvert.')}}
/* Liquidation : tout est vendu, la partie s'arrête */
function liquidate(why){const n=S.horses.length;const farm=S.farm?S.farm.name:null;
  S.over={why,t:Date.now(),date:fd(Date.now(),{day:'numeric',month:'long',year:'numeric'}),horses:n,farm,cash:S.cash,stable:S.stable};
  S.horses=[];S.entries=[];S.farm=null;save();U.screen='over';if(typeof go==='function')go(render)}
function renderOver(){const o=S.over;
  app.innerHTML=`<main class="screen over"><span class="tag">Liquidation judiciaire</span><h2>${esc(o.stable)} est liquidée</h2>
  <div class="panel"><p>Le ${o.date}, ${esc(o.why)}. La banque a fait vendre ${o.horses} cheva${o.horses>1?'ux':'l'}${o.farm?' et le '+esc(o.farm):''} pour rembourser tes dettes.</p><p class="muted small">C'est la fin de cette aventure. Tu peux repartir de zéro avec une nouvelle écurie.</p></div>
  <button class="btn big" onclick="localStorage.removeItem(SAVE);S=null;U.screen='setup';go(render)">Nouvelle partie</button></main>`}
