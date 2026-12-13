/* ===================== TON PROPRE HARAS =====================
   Acheter un domaine : pension moins chère pour les chevaux qui y vivent (dans la limite des boxes),
   frais fixes de personnel, prestige d'éleveur sur les foals qui y naissent, revente possible. */
const FARMS=[
 {id:'anjou',q:0.45,land:5500,n:"Petite ferme en Anjou",reg:'Maine-et-Loire',ha:12,box:6,price:220000,staff:250,per:500,prest:.01,txt:'Une petite structure simple, idéale pour quelques juments et des sauteurs.'},
 {id:'mayenne',q:0.55,land:7500,n:"Ferme d'élevage en Mayenne",reg:'Mayenne',ha:18,box:8,price:320000,staff:350,per:500,prest:.02,txt:'Bonnes herbes, terres d\'élevage de tradition. Parfait pour débuter.'},
 {id:'orne',q:0.7,land:8000,n:"Haras dans l'Orne",reg:'Orne, près du Pin',ha:30,box:14,price:650000,staff:550,per:500,prest:.04,txt:'Au cœur du pays du cheval, avec une écurie de poulinage et des paddocks clôturés.'},
 {id:'auge',q:0.85,land:14000,n:"Domaine dans le Pays d'Auge",reg:'Calvados',ha:45,box:20,price:1300000,staff:850,per:500,prest:.06,txt:'Herbages normands réputés, près de Deauville et d\'Arqana. Une adresse que les acheteurs connaissent.'},
 {id:'newmarket',q:0.9,land:28000,n:"Stud farm près de Newmarket",reg:'Suffolk, Angleterre',ha:40,box:18,price:2200000,staff:1100,per:500,prest:.07,txt:'À deux pas de Tattersalls et des pistes d\'entraînement de Newmarket.'},
 {id:'kildare',q:1,land:30000,n:"Stud farm dans le Kildare",reg:'Comté de Kildare, Irlande',ha:60,box:25,price:2500000,staff:1300,per:500,prest:.08,txt:'Les meilleures terres d\'élevage d\'Irlande, près du Curragh et de Goffs.'},
];
/* Annonces : des propriétés de toutes tailles dans chaque région, renouvelées toutes les 8 semaines.
   Prix = terres + boxes + maison éventuelle. Ex. Calvados, 20 ha et 5 boxes sans maison ≈ 300 000 €. */
const FREG=[
 {k:'calvados',n:"Calvados (Pays d'Auge)",land:14000,q:.85,prest:.06,house:180000,w:3,towns:['Lisieux','Pont-l\'Évêque','Livarot','Cambremer','Saint-Pierre-en-Auge','Bonnebosq','Dozulé','Orbec']},
 {k:'orne',n:'Orne',land:8000,q:.75,prest:.045,house:140000,w:3,towns:['Gacé','Le Merlerault','Argentan','Sées','Vimoutiers','Exmes','Nonant-le-Pin']},
 {k:'manche',n:'Manche',land:7000,q:.6,prest:.025,house:120000,w:1.5,towns:['Saint-Lô','Coutances','Villedieu-les-Poêles','Percy','Torigny']},
 {k:'eure',n:'Eure',land:9000,q:.6,prest:.03,house:160000,w:1.2,towns:['Bernay','Évreux','Lyons-la-Forêt','Conches','Brionne']},
 {k:'mayenne',n:'Mayenne',land:7500,q:.55,prest:.02,house:110000,w:1.5,towns:['Craon','Laval','Château-Gontier','Évron','Meslay-du-Maine']},
 {k:'anjou',n:'Maine-et-Loire',land:5500,q:.5,prest:.015,house:120000,w:1.5,towns:['Le Lion-d\'Angers','Segré','Saumur','Durtal','Cholet']},
 {k:'oise',n:'Oise (près de Chantilly)',land:16000,q:.7,prest:.04,house:250000,w:1,towns:['Gouvieux','Lamorlaye','Coye-la-Forêt','Senlis','Chantilly']},
 {k:'suffolk',n:'Suffolk (Newmarket)',land:28000,q:.9,prest:.07,house:350000,w:1.2,towns:['Newmarket','Cheveley','Dalham','Moulton','Exning']},
 {k:'kildare',n:'Kildare (Irlande)',land:30000,q:1,prest:.08,house:320000,w:1.2,towns:['Kildare','Kill','Naas','Athy','Kilcullen']},
 {k:'tipperary',n:'Tipperary (Irlande)',land:20000,q:.9,prest:.06,house:220000,w:1,towns:['Fethard','Cashel','Clonmel','Thurles','Cahir']},
];
function makeFarmAd(i,R,size){R=R||FREG[+wpick(Object.fromEntries(FREG.map((r,j)=>[j,r.w])))];const town=pick(R.towns);
  const ha=size==='s'?pick([6,8,10,12,15,20,20,25]):size==='l'?pick([40,50,60,80,100,120]):pick([6,8,10,12,15,20,20,25,30,35,40,50,60,80,100,120]);const box=clamp(Math.round(ha*rand(.18,.45))+rint(3),3,45);
  const house=ha>=25||Math.random()<.45;const manor=house&&ha>=60&&Math.random()<.6;
  const price=nice(ha*R.land*rand(.9,1.1)+box*rand(4500,7000)+(house?R.house*(manor?3:1)*rand(.8,1.2):0));
  const scale=Math.min(1,box/20);const q=Math.round(clamp(R.q*(.7+.3*scale)+(manor?.05:0),.3,1)*100)/100;
  const kind=manor?'Domaine avec manoir':box>=20?'Haras':box>=10?'Propriété d\'élevage':house?'Fermette équestre':'Herbages avec boxes';
  return {id:'ad'+S.week+'_'+i,reg:R.n,town,land:R.land,n:`${kind} · ${town}`,ha,box,price,staff:Math.round((150+box*25+ha*6)/10)*10,per:500,prest:Math.round(R.prest*(.6+.4*scale)*1000)/1000,q,
   herbe:+wpick({1:3,2:5,3:2}),clot:Math.random()<(manor?.8:.4),abris:Math.random()<.4,poul:box>=12,rond:ha>=40||Math.random()<.3,piste:ha>=40&&Math.random()<.7,
   txt:`${ha} ha d'herbages${house?(manor?', un manoir':', une maison'):', sans habitation'} et ${box} boxes.`}}
function farmAds(){if(!S.farmAds||S.week-(S.farmAds.w||0)>=8)S.farmAds={w:S.week,L:[...FREG.map((r,i)=>makeFarmAd(i,r,'s')),...FREG.filter(r=>r.w>=1.2).map((r,i)=>makeFarmAd(20+i,r,'l')),...Array.from({length:6},(_,i)=>makeFarmAd(40+i))].sort((a,b)=>a.price-b.price)};return S.farmAds.L}
const farmOf=()=>S.farm&&(S.farm.def||FARMS.find(f=>f.id===S.farm.id));
const atHome=h=>h.status!=='training'&&h.status!=='sold'&&h.status!=='lot';
const homeHorses=()=>S.horses.filter(atHome).sort((a,b)=>a.id-b.id);
const farmHa=()=>{const F=farmOf();return F?(S.farm.ha!=null?S.farm.ha:F.ha):0};
const farmCap=()=>{const F=farmOf();return F?Math.min(F.box,Math.floor(farmHa())):0}; // 1 ha minimum par cheval
const appre=()=>S.farm.mk||1; // indice du marché immobilier, qui bouge chaque semaine
const inFarm=h=>{const F=farmOf();if(!F||!atHome(h))return false;return homeHorses().slice(0,farmCap()).includes(h)};
/* Travaux et équipements (boxes, abris, clôtures, herbages…) : ils restent dans la valeur du domaine, à 80 % */
const farmWorks=()=>{if(!S.farm)return 0;const sfx=['· '+S.farm.name,...(S.farm.old||[]).map(n=>'· '+n)];return -(S.log||[]).filter(x=>x.c==='achats'&&sfx.some(s=>String(x.l).endsWith(s))&&!/^Achat (du domaine|de )/.test(x.l)&&x.d>=(S.farm.since||0)).reduce((s,x)=>s+x.a,0)};
const farmValue=()=>{const F=farmOf();if(!F)return 0;return nice((S.farm.price+(farmHa()-F.ha)*F.land)*appre()+farmWorks()*.8)};
const farmBonus=h=>{const F=farmOf();if(!F)return 1;return (h.bredAt&&h.bredAt===S.farm.name?1+F.prest:1)*(inFarm(h)||h.bredAt===S.farm.name?condBonus():1)};
function farmPanel(){const F=farmOf();const hh=homeHorses();const pens=hh.length*750;
  if(!F)return `<div class="panel farm"><span class="lbl" style="color:var(--gold)">Ton domaine</span><p>Tes ${hh.length||''} chevaux hors entraînement sont en pension chez d'autres${hh.length?`, pour ${eur(pens)} par mois au total`:''} (750 € par mois et par cheval).</p><p class="small muted">Achète ton propre haras : la pension coûte moins cher, tu paies le personnel, et les foals nés chez toi portent ton nom d'éleveur, ce qui les valorise en vente. Surtout, tes jeunes chevaux y grandissent mieux qu'en pension : plus de potentiel, meilleure santé. Tu peux aussi louer tes boxes libres à d'autres propriétaires. Plus cher au départ et plus risqué, mais ça peut rapporter.</p><button class="btn" onclick="openFarms()">Voir les domaines à vendre</button></div>`;
  const cap=farmCap(),n=Math.min(hh.length,cap),over=Math.max(0,hh.length-cap);
  return `<div class="panel farm own"><span class="lbl" style="color:var(--gold)">Ton domaine</span><h3>${esc(S.farm.name)}</h3><p class="small muted">${esc(F.n)} · ${esc(F.reg)}</p>
   <dl class="kv"><dt>Surface</dt><dd>${String(farmHa()).replace('.',',')} ha <small class="muted">(terres à ${eur(Math.round(F.land*appre()))}/ha)</small></dd><dt>Places</dt><dd>${n} / ${cap}${cap<F.box?` <small class="muted">(${F.box} boxes, mais 1 ha minimum par cheval)</small>`:''}${over?` · <span class="neg">${over} en pension ailleurs</span>`:''}</dd><dt>Coût par mois</dt><dd>${eur(F.staff+n*perEff(F)+over*750)} <small class="muted">(entretien ${eur(F.staff)} + ${eur(perEff(F))} par cheval, soins et personnel compris)</small></dd><dt>Économie</dt><dd class="${n*750-(F.staff+n*perEff(F))>=0?'pos':'neg'}">${eur(n*750-(F.staff+n*perEff(F)))} par mois par rapport à la pension</dd><dt>Marché immobilier</dt><dd class="${appre()>=1?'pos':'neg'}">${appre()>=1?'+':''}${String(Math.round((appre()-1)*1000)/10).replace('.',',')} % depuis ton achat</dd><dt>Chevaux extérieurs</dt><dd>${S.farm.board===false?'Non':(S.farm.guests||0)+' en pension chez toi'} <small class="muted">(ils te paient ${eur(BOARD_IN)}/mois, il te reste ${eur(guestNet(F))} par cheval)</small> <button class="link" onclick="S.farm.board=S.farm.board===false;save();renderMain()">${S.farm.board===false?'Accepter':'Refuser'}</button></dd><dt>Valeur du domaine</dt><dd>${eur(farmValue())}</dd><dt>Prestige d'éleveur</dt><dd>+${Math.round(F.prest*100)} % sur la valeur des foals et yearlings nés chez toi</dd><dt>Qualité d'élevage</dt><dd>${'★'.repeat(Math.round(F.q*5))}${'☆'.repeat(5-Math.round(F.q*5))} · tes jeunes élevés ici gagnent jusqu'à +${String(raiseCap(F)).replace('.',',')} points de potentiel, une meilleure santé et un meilleur mental${(()=>{const y=S.horses.filter(h=>inFarm(h)&&ageAt(h)<=2&&h.fb>0);return y.length?`<br><small class="muted">${y.map(h=>`${esc(disp(h))} +${String(Math.round(h.fb*10)/10).replace('.',',')}`).join(' · ')}</small>`:''})()}</dd></dl>
   ${facPanel()}${landPanel()}
   <div class="row"><button class="btn ghost" onclick="buildBoxes()">Construire des boxes</button><button class="btn ghost" onclick="sellLand()">Vendre des terres</button></div>
   <div class="row"><button class="btn ghost" onclick="renameFarm()">Renommer</button><button class="btn ghost" onclick="sellFarm()">Vendre le domaine</button></div></div>`}
function openFarms(){const hh=homeHorses();const now_=hh.length*750;const rf=U.freg||'all';const ads=farmAds();const regs=[...new Set(ads.map(a=>a.reg))];
  openSheet(`${tag('Immobilier')}<h2>Domaines à vendre</h2><p class="small muted">${ads.length} annonces dans ${regs.length} régions, renouvelées toutes les 8 semaines. Prix calés sur le prix des terres et les annonces de haras en 2025-2026 : ce sont des estimations, pas de vraies annonces. Aujourd'hui, ta pension coûte ${eur(now_)} par mois pour ${hh.length} cheva${hh.length>1?'ux':'l'}.</p>
  <div class="opts filter">${[['all','Toutes'],...regs.map(r=>[r,r.replace(/ \(.*\)/,'')])].map(([k,n])=>`<button class="opt" aria-pressed="${rf===k}" onclick="U.freg=${JSON.stringify(k).replace(/"/g,'&quot;')};openFarms()">${esc(n)}</button>`).join('')}</div>
  ${ads.filter(F=>rf==='all'||F.reg===rf).map(F=>{const n=Math.min(hh.length,F.box),over=Math.max(0,hh.length-F.box);const cost=F.staff+n*F.per+over*750;return `<div class="card farmcard"><b>${esc(F.n)}</b><span class="small muted">${esc(F.reg)} · ${F.ha} ha · ${F.box} boxes</span><p class="small">${esc(F.txt)}</p><p class="small muted">État ${farmScore(adFac(F))}/100 · herbages ${['','à refaire','corrects','excellents'][F.herbe||2]} · ${F.clot?'lices de bois':'clôtures simples'}${F.abris?' · abris':''}${F.poul?' · écurie de poulinage':''}${F.rond?' · rond de longe':''}${F.piste?' · piste':''}</p>
   <dl class="kv"><dt>Prix</dt><dd><b>${eur(F.price)}</b></dd><dt>Charges</dt><dd>${eur(F.staff)}/mois d'entretien + ${eur(F.per)} par cheval</dd><dt>Avec tes chevaux</dt><dd>${eur(cost)}/mois <small class="${cost<now_?'pos':'neg'}">(${cost<now_?'−':'+'}${eur(Math.abs(cost-now_))})</small></dd><dt>Boxes libres à louer</dt><dd>${Math.max(0,F.box-hh.length)} boxes, il te reste ${eur(guestNet(F))}/mois par cheval accueilli</dd><dt>Gain estimé</dt><dd class="pos">≈ ${eur(Math.round(n*750-(F.staff+n*F.per)+Math.max(0,F.box-hh.length)*.6*guestNet(F)))}/mois · remboursé en ≈ ${Math.max(1,Math.round(F.price/Math.max(1,(n*750-(F.staff+n*F.per)+Math.max(0,F.box-hh.length)*.6*guestNet(F))*12)))} ans</dd><dt>Prestige</dt><dd>+${Math.round(F.prest*100)} % sur tes foals</dd><dt>Qualité d'élevage</dt><dd>${'★'.repeat(Math.round(F.q*5))}${'☆'.repeat(5-Math.round(F.q*5))} · jusqu'à +${String(raiseCap(F)).replace('.',',')} de potentiel pour tes jeunes</dd></dl>
   <button class="btn" ${canPay(F.price)?'':'disabled'} onclick="buyFarm('${F.id}')">${canPay(F.price)?'Acheter · '+eur(F.price):'Au-delà du découvert autorisé'}</button></div>`}).join('')}
  <p class="small muted">Un domaine se revend à tout moment, à sa valeur moins 8 % de frais. La valeur des domaines suit le marché : environ +2 % par an en moyenne, mais elle peut aussi baisser. Attention aux imprévus (tempête, travaux…).</p>`)}
async function buyFarm(id){const F=farmAds().find(f=>f.id===id);if(!F)return;if(S.farm)return alertMsg('Tu as déjà un domaine. Vends-le d\'abord.');if(!canPay(F.price))return alertMsg(payMsg(F.price));
  const dn=(()=>{const m=String(S.stable||'').match(/^(?:Écurie|Ecurie|Haras|Elevage|Élevage)\s+(.+)$/i);return m?'Haras '+m[1]:'Haras '+(S.stable||'de ma casaque')})();const name=(await askP('Comment veux-tu appeler ton haras ?',dn)||'').trim()||dn;
  S.farm={id,def:F,name,price:F.price,since:now().getTime()};S.farmAds.L=S.farmAds.L.filter(a=>a.id!==id);addLog(`Achat du domaine · ${name}`,-F.price,'achats');news(`Tu es propriétaire du ${name} (${F.n}, ${F.reg}, ${F.ha} ha, ${F.box} boxes).`,'sale');save();closeSheet(true);renderMain();alertMsg(`Bienvenue au ${name} !`)}
async function renameFarm(){const n=(await askP('Nouveau nom du haras',S.farm.name)||'').trim();if(!n)return;S.horses.forEach(h=>{if(h.bredAt===S.farm.name)h.bredAt=n});S.farm.name=n;S.stable=n;save();alertMsg('Ton haras et ton écurie s\'appellent maintenant '+n+'.');renderMain()}
async function sellFarm(){const v=farmValue(),net=nice(v*.92);if(!await askC(`Vendre ${S.farm.name} pour ${eur(v)} (tu touches ${eur(net)} après frais) ? Tes chevaux repartiront en pension à 750 € par mois.`))return;
  addLog(`Vente du domaine · ${S.farm.name}`,net,'ventes');news(`${S.farm.name} est vendu ${eur(v)}.`,'sale');S.farm=null;save();renderMain()}
/* ===== État du haras : herbages (s'usent), clôtures, abris, installations, niveau de soins =====
   Un score sur 100 qui améliore un peu la croissance des jeunes et la valeur des foals et yearlings (jusqu'à +10 %). */
const HP0=[0,40,65,90];
const CARE=[null,{n:'Essentiels',c:0,d:'Vermifuges, vaccins, maréchal : le minimum.'},{n:'Suivis',c:80,d:'Vétérinaire régulier, aliments de qualité, ostéopathe.'},{n:'Haut de gamme',c:200,d:'Suivi vétérinaire complet, compléments, soins de champion.'}];
const FAC=[
 {k:'clot',n:'Clôtures en lices de bois',cost:()=>Math.round(farmHa()*2500/100)*100,act:'Poser des lices',fx:'Moins d\'accidents au pré, 40 % d\'imprévus en moins.',pts:15},
 {k:'abris',n:'Abris dans les prés',cost:()=>Math.ceil(farmHa()/5)*4500,act:'Construire des abris',fx:'Chevaux au sec l\'hiver : jeunes plus solides.',pts:15},
 {k:'poul',n:'Écurie de poulinage avec caméras',cost:()=>28000,act:'Construire',fx:'Foals un peu plus solides à la naissance.',pts:10},
 {k:'rond',n:'Rond de longe et marcheur',cost:()=>32000,act:'Installer',fx:'Jeunes mieux manipulés : meilleur mental.',pts:7},
 {k:'piste',n:'Piste de pré-entraînement',cost:()=>90000,need:30,act:'Créer la piste',fx:'Les 2 ans gagnent un peu plus avant l\'entraînement.',pts:8},
];
const fac=()=>{if(!S.farm)return {};const D=S.farm.def||{};if(!S.farm.fac)S.farm.fac={herbe:D.herbe||2,clot:!!D.clot,abris:!!D.abris,poul:D.poul!=null?!!D.poul:(D.box||0)>=12,rond:!!D.rond,piste:!!D.piste};
  const f=S.farm.fac;if(f.hp==null)f.hp=HP0[f.herbe||2];if(!f.care)f.care=1;return f};
/* score sur 100 : herbages 35, équipements 55, soins 10 */
function farmScore(f){return Math.round(f.hp*.35+FAC.reduce((a,x)=>a+(f[x.k]?x.pts:0),0)+[0,0,5,10][f.care||1])}
const adFac=F=>({hp:HP0[F.herbe||2],clot:F.clot,abris:F.abris,poul:F.poul,rond:F.rond,piste:F.piste,care:1});
const facOf=F=>F&&F===farmOf()?fac():adFac(F);
const qEff=F=>Math.round(clamp(F.q*(.8+.3*farmScore(facOf(F))/100),.2,1.15)*100)/100;
const perEff=F=>{const f=facOf(F);return Math.round(F.per*(1.08-.12*f.hp/100)+CARE[f.care||1].c)};
const condBonus=()=>{const F=farmOf();return F?1+.1*farmScore(fac())/100:1}; // jusqu'à +10 % sur la valeur des jeunes élevés chez toi
const bar=(v,lab)=>`<div class="gauge"><span>${lab}</span><i><b style="width:${clamp(v,0,100)}%;background:${v>=70?'var(--pos,#5fd38d)':v>=45?'var(--gold)':'#ff8a80'}"></b></i><em>${Math.round(v)}</em></div>`;
function facPanel(){const F=farmOf(),f=fac(),sc=farmScore(f);const eq=FAC.reduce((a,x)=>a+(f[x.k]?x.pts:0),0);
  const reno=Math.max(Math.round(farmHa()*900*(100-f.hp)/100/10)*10,Math.round(farmHa()*200/10)*10);
  return `<div class="land"><span class="lbl">État du haras · ${sc}/100</span>
  ${bar(f.hp,'Herbages')}${bar(eq/55*100,'Équipements')}${bar([0,30,65,100][f.care],'Soins')}
  <p class="small">Effet : tes jeunes gagnent jusqu'à +${String(raiseCap(F)).replace('.',',')} de potentiel ici, et tes foals et yearlings valent <b>+${Math.round((condBonus()-1)*100)} %</b> grâce à l'état du haras${F.prest?` (plus +${Math.round(F.prest*100)} % de prestige d'éleveur)`:''}.</p>
  <div class="hl"><div><b>Herbages</b> <span class="${f.hp>=70?'pos':f.hp>=45?'muted':'neg'}">${f.hp>=80?'excellents':f.hp>=60?'corrects':f.hp>=40?'fatigués':'à refaire'}</span><br><span class="muted small">L'herbe s'use chaque semaine, plus vite si tu mets beaucoup de chevaux par hectare. Sursemis, chaulage, drainage : retour à 100.</span></div>${f.hp>=97?'':`<button class="btn ghost" ${S.cash<reno?'disabled':''} onclick="renovate(${reno})">${eur(reno)}</button>`}</div>
  ${FAC.map(x=>{const have=!!f[x.k];const lock=x.need&&farmHa()<x.need;return `<div class="hl"><div><b>${x.n}</b> <span class="${have?'pos':'muted'}">${have?'✓':'non'}</span><br><span class="muted small">${x.fx}</span></div>${have?'':lock?`<span class="small muted">${x.need} ha min.</span>`:`<button class="btn ghost" ${S.cash<x.cost()?'disabled':''} onclick="improve('${x.k}')">${eur(x.cost())}</button>`}</div>`}).join('')}
  <div class="hl"><div><b>Niveau de soins</b> <span class="muted">${CARE[f.care].n}</span><br><span class="muted small">${CARE[f.care].d}</span></div></div>
  <div class="opts filter">${[1,2,3].map(c=>`<button class="opt" aria-pressed="${f.care===c}" onclick="setCare(${c})">${CARE[c].n}${CARE[c].c?` · +${CARE[c].c} €/cheval`:''}</button>`).join('')}</div>
  <p class="small muted">Les travaux font aussi monter la valeur du domaine (70 % de leur coût).</p></div>`}
async function improve(k){const x=FAC.find(y=>y.k===k),f=fac();const c=x.cost();if(!canPay(c))return alertMsg(payMsg(c));
  if(!await askC(`${x.act} pour ${eur(c)} ?`))return;f[k]=true;S.farm.price+=c*.7;addLog(`${x.act} · ${S.farm.name}`,-c,'achats');news(`${S.farm.name} : ${x.act.toLowerCase()}.`,'sale');save();renderMain()}
async function renovate(c){if(!canPay(c))return alertMsg(payMsg(c));if(!await askC(`Rénover les herbages pour ${eur(c)} ?`))return;const f=fac();f.hp=100;S.farm.price+=c*.5;addLog(`Rénovation des herbages · ${S.farm.name}`,-c,'achats');save();renderMain()}
function setCare(c){fac().care=c;save();renderMain()}
function wearGrass(){const f=fac();const load=homeHorses().filter(inFarm).length/Math.max(1,farmHa());const before=f.hp;f.hp=Math.max(15,f.hp-(.12+.6*load));if(before>=45&&f.hp<45)news(`${S.farm.name} : les herbages sont fatigués, pense à les rénover.`,'bad')}
const BOARD_IN=750; // ce que paient les propriétaires extérieurs, par mois et par box
const guestNet=F=>BOARD_IN-(F===farmOf()?perEff(F):F.per); // ce qu'il te reste une fois le cheval nourri et soigné
/* Élevage : les jeunes (foals, yearlings, 2 ans pas encore à l'entraînement) élevés chez toi progressent mieux :
   herbages, suivi vétérinaire, débourrage soigné. Bonus plafonné selon la qualité du domaine. */
const raiseCap=F=>Math.round((2+4*qEff(F))*10)/10;
function raiseYoung(F){const q=qEff(F),f=fac();S.horses.forEach(h=>{if(!inFarm(h)||ageAt(h)>2||h.status==='broodmare'||h.status==='stallion')return;const cap=raiseCap(F)+(f.piste&&ageAt(h)===2?1:0);h.fb=h.fb||0;if(h.fb>=cap)return;
  const d=Math.min(cap-h.fb,q*.06);h.fb+=d;h.g.pot+=d;h.g.sound=Math.min(1,h.g.sound+q*.002*(f.abris?2:1));h.g.mental=Math.min(1,h.g.mental+q*.001*(f.rond?2:1))})}
const INCIDENTS=["Tempête : clôtures et toitures à refaire","Panne du tracteur et de la faucheuse","Paddocks inondés à drainer","Réfection d'une partie de l'écurie","Foudre sur le hangar à foin","Mise aux normes de la sellerie et des boxes"];
function farmWeek(){const F=farmOf();if(!F)return;
  S.farm.mk=(S.farm.mk||1)*Math.exp(.0004+gauss()*.01);raiseYoung(F);
  wearGrass();
  if(Math.random()<.015*(fac().clot?.6:1)){const c=nice(rand(2000,15000)*Math.sqrt(F.price/650000));const w=pick(INCIDENTS);addLog(`${w} · ${S.farm.name}`,-c,'frais');news(`${S.farm.name} : ${w.toLowerCase()} (${eur(c)}).`,'bad')}addLog(`Entretien du domaine · ${S.farm.name}`,-Math.round(F.staff*12/52),'pension');
  const free=Math.max(0,farmCap()-homeHorses().length);if(S.farm.board===false||!free)return;const n=Math.round(free*(.45+Math.random()*.35));S.farm.guests=n;
  if(n)addLog(`Pensions de ${n} chevaux extérieurs · ${S.farm.name}`,Math.round(n*guestNet(F)*12/52),'pension')}

async function sellLand(){const F=farmOf(),ha=farmHa(),max=Math.floor(ha-3);if(max<1)return alertMsg('Il faut garder au moins 3 ha.');const p=Math.round(F.land*appre());
  const v=parseFloat(String(await askP(`Combien d'hectares vendre ? (1 à ${max}, terres à ${eur(p)}/ha, frais de notaire et d'agence 5 %)`,Math.min(10,max))||'').replace(',','.'));
  if(!(v>0))return;if(v>max)return alertMsg(`Tu peux vendre ${max} ha au maximum (il faut garder au moins 3 ha).`);
  const net=nice(v*p*.95);const left=ha-v;const hh=homeHorses().length;
  if(!await askC(`Vendre ${String(v).replace('.',',')} ha pour ${eur(net)} net ? Il te restera ${String(left).replace('.',',')} ha${hh>Math.min(F.box,Math.floor(left))?`, soit ${Math.min(F.box,Math.floor(left))} places : tes chevaux en trop partiront en pension (750 €/mois)`:''}.`))return;
  S.farm.ha=left;addLog(`Vente de ${String(v).replace('.',',')} ha · ${S.farm.name}`,net,'ventes');news(`Tu as vendu ${String(v).replace('.',',')} ha du ${S.farm.name} pour ${eur(net)}.`,'sale');save();renderMain()}
async function buyLand(){const F=farmOf();const p=Math.round(F.land*appre()*1.05);
  const v=parseFloat(String(await askP(`Combien d'hectares acheter ? (${eur(p)}/ha, frais compris)`,'5')||'').replace(',','.'));
  if(!(v>0))return;const cost=nice(v*p);if(!canPay(cost))return alertMsg(payMsg(cost));
  if(!await askC(`Acheter ${String(v).replace('.',',')} ha pour ${eur(cost)} ?`))return;
  S.farm.ha=farmHa()+v;addLog(`Achat de ${String(v).replace('.',',')} ha · ${S.farm.name}`,-cost,'achats');save();renderMain()}

/* Champs à vendre autour du domaine : renouvelés toutes les 4 semaines */
const LKIND=[['Herbage clôturé',1.15,0,'prêt à accueillir des chevaux'],['Prairie naturelle',1,600,'clôtures à poser'],['Terre de culture',.85,1800,'à remettre en herbe et à clôturer'],['Pré avec abri',1.25,0,'avec un abri et un point d\'eau']];
function landAds(){const F=farmOf();if(!F)return [];if(!S.landAds||S.week-(S.landAds.w||0)>=4){S.landAds={w:S.week,L:Array.from({length:3+rint(3)},(_,i)=>{const k=pick(LKIND);const ha=pick([2,3,4,5,6,8,10,12,15,20,25,30]);
  return {id:'l'+S.week+'_'+i,ha,kind:k[0],note:k[3],ppha:Math.round(F.land*k[1]*rand(.85,1.2)/10)*10,work:k[2],dist:pick([0,0,1,2,3,5])}}).sort((a,b)=>a.ha-b.ha)}}return S.landAds.L}
const landCost=a=>nice(a.ha*(Math.round(a.ppha*appre())+a.work)*1.05);
function landPanel(){const L=landAds();return `<div class="land"><span class="lbl">Champs à vendre autour du domaine</span>${L.length?L.map(a=>`<div class="hl"><div><b>${String(a.ha).replace('.',',')} ha · ${a.kind}</b><br><span class="muted small">${a.dist?a.dist+' km':'Attenant au domaine'} · ${eur(Math.round(a.ppha*appre()))}/ha · ${a.note}${a.work?` (+${eur(a.work)}/ha de travaux)`:''}</span></div><button class="btn ghost" ${S.cash<landCost(a)?'disabled':''} onclick="buyLandAd('${a.id}')">${eur(landCost(a))}</button></div>`).join(''):'<p class="small muted">Aucun champ à vendre pour l\'instant.</p>'}<p class="small muted">Prix frais de notaire compris. De nouveaux champs se libèrent toutes les 4 semaines.</p></div>`}
async function buyLandAd(id){const a=(S.landAds.L||[]).find(x=>x.id===id);if(!a)return;const c=landCost(a);if(!canPay(c))return alertMsg(payMsg(c));
  if(!await askC(`Acheter ${String(a.ha).replace('.',',')} ha (${a.kind.toLowerCase()}) pour ${eur(c)} ?`))return;
  S.farm.ha=farmHa()+a.ha;S.landAds.L=S.landAds.L.filter(x=>x!==a);addLog(`Achat de ${String(a.ha).replace('.',',')} ha (${a.kind.toLowerCase()}) · ${S.farm.name}`,-c,'achats');news(`${S.farm.name} s'agrandit : +${String(a.ha).replace('.',',')} ha.`,'sale');save();renderMain()}
const BOX_COST=9000;
async function buildBoxes(){const F=farmOf();const room=Math.max(0,Math.floor(farmHa())-F.box);
  const v=parseInt(await askP(`Combien de boxes construire ? (${eur(BOX_COST)} le box, + 25 € par mois d'entretien chacun). Tu as la place pour ${room} box${room>1?'es':''} de plus avec ${String(farmHa()).replace('.',',')} ha (1 ha par cheval).`,Math.min(4,Math.max(1,room)))||'',10);
  if(!(v>0))return;if(v>room)return alertMsg(`Pas assez de terres : achète d'abord des champs (1 ha par cheval).`);const c=v*BOX_COST;if(!canPay(c))return alertMsg(payMsg(c)+'.');
  if(!S.farm.def)S.farm.def=Object.assign({},F);S.farm.def.box+=v;S.farm.def.staff+=25*v;S.farm.price+=c*.8;
  addLog(`Construction de ${v} boxes · ${S.farm.name}`,-c,'achats');news(`${v} nouveaux boxes au ${S.farm.name}.`,'sale');save();renderMain()}

/* Ancien nom par défaut « Haras de Écurie de … » : on le rend naturel (« Haras de … ») */
function fixFarmName(){const F=S.farm;if(!F||!F.name)return;const m=F.name.match(/^Haras de (?:Écurie|Ecurie|Haras)\s+(.+)$/i);if(!m)return;(F.old=F.old||[]).push(F.name);F.name='Haras '+m[1]}

/* Nom choisi par le joueur (partie d'origine), appliqué une seule fois */
const NOM_JOUEUR='Galemont Stud';
function applyNomJoueur(){if(!S||S.pid||S.nomFix===NOM_JOUEUR)return;S.stable=NOM_JOUEUR;if(S.farm){const o=S.farm.name;S.horses.forEach(h=>{if(h.bredAt===o)h.bredAt=NOM_JOUEUR});S.farm.name=NOM_JOUEUR}S.nomFix=NOM_JOUEUR;save()}
