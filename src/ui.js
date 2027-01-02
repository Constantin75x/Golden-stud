/* ===================== CASAQUES & DESSIN ===================== */
const COLORS=[['Blanc','#f4f4f0'],['Noir','#161616'],['Rouge','#d0302a'],['Bordeaux','#6d1a2a'],['Rose','#ec8fb6'],['Orange','#ec7a28'],['Jaune','#f4c82e'],['Or','#c9a227'],['Vert','#1e7a45'],['Vert pomme','#7cc242'],['Turquoise','#1fa3a3'],['Bleu ciel','#72b6ea'],['Bleu roi','#1f4fbf'],['Marine','#14244f'],['Violet','#6a3fa0'],['Marron','#6b3e26'],['Gris','#8a8f98']];
const BODYP=[['plain','Uni'],['sash','Écharpe'],['hoops','Cerclé'],['cross','Croix'],['chev','Chevrons'],['stripes','Rayé'],['diamond','Losange'],['spots','Pois'],['star','Étoile'],['halves','Mi-parti'],['braces','Bretelles'],['seams','Épaulettes']];
const SLEEVEP=[['plain','Unies'],['hoops','Cerclées'],['armlet','Brassard'],['star','Étoilées']];
const CAPP=[['plain','Unie'],['hoop','Cerclée'],['quart','Écartelée'],['star','Étoile']];
const PRESETS=[
 {b:'#1f4fbf',s:'#f4f4f0',c:'#1f4fbf',p:'plain',sp:'plain',cp:'plain',pc:'#f4f4f0'},{b:'#1e7a45',s:'#1e7a45',c:'#f4c82e',p:'sash',sp:'plain',cp:'plain',pc:'#f4c82e'},
 {b:'#d0302a',s:'#d0302a',c:'#161616',p:'hoops',sp:'hoops',cp:'plain',pc:'#161616'},{b:'#f4f4f0',s:'#1e7a45',c:'#1e7a45',p:'cross',sp:'plain',cp:'plain',pc:'#1e7a45'},
 {b:'#161616',s:'#ec7a28',c:'#ec7a28',p:'chev',sp:'plain',cp:'star',pc:'#ec7a28'},{b:'#ec8fb6',s:'#8a8f98',c:'#ec8fb6',p:'spots',sp:'armlet',cp:'hoop',pc:'#f4f4f0'},
 {b:'#14244f',s:'#14244f',c:'#c9a227',p:'star',sp:'star',cp:'quart',pc:'#c9a227'},{b:'#f4c82e',s:'#6a3fa0',c:'#6a3fa0',p:'diamond',sp:'plain',cp:'plain',pc:'#6a3fa0'},
 {b:'#72b6ea',s:'#f4f4f0',c:'#72b6ea',p:'halves',sp:'hoops',cp:'quart',pc:'#f4f4f0'},{b:'#6d1a2a',s:'#6d1a2a',c:'#f4f4f0',p:'braces',sp:'armlet',cp:'plain',pc:'#f4f4f0'},
 {b:'#7cc242',s:'#161616',c:'#7cc242',p:'stripes',sp:'plain',cp:'hoop',pc:'#161616'},{b:'#1fa3a3',s:'#ec7a28',c:'#ec7a28',p:'seams',sp:'plain',cp:'plain',pc:'#ec7a28'},
];
const randSilk=silkRand;
const starPts=(cx,cy,r)=>{let p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p.push((cx+rr*Math.cos(a)).toFixed(1)+','+(cy+rr*Math.sin(a)).toFixed(1))}return p.join(' ')};
let sid=0;
function silkSVG(k,size=28){
  const id='k'+(sid++),pc=k.pc;let bp='',sp='',cp='';
  switch(k.p){
    case 'sash':bp=`<polygon points="10,12 15,10 31,33 26,35" fill="${pc}"/>`;break;
    case 'hoops':bp=`<rect x="0" y="16" width="40" height="4" fill="${pc}"/><rect x="0" y="25" width="40" height="4" fill="${pc}"/>`;break;
    case 'cross':bp=`<polygon points="10,10 14,10 31,35 27,35" fill="${pc}"/><polygon points="26,10 30,10 13,35 9,35" fill="${pc}"/>`;break;
    case 'chev':bp=`<polyline points="10,17 20,25 30,17" fill="none" stroke="${pc}" stroke-width="3"/><polyline points="10,25 20,33 30,25" fill="none" stroke="${pc}" stroke-width="3"/>`;break;
    case 'stripes':bp=`<rect x="13" y="0" width="3" height="40" fill="${pc}"/><rect x="18.5" y="0" width="3" height="40" fill="${pc}"/><rect x="24" y="0" width="3" height="40" fill="${pc}"/>`;break;
    case 'diamond':bp=`<polygon points="20,13 26.5,22.5 20,32 13.5,22.5" fill="${pc}"/>`;break;
    case 'spots':bp=[[16,15],[24,15],[20,21],[15,27],[25,27],[20,32]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2" fill="${pc}"/>`).join('');break;
    case 'star':bp=`<polygon points="${starPts(20,22,6)}" fill="${pc}"/>`;break;
    case 'halves':bp=`<rect x="20" y="0" width="20" height="40" fill="${pc}"/>`;break;
    case 'braces':bp=`<rect x="14.5" y="0" width="3" height="40" fill="${pc}"/><rect x="22.5" y="0" width="3" height="40" fill="${pc}"/>`;break;
    case 'seams':bp=`<rect x="0" y="10" width="40" height="5" fill="${pc}"/>`;break;
  }
  switch(k.sp){
    case 'hoops':sp=`<rect x="0" y="15" width="40" height="2.5" fill="${pc}"/><rect x="0" y="20" width="40" height="2.5" fill="${pc}"/>`;break;
    case 'armlet':sp=`<rect x="0" y="18" width="40" height="3" fill="${pc}"/>`;break;
    case 'star':sp=`<polygon points="${starPts(7.5,19.5,3)}" fill="${pc}"/><polygon points="${starPts(32.5,19.5,3)}" fill="${pc}"/>`;break;
  }
  switch(k.cp){
    case 'hoop':cp=`<rect x="14" y="5" width="12" height="1.6" fill="${pc}"/>`;break;
    case 'quart':cp=`<rect x="20" y="0" width="6" height="8" fill="${pc}"/>`;break;
    case 'star':cp=`<polygon points="${starPts(20,5.3,2)}" fill="${pc}"/>`;break;
  }
  const BODY='M13 10 L27 10 L30 35 L10 35 Z',SL='M13 10 L3 23 L7 26 L13 18 Z M27 10 L37 23 L33 26 L27 18 Z',CAP='M15.5 7.5 a4.5 4.5 0 0 1 9 0 Z';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true"><defs><clipPath id="${id}a"><path d="${BODY}"/></clipPath><clipPath id="${id}b"><path d="${SL}"/></clipPath><clipPath id="${id}c"><path d="${CAP}"/></clipPath></defs><path d="${SL}" fill="${k.s}"/><g clip-path="url(#${id}b)">${sp}</g><path d="${SL}" fill="none" stroke="#00000090" stroke-width=".8"/><path d="${BODY}" fill="${k.b}"/><g clip-path="url(#${id}a)">${bp}</g><path d="${BODY}" fill="none" stroke="#00000090" stroke-width=".8"/><path d="${CAP}" fill="${k.c}"/><g clip-path="url(#${id}c)">${cp}</g><path d="${CAP}" fill="none" stroke="#00000090" stroke-width=".8"/><path d="M24.5 7 L29 7.6 L24.5 8.2 Z" fill="${k.c}"/></svg>`;
}
const imgCache=new Map();
function silkImg(k){const key=JSON.stringify(k);if(!imgCache.has(key)){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(silkSVG(k,80));imgCache.set(key,im)}return imgCache.get(key)}
function drawHorse(c,x,y,s,ph,ci,img,fallen){
  const co=COATS[ci]||COATS[0];
  if(!fallen)y+=Math.sin(ph*2)*1.3*s;
  c.save();c.translate(x,y);c.scale(s,s);if(fallen){c.rotate(.9);c.globalAlpha=.75}c.lineCap='round';if(!fallen){c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(2,25-Math.sin(ph*2)*1.3,24,4,0,0,7);c.fill()}
  const leg=(hx,hy,off,col)=>{const a=Math.sin(ph+off)*.75;const bend=Math.max(0,-Math.cos(ph+off))*1.3*(hx>0?1:-1);
    const kx=hx+Math.sin(a)*11,ky=hy+Math.cos(a)*11;const fx=kx+Math.sin(a-bend)*11,fy=ky+Math.cos(a-bend)*11;
    c.strokeStyle=col;c.lineWidth=3.4;c.beginPath();c.moveTo(hx,hy);c.lineTo(kx,ky);c.lineTo(fx,fy);c.stroke();c.fillStyle='#111';c.beginPath();c.arc(fx,fy,1.8,0,7);c.fill()};
  leg(13,3,.6,co[2]);leg(-13,3,3.4,co[2]);
  c.strokeStyle=co[2];c.lineWidth=3.5;c.beginPath();c.moveTo(-19,-3);c.quadraticCurveTo(-29,-7+Math.sin(ph)*2,-32,4+Math.sin(ph)*3);c.stroke();
  {const g=c.createLinearGradient(0,-9,0,9);g.addColorStop(0,co[1]);g.addColorStop(.35,co[1]);g.addColorStop(1,co[2]);c.fillStyle=g}c.beginPath();c.ellipse(0,0,20,8.5,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.ellipse(-2,-5,14,2.2,0,0,7);c.fill();c.fillStyle=co[1];
  c.beginPath();c.moveTo(9,-5);c.lineTo(21,-17);c.lineTo(27,-15);c.lineTo(18,3);c.closePath();c.fill();
  c.save();c.translate(28.5,-13.5);c.rotate(.55);c.beginPath();c.ellipse(0,0,7.5,3.6,0,0,7);c.fill();c.restore();
  c.beginPath();c.moveTo(22,-18);c.lineTo(23,-23);c.lineTo(25,-17.5);c.fill();
  c.strokeStyle=co[2];c.lineWidth=2.2;c.beginPath();c.moveTo(11,-6);c.lineTo(21,-17);c.stroke();
  leg(15,3,0,co[1]);leg(-11,3,2.8,co[1]);
  c.fillStyle='#fff';c.fillRect(-4,-6,8,4);
  if(img&&img.complete&&!fallen)c.drawImage(img,-9,-33,26,26);
  c.restore();
}

/* ===================== INTERFACE ===================== */
const $=s=>document.querySelector(s);
const app=$('#app'),sheet=$('#sheet');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const SAVE='casaque-dor-v1';
let U={tab:'home',screen:'title',sale:null,rfilter:'all',lfilter:'all',lsearch:'',draft:null};
let raf=0;
function save(){try{localStorage.setItem(SAVE,JSON.stringify(S));U.saveErr=false}catch(e){if(!U.saveErr){U.saveErr=true;try{pruneLots(true);localStorage.setItem(SAVE,JSON.stringify(S));U.saveErr=false}catch(e2){setTimeout(()=>alertMsg('Sauvegarde impossible : la mémoire du navigateur est pleine. Ta partie continue mais ne sera pas enregistrée.'),50)}}}}
function load(){try{return JSON.parse(localStorage.getItem(SAVE))}catch(e){return null}}
const tag=(t,dark)=>`<span class="tag ${dark?'dark':''}"><span>${t}</span></span>`;
const stars=x=>{const n=clamp(Math.round(x*5),1,5);return '<span class="stars" aria-label="'+n+' sur 5">'+'★'.repeat(n)+'<i>'+'★'.repeat(5-n)+'</i></span>'};
const jkFree=(j,r)=>{if(ensureField(r).some(f=>f.jk===j.n))return false;if(isRetained(j.id))return true;let x=7;(j.id+'|'+r.n+'|'+S.week).split('').forEach(c=>x=(x*31+c.charCodeAt(0))%99991);return x/99991<1-j.skill*.55};
const pill=r=>`<span class="pill ${r.c[0]==='G'?'g':r.c==='L'?'l':''}">${r.c[0]==='G'?'Gr.'+r.c[1]:(r.real&&(r.c==='C1'||r.c==='C2')&&/CLASSE (\d)/i.test(r.type||'')?'Classe '+String(r.type).match(/CLASSE (\d)/i)[1]:RL(r))}</span>`;
const ageTxt=h=>{const a=ageAt(h);return a<=0?'foal':a===1?'yearling':a+' ans'};
function marksTxt(h){const m=ensureMarks(h);const f=['',' · étoile',' · liste',' · belle face'][m.face];const s=m.socks?` · ${m.socks===1?'une balzane':m.socks+' balzanes'}`:'';return f+s}
function coatDNA(h){ensureCoat(h);const c=h.cg,t=[];if(h.ci!==2&&c.G.includes('G'))t.push('gris');if(c.G.filter(x=>x==='G').length===2)t.push('2 gènes gris : tous ses poulains seront gris');else if(h.ci!==1&&c.E.includes('e'))t.push('porte l\'alezan');if(h.ci===0&&!c.A.includes('a')&&!c.A.includes('At'));else if(h.ci===0&&c.A.includes('a'))t.push('porte le noir');return `<span class="muted small"> · test ADN : ${t.length?t.join(', '):'rien de caché'}</span>`}
const coatTxt=h=>h.sex==='F'?['baie','alezane','grise','baie brune','noire'][h.ci]:COATS[h.ci][0];
const sexTxt=h=>h.sex==='F'?(ageAt(h)>=5?'jument':'pouliche'):h.sex==='H'?'hongre':(ageAt(h)>=5?'cheval':'poulain');
const STATUS={training:'À l\'entraînement',repos:'Au repos',haras:'Au haras',broodmare:'Poulinière',stallion:'Étalon'};
function go(fn){cancelAnimationFrame(raf);closeSheet(true);window.scrollTo(0,0);fn()}
function render(){cancelAnimationFrame(raf);if(S&&S.over&&U.screen!=='title'&&U.screen!=='setup'&&U.screen!=='studio')U.screen='over';({title:renderTitle,setup:renderSetup,studio:renderStudio,main:renderMain,results:renderResults,over:renderOver})[U.screen]()}
function hud(){return `<header class="hud"><button class="who" onclick="openMenu()" aria-label="Menu">${silkSVG(S.silk,28)}<span>${esc(S.stable)}</span></button><span class="chip">${fd(RT_ON()?Math.max(realToday(),now().getTime()):now(),{day:'numeric',month:'short',year:'numeric'})}</span><span class="chip cash ${S.cash<0?'neg':''}">${keur(S.cash)}</span></header>`}

/* ---------- Titre ---------- */
/* Installation sur le téléphone (pour les joueurs qui ouvrent le lien dans le navigateur) */
const GAME_URL='https://constantin75x.github.io/Golden-stud/';
const isStandalone=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
let _bip=null;try{addEventListener('beforeinstallprompt',e=>{e.preventDefault();_bip=e})}catch(e){}
function openInstall(){const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  openSheet(`${tag('Installer')}<h2>Casaque d'Or sur ton téléphone</h2>
  ${_bip?`<button class="btn" onclick="_bip.prompt();_bip.userChoice.finally(()=>{_bip=null;closeSheet()})">Installer maintenant</button>`:''}
  <div class="panel"><span class="lbl">${ios?'iPhone':'iPhone (Safari)'}</span><p class="small">1. Ouvre ce lien dans <b>Safari</b>.<br>2. Touche le bouton <b>Partager</b> (le carré avec une flèche vers le haut).<br>3. Choisis <b>« Sur l'écran d'accueil »</b>, puis <b>Ajouter</b>.</p></div>
  <div class="panel"><span class="lbl">Android (Chrome)</span><p class="small">1. Ouvre ce lien dans <b>Chrome</b>.<br>2. Touche le menu <b>⋮</b> en haut à droite.<br>3. Choisis <b>« Installer l'application »</b> ou <b>« Ajouter à l'écran d'accueil »</b>.</p></div>
  <p class="small muted">L'icône Casaque d'Or apparaît avec tes applis. Le jeu se met à jour tout seul, et ta partie reste enregistrée sur ton téléphone.</p>`)}
function shareGame(){const d={title:"Casaque d'Or",text:"Viens jouer à Casaque d'Or : vraies courses, vraies ventes, ton écurie.",url:GAME_URL};
  if(navigator.share)navigator.share(d).catch(()=>{});else{try{navigator.clipboard.writeText(GAME_URL);alertMsg('Lien copié : '+GAME_URL)}catch(e){alertMsg(GAME_URL)}}}
function renderTitle(){
  const saved=load();
  app.innerHTML=`<div class="screen title2">
    <div class="t2bg duo"><div class="t2p">${phImg('u20')}</div><div class="t2p t2m">${phImg('u48')}</div></div>
    <div class="t2mid">
      <h1 class="t2name">Casaque d'Or</h1>
    </div>
    <div class="t2act">
      ${saved?`<button class="btn big" onclick="resume()">Continuer</button>`:''}
      <button class="btn big ${saved?'ghost':''}" onclick="U.screen='setup';go(render)">Nouvelle partie</button>
      ${isStandalone()?'':`<button class="link" onclick="openInstall()">Installer l'appli sur mon téléphone</button>`}
    </div></div>`;
}
function resume(){S=load();restoreLots();U.screen='main';U.tab='home';if(S.rt===undefined)S.rt=true;migrateProgram();anchorOld();fixBreaking();fixAutumn();fixElevage();fixFarmName();applyNomJoueur();fixFicheValue();(S.races||[]).forEach(r=>{if(r.real&&r.n&&!/[a-z]/.test(r.n))r.n=titleName(r.n)});fixClaims();applyPleines();applyValeurs();save();applyReal();if(S.over){U.screen='over';return go(render)}checkDebt();if(S.over)return;rtTick(true)}

/* ---------- Création ---------- */
function renderSetup(){
  U.draft=U.draft||{stable:'Écurie de la Touques',cap:1000000,silk:{...PRESETS[0]}};const d=U.draft;
  const caps=[[500000,'Petit propriétaire','Quelques foals et un cheval à l\'entraînement.'],[750000,'Propriétaire débutant','Un ou deux chevaux et quelques foals.'],[1000000,'Propriétaire','Deux ou trois chevaux et une poulinière.'],[2000000,'Écurie ambitieuse','Une belle jument pleine et plusieurs chevaux de bon niveau.'],[5000000,'Grand haras','Les lots les plus chers du catalogue sont à ta portée.'],[10000000,'Empire hippique','De quoi rivaliser avec les plus grandes écuries du monde.']];
  app.innerHTML=`<div class="screen"><div class="banner">${scene('setup')}</div>${tag('Étape 1 sur 2')}<h2>Ton écurie</h2>
  <div class="panel"><label class="f"><span>Nom de l'écurie</span><input type="text" id="stable" maxlength="32" value="${esc(d.stable)}"></label></div>
  <div class="panel"><span class="lbl">Capital de départ</span>
  ${caps.map(([v,n,t])=>`<button class="choice" aria-pressed="${d.cap===v}" onclick="U.draft.stable=$('#stable').value;U.draft.cap=${v};renderSetup()"><b>${n}</b><span class="num">${eur(v)}</span><small>${t}</small></button>`).join('')}</div>
  <div class="row"><button class="btn ghost" onclick="U.screen='title';go(render)">Retour</button><button class="btn" onclick="U.draft.stable=($('#stable').value||'').trim()||'Mon écurie';U.screen='studio';go(render)">Choisir ma casaque</button></div></div>`;
}
function renderStudio(){
  const inGame=U.screen==='main';const k=inGame?S.silk:U.draft.silk;
  const sws=f=>`<div class="sws">${COLORS.map(([n,h])=>`<button class="sw" style="background:${h}" aria-label="${n}" aria-pressed="${k[f]===h}" onclick="setSilk('${f}','${h}')"></button>`).join('')}</div>`;
  const opts=(f,l)=>`<div class="opts">${l.map(([v,n])=>`<button class="opt" aria-pressed="${k[f]===v}" onclick="setSilk('${f}','${v}')">${n}</button>`).join('')}</div>`;
  const html=`${inGame?'':`<div class="banner">${scene('jumps')}</div>`+tag('Étape 2 sur 2')}<h2>Atelier casaque</h2>
    <div class="panel"><span class="lbl">Modèles</span><div class="presets">${PRESETS.map((p,i)=>`<button aria-label="Modèle ${i+1}" onclick="setPreset(${i})">${silkSVG(p,40)}</button>`).join('')}</div></div>
    <div class="panel studio"><div class="pv">${silkSVG(k,120)}<button class="link" onclick="setPreset(-1)">Au hasard</button></div>
    <div class="ctl"><div><span class="lbl">Casaque</span>${sws('b')}</div><div><span class="lbl">Motif</span>${opts('p',BODYP)}</div><div><span class="lbl">Couleur du motif</span>${sws('pc')}</div>
    <div><span class="lbl">Manches</span>${sws('s')}${opts('sp',SLEEVEP)}</div><div><span class="lbl">Toque</span>${sws('c')}${opts('cp',CAPP)}</div></div></div>`;
  if(inGame){openSheet(html+`<button class="btn big" onclick="save();closeSheet();renderMain()">Enregistrer</button>`);return}
  app.innerHTML=`<div class="screen">${html}<div class="row"><button class="btn ghost" onclick="U.screen='setup';go(render)">Retour</button><button class="btn" onclick="startGame()">Commencer</button></div></div>`;
}
function setSilk(f,v){const y=scrollY,st=sheet.scrollTop;(U.screen==='main'?S.silk:U.draft.silk)[f]=v;renderStudio();scrollTo(0,y);sheet.scrollTop=st}
function setPreset(i){const k=i<0?randSilk():{...PRESETS[i]};if(U.screen==='main')S.silk=k;else U.draft.silk=k;const st=sheet.scrollTop;renderStudio();sheet.scrollTop=st}
const rtMonday=()=>{const t=realToday();const d=new Date(t).getUTCDay();return Math.max(mkD(2026,10,16).getTime(),t-((d+6)%7)*DAY)};
function welcomeMsg(){const up=REAL_KEYS.map(saleInfo).filter(si=>si&&si.s&&+si.d+4*DAY>realToday()).map(si=>`la ${si.s.n} d'Arqana (${si.s.t}, à partir du ${fd(+si.d,{day:'numeric',month:'long'})})`);
  return `Bienvenue à ${S.stable} ! Le jeu suit le vrai calendrier : vraies courses, vrais partants, vraies ventes.${up.length?` Prochaine vente : ${up.join(', puis ')}.`:''} Quand tu achètes un lot pour de vrai, déclare-le sur sa fiche (onglet Ventes) au prix d'adjudication : tu paies ce prix + 1 000 €.`}
function startGame(){
  const d=U.draft;
  S={ver:1,stable:d.stable,silk:d.silk,cash:d.cap,cap0:d.cap,wk:rtMonday(),week:1,pid:Math.random().toString(36).slice(2,10),nid:1,horses:[],past:[],races:[],entries:[],log:[],news:[],lots:{},tot:{},stats:{wins:0,g1:0,earn:0},results:null};
  buildRealSales();genWeek();
  news(welcomeMsg(),'info');
  S.wish=[];S.applied=[];U.screen='main';U.tab='home';U.draft=null;U.noPurchaseCine=true;applyReal();U.noPurchaseCine=false;save();go(render);cineIntro();
}

/* ---------- Coque principale ---------- */
/* Icônes Phosphor (licence MIT) : contour quand l'onglet est inactif, plein quand il est actif */
const ICONS={"train":["M128,40a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,40Zm0,176a80,80,0,1,1,80-80A80.09,80.09,0,0,1,128,216ZM136,88v48a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0ZM96,16h64a8,8,0,0,1,0,16H96a8,8,0,0,1,0-16Z","M128,40a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,40Zm8,96a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0ZM96,16h64a8,8,0,0,1,0,16H96a8,8,0,0,1,0-16Z"],"home": ["M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8H216a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H48V120l80-80,80,80Z", "M224,120v96a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V120a15.87,15.87,0,0,1,4.69-11.32l80-80a16,16,0,0,1,22.620,0l80,80A15.87,15.87,0,0,1,224,120Z"], "stable": ["M136,100a12,12,0,1,1-12-12A12,12,0,0,1,136,100Zm96,29.48A104.29,104.29,0,0,1,130.1,232l-2.17,0a103.32,103.32,0,0,1-69.26-26A8,8,0,1,1,69.34,194a84.71,84.71,0,0,0,20.1,13.37L116,170.84c-22.78-9.83-47.47-5.65-61.4-3.29A31.84,31.84,0,0,1,23.3,154.72l-.3-.43-13.78-22a8,8,0,0,1,2.59-11.05L112,59.53V32a8,8,0,0,1,8-8h8A104,104,0,0,1,232,129.48Zm-16-.22A88,88,0,0,0,128,40V64a8,8,0,0,1-3.81,6.81L27.06,130.59l9.36,15A15.92,15.92,0,0,0,52,151.770c16-2.7,48.77-8.24,78.07,8.18A40.06,40.06,0,0,0,168,120a8,8,0,0,1,16,0,56.07,56.07,0,0,1-51.8,55.83l-27.11,37.28A90.89,90.89,0,0,0,129.78,216,88.29,88.29,0,0,0,216,129.26Z", "M202.05,55A103.24,103.24,0,0,0,128,24h-8a8,8,0,0,0-8,8V59.53L11.81,121.19a8,8,0,0,0-2.59,11.05l13.78,22,.3.43a31.84,31.84,0,0,0,31.34,12.83c13.930-2.36,38.62-6.54,61.4,3.29l-26.6,36.57A84.71,84.71,0,0,1,69.34,194,8,8,0,1,0,58.67,206a103.32,103.32,0,0,0,69.26,26l2.17,0a104,104,0,0,0,72-177ZM124,112a12,12,0,1,1,12-12A12,12,0,0,1,124,112Z"], "races": ["M227.32,48.75A8,8,0,0,0,218.76,50c-28,24.22-51.72,12.48-79.21-1.13C111.07,34.76,78.78,18.79,42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,28.49,14.09,60.77,30.06,96.79-1.13a8,8,0,0,0,2.76-6V56A8,8,0,0,0,227.32,48.75ZM216,71.6v40.65c-14,11.060-27,13.22-40,10.88V79.34A60.05,60.05,0,0,0,216,71.6Zm-56,3.76v43c-6.66-2.67-13.43-6-20.45-9.48-8.82-4.37-18-8.91-27.55-12.18v-43c6.66,2.66,13.43,6,20.45,9.48C141.27,67.55,150.46,72.09,160,75.36ZM96,48.91V92.69a60.06,60.06,0,0,0-40,7.75V59.78C70,48.72,83,46.57,96,48.91ZM86.58,152A60.06,60.06,0,0,0,56,160.43V119.78c14-11.06,27-13.22,40-10.88v43.8A65.61,65.61,0,0,0,86.58,152ZM112,156.67v-43c6.66,2.66,13.43,6,20.45,9.48,8.82,4.37,18,8.9,27.55,12.17v43c-6.66-2.67-13.43-6-20.45-9.48C130.73,164.47,121.54,159.94,112,156.67Zm64,26.45v-43.8a65.61,65.61,0,0,0,9.42.72A60.11,60.11,0,0,0,216,131.57v40.68C202,183.31,189,185.46,176,183.12Z", "M227.32,48.75A8,8,0,0,0,218.76,50c-28,24.22-51.72,12.48-79.21-1.13C111.07,34.76,78.78,18.79,42.76,50h0A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,227.32,48.75ZM56,160.44V109.88c16.85-11.28,32.64-11.59,48-7.34v51.74C88.87,150.47,72.87,150.71,56,160.44ZM104,50.87c9.25,2.83,18.61,7.45,28.45,12.32,11.26,5.57,23.11,11.43,35.55,14.56v51.74c15.35,4.25,31.14,3.94,48-7.35v50.11c-16.87,13.32-32.27,13.72-48,8.91V129.49c-21.62-6-42.38-21-64-26.95Z"], "sales": ["M243.32,116.69l-16-16a16,16,0,0,0-20.84-1.53L156.84,49.52a16,16,0,0,0-1.52-20.84l-16-16a16,16,0,0,0-22.63,0l-64,64a16,16,0,0,0,0,22.63l16,16a16,16,0,0,0,20.83,1.52L96.69,124,31.31,189.38A25,25,0,0,0,66.63,224.7L132,159.32l7.17,7.16a16,16,0,0,0,1.52,20.84l16,16a16,16,0,0,0,22.63,0l64-64A16,16,0,0,0,243.32,116.69ZM80,104,64,88l64-64,16,16ZM55.32,213.38a9,9,0,0,1-12.69,0,9,9,0,0,1,0-12.68L108,135.32,120.69,148ZM101,105.66,145.66,61,195,110.34,150.35,155ZM168,192l-16-16,4-4h0l56-56h0l4-4,16,16Z", "M52.69,99.31a16,16,0,0,1,0-22.63l64-64a16,16,0,0,1,22.63,22.63l-64,64a16,16,0,0,1-22.63,0Zm190.63,17.37a16,16,0,0,0-22.63,0l-64,64a16,16,0,0,0,0,22.63h0a16,16,0,0,0,22.63,0l64-64A16,16,0,0,0,243.32,116.68Zm-35.11-15.8L155.12,47.79a4,4,0,0,0-5.66,0L87.8,109.45a4,4,0,0,0,0,5.66L103,130.34,28.69,204.69a16,16,0,0,0,22.62,22.62L125.66,153l15.23,15.23a4,4,0,0,0,5.66,0l61.66-61.66A4,4,0,0,0,208.21,100.88Z"], "stud": ["M240,192h-8V130.57l1.49,2.08a8,8,0,1,0,13-9.3l-40-56a8,8,0,0,0-2-1.94L137,18.77l-.1-.07a16,16,0,0,0-17.76,0l-.1.07L51.45,65.42a8,8,0,0,0-2,1.94l-40,56a8,8,0,1,0,13,9.3L24,130.57V192H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM40,108.17,61.7,77.79,128,32l66.3,45.78L216,108.17V192H192V120a8,8,0,0,0-8-8H72a8,8,0,0,0-8,8v72H40Zm88,42L97,128H159Zm48-14.62v48.91L141.76,160ZM114.24,160,80,184.46V135.55ZM128,169.83,159,192H97ZM104,88a8,8,0,0,1,8-8h32a8,8,0,1,1,0,16H112A8,8,0,0,1,104,88Z", "M240,192h-8V130.57l1.49,2.08a8,8,0,1,0,13-9.3l-40-56a8,8,0,0,0-2-1.94L137,18.77l-.1-.07a16,16,0,0,0-17.76,0l-.1.07L51.45,65.42a8,8,0,0,0-2,1.94l-40,56a8,8,0,1,0,13,9.3L24,130.57V192H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM112,80h32a8,8,0,1,1,0,16H112a8,8,0,1,1,0-16Zm52.64,40L128,146.17,91.36,120ZM72,125.83,114.24,156,72,186.17ZM91.36,192,128,165.83,164.64,192ZM184,186.17,141.76,156,184,125.83Z"], "money": ["M184,89.57V84c0-25.08-37.83-44-88-44S8,58.92,8,84v40c0,20.89,26.25,37.49,64,42.46V172c0,25.08,37.83,44,88,44s88-18.92,88-44V132C248,111.3,222.58,94.68,184,89.57ZM232,132c0,13.22-30.79,28-72,28-3.73,0-7.43-.13-11.08-.37C170.49,151.77,184,139,184,124V105.74C213.87,110.19,232,122.27,232,132ZM72,150.25V126.46A183.74,183.74,0,0,0,96,128a183.74,183.74,0,0,0,24-1.54v23.79A163,163,0,0,1,96,152,163,163,0,0,1,72,150.25Zm96-40.32V124c0,8.39-12.41,17.4-32,22.87V123.5C148.91,120.37,159.84,115.71,168,109.93ZM96,56c41.21,0,72,14.78,72,28s-30.79,28-72,28S24,97.22,24,84,54.79,56,96,56ZM24,124V109.93c8.16,5.78,19.09,10.44,32,13.57v23.37C36.41,141.4,24,132.39,24,124Zm64,48v-4.17c2.63.1,5.29.17,8,.17,3.88,0,7.67-.13,11.39-.35A121.92,121.92,0,0,0,120,171.41v23.46C100.41,189.4,88,180.39,88,172Zm48,26.25V174.4a179.48,179.48,0,0,0,24,1.6,183.74,183.74,0,0,0,24-1.54v23.79a165.45,165.45,0,0,1-48,0Zm64-3.38V171.5c12.91-3.13,23.84-7.79,32-13.57V172C232,180.39,219.59,189.4,200,194.87Z", "M184,89.57V84c0-25.08-37.83-44-88-44S8,58.92,8,84v40c0,20.89,26.25,37.49,64,42.46V172c0,25.08,37.83,44,88,44s88-18.92,88-44V132C248,111.3,222.58,94.68,184,89.57ZM56,146.87C36.41,141.4,24,132.39,24,124V109.93c8.16,5.78,19.09,10.44,32,13.57Zm80-23.37c12.91-3.13,23.84-7.79,32-13.57V124c0,8.39-12.41,17.4-32,22.87Zm-16,71.37C100.41,189.4,88,180.39,88,172v-4.17c2.63.1,5.29.17,8,.17,3.88,0,7.67-.13,11.39-.35A121.92,121.92,0,0,0,120,171.41Zm0-44.62A163,163,0,0,1,96,152a163,163,0,0,1-24-1.75V126.46A183.74,183.74,0,0,0,96,128a183.74,183.74,0,0,0,24-1.54Zm64,48a165.45,165.45,0,0,1-48,0V174.4a179.48,179.48,0,0,0,24,1.6,183.74,183.74,0,0,0,24-1.54ZM232,172c0,8.39-12.41,17.4-32,22.87V171.5c12.91-3.13,23.84-7.79,32-13.57Z"]};
const TABS=[['home','Accueil'],['stable','Écurie'],['train','Entraîn.'],['races','Courses'],['sales','Ventes'],['stud','Haras'],['money','Finances']];
function renderMain(){
  const body={home:viewHome,train:()=>`${tag('Écurie')}<h2>Entraînement</h2>${viewTraining()}`,stable:viewStable,races:viewRaces,sales:viewSales,stud:viewStud,money:viewMoney}[U.tab]();
  app.innerHTML=`${hud()}<main class="screen"><div class="banner">${scene(U.tab)}</div>${body}</main>
  <nav class="tabs">${TABS.map(([k,n])=>`<button aria-current="${U.tab===k}" onclick="U.tab='${k}';U.sale=null;go(renderMain)"><svg viewBox="0 0 256 256" aria-hidden="true"><path d="${ICONS[k][U.tab===k?1:0]}"/></svg><span>${n}</span></button>`).join('')}</nav>`;
}
function nextWeekBtn(){if(RT_ON()&&!rtCanAdvance())return `<button class="btn big wide ghost" onclick="nextWeek()">Semaine suivante · lundi ${fd(now().getTime()+7*DAY,{day:'numeric',month:'short'})}</button>`;return `<button class="btn big wide" onclick="nextWeek()">Semaine suivante ▸</button>`}

/* ---------- Accueil ---------- */
function viewHome(){
  const sun=sunday();const wkLabel=`Semaine du ${fd(now())} au ${fd(sun,{year:'numeric'})}`;
  const sales=salesAround().slice(0,3);
  const todo=[];
  S.horses.forEach(h=>{
    if(ficheNeeded(h))todo.push([`Ajoute la fiche de vente de ${disp(h)} pour qu'elle soit lue et évaluée.`,`openFiche(${h.id})`]);
    if(h.status==='training'&&!h.trainer)todo.push([`${disp(h)} n'a pas d'entraîneur.`,`openHorse(${h.id})`]);
    if(h.status==='haras'&&ageAt(h)>=1&&!h.name)todo.push([`Baptise ${disp(h)} avant son entrée à l'entraînement.`,`openHorse(${h.id})`]);
    if(h.status==='haras'&&(ageAt(h)>=2||(ageAt(h)===1&&sun.getUTCMonth()>=6))&&h.name)todo.push([`${h.name} peut partir à l'entraînement.`,`openHorse(${h.id})`]);
    if(h.status==='training'&&h.target){const x=goalFeats(h,true).find(({f})=>f.n===h.target);if(x){const w=Math.round((x.d-now())/(7*DAY));todo.push([`Objectif de ${h.name} : ${h.target} dans ${w} semaine${w>1?'s':''}.`,`openHorse(${h.id})`])}}
    if(h.status==='training'&&recentRuns(h)>=3)todo.push([`${h.name} a beaucoup couru : pense à le laisser souffler.`,`openHorse(${h.id})`]);
    if(h.status==='repos'&&!h.trainer)todo.push([`Choisis un entraîneur pour ${disp(h)}.`,`openHorse(${h.id})`]);
  if(h.status==='broodmare'&&inSeason()&&!h.preg&&!h.cover&&!h.resa&&ageAt(h)<=20)todo.push([`${h.name} attend son étalon (saison de monte).`,`U.tab='stud';go(renderMain)`]);
  });
  const big=S.races.filter(r=>r.feat);
  const nw=S.news.slice(0,14);
  return `${tag(wkLabel)}<h2>${S.stable}</h2>${debtInfo()}
  <div class="kpis"><div><span>Chevaux</span><b>${S.horses.length}</b></div><div><span>Victoires</span><b>${S.stats.wins}</b></div><div><span>Groupes 1</span><b>${S.stats.g1}</b></div><div><span>Gains</span><b>${keur(S.stats.earn)}</b></div></div>
  ${sales.map(x=>{const live=thisWeekSale(x.key);return `<button class="card salecard ${live?'live':''}" onclick="U.tab='sales';U.sale='${x.key}';go(renderMain)"><div><span class="lbl">${live?'En cours cette semaine':'Prochaine vente'}</span><b>${x.s.h||"Arqana"} · ${x.s.n}</b><span class="muted">${fdl(x.d)} · ${x.s.t}</span></div><span class="go">›</span></button>`}).join('')}
  ${todo.length?`<div class="panel"><span class="lbl" style="color:var(--gold)">À faire</span>${todo.slice(0,8).map(([t,a])=>`<button class="todo" onclick="${a}">${esc(t)}<span>›</span></button>`).join('')}</div>`:''}
  ${S.entries.length?`<div class="panel"><span class="lbl">Tes partants cette semaine</span>${S.entries.map(e=>{const r=S.races[e.rid],h=H(e.hid);return `<div class="hl">${silkSVG(S.silk,26)}<div><b>${esc(h.name)}</b><br><span class="muted">${fd(r.date,{weekday:'short'})} · ${esc(r.n)} · ${r.t}</span></div>${pill(r)}</div>`}).join('')}</div>`:''}
  ${big.length?`<div class="panel"><span class="lbl">Grandes courses de la semaine</span>${big.map(r=>`<button class="todo" onclick="openRace(${r.id})">${pill(r)} ${esc(r.n)} · ${r.t}<span>›</span></button>`).join('')}</div>`:''}
  ${nextWeekBtn()}
  <div class="panel"><span class="lbl">Actualités</span>${nw.length?nw.map(n=>`<p class="news ${n.k}"><small>${fd(n.d,{day:'numeric',month:'short'})}</small>${esc(n.t)}</p>`).join(''):'<p class="muted">Rien pour le moment.</p>'}</div>`;
}

/* ---------- Écurie ---------- */
function horseCard(h){
  const tr=T(h.trainer);const tags=[];
  if(h.inj)tags.push(`<span class="pill bad">Blessé ${h.inj} sem.</span>`);
  if(S.entries.some(e=>e.hid===h.id))tags.push('<span class="pill g">Engagé</span>');
  if(h.forSale)tags.push('<span class="pill l">En vente</span>');
  if(h.preg)tags.push(`<span class="pill">Pleine de ${esc(h.preg.sire)}</span>`);
  if(h.cover)tags.push('<span class="pill">Saillie en cours</span>');if(h.resa)tags.push(`<span class="pill">Saillie réservée : ${esc(h.resa.sire)}</span>`);
  const val=h.status==='training'?`<div class="mini"><span>Plat</span><b>${kg(h.OR)}</b></div><div class="mini"><span>Obst.</span><b>${kg(h.ORj)}</b></div><div class="mini"><span>Forme</span><b>${Math.round(h.fit)}</b></div>`:`<div class="mini"><span>Valeur</span><b>${keur(mkt(h))}</b></div>`;
  return `<button class="card hcard" onclick="openHorse(${h.id})"><div class="hc-top"><div class="pt">${horsePhoto(Object.assign(horseLook(h),{foal:ageAt(h)<=1,rug:h.status==='training'?S.silk:null}),{w:120,seed:h.id})}</div><div><b>${esc(disp(h))}</b><span class="muted">${ageTxt(h)} · ${sexTxt(h)} · par ${esc(h.sire)}${tr&&h.status==='training'?' · '+tr.n:''}</span></div></div><div class="hc-bot">${val}<div class="tags">${tags.join('')}</div></div></button>`;
}
function jkFor(rid){const r=S.races[rid];const h=H(+$('#eh').value);const p=prefJk(h,r);if(p)$('#ej').value=p}
function stableTabs(){return `<div class="opts filter seg">${[['horses','Mes chevaux'],['train','Entraînement'],['irl','Suivi réel'],['team','Équipe']].map(([k,n])=>`<button class="opt" aria-pressed="${(U.stv||'horses')===k}" onclick="U.stv='${k}';renderMain()">${n}</button>`).join('')}</div>`}
/* Cheval d'obstacle : entraîneur d'obstacle, travail ou qualification en obstacle, ou courses d'obstacle */
function isJumper(h){if(!['training','debourrage','repos'].includes(h.status)){try{return h.g&&h.g.jump>.6||sireJ(h.sire)>=.6}catch(e){return false}}const w=h.work;if(w==='haies'||w==='steeple'||w==='cross')return true;if(w&&w!=='poly')return false;
  const t=h.trainer&&T(h.trainer);if(t&&t.d==='O')return true;if((h.jruns||0)>(h.runs||0)-(h.jruns||0))return true;return h.school>=4&&h.g&&h.g.jump>.6}
function viewStable(){if(U.stv==='train')return `${tag('Écurie')}<h2>Entraînement</h2>${stableTabs()}${viewTraining()}`;if(U.stv==='irl')return `${tag('Écurie')}<h2>Suivi en vrai</h2>${stableTabs()}${viewSuivi()}`;if(U.stv==='team')return `${tag('Écurie')}<h2>Mon équipe</h2>${stableTabs()}${viewTeam()}`;
  const grp=[['training','À l\'entraînement'],['debourrage','Au débourrage'],['repos','Au repos'],['haras','Jeunes au haras'],['broodmare','Poulinières'],['stallion','Étalons']];
  if(!S.horses.length)return `${tag('Écurie')}<h2>Aucun cheval</h2>${stableTabs()}<div class="panel"><p>Ton écurie est vide. Les catalogues Arqana t'attendent.</p><button class="btn" onclick="U.tab='sales';go(renderMain)">Voir les ventes</button></div>`;
  const jp=S.horses.filter(isJumper),fl=S.horses.filter(h=>!isJumper(h));const ord={training:0,debourrage:1,repos:2,haras:3,broodmare:4,stallion:5};
  const sec=(t,L)=>L.length?`<h3 class="sth">${t} · ${L.length}</h3><div class="grid">${L.slice().sort((x,y)=>(ord[x.status]??9)-(ord[y.status]??9)).map(horseCard).join('')}</div>`:'';
  return `${tag('Écurie')}<h2>${S.horses.length} cheva${S.horses.length>1?'ux':'l'}</h2>${stableTabs()}`+sec('Plat',fl)+sec('Obstacle',jp)+
  (S.past.length?`<details class="panel"><summary class="lbl">Anciens chevaux · ${S.past.length}</summary>${S.past.slice(0,30).map(p=>`<p class="muted">${esc(p.name)} · ${esc(p.why)} · ${fd(p.d,{month:'short',year:'numeric'})}</p>`).join('')}</details>`:'');
}

/* ---------- Fiche cheval ---------- */
function trainerSelect(h,id){
  const opt=t=>`<option value="${t.id}" ${h.trainer===t.id?'selected':''}>${t.n} · ${'★'.repeat(clamp(Math.round(t.skill*5),1,5))} · ${eur(t.fee)}/mois</option>`;
  return `<select id="${id}"><option value="">Choisir un entraîneur…</option><optgroup label="Plat">${TRAINERS.filter(t=>t.d.includes('P')).map(opt).join('')}</optgroup><optgroup label="Obstacle">${TRAINERS.filter(t=>t.d.includes('O')&&t.d!=='PO').map(opt).join('')}</optgroup></select>`;
}
function sellKind(h){const a=ageAt(h);if(h.status==='broodmare')return 'J';if(a<=0)return 'F';if(a===1)return 'Y';if(h.status==='stallion')return 'X';if(h.school>=4&&(h.ORj||h.g.jump>.6))return 'O';if(a===2&&!h.runs)return 'B';if(h.sex==='F'&&h.status!=='training')return 'P';return 'T'}
function openHorse(id){
  const h=H(id);if(!h)return;const a=ageAt(h),tr=T(h.trainer);
  const reveal=h.runs>=2||h.wk>=6;
  const pref=[];
  if(reveal)pref.push(['Distance',distLabel(h.g.dist)]);
  if(h.runs>=3)pref.push(['Terrain',goingLabel(h.g.going)]);
  if(h.wk>=6||h.runs)pref.push(['Niveau (avis entraîneur)',levelLabel(h.g.pot*curve(Math.max(a,4),h.g.prec)+((h.id*7)%9-4))]);
  if(h.school>=4)pref.push(['Obstacle',h.g.jump>.75?'Sauteur naturel':h.g.jump>.5?'Saute correctement':'Sauteur limité']);
  if(h.insp)pref.push(['Potentiel (visite)',levelLabel(h.g.pot)]);
  ensureTraits(h);if(h.known.style)pref.push(['Style de course',styleLab(h.g.style)]);
  if(h.known.blink)pref.push(['Œillères',h.g.blink>.6?'Lui réussissent':h.g.blink<-.6?'Le dérangent':'Sans effet net']);
  if(h.known.fresh)pref.push(['Après une coupure',h.g.fresh>.5?'Court très bien frais':h.g.fresh<-.5?'A besoin d\'une course de rentrée':'Indifférent']);
  if(h.known.fav)pref.push(['Hippodrome préféré',h.g.fav]);
  if(h.status==='training'&&recentRuns(h)>=3)pref.push(['Fatigue',`${recentRuns(h)} courses en 6 semaines : il a besoin de souffler`]);
  if(h.broken===false&&h.status!=='debourrage'&&ageAt(h)>=1)pref.push(['Débourrage','pas encore débourré']);
  if(h.broken===false&&h.status==='debourrage')pref.push(['Débourrage',`${h.status==='debourrage'?brkDays(h):0} jours sur 6${h.status==='debourrage'?(h.brkWhere==='home'?' · chez toi':' · chez un débourreur')+' · ≈ '+eur(nice(brkCostMonth(h)*6/30))+' les 6 jours'+(h.nextTr?' · puis '+T(h.nextTr).n:''):''}`]);
  const sk=sellKind(h);
  const upcoming=salesAround().filter(x=>x.s.sell.includes(sk)&&x.d>sunday()).slice(0,4);
  let actions='';if(h.ageEst)actions+=`<div class="panel"><span class="lbl">Âge</span><p class="small">Son âge (${ageAt(h)} ans) est une estimation : le catalogue enregistré ne donnait pas son année de naissance. Corrige-la si tu la connais :</p><div class="declrow"><input type="text" inputmode="numeric" id="hborn" placeholder="Année de naissance, ex. 2021" value="${h.born}"><button class="btn ghost" onclick="setBorn(${h.id},$('#hborn').value)">Corriger</button></div></div>`;if(h.sex==='F'&&!h.preg&&(h.pregUnknown||h.status==='broodmare'&&!h.cover&&h.price))actions+=`<div class="panel"><span class="lbl">Gestation</span><p class="small">${h.pregUnknown?'Le jeu ne sait pas si elle est pleine.':'Elle est notée vide.'} Si elle est pleine (voir le catalogue), indique l'étalon :</p><input type="text" id="hpreg" list="sirelist2" placeholder="ex. Doctor Dino"><datalist id="sirelist2">${Object.keys(SIRE).sort().map(n=>`<option value="${esc(n)}">`).join('')}</datalist><button class="btn ghost" onclick="setPreg(${h.id},$('#hpreg').value)">Elle est pleine</button>${h.pregUnknown?`<button class="btn ghost" onclick="setPreg(${h.id},'')">Elle est vide</button>`:''}</div>`;{const L=lotOfHorse(h);if(L)actions+=cancelBtn(L)}ensureIrl();if(h.irl)actions+=`<button class="btn" onclick="openIrl(${h.id})">Suivi en vrai</button>`;
  if(h.status==='debourrage'){const F=typeof farmOf==='function'&&farmOf();actions+=`<div class="panel"><span class="lbl">Débourrage · ${brkDays(h)}/6 jours</span><p class="small">Selle, filet, longe, premiers canters. Ensuite il part chez son entraîneur.</p>
    <div class="opts filter"><button class="opt" aria-pressed="${h.brkWhere!=='home'}" onclick="setBrkWhere(${h.id},'pro')">Chez un débourreur · ≈ ${eur(nice(BRK_PRO*6/30))} les 6 jours</button>${F?`<button class="opt" aria-pressed="${h.brkWhere==='home'}" onclick="setBrkWhere(${h.id},'home')">Chez toi · ≈ ${eur(nice((perEff(F)+(fac().rond?150:300))*6/30))} les 6 jours</button>`:''}</div>
    <label class="f"><span>Entraîneur prévu ensuite</span>${trainerSelect(h,'trs')}</label><button class="btn ghost" onclick="H(${h.id}).nextTr=$('#trs').value;save();alertMsg('Noté.')">Enregistrer</button></div>`}
  if(h.status==='training'||h.status==='repos'){
    actions+=`<label class="f"><span>Entraîneur</span>${trainerSelect(h,'trs')}</label><button class="btn ghost" onclick="setTrainer(${h.id})">${h.status==='repos'?'Remettre à l\'entraînement':'Changer d\'entraîneur'}</button>`;
    if(h.status==='training')actions+=`<button class="btn ghost" onclick="setStatus(${h.id},'repos')">Mettre au repos au haras</button>`;
    if(h.sex==='M'&&a>=2)actions+=`<button class="btn ghost" onclick="geld(${h.id})">Faire castrer (hongre)</button>`;
    actions+=`<button class="btn ghost" onclick="retire(${h.id})">${h.sex==='F'?'Arrêter la carrière · poulinière':h.sex==='M'&&h.bt>=3?'Arrêter la carrière · étalon':'Arrêter la carrière'}</button>`;
  }
  if(h.status==='haras'){
    if(!h.name)actions+=`<label class="f"><span>Nom de course</span><input type="text" id="hname" maxlength="18" placeholder="ex. ${esc(pick(NS))}"></label><button class="btn ghost" onclick="nameHorse(${h.id})">Baptiser</button>`;
    if(a>=2||(a===1&&sunday().getUTCMonth()>=6))actions+=`<label class="f"><span>Entraîneur</span>${trainerSelect(h,'trs')}</label><button class="btn" onclick="setTrainer(${h.id})">Envoyer à l'entraînement</button>`;
    else actions+=`<p class="muted">Un yearling peut partir à l'entraînement à partir de juillet.</p>`;
  }
  if(h.status==='broodmare'){
    actions+=resaLine(h)+(inSeason()&&!h.preg&&!h.cover?`<button class="btn" onclick="openStallions(${h.id})">Choisir un étalon</button>`:!h.cover&&!h.resa?`<p class="muted">Saison de monte : du 10 février à fin juin. Tu peux déjà réserver la saillie.</p><button class="btn" onclick="openStallions(${h.id})">Réserver une saillie</button>`:'');
  }
  if(h.status==='stallion'){
    actions+=`<label class="f"><span>Tarif de saillie (€)</span><input type="number" id="sfee" step="500" value="${h.fee}"></label><p class="muted">Tarif conseillé : ${eur(nice(mkt(h)/55))}. Plus il est haut, moins d'éleveurs réservent.</p><button class="btn ghost" onclick="setFee(${h.id})">Fixer le tarif</button>`;
  }
  const sellBlock=h.forSale?`<p>Inscrit à la <b>${saleInfo(h.forSale.key).s.n}</b> (${fd(saleInfo(h.forSale.key).d)})${h.forSale.reserve?`, réserve ${eur(h.forSale.reserve)}`:''}.</p><button class="btn ghost" onclick="unconsign(${h.id})">Retirer de la vente</button>`:
    `${upcoming.length?`<label class="f"><span>Inscrire à une vente</span><select id="sk">${upcoming.map(x=>`<option value="${x.key}">${x.s.n} · ${fd(x.d,{year:'numeric'})}</option>`).join('')}</select></label><label class="f"><span>Prix de réserve (€, facultatif)</span><input type="number" id="rsv" step="1000" placeholder="0"></label><button class="btn ghost" onclick="consign(${h.id})">Inscrire (commission 5 %, frais 800 €)</button>`:'<p class="muted">Aucune vente adaptée dans les prochains mois.</p>'}
     <button class="btn ghost" onclick="privateSale(${h.id})">Vente à l'amiable immédiate</button>`;
  const perfs=h.perfs.length?`<div class="tbl"><table><tr><th>Date</th><th>Course</th><th>Pl.</th></tr>${h.perfs.slice(0,15).map(p=>`<tr><td class="r">${fd(p.d,{day:'numeric',month:'short',year:'2-digit'})}</td><td>${esc(p.n)}<br><small class="muted">${p.t} · ${discLab[p.disc]} ${p.dist} m · ${p.going}${p.jk?' · '+esc(p.jk):''}</small></td><td class="n ${p.pos===1?'pos':''}">${p.pos==='T'?'T':p.pos+'/'+p.of}</td></tr>${p.com&&p===h.perfs[0]?`<tr><td></td><td colspan="2" class="small quote">${esc(p.com)}</td></tr>`:''}`).join('')}</table></div>`:`<p class="muted">${h.simulated?'Historique simulé avant achat : '+h.runs+' courses, '+h.wins+' victoires.':'Inédit.'}</p>`;
  openSheet(`<div class="portrait">${horsePhoto(Object.assign(horseLook(h),{foal:ageAt(h)<=1,rug:h.status==='training'?S.silk:null}),{w:340,seed:h.id})}<div class="pt-name">${silkSVG(S.silk,34)}<div><h2>${esc(disp(h))}</h2><p>${ageTxt(h)} · ${sexTxt(h)} ${coatTxt(h)} · ${STATUS[h.status]||''}</p></div></div></div>
  <div class="actbar">${h.status!=='stallion'?`<button class="btn" onclick="document.getElementById('sellblk').scrollIntoView({behavior:'smooth'})">Vendre</button>`:''}${breedBtn(h)}${h.status==='training'?`<button class="btn ghost" onclick="closeSheet(true);U.tab='races';U.rhid=${h.id};go(renderMain)">Ses courses</button>`:''}</div>
  ${fichePanel(h)}
  <div class="panel"><dl class="kv"><dt>Père</dt><dd>${h.sire?esc(h.sire):'<span class="muted">voir sa fiche France Galop</span>'}</dd><dt>Mère</dt><dd>${h.dam?esc(h.dam):'<span class="muted">voir sa fiche France Galop</span>'}</dd><dt>Robe</dt><dd>${coatTxt(h)}${marksTxt(h)}${coatDNA(h)}</dd><dt>Origine</dt><dd>${esc(h.origin)}${h.price?' · '+eur(h.price):''}</dd>${h.homebred?'<dt>Éleveur</dt><dd>Toi (primes à l\'éleveur)</dd>':''}${h.preg?`<dt>Pleine de</dt><dd>${esc(h.preg.sire)} · naissance vers le ${fd(h.preg.due)}</dd>`:''}</dl></div>
  <div class="stats"><div class="stat"><span>Valeur plat</span><b>${kg(h.OR)}</b></div><div class="stat"><span>Valeur obstacle</span><b>${kg(h.ORj)}</b></div><div class="stat"><span>Forme</span><b>${Math.round(h.fit)}</b><div class="gauge"><i class="${h.fit<50?'low':''}" style="width:${h.fit}%"></i></div></div>
  <div class="stat"><span>Courses · victoires</span><b>${h.runs} · ${h.wins}</b></div><div class="stat"><span>Gains</span><b>${keur(h.earn)}</b></div><div class="stat"><span>Valeur estimée</span><b>${keur(mkt(h))}</b></div></div>${h.anchor?`<p class="small muted buyv">Acheté ${eur(h.anchor.v)} · ${buyVerdict(h)}</p>`:''}${typeof devTxt==='function'?devTxt(h):''}
  ${pref.length?`<div class="panel"><span class="lbl">Ce que l'on sait de lui</span><dl class="kv">${pref.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>`:''}
  ${h.best?`<p class="best">Meilleure perf : ${esc(h.best)}</p>`:''}
  ${h.status==='training'?`<div class="panel"><span class="lbl" style="color:var(--gold)">Entraînement</span>
    ${freshReport(h)?`<p class="quote">${esc(freshReport(h))}</p>`:''}
    ${workPanel(h)}
    <label class="f"><span>Objectif de saison · ${isJumper(h)?'obstacle':'plat'}</span><select onchange="setTarget(${h.id},this.value)"><option value="">Aucun objectif</option>${goalFeats(h).map(({f,d})=>`<option value="${esc(f.n)}" ${h.target===f.n?'selected':''}>${esc(f.n)}${(f.cty||'FR')!=='FR'?' ('+CTY[f.cty].n+')':''} · ${fd(d,{day:'numeric',month:'short',year:'numeric'})}</option>`).join('')}</select></label>
    ${h.target?`<p class="small">${targetAdvice(h)}</p>`:''}
    <label class="f"><span>Programme de la semaine</span><select id="plan" onchange="setPlan(${h.id},this.value)">${Object.entries(PLANS).map(([k,p])=>`<option value="${k}" ${(h.plan||'normal')===k?'selected':''}>${p.l}</option>`).join('')}</select></label>
    <p class="small muted">${PLANS[h.plan||'normal'].d}</p>
    ${h.trial&&(h.trialT||h.lastWork===S.wk)?`<p class="quote">${esc(h.trial)}${h.trialT?`<br><small class="muted">Galop du ${new Date(h.trialT).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}</small>`:''}</p>`:''}${trialWait(h)?`<p class="small muted">Prochain galop d'essai possible ${RT_ON()?'dans '+Math.ceil(trialWait(h)/864e5)+' jour'+(Math.ceil(trialWait(h)/864e5)>1?'s':''):'la semaine prochaine'}.</p>`:`<button class="btn ghost" onclick="doTrial(${h.id})" ${h.inj?'disabled':''}>Demander un galop d'essai</button>`}
  </div>`:''}
  <div class="panel"><span class="lbl">Performances</span>${perfs}</div>
  <div class="panel"><span class="lbl">Gestion</span>${actions}</div>
  ${h.status!=='stallion'?`<div class="panel" id="sellblk"><span class="lbl" style="color:var(--gold)">Vendre ${esc(disp(h))}</span><p class="small muted">Valeur estimée aujourd'hui : <b>${eur(nice(mkt(h)))}</b>.</p>${sellBlock}</div>`:''}`);
}
function breedBtn(h){const a=ageAt(h);
  if(h.status==='broodmare')return inSeason()&&!h.preg&&!h.cover?`<button class="btn ghost" onclick="openStallions(${h.id})">Choisir un étalon</button>`:!h.cover&&!h.resa?`<button class="btn ghost" onclick="openStallions(${h.id})">Réserver une saillie</button>`:'';
  if(h.sex==='F'&&a>=3&&(h.status==='training'||h.status==='repos'))return `<button class="btn ghost" onclick="toBreed(${h.id})">Reproduction</button>`;
  if(h.sex==='M'&&h.bt>=3&&a>=3&&(h.status==='training'||h.status==='repos'))return `<button class="btn ghost" onclick="toBreed(${h.id})">Étalon</button>`;
  return '';}
function toBreed(id){const h=H(id);confirmBox(h.sex==='F'?`Arrêter la carrière de <b>${esc(h.name)}</b> pour qu'elle devienne poulinière au haras ?`:`Arrêter la carrière de <b>${esc(h.name)}</b> pour qu'il fasse la monte comme étalon ?`,'Confirmer',()=>retire(id))}
function setTrainer(id){const h=H(id),v=$('#trs').value;if(!v){alertMsg('Choisis un entraîneur.');return}
  if(h.status==='haras'&&!h.name){alertMsg('Baptise ton cheval avant de l\'envoyer à l\'entraînement.');return}
  if(h.broken===false&&h.status!=='training'){toBreaking(h,v);save();closeSheet(true);renderMain();alertMsg(`Il part d'abord 6 jours au débourrage, puis rejoindra ${T(v).n}.`);return}
  const was=h.trainer;h.trainer=v;h.status='training';if(was&&was!==v){h.fit=Math.max(40,h.fit-15);const nt=T(v);if(!nt.d.includes('O'))h.school=Math.min(h.school,h.school>=4?4:0)}
  news(`${disp(h)} rejoint l'écurie de ${T(v).n}.`);save();closeSheet();renderMain()}
/* Objectifs : les grandes courses des 10 à 11 prochains mois que ce cheval peut courir (discipline, âge, sexe) */
function goalFeats(h,all){const lim=now().getTime()+330*DAY;const w=WORK[h.work||'poly'];
  return upcomingFeats(400).filter(({f,d})=>{if(+d>lim)return false;if(all)return true;
    const J_=isJumper(h);if(J_?f.disc==='P':f.disc!=='P')return false;
    const a=new Date(d).getUTCFullYear()-h.born;const m=String(f.age||'').match(/(\d)(\+?)/);if(m&&(m[2]?a<+m[1]:a!==+m[1]))return false;
    if(f.sex==='F'&&h.sex!=='F')return false;if(f.sex==='M'&&h.sex==='F')return false;return true})}
function setTarget(id,v){H(id).target=v||null;save();const q=()=>sheet.querySelector('.sh-in');const st=q().scrollTop;openHorse(id);q().scrollTop=st}
function targetAdvice(h){const x=goalFeats(h,true).find(({f})=>f.n===h.target);if(!x)return '';const w=Math.round((x.d-now())/(7*DAY));const t=T(h.trainer);const tn=t?t.n:'L\'entraîneur';
  const a=ageAt(h,x.d);const r={...x.f,date:x.d.getTime()};const why=eligible(Object.assign({},h,{inj:0}),Object.assign(r,{c:x.f.c}));
  if(why&&why!=='Déjà engagé cette semaine')return `Attention : ${why.toLowerCase()} pour cette course.`;
  const lvl=h.cur*curve(a,h.g.prec)/curve(ageAt(h),h.g.prec);const gap=lvl-(x.f.lvl-3);
  return `${tn} : « ${x.f.n} dans ${w} semaine${w>1?'s':''}. ${gap>2?'Il a le niveau pour jouer la gagne.':gap>-4?'Ce sera dur, mais il peut se placer.':'Honnêtement, la marche est très haute pour lui.'} ${w>=4?'Je voudrais une course de préparation avant.':w>=1?(h.fit<85?'Il faut l\'affûter cette semaine.':'Il est prêt, on ne touche plus à rien.'):''} »`}
function setPlan(id,v){H(id).plan=v;save();const q=()=>sheet.querySelector('.sh-in');const st=q().scrollTop;openHorse(id);q().scrollTop=st}
function doTrial(id){const h=H(id);h.trial=trialGallop(h);save();const q=()=>sheet.querySelector('.sh-in');const st=q().scrollTop;openHorse(id);q().scrollTop=st}
function setStatus(id,st){const h=H(id);h.status=st;S.entries=S.entries.filter(e=>e.hid!==id);save();closeSheet();renderMain()}
function geld(id){const h=H(id);h.sex='H';h.g.mental=Math.min(1,h.g.mental+.12);news(`${h.name} a été castré.`);save();openHorse(id)}
function nameHorse(id){const v=($('#hname').value||'').trim();if(v.length<2){alertMsg('Choisis un nom d\'au moins 2 lettres.');return}if(S.horses.some(x=>x.name.toLowerCase()===v.toLowerCase())){alertMsg('Ce nom est déjà pris dans ton écurie.');return}H(id).name=v;save();openHorse(id)}
function retire(id){const h=H(id);const a=ageAt(h);
  if(h.sex==='F'){if(a<3){alertMsg('Une pouliche peut devenir poulinière à partir de 3 ans.');return}h.status='broodmare';h.trainer=null;news(`${h.name} rejoint les poulinières du haras.`)}
  else if(h.sex==='M'&&h.bt>=3){h.status='stallion';h.trainer=null;h.fee=nice(Math.max(2000,mkt(h)/55));news(`${h.name} entre au haras comme étalon (${eur(h.fee)}).`)}
  else{const v=h.sex==='H'?2500:nice(mkt(h)*.4);addLog(`Reconversion de ${h.name}`,v,'ventes');removeHorse(h,'Reconverti');news(`${h.name} part pour une reconversion (${eur(v)}).`)}
  S.entries=S.entries.filter(e=>e.hid!==id);save();closeSheet();renderMain()}
function setFee(id){const h=H(id);h.fee=Math.max(500,Math.round(+$('#sfee').value||h.fee));save();openHorse(id)}
function consign(id){const h=H(id);h.forSale={key:$('#sk').value,reserve:Math.max(0,+$('#rsv').value||0)};S.entries=S.entries.filter(e=>e.hid!==id);news(`${disp(h)} est inscrit à la ${saleInfo(h.forSale.key).s.n}.`);save();openHorse(id)}
function unconsign(id){H(id).forSale=null;save();openHorse(id)}
function privateSale(id){const h=H(id);const day=Math.floor(Date.now()/864e5);
  if(!h.pOffer||h.pOffer.day!==day){const z=gauss();h.pOffer={day,p:nice(mkt(h)*clamp(Math.exp(-.12+.38*z),.35,2.2))};save()}
  const offer=h.pOffer.p;
  confirmBox(`Un acheteur propose <b>${eur(offer)}</b> pour ${esc(disp(h))}, à régler tout de suite.<br><span class="small muted">Une seule offre par jour : si tu refuses, un autre acheteur se manifestera demain, plus ou moins généreux.</span>`,'Accepter l\'offre',()=>{addLog(`Vente à l'amiable de ${disp(h)}`,offer,'ventes');news(`${disp(h)} vendu${fe(h)} à l'amiable ${eur(offer)}.`,'sale');removeHorse(h,'Vendu à l\'amiable '+eur(offer));save();closeSheet();renderMain()})}

/* ---------- Courses ---------- */
function horseRaces(h){const L=S.races.filter(r=>!r.ran&&!eligible(h,r)&&!S.entries.some(e=>e.rid===r.id&&e.hid===h.id)).sort((a,b)=>a.date-b.date||(a.tm||0)-(b.tm||0));const why=S.races.filter(r=>!r.ran&&eligible(h,r)).length;
  return `<div class="panel"><span class="lbl" style="color:var(--gold)">Courses possibles pour ${esc(disp(h))} · ${isJumper(h)?'obstacle':'plat'}</span><p class="small muted">Toutes les courses à venir où il remplit les conditions (âge, sexe, niveau, discipline) et où l'engagement est encore ouvert (48 h avant le départ).</p>
  ${L.length?L.map(r=>`<button class="race" onclick="openRace(${r.id})"><div class="nm">${pill(r)} ${esc(r.n)}${r.feat?' <span class="feat">★</span>':''}</div><div class="meta">${fd(r.date,{weekday:'short'})}${r.tm?' '+hm(r.tm):''} · ${esc(r.t)} · ${discLab[r.disc]} ${distTxt(r)} · ${condTxt(r)}</div><div class="pz">${keur(r.tot)}</div></button>`).join(''):`<p class="muted">Aucune course ouverte ne lui correspond pour l'instant.${why?' Les autres courses ne remplissent pas ses conditions, ou leurs engagements sont clos.':''} Le programme des jours suivants arrive au fur et à mesure.</p>`}</div>`}
function viewRaces(){
  const f=U.rfilter,cf=U.rcty||'all';
  const TR=S.horses.filter(h=>h.status==='training');if(U.rhid!=null&&!TR.some(h=>h.id===U.rhid))U.rhid=null;
  const hsel=TR.length?`<div class="opts filter scrollx"><button class="opt" aria-pressed="${U.rhid==null}" onclick="U.rhid=null;renderMain()">Toutes les courses</button>${TR.map(h=>`<button class="opt" aria-pressed="${U.rhid===h.id}" onclick="U.rhid=${h.id};renderMain()">${esc(disp(h))}</button>`).join('')}</div>`:'';
  if(U.rhid!=null)return `${tag(RT_ON()?'Vraies courses':'Programme')}<h2>Courses</h2>${hsel}${horseRaces(H(U.rhid))}`;
  const okF=r=>(f==='all'||(f==='P'&&r.disc==='P')||(f==='O'&&r.disc!=='P')||(f==='G'&&(r.c[0]==='G'||r.c==='L'))||(f==='me'&&S.horses.some(h=>!eligible(h,r))))&&(cf==='all'||(r.cty||'FR')===cf);
  const dayKeys=[...new Set(S.races.map(r=>r.date))].sort((a,b)=>a-b);
  if(!dayKeys.includes(U.rday)){const td=realToday();U.rday=RT_ON()&&dayKeys.includes(td)?td:dayKeys[0]}
  const list=S.races.filter(r=>r.date===U.rday&&okF(r));
  const meets=[];const mk={};list.forEach(r=>{const k=(r.cty||'FR')+'|'+r.t;if(!mk[k]){mk[k]={k,t:r.t,c:r.cty||'FR',reu:r.reu,prem:r.prem,R:[]};meets.push(mk[k])}mk[k].R.push(r)});
  const dl=d=>{const x=new Date(d);return `<b>${x.toLocaleDateString('fr-FR',{weekday:'short',timeZone:'UTC'}).replace('.','')}</b><small>${x.getUTCDate()}</small>`};
  const cnt=d=>S.races.filter(r=>r.date===d&&okF(r)).length;
  U.mopen=U.mopen||{};
  const mine=new Set(S.entries.map(e=>e.rid));
  const disc=M=>{const p=M.R.some(r=>r.disc==='P'),o=M.R.some(r=>r.disc!=='P');return p&&o?'Plat et obstacle':p?(M.R[0].surf==='PSF'?'Plat · sable fibré':'Plat'):'Obstacle'};
  return `${tag(RT_ON()?'Vraies courses du jour':'Programme')}<h2>Courses de la semaine</h2>
  <a class="equidia" href="https://www.equidia.fr" target="_blank" rel="noopener"><span class="live">● DIRECT</span><b>Equidia</b><small>Regarder les vraies courses du jour (site officiel, nouvel onglet)</small></a>
  ${S.entries.length?`<div class="panel"><span class="lbl" style="color:var(--gold)">Tes engagements</span>${S.entries.map((e,i)=>{const r=S.races[e.rid],h=H(e.hid);return `<div class="hl"><div><b>${esc(h.name)}</b> · ${esc(J(e.jk)?J(e.jk).n:'')}<br><span class="muted">${esc(r.n)} · ${r.t} · ${fd(r.date,{weekday:'short'})}${r.tm?' '+hm(r.tm):''}${e.tac&&e.tac!=='auto'?' · '+TACTICS[e.tac].toLowerCase():''}${e.blink?' · œillères':''}${e.stall&&!isJ(r)&&r.d<=1600?' · corde '+e.stall:''}</span></div><button class="x" aria-label="Retirer l'engagement" onclick="unenter(${i})">✕</button></div>`}).join('')}</div>`:''}
  ${hsel}<div class="days" role="tablist">${dayKeys.map(d=>`<button role="tab" aria-selected="${d===U.rday}" onclick="U.rday=${d};renderMain()">${dl(d)}<i>${cnt(d)}</i></button>`).join('')}</div>
  <div class="opts filter">${[['all','Tous pays'],['FR','France'],['GB','Royaume-Uni'],['IE','Irlande'],['DE','Allemagne'],['US','États-Unis']].map(([k,n])=>`<button class="opt" aria-pressed="${cf===k}" onclick="U.rcty='${k}';renderMain()">${n}</button>`).join('')}</div>
  <div class="opts filter">${[['all','Toutes'],['me','Pour mes chevaux'],['P','Plat'],['O','Obstacle'],['G','Groupes & Listed']].map(([k,n])=>`<button class="opt" aria-pressed="${f===k}" onclick="U.rfilter='${k}';renderMain()">${n}</button>`).join('')}</div>
  ${RT_ON()?`<p class="small muted">Vraies courses du jour : programme officiel, partants, jockeys et entraîneurs. Engagements jusqu'à 48 h avant le départ ; les vrais partants sont publiés la veille. Tes chevaux s'ajoutent aux vrais partants ; après la course, les vrais chevaux finissent dans leur ordre réel.</p>`:''}
  <span class="lbl">${fdl(U.rday)} · ${meets.length} réunion${meets.length>1?'s':''} · ${list.length} course${list.length>1?'s':''}</span>
  ${meets.length?meets.map(M=>{const hot=M.R.some(r=>r.feat||mine.has(r.id));const open=U.mopen[U.rday+M.k]!=null?U.mopen[U.rday+M.k]:(hot||f!=='all');const tms=M.R.map(r=>r.tm||0);const top=Math.max(...M.R.map(r=>r.tot));
    return `<details class="meet" ${open?'open':''} ontoggle="U.mopen[${U.rday}+'${M.k.replace(/'/g,"\\'")}']=this.open"><summary>${flag(M.c)}<span class="mt"><b>${esc(M.t)}</b>${M.c==='FR'&&M.reu?` <small class="reu">R${M.reu}</small>`:''}${hot?' <span class="feat">★</span>':''}<small>${disc(M)} · ${M.R.length} course${M.R.length>1?'s':''}${tms[0]?' · '+hm(Math.min(...tms))+'–'+hm(Math.max(...tms)):''}</small></span><span class="pz">${keur(top)}</span></summary>
    <div class="panel tight">${M.R.map(r=>`<button class="race${mine.has(r.id)?' mine':''}" onclick="openRace(${r.id})"><div class="nm"><span class="cn">${M.c==='FR'?'C':''}${r.rn||''}</span>${pill(r)} ${esc(r.n)}${r.feat?' <span class="feat">★</span>':''}</div><div class="meta">${r.tm?hm(r.tm)+' · ':''}${discLab[r.disc]} ${distTxt(r)}${r.dirt?' · '+r.going:r.surf==='PSF'?' · PSF':' · '+r.going} · ${condTxt(r)}</div><div class="pz">${keur(r.tot)}</div></button>`).join('')}</div></details>`}).join(''):'<p class="muted">Aucune course ne correspond ce jour-là.</p>'}
  <p class="small muted">Horaires en heure française. À l'étranger, l'engagement comprend le transport du cheval : ${eur(TRAVEL.GB)} pour le Royaume-Uni, ${eur(TRAVEL.IE)} pour l'Irlande, ${eur(TRAVEL.DE)} pour l'Allemagne, ${eur(TRAVEL.US)} pour les États-Unis (avion et quarantaine). Aux États-Unis, la plupart des courses se courent sur la terre (dirt).</p>
  <details class="panel"><summary class="lbl">Grandes courses à venir</summary>${upcomingFeats(20).map(({f,d})=>`<p class="rowp"><span>${flag(f.cty)} ${fd(d,{day:'numeric',month:'short',year:'numeric'})} · <b>${esc(f.n)}</b><small class="muted"> · ${f.t} · ${discLab[f.disc]} ${f.d} m · ${condTxt(f)}</small></span><b>${keur(f.tot)}</b></p>`).join('')}</details>
  ${nextWeekBtn()}`;
}
function realRunners(r){const R=r.run||[];if(!R.length)return `<div class="panel"><span class="lbl">Partants</span><p class="small muted">Les partants ne sont pas encore publiés : ils arrivent la veille de la course.</p></div>`;
  const nr=r.arr&&r.arr.length?r.arr:null;
  return `<div class="panel"><span class="lbl">Partants officiels · ${R.length}</span>${R.map(x=>`<p class="rowp" onclick="openAmiable('${esc(String(x[1]).replace(/'/g,"\\'"))}')" style="cursor:pointer"><span>${x[0]}. <b>${esc(titleName(x[1]))}</b><small class="muted"> · ${esc(titleName(x[2]))} · entr. ${esc(titleName(String(x[3]).replace(/\s*\(S\)/,'')))}</small></span><b>${x[4]?esc(String(x[4]).replace(/\.5\b/,',5'))+' kg':''}</b></p>`).join('')}
  ${nr?`<p class="small"><b>Arrivée officielle :</b> ${nr.slice(0,5).map(a=>typeof a==='number'?a:esc(titleName(a))).join(' - ')}</p>`:`<p class="small muted">Programme officiel (source : ${esc(r.src||'Equidia')}). Pas de cotes : le jeu n'invente rien. Touche un partant pour faire une offre à son propriétaire.</p>`}</div>`}
function condTxt(r){if(r.real&&r.type)return esc(titleName(r.type).replace(/^Groupe I+\b/i,m=>m.toUpperCase().replace('GROUPE','Groupe')))+(r.cond?' · '+esc(r.cond):'');const a={'2':'2 ans','3':'3 ans','4':'4 ans','2+':'2 ans et +','3+':'3 ans et +','4+':'4 ans et +','5+':'5 ans et +'}[r.age];
  return a+(r.sex==='M'?' · mâles':r.sex==='F'?' · femelles':'')+(r.band?` · valeur ${kg(r.band[0])} à ${kg(r.band[1])}`:'')+(r.c==='MA'?(isJ(r)?' · non gagnants en obstacle':' · non gagnants'):'')+(r.claim?` · à réclamer ${keur(r.claim)}`:'')}
function openRace(rid){setTimeout(()=>progUpd(rid),0);
  const r=S.races[rid];
  const elig=S.horses.filter(h=>h.status==='training').map(h=>({h,why:eligible(h,r)}));
  const ok=elig.filter(x=>!x.why);const pj=ok.length?prefJk(ok[0].h,r):null;
  const jks=jkChoice(r);
  openSheet(`${tag(`${fdl(r.date)}`)}<h2>${esc(r.n)}</h2>
  <p>${flag(r.cty)} ${pill(r)} <b>${r.t}</b>${r.tm?' · '+(r.cty==='FR'&&r.reu?'R'+r.reu+'C'+r.rn+' · ':'')+hm(r.tm):''} · ${discLab[r.disc]} · ${distTxt(r)} · ${r.dirt?'Piste en terre (dirt), '+r.going.replace('Dirt ',''):r.surf==='PSF'?'Piste en sable fibré':'Terrain '+r.going.toLowerCase()}</p>
  <div class="panel"><dl class="kv"><dt>Conditions</dt><dd>${condTxt(r)}</dd><dt>Allocations</dt><dd>${eur(r.tot)}${gbp(r)}</dd><dt>Au gagnant</dt><dd>${eur(r.tot*SHARE[0])}</dd><dt>${(r.cty||'FR')!=='FR'?'Engagement et transport':'Engagement'}</dt><dd>${eur(r.fee)}</dd>${r.hold?`<dt>Tenant du titre</dt><dd>${esc(r.hold)}</dd>`:''}<dt>Niveau attendu</dt><dd>valeur ≈ ${kg(r.lvl)}</dd></dl></div>
  ${r.real?realRunners(r):''}${r.real?'':(()=>{const o=winOdds(r).sort((a,b)=>b.p-a.p);const F=ensureField(r);return `<div class="panel"><span class="lbl">Partants annoncés · ${F.length} adversaires</span>${o.slice(0,8).map((x,k)=>{const f=F.find(y=>y.name===x.k);return `<p class="rowp"><span>${k+1}. <b>${esc(f.name)}</b>${f.real?' <span class="pill l">réel</span>':''}<small class="muted"> · ${esc(f.jk)}${f.real&&f.real.note?' · '+esc(f.real.note):''}</small></span><b>${cote(x.p)}</b></p>`}).join('')}${o.length>8?`<p class="small muted">et ${o.length-8} autres partants plus loin dans les cotes.</p>`:''}<p class="small muted">Cotes calculées sur 500 courses simulées, sans tes chevaux.</p></div>`})()}
  ${ok.length?`<div class="panel"><label class="f"><span>Cheval</span><select id="eh" onchange="jkFor(${r.id});progUpd(${r.id})">${ok.map(x=>{return `<option value="${x.h.id}">${esc(x.h.name)}</option>`}).join('')}</select></label>
  <label class="f"><span>Jockey</span><select id="ej" onchange="progUpd(${r.id})">${jks.map(j=>{const free=jkFree(j,r);return `<option value="${j.id}" ${free?'':'disabled'} ${pj===j.id?'selected':''}>${j.n}${isRetained(j.id)?' (1er jockey)':''} · ${jkTag(j)} · ${free?eur(j.fee)+' la monte':'déjà en selle'}</option>`}).join('')}</select></label>
  <label class="f"><span>Consigne au jockey</span><select id="et" onchange="progUpd(${r.id})">${Object.entries(TACTICS).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
  <label class="chk"><input type="checkbox" id="eb" onchange="progUpd(${r.id})"> Mettre des œillères</label>
  <div class="infos" id="einfo"></div>
  <p class="prog" id="prog"></p>
  ${r.claims?`<label class="f"><span>Mis à réclamer pour</span><select id="ec">${r.claims.map((v,i)=>`<option value="${v}" ${i===r.claims.length-1?'selected':''}>${eur(v)}</option>`).join('')}</select></label><p class="warnbox">Course à réclamer : après la course, quel que soit son résultat, un autre propriétaire peut racheter ton cheval au prix que tu choisis. Plus le prix est bas, plus le risque est grand. N'y engage pas un cheval qui vaut nettement plus.${r.claimOk?'':' Les prix proposés sont estimés : les conditions exactes de cette course ne sont pas encore dans nos données.'}</p>`:r.claim?`<p class="warnbox">Course à réclamer : ton cheval peut être racheté ${eur(r.claim)} par un autre propriétaire après la course, quel que soit son résultat. N'y engage pas un cheval qui vaut plus.</p>`:''}
  <button class="btn big" onclick="enter(${r.id})">Engager (${eur(r.fee)} + monte)</button></div>`:`<div class="panel"><p class="muted">Aucun de tes chevaux ne peut courir ici.</p>${elig.slice(0,6).map(x=>`<p class="muted"><b>${esc(x.h.name||disp(x.h))}</b> : ${x.why}</p>`).join('')}</div>`}
  ${r.claim&&r.real?claimRealPanel(r):''}${r.claim&&!r.real?`<div class="panel"><span class="lbl" style="color:var(--gold)">Réclamer un partant · ${eur(r.claim)}</span><p class="small muted">Dans une course à réclamer, tu peux acheter un partant au prix fixé. Il est à toi après la course, quel que soit son résultat.</p>${ensureField(r).slice(0,10).map(f=>{const done=(S.claims||[]).some(c=>c.rid===r.id&&c.name===f.name);return `<button class="todo" onclick="claim(${r.id},'${esc(f.name).replace(/'/g,"\\'")}')" ${done||S.cash<r.claim?'disabled':''}><span><b>${esc(f.name)}</b><small class="muted"> · ${f.age||''} ans · valeur ${kg(f.OR)} · ${esc(f.jk)}</small></span><span>${done?'Réclamé':'Réclamer'}</span></button>`}).join('')}</div>`:''}
  <p class="muted small">La répartition des gains est simplifiée : 85 % pour le propriétaire, le reste à l'entraîneur et au jockey. Les allocations des grandes courses sont indicatives.</p>`);
}
function probables(r){const ry=yearOf(new Date(r.date));if(!(r.c[0]==='G'||r.feat))return [];return CRACKS.filter(c=>{const a=ry-c.born;
  if(isJ(r)?c.d!==r.disc:c.d!=='P')return false;if(r.sex&&r.sex!==(c.sex==='F'?'F':'M'))return false;if(r.age==='2')return false;
  if(r.age==='3'&&a!==3)return false;if(r.age==='4'&&a!==4)return false;if(r.age==='3+'&&a<3)return false;if(r.age==='4+'&&a<4)return false;if(r.age==='5+'&&a<5)return false;
  if(!isJ(r)&&a>6)return false;return Math.abs(Math.log2(r.d/c.dist))<(isJ(r)?.7:.45)&&c.v>=r.lvl-8}).sort((a,b)=>b.v-a.v).slice(0,4)}
function curEntry(rid){const r=S.races[rid];const h=H(+$('#eh').value);r.stalls=r.stalls||{};if(!r.stalls[h.id])r.stalls[h.id]=1+rint(ensureField(r).length+1);return {tac:$('#et').value,blink:$('#eb').checked,stall:r.stalls[h.id]}}
function progUpd(rid){const r=S.races[rid];const e=$('#prog'),hs=$('#eh'),js=$('#ej');if(!e||!hs)return;const h=H(+hs.value);const en=curEntry(rid);
  const p=prognosis(h,r,js.value,en);e.textContent='Pronostic : '+p[0]+' (chance de victoire ≈ '+Math.round(p[2]*100)+' %)';e.className='prog '+p[1];
  const pace=paceForecast(r,en,h);const g=ensureTraits(h);
  $('#einfo').innerHTML=`<span class="chip">${PACELAB[pace]}</span><span class="chip">Poids ${kgOf(r,h)}</span>${!isJ(r)&&r.d<=1600?`<span class="chip">Corde ${en.stall}${drawAdj(r,en.stall,ensureField(r).length+1)<-.4?' (à l\'extérieur)':drawAdj(r,en.stall,ensureField(r).length+1)>.4?' (bien placé)':''}</span>`:''}${h.known.style?`<span class="chip">${styleLab(g.style)}</span>`:''}${recentRuns(h)>=3?'<span class="chip warn">Il a beaucoup couru</span>':''}${weeksOff(h)>=8&&h.runs?'<span class="chip">Rentrée après coupure</span>':''}`}
function enter(rid){const r=S.races[rid];const hid=+$('#eh').value,jk=$('#ej').value;
  if(S.entries.some(e=>e.rid===rid&&e.jk===jk)){alertMsg('Ce jockey monte déjà un de tes chevaux dans cette course.');return}
  const jj=J(jk);const en=curEntry(rid);const ec=$('#ec');S.entries.push({rid,hid,jk,tac:en.tac,blink:en.blink,stall:en.stall,...(ec?{claim:+ec.value}:{})});addLog(`Engagement · ${H(hid).name} · ${r.n}`,-r.fee,'courses');addLog(`Monte de ${jj.n} · ${H(hid).name}`,-jj.fee,'courses');
  save();closeSheet();renderMain()}
function fixClaims(){(S.races||[]).forEach(r=>{if(r.real&&r.c==='RE'&&(!r.claims||!r.claimOk)){const p=parseClaims(r.cond,r.tot);if(!r.claims||p.ok){r.claims=p.opts;r.claimOk=p.ok;r.claim=p.opts[0]}}})}
function claimPrice(r,name){if(!r.real)return r.claim;const f=ensureField(r).find(x=>x.name===name);return f&&f.claimP||0}
function claimRealPanel(r){const F=ensureField(r).filter(f=>!f.hid);const any=F.some(f=>f.claimP);
  return `<div class="panel"><span class="lbl" style="color:var(--gold)">Réclamer un vrai partant</span><p class="small muted">Chaque partant est mis à réclamer à son propre prix. Tu peux l'acheter à ce prix : il est à toi après la course, quel que soit son résultat.</p>${any?F.filter(f=>f.claimP).map(f=>{const done=(S.claims||[]).some(c=>c.rid===r.id&&c.name===f.name);return `<button class="todo" onclick="claim(${r.id},'${esc(f.name).replace(/'/g,"\\'")}')" ${done||!canPay(f.claimP)||raceClosed(r)?'disabled':''}><span><b>${esc(f.name)}</b><small class="muted"> · ${esc(f.trn||'')}</small></span><span>${done?'Réclamé':eur(f.claimP)}</span></button>`}).join(''):'<p class="small muted">Le prix de réclamation de chaque partant n\'est pas encore publié dans nos données pour cette course : il apparaîtra à la prochaine mise à jour du programme.</p>'}</div>`}
const raceClosed=r=>!!(r.real&&!r.ran&&Date.now()>r.date+(r.tm-parisOff(r.date)-10)*60000);
const entryClosed=r=>!!(r.real&&!r.ran&&Date.now()>r.date+(r.tm-parisOff(r.date))*60000-ENTRY_H*3600e3);
function claim(rid,name){const r=S.races[rid];const p=claimPrice(r,name);if(!p)return;if(raceClosed(r))return alertMsg('Trop tard : les réclamations sont closes.');if(!canPay(p))return alertMsg(payMsg(p));confirmBox(`Réclamer <b>${esc(name)}</b> pour ${eur(p)} ? La réclamation est définitive.`,'Réclamer',()=>{S.claims=S.claims||[];S.claims.push({rid,name,price:p});save();openRace(rid)})}
function unenter(i){const e=S.entries[i];S.entries.splice(i,1);news(`Engagement de ${H(e.hid).name} retiré (frais non remboursés).`);save();renderMain()}

let A=null,timer=null;
/* ---------- Ventes ---------- */
const KINDLAB={F:'Foal',J:'Jument',P:'Pouliche',T:'À l\'entraînement',TE:'À l\'entraînement',O:'Obstacle',Y:'Yearling',YE:'Yearling',YO:'Yearling obstacle',ST:'Store',B:'2 ans'};
const KINDPL={F:'Foals',J:'Juments',P:'Pouliches',T:'Plat entraînement',TE:'Entraînement',O:'Obstacle entraînement',Y:'Yearlings plat',YE:'Yearlings',YO:'Yearlings obstacle',ST:'Stores',B:'2 ans'};
const isReal=key=>REAL_KEYS.includes(key);
const lot3=no=>String(no).padStart(3,'0');
function lotTitle(l){const h=l.h;if(h.name)return h.name;const w=h.sex==='F'?(['F','Y','YO'].includes(l.kind)?'Pouliche':'Femelle'):h.sex==='H'?'Hongre':(['F','Y','YO'].includes(l.kind)?'Poulain':'Mâle');return `${w} ${h.dam?'issue de '+h.dam:''}`.trim()}
function lotSub(l){const h=l.h;const a=ageAt(h,saleInfo(l.key).d);
  if(l.kind==='J'){const A=h.ageEst?'Jument (âge : voir la fiche Arqana)':`Jument de ${a} ans`;return h.preg?`${A}, pleine de ${h.preg.sire}`:h.pregUnknown?`${A} · gestation : voir la fiche Arqana`:`${A}, vide`}
  if(l.kind==='F')return `Foal ${h.born}, ${h.sex==='F'?'femelle':'mâle'}${h.yname?' · nom déposé : '+h.yname:''}`;
  if(l.kind==='Y'||l.kind==='YE'||l.kind==='YO')return `Yearling${l.kind==='YO'?' d\'obstacle':''} ${h.sex==='F'?'femelle':'mâle'}${h.yname?' · nom déposé : '+h.yname:''}`;
  if(l.kind==='ST')return `Store ${a} ans (obstacle, inédit) · ${h.sex==='F'?'femelle':h.sex==='H'?'hongre':'mâle'}`;
  return `${a} ans · ${h.sex==='F'?'femelle':h.sex==='H'?'hongre':'mâle'}${h.OR?' · valeur '+kg(h.OR):''}${h.ORj?' · obst. '+kg(h.ORj):''}`}
const wishKey=(key,no)=>key+'#'+no;
const inWish=(key,no)=>(S.wish||[]).includes(wishKey(key,no));
function toggleWish(key,no){S.wish=S.wish||[];const k=wishKey(key,no);S.wish=inWish(key,no)?S.wish.filter(x=>x!==k):[...S.wish,k];save();openLot(key,no)}
function wishText(key){
  const si=saleInfo(key);const L=(S.wish||[]).filter(k=>k.startsWith(key+'#')).map(k=>S.lots[key]&&S.lots[key].find(l=>l.no===+k.split('#')[1])).filter(l=>l&&l.status!=='mine');
  if(!L.length)return '';
  return `J'achète à la ${si.s.n} ${si.s.h} ${si.y} :\n`+L.map(l=>`- lot ${lot3(l.no)}${l.h.name?' '+l.h.name:''} (${l.h.sire} × ${l.h.dam})`).join('\n');
}
function copyWish(key){
  const t=wishText(key);const done=()=>alertMsg('Demande copiée : colle-la dans la conversation.');
  try{navigator.clipboard.writeText(t).then(done,()=>showWishText(key))}catch(e){showWishText(key)}
}
function showWishText(key){openSheet(`<h2>Ta demande</h2><p class="muted">Sélectionne le texte et colle-le dans la conversation avec Claude.</p><textarea id="wtxt" rows="8" readonly>${esc(wishText(key))}</textarea>`);const t=$('#wtxt');t.focus();t.select()}
function viewSales(){
  if(U.sale)return viewCatalogue(U.sale);
  const list=salesAround();
  const hf=U.house||'all';
  const sm=U.salemode||'auction';
  const modes=`<div class="opts filter">${[['auction','Ventes aux enchères'],['amiable',"À l'amiable"]].map(([k,n])=>`<button class="opt" aria-pressed="${sm===k}" onclick="U.salemode='${k}';renderMain()">${n}</button>`).join('')}</div>`;
  if(sm==='amiable')return `${tag('Ventes')}<h2>Achat à l'amiable</h2>${modes}${viewAmiable()}`;
  return `${tag('Ventes')}<h2>Calendrier des ventes</h2>${modes}
  <div class="opts filter scrollx">${[['all','Toutes'],...Object.keys(HOUSES).map(k=>[k,k])].map(([k,n])=>`<button class="opt" aria-pressed="${hf===k}" onclick="U.house='${k}';renderMain()">${n}</button>`).join('')}</div>
  ${Object.keys(HOUSES).filter(k=>hf===k).map(k=>`<a class="arqlink" href="${HOUSES[k].url}" target="_blank" rel="noopener"><b>${k.toUpperCase()}</b><span>${HOUSES[k].lab} · catalogues et résultats sur le site officiel</span><i>›</i></a>`).join('')}
  <div class="panel"><span class="lbl" style="color:var(--gold)">Comment acheter</span>
  <p>Tu achètes un lot pour de vrai ? Ouvre la vente et utilise <b>« Déclarer un achat »</b> (jusqu'à 24 h après la fin de la vacation). Tu paies le prix d'adjudication <b>+ 1 000 €</b>.</p>
  <p class="muted">Catalogue réel dans le jeu : Vente d'Élevage Arqana. Pour les autres ventes, le jeu n'invente aucun lot : le vrai catalogue est sur le site officiel, et tu déclares ton achat avec ses informations.</p>
  <p class="small muted">Achats notés par Claude dans cette version du jeu : ${REAL.docs.length}.</p></div>
  ${list.filter(x=>hf==='all'||x.s.h===hf).map(x=>{const live=thisWeekSale(x.key);const n=Math.round((x.d-now())/(7*DAY));const w=(S.wish||[]).filter(k=>k.startsWith(x.key+'#')).length;return `<button class="card salecard ${live?'live':''}" onclick="U.sale='${x.key}';go(renderMain)"><div><span class="lbl">${live?'En cours cette semaine':n<=0?'Cette semaine':'Dans '+n+' semaine'+(n>1?'s':'')}</span><b>${x.s.n} ${x.y}</b><span class="muted"><span class="house h-${x.s.h.toLowerCase()}">${x.s.h}</span> ${fdl(x.d)} · ${x.s.t}${isReal(x.key)?' · catalogue réel':' · vrai catalogue sur le site officiel'}${w?` · ${w} dans ta liste`:''}</span></div><span class="go">›</span></button>`}).join('')}

  ${S.horses.filter(h=>h.forSale).length?`<div class="panel"><span class="lbl">Tes chevaux inscrits</span>${S.horses.filter(h=>h.forSale).map(h=>`<p>${esc(disp(h))} · ${saleInfo(h.forSale.key).s.n}</p>`).join('')}</div>`:''}`;
}
function openAd(i){const ad=S.ads[i];if(!ad)return;const h=ad.h;
  openSheet(`<div class="portrait">${horsePhoto(Object.assign(horseLook(h),{}),{w:340,seed:i+S.week})}<div class="pt-name"><span class="tag"><span>Annonce</span></span><div><h2>${esc(h.name)}</h2><p>${ageAt(h)} ans · ${h.sex==='F'?'femelle':h.sex==='H'?'hongre':'mâle'} · par ${esc(h.sire)} et ${esc(h.dam)}</p></div></div></div>
  <div class="panel"><dl class="kv"><dt>Vendeur</dt><dd>${esc(ad.seller)}</dd><dt>Motif</dt><dd>${esc(ad.why)}</dd><dt>Courses</dt><dd>${h.runs} c. · ${h.wins} v.</dd><dt>Valeur</dt><dd>${h.OR?'Plat '+kg(h.OR):''}${h.ORj?' Obstacle '+kg(h.ORj):''}${!h.OR&&!h.ORj?'Pas encore de valeur':''}</dd><dt>Prix demandé</dt><dd><b>${eur(ad.price)}</b></dd></dl></div>
  ${h.insp?`<div class="panel"><span class="lbl">Visite vétérinaire</span><dl class="kv"><dt>Potentiel</dt><dd>${levelLabel(h.g.pot)}</dd><dt>Distance</dt><dd>${distLabel(h.g.dist)}</dd><dt>Santé</dt><dd>${h.g.sound>.75?'Radios propres':h.g.sound>.55?'Quelques remarques':'Radios à surveiller'}</dd></dl></div>`:`<button class="btn ghost" onclick="S.ads[${i}].h.insp=true;addLog('Visite vétérinaire · annonce',-750,'achats');save();openAd(${i})">Visite vétérinaire (750 €)</button>`}
  <div class="row"><button class="btn ghost" onclick="haggle(${i})" ${ad.tried?'disabled':''}>Négocier −10 %</button><button class="btn" onclick="buyAd(${i},${ad.price})" ${S.cash<ad.price?'disabled':''}>Acheter · ${eur(ad.price)}</button></div>`)}
function haggle(i){const ad=S.ads[i];ad.tried=true;if(Math.random()<.45){ad.price=nice(ad.price*.9);alertMsg('Le vendeur accepte ta proposition.')}else alertMsg('Le vendeur refuse de baisser son prix.');save();openAd(i)}
function buyAd(i,price){const ad=S.ads[i];const h=ad.h;h.id=S.nid++;h.price=price;h.status='repos';h.origin=`Achat à l'amiable · ${ad.seller}`;S.horses.push(h);S.ads.splice(i,1);addLog(`Achat à l'amiable · ${h.name}`,-price,'achats');news(`Achat à l'amiable : ${h.name} pour ${eur(price)}.`,'sale');save();afterBuy(h)}
const ARQ_URL={'autumn-2026':'https://www.arqana.com/catalogue/vente_d-automne_deauville_16_novembre_2026/416','elevage-2026':'https://www.arqana.com/catalogue/vente_d-elevage__deauville_ 5_décembre_2026/418'};
function viewCatalogue(key){
  if(!isReal(key))return viewManualSale(key);
  const si=saleInfo(key);const lots=ensureLots(key);const live=thisWeekSale(key);const real=isReal(key);const open=real||si.d<addDays(now(),28);
  const kinds=[...new Set(lots.map(l=>l.kind))];
  const F=U.lfilter;
  const D=U.lday||'all';let L=lots.filter(l=>(D==='all'||l.day===D)&&(F==='all'||(F==='wish'?inWish(key,l.no):l.kind===F))&&(!U.lsearch||(lot3(l.no)+' '+lotTitle(l)+' '+l.h.sire+' '+l.h.dam+' '+(l.h.preg?l.h.preg.sire:'')+' '+l.cons).toLowerCase().includes(U.lsearch.toLowerCase())));L=L.slice().sort((a,b)=>a.no-b.no);
  const wt=real?wishText(key):'';
  return `<button class="link back" onclick="U.sale=null;go(renderMain)">‹ Toutes les ventes</button>
  ${tag((live?'Vente en cours':'Catalogue')+' · '+si.s.h)}<h2>${si.s.n} ${si.y}</h2>${!real?`<a class="arqlink sm" href="${HOUSES[si.s.h].url}" target="_blank" rel="noopener"><b>${si.s.h.toUpperCase()}</b><span>Le vrai catalogue de cette vente sur le site officiel</span><i>›</i></a>`:''}${si.s.h==='Tattersalls'?'<p class="small muted">Prix affichés en euros. Tattersalls vend en guinées (1 guinée = 1,05 £).</p>':''}
  ${real?`<a class="arqlink sm" href="${ARQ_URL[key]||'https://www.arqana.com/catalogues_resultats.html'}" target="_blank" rel="noopener"><b>ARQANA</b><span>Ce catalogue sur arqana.com : pedigrees complets, vidéos et prix d'adjudication</span><i>›</i></a>`:''}<p class="muted">${fdl(si.d)} · ${si.s.t} · ${lots.length} lots${real?` · lots, pedigrees et vendeurs réels${key==='elevage-2026'?' (catalogue officiel complet, lots absents retirés)':' (catalogue complet, hors absents et wild cards)'}. Les estimations sont celles du jeu.`:' · catalogue simulé'}</p>
  ${real?`<div class="panel decl"><span class="lbl" style="color:var(--gold)">Déclarer un achat</span>
    <p class="small">Tu viens d'acheter un lot à Deauville ? Entre son numéro et le prix d'adjudication : il arrive tout de suite dans ton écurie (prix + 1 000 €).</p>
    <div class="declrow"><input id="dn" inputmode="numeric" placeholder="N° de lot" aria-label="Numéro de lot" style="max-width:110px"><input id="dq" inputmode="numeric" placeholder="Prix d'adjudication (€)" aria-label="Prix d'adjudication en euros"></div>
    <button class="btn" onclick="declareBuy('${key}',$('#dn').value,$('#dq').value)">Ajouter à mon écurie</button></div>`:''}
  ${real?`<div class="panel"><span class="lbl" style="color:var(--gold)">Ta liste · ${(S.wish||[]).filter(k=>k.startsWith(key+'#')).length} lot(s)</span>
    <p class="small">Garde ici les lots qui t'intéressent pour les retrouver vite le jour de la vente.</p>
</div>`:
   !live?`<div class="panel"><p>${open?'Le catalogue est en ligne. Tu pourras acheter la semaine de la vente.':'Le catalogue sera consultable 4 semaines avant la vente.'}</p></div>`:''}
  ${open?`<div class="opts filter"><button class="opt" aria-pressed="${F==='all'}" onclick="U.lfilter='all';renderMain()">Tous</button>${real?`<button class="opt" aria-pressed="${F==='wish'}" onclick="U.lfilter='wish';renderMain()">Ma liste</button>`:''}${kinds.map(k=>`<button class="opt" aria-pressed="${F===k}" onclick="U.lfilter='${k}';renderMain()">${KINDPL[k]||KINDLAB[k]+'s'}</button>`).join('')}</div>
  ${lots.some(l=>l.day)?`<div class="opts filter days"><button class="opt" aria-pressed="${D==='all'}" onclick="U.lday='all';renderMain()">Tous les jours</button>${[['Lun','Lun. 16 · entraînement'],['Mar','Mar. 17 · yearlings & stores'],['Mer','Mer. 18 · yearlings obstacle'],['Jeu','Jeu. 19 · élevage obstacle']].map(([k,n])=>`<button class="opt" aria-pressed="${D===k}" onclick="U.lday='${k}';renderMain()">${n}</button>`).join('')}</div>`:''}
  <input type="text" id="lsearch" placeholder="Numéro, père, mère, vendeur…" value="${esc(U.lsearch)}" oninput="U.lsearch=this.value;clearTimeout(window._ls);window._ls=setTimeout(()=>{renderMain();const e=$('#lsearch');e.focus();e.setSelectionRange(e.value.length,e.value.length)},350)">
  <div class="grid">${L.slice(0,150).map(l=>`<button class="card lot ${l.status&&l.status!=='mine'?'done':''} ${inWish(key,l.no)?'wish':''}" onclick="openLot('${key}',${l.no})"><div class="lot-no">${lot3(l.no)}</div><div class="lot-b"><b>${esc(lotTitle(l))}</b><span class="muted">${esc(l.h.sire)} × ${esc(l.h.dam)}</span><span class="small">${esc(lotSub(l))}</span></div><div class="lot-p">${l.status==='mine'?`<span class="pill g">À toi</span><b>${keur(l.price)}</b>`:l.status==='sold'?`<span class="small muted">Adjugé</span><b>${keur(l.price)}</b>`:l.status==='rav'?'<span class="small muted">Ravalé</span>':`${inWish(key,l.no)?'<span class="pill l">Ma liste</span>':'<span class="small muted">Estim.</span>'}<b>${keur(nice(l.est*.75))}–${keur(nice(l.est*1.3))}</b>`}</div></button>`).join('')}</div>
  ${L.length>150?`<p class="muted">${L.length-150} lots de plus : affine la recherche.</p>`:''}${!L.length?'<p class="muted">Aucun lot ne correspond.</p>':''}`:''}`;
}
function openLot(key,no){
  const l=S.lots[key].find(x=>x.no===no),h=l.h,live=thisWeekSale(key),real=isReal(key);
  let act='';
  if(l.status==='mine')act=cancelBtn(l)+`<p class="pos">Ce lot est à toi${l.real?` : adjugé ${eur(l.real.prixReel)}${l.real.acheteurReel?' à '+esc(l.real.acheteurReel):''}, payé ${eur(l.price)}`:` pour ${eur(l.price)}`}.</p>${l.real?`<details class="small"><summary>Corriger le prix d'adjudication</summary><div class="declrow"><input id="fp" inputmode="numeric" value="${l.real.prixReel}" aria-label="Prix d'adjudication corrigé"><button class="btn ghost" onclick="fixDeclared('${key}',${no},$('#fp').value)">Corriger</button></div></details>`:''}`;
  else if(l.status)act=`<p class="muted">${l.status==='sold'?`Adjugé ${eur(l.price)} à ${esc(l.buyer)}.`:'Ravalé.'}</p>`;
  else{
    act+=h.insp?'':`<button class="btn ghost" onclick="inspect('${key}',${no})">Visite vétérinaire et radios (750 €)</button>`;
    if(real)act+=`<button class="btn ${inWish(key,no)?'ghost':''}" onclick="toggleWish('${key}',${no})">${inWish(key,no)?'Retirer de ma liste':'Ajouter à ma liste'}</button>
      <div class="panel decl"><span class="lbl" style="color:var(--gold)">Tu l'as acheté ?</span>
      <p class="small">Entre le prix d'adjudication annoncé sur le ring. Tu paies ce prix + 1 000 €.</p>${ringInfo(key,no)}
      <div class="declrow"><input id="dp" inputmode="numeric" placeholder="Prix d'adjudication (€)" aria-label="Prix d'adjudication en euros"><button class="btn" onclick="declareBuy('${key}',${no},$('#dp').value)">Ajouter à mon écurie</button></div></div>`;
    else if(live){const p=hammerPrice(l);act+=`<div class="ring"><span class="lbl">${p.sold?'Adjudication':'Ravalé · prix de réserve'}</span><div class="price">${eur(p.price)}</div><p class="small">${p.sold?`Acheteur : ${esc(p.buyer)}`:'Aucun acheteur à la mise à prix'} · tu paies ${eur(p.price+PREMIUM)}</p></div>
      <button class="btn big" onclick="buySim('${key}',${no})" ${canPay(p.price+PREMIUM)?'':'disabled'}>${!canPay(p.price+PREMIUM)?'Au-delà du découvert autorisé':'Acheter · '+eur(p.price+PREMIUM)}</button>`;}
    else act+='<p class="muted">Achat possible la semaine de la vente.</p>';
  }
  openSheet(`<div class="portrait lotpt">${horsePhoto(Object.assign(horseLook(h),{foal:l.kind==='F'}),{w:340,night:true,seed:no})}<div class="pt-name"><span class="tag"><span>Lot ${lot3(no)}</span></span><div><h2>${esc(lotTitle(l))}</h2><p>${esc(lotSub(l))}</p></div></div></div>
  <div class="panel"><dl class="kv"><dt>Père</dt><dd>${esc(h.sire)} <span class="muted">· ${['','abordable','reconnu','en vue','premier plan','star','star mondial'][sireT(h.sire)]}</span></dd><dt>Mère</dt><dd>${esc(h.dam)}</dd>${h.preg?`<dt>Pleine de</dt><dd>${esc(h.preg.sire)} (saillie ${eur(feeOf(h.preg.sire))})</dd>`:''}<dt>Vendeur</dt><dd>${esc(l.cons)}</dd><dt>Estimation du jeu</dt><dd>${eur(nice(l.est*.75))} – ${eur(nice(l.est*1.3))}</dd>${h.realNote?`<dt>Carrière</dt><dd>${esc(h.realNote)}</dd>`:h.simulated?`<dt>Courses</dt><dd>${h.runs} c. · ${h.wins} v.${h.OR?' · valeur '+kg(h.OR):''} <span class="muted">(simulé)</span></dd>`:h.histUnknown?`<dt>Carrière</dt><dd class="muted">sur la fiche Arqana du lot</dd>`:''}${h.ageEst&&h.sex!=='M'&&ageAt(h)>=2?`<dt>Âge</dt><dd class="muted">non publié dans la liste : tu le donnes en déclarant l'achat</dd>`:''}</dl></div>
  ${h.insp?`<div class="panel"><span class="lbl">Rapport de visite</span><dl class="kv"><dt>Potentiel</dt><dd>${levelLabel(h.g.pot+(h.id%5-2))}</dd><dt>Distance</dt><dd>${distLabel(h.g.dist)}</dd><dt>Obstacle</dt><dd>${h.g.jump>.6?'Bon modèle de sauteur':h.g.jump>.4?'Pourrait sauter':'Plutôt pour le plat'}</dd><dt>Santé</dt><dd>${h.g.sound>.75?'Radios propres':h.g.sound>.55?'Quelques remarques':'Radios à surveiller'}</dd></dl></div>`:''}
  ${act}`);
}
function inspect(key,no){const l=S.lots[key].find(x=>x.no===no);addLog(`Visite vétérinaire · lot ${no}`,-750,'achats');l.h.insp=true;save();openLot(key,no)}
function hammerPrice(l){
  if(l.sim)return l.sim;
  const top=[...l.rivals].sort((a,b)=>b.max-a.max);
  l.sim=top[0]&&top[0].max>=l.start?{sold:true,buyer:top[0].n,price:nice(Math.min(top[0].max,Math.max(l.start,(top[1]?top[1].max:l.start)*1.05)))}:{sold:false,price:l.start};
  return l.sim;
}
function buySim(key,no){const l=S.lots[key].find(x=>x.no===no);const p=hammerPrice(l);
  confirmBox(`Acheter le lot ${lot3(no)} pour <b>${eur(p.price+PREMIUM)}</b> (${eur(p.price)} + 1 000 €) ?`,'Acheter',()=>{l.status='mine';l.price=p.price+PREMIUM;const h=buyLot(l,`Achat · lot ${lot3(no)} · ${saleInfo(key).s.n}`);save();afterBuy(h)})}
function buyLot(l,label){const h=l.h;h.price=l.price;const prevStatus=l.status==='mine'?null:l.status;addLog(label||`Achat · ${lotTitle(l)} (lot ${l.no})`,-l.price,'achats');
  h.status=l.kind==='J'?'broodmare':l.kind==='F'||l.kind==='Y'||l.kind==='YE'||l.kind==='YO'?'haras':'repos';if(!h.name&&h.yname)h.name=h.yname;
  if(h.status==='broodmare'&&!h.name)h.name=h.dam+' II';
  delete h.gn;h.id=S.nid++;S.horses.push(h);l.h={...h};h.anchor={v:Math.max(1000,l.price-PREMIUM),d:sunday().getTime(),m0:mktModel(h)};l.buy={t:Date.now(),hid:h.id,paid:l.price,wk:S.week,runs:(h.runs||0)+(h.jruns||0)};
  news(`Achat : ${disp(h)}${h.name?` (${h.sire} × ${h.dam})`:''} pour ${eur(l.price)}.`,'sale');
  return h;}
function afterBuy(h){
  if(ficheNeeded(h)&&h.status!=='repos'){openFiche(h.id);return}
  if(h.status==='repos')openSheet(`${tag('Achat')}<h2>${esc(disp(h))} est à toi</h2><div class="panel"><span class="lbl">Confier ${esc(disp(h))} à un entraîneur</span>${trainerSelect(h,'trs')}<button class="btn" onclick="setTrainer(${h.id})">Valider</button></div>`);
  else{closeSheet(true);renderMain();alertMsg(`${disp(h)} rejoint ton ${h.status==='broodmare'?'haras':'écurie'}.`)}
}

/* ---------- Achats réels notés par Claude (db) ---------- */
const REAL={ready:false,state:'wait',docs:[]};
const TYPE2KIND={F:'F',foal:'F',J:'J',jument:'J',P:'P',pouliche:'P',T:'T',entrainement:'T',O:'O',obstacle:'O',Y:'Y',yearling:'Y',B:'B'};
function horseFromDoc(d,kind){
  const key=d.vente;const born=d.ne||(kind==='F'?2026:kind==='Y'?2025:kind==='J'?2026-(d.age||9):kind==='P'?2026-(d.age||3):2026-(d.age||3));
  const nh=sireJ(d.pere)>=.6||kind==='O';
  const g=makeGenes(d.pere,82+gauss()*7,nh?2400:1800*Math.exp(gauss()*.15),nh?.75:.22);
  const h=newHorse({name:d.nom||'',sex:d.sexe||'F',born,sire:d.pere,dam:d.mere,g,status:'lot'});
  if(kind==='T'||kind==='O'||kind==='P')realHistory(h);
  if(kind==='O'){h.school=4}
  return h;
}
/* Achat déclaré directement dans le jeu par le joueur (prix d'adjudication saisi + 1 000 €) */
const parseEur=v=>{v=String(v||'').toLowerCase().replace(/\s|€|eur/g,'').replace(',','.');let m=1;if(/k$/.test(v)){m=1e3;v=v.slice(0,-1)}else if(/m$/.test(v)){m=1e6;v=v.slice(0,-1)}const n=parseFloat(v);return isFinite(n)?Math.round(n*m):NaN};
function declareBuy(key,no,price){no=parseInt(no,10);const p=parseEur(price);
  const l=(ensureLots(key)||[]).find(x=>x.no===no);
  if(!no||!l)return alertMsg(no?`Le lot ${lot3(no)} n'est pas dans le catalogue du jeu (lot absent ou retiré de la vente).`:'Indique le numéro du lot.');
  if(l.status==='mine')return alertMsg('Ce lot est déjà dans ton écurie.');
  if(ringLate(key,no))return alertMsg(`Trop tard : un achat doit être déclaré au plus tard 24 heures après la fin de la vente (fin estimée ${hParis(saleEnd(key,no))}).`);
  if(!(p>=500))return alertMsg('Indique le prix d\'adjudication, par exemple 85000 ou 85k.');
  const total=p+PREMIUM;
  openSheet(`${tag('Confirmer l\'achat')}<h2>Lot ${lot3(no)}</h2><p><b>${esc(lotTitle(l))}</b><br><span class="muted">${esc(lotSub(l))} · par ${esc(l.h.sire)} et ${esc(l.h.dam)}</span></p>
   <div class="kpis"><div><span>Adjudication</span><b>${eur(p)}</b></div><div><span>Tu paies</span><b>${eur(total)}</b></div><div><span>Trésorerie après</span><b class="${S.cash-total<0?'neg':''}">${eur(S.cash-total)}</b></div></div>
   ${!canPay(total)?`<p class="warnbox">${payMsg(total)}</p>`:S.cash-total<0?'<p class="warnbox">Ton compte passera à découvert : tu auras 6 mois pour revenir au positif, sinon ton haras sera liquidé.</p>':''}
   ${l.kind==='J'||l.h.sex==='F'&&ageAt(l.h)>=3?`<div class="panel"><span class="lbl">D'après sa fiche Arqana</span><p class="small">Recopie ce qu'indique sa fiche Arqana, pour que le jeu soit exact.</p><label class="f"><span>Année de naissance</span><input type="text" inputmode="numeric" id="dborn" placeholder="ex. 2021" value="${l.h.ageEst?'':l.h.born}"></label>${l.kind==='J'?`<label class="f"><span>Pleine de (laisse vide si elle est vide)</span></label><input type="text" id="dpreg" list="sirelist" placeholder="ex. Doctor Dino" value="${esc(l.h.preg?l.h.preg.sire:'')}"><datalist id="sirelist">${Object.keys(SIRE).sort().map(n=>`<option value="${esc(n)}">`).join('')}</datalist>`:''}</div>`:''}
   ${!canPay(total)?'':`<button class="btn big" onclick="if($('#dborn')&&!/^(19|20)\\d\\d$/.test($('#dborn').value.trim()))return alertMsg('Indique son année de naissance (sur sa fiche Arqana).');confirmDeclare('${key}',${no},${p},$('#dpreg')?$('#dpreg').value.trim():null,$('#dborn')?+$('#dborn').value.trim():null)">Confirmer l'achat</button>`}<button class="btn ghost" onclick="closeSheet()">Annuler</button>`)}
function confirmDeclare(key,no,p,preg,born){if(!canPay((parseEur(String(p))||0)+PREMIUM))return alertMsg(payMsg((parseEur(String(p))||0)+PREMIUM));if(ringLate(key,no))return alertMsg('Trop tard : plus de 24 heures après la fin de la vente.');{const t=saleEnd(key,no);if(t&&Date.now()>t+RING_DELAY&&lateOk(key))S.lateUsed=key+'-'+no}const id=`joueur-${key}-${no}`;S.applied=(S.applied||[]).filter(x=>x!==id);
  REAL.docs=REAL.docs.filter(d=>d._id!==id);REAL.docs.push(Object.assign({_id:id,vente:key,lot:no,prixReel:p,decl:true},preg!=null?{pleineDe:preg}:{},born?{ne:born}:{}));closeSheet(true);applyReal();save();if(U.screen==='main')renderMain()}
function fixDeclared(key,no,price){const l=S.lots[key].find(x=>x.no===no);const p=parseEur(price);if(!l||!l.real||!(p>=500))return alertMsg('Prix invalide.');
  const old=l.price,nw=p+PREMIUM,d=nw-old;if(!d)return closeSheet();if(l.buy)l.buy.paid=nw;addLog(`Correction du prix · lot ${lot3(no)}`,-d,'achats');l.price=nw;l.real.prixReel=p;const h=S.horses.find(x=>x.origin&&x.origin.endsWith('lot '+lot3(no))&&x.price===old);if(h)h.price=nw;save();closeSheet();alertMsg('Prix corrigé.')}
function applyReal(){setTimeout(()=>{try{applyPleines();applyValeurs();save()}catch(e){}},0);
  if(!S||!REAL.ready)return;S.applied=S.applied||[];let n=0;
  const bought=[];REAL.docs.forEach(d=>{
    if(!d.decl&&!/^joueur-/.test(d._id||'')&&S.pid)return;
    if(S.applied.includes(d._id)||(S.cancelled||[]).includes(d._id)||!d.vente||!d.lot||!d.prixReel)return;
    const key=d.vente;const kind=TYPE2KIND[d.type]||'T';
    let l=S.lots[key]&&S.lots[key].find(x=>x.no===+d.lot);
    if(!l){S.lots[key]=S.lots[key]||[];const h=horseFromDoc(d,kind);l=lotFromHorse(h,+d.lot,d.vendeur||'',kind,key);S.lots[key].push(l);S.lots[key].sort((a,b)=>a.no-b.no)}
    const h=l.h;
    if(d.nom)h.name=d.nom;if(d.pere)h.sire=d.pere;if(d.mere)h.dam=d.mere;if(d.sexe)h.sex=d.sexe;
    if(d.ne){h.born=+d.ne;h.ageEst=false}
    if(d.pleineDe){h.preg={sire:d.pleineDe,due:(d.terme?new Date(d.terme):addDays(mkD(2027,1,1),rint(100))).getTime()};h.pregUnknown=false}
    else if(kind==='J'&&d.pleineDe===''){h.preg=null;h.pregUnknown=false}
    h.origin=`Arqana ${saleInfo(key).s.n} ${saleInfo(key).y} · lot ${lot3(d.lot)}`;
    const paid=d.prixPaye||d.prixReel+PREMIUM;
    l.status='mine';l.price=paid;l.real={prixReel:d.prixReel,acheteurReel:d.acheteurReel||''};
    const nh=buyLot(l,`Achat · lot ${lot3(d.lot)} · ${saleInfo(key).s.n} (adjugé ${eur(d.prixReel)} + 1 000 €)`);l.buy.doc=d._id;
    if(nh.status==='repos'&&d.entraineur&&T(d.entraineur)){nh.trainer=d.entraineur;nh.status='training'}nh.irl={key,lot:+d.lot,prix:d.prixReel};
    S.wish=(S.wish||[]).filter(k=>k!==wishKey(key,+d.lot));
    S.applied.push(d._id);n++;bought.push({no:+d.lot,kind:l.kind,sale:saleInfo(key).s.n,house:saleInfo(key).s.h+' · '+saleInfo(key).s.t,name:nh.name||`${nh.sire} × ${nh.dam}`,sub:`${KINDLAB[l.kind]||''} · par ${nh.sire}`,price:paid});
  });
  if(n){save();if(U.screen==='main')renderMain();if(U.noPurchaseCine)U.pendingBuy=bought;else setTimeout(()=>cinePurchase(bought),400)}
}

/* ---------- Haras ---------- */
function viewStud(){
  const mares=S.horses.filter(h=>h.status==='broodmare'),stal=S.horses.filter(h=>h.status==='stallion'),young=S.horses.filter(h=>h.status==='haras');
  return `${tag(inSeason()?'Saison de monte ouverte':'Hors saison de monte')}<h2>Le haras</h2>
  <p class="muted">${inSeason()?'Choisis un étalon pour chaque poulinière vide. Échographie 3 semaines après la saillie, naissance environ 11 mois plus tard.':'La saison de monte va du 10 février à fin juin. Tu peux déjà inscrire chaque poulinière chez l\'étalon de ton choix : la saillie sera faite et payée à l\'ouverture. Les tarifs sont les vrais tarifs 2026 des étalons.'}</p>
  ${farmPanel()}
  <span class="lbl">Poulinières · ${mares.length}</span>
  ${mares.length?`<div class="grid">${mares.map(h=>`<div class="card"><div class="mare-pt">${horsePhoto(Object.assign(horseLook(h),{}),{w:170,seed:h.id})}${(()=>{const f=S.horses.find(x=>x.dam===h.name&&ageAt(x)<=0);return f?`${foalBadge()}`:''})()}</div><div class="hc-top"><div><b>${esc(h.name)}</b><span class="muted">${ageAt(h)} ans · par ${esc(h.sire)}</span></div></div><p class="small">${h.preg?`Pleine de <b>${esc(h.preg.sire)}</b> · naissance vers le ${fd(h.preg.due,{year:'numeric'})}`:h.cover?`Saillie par ${esc(h.cover.sire)} · échographie le ${fd(h.cover.check)}`:'Vide'}</p>${resaLine(h)}${inSeason()&&!h.preg&&!h.cover?`<button class="btn" onclick="openStallions(${h.id})">Choisir un étalon</button>`:!h.cover&&!h.resa?`<button class="btn" onclick="openStallions(${h.id})">Réserver une saillie</button>`:''}<button class="link" onclick="openHorse(${h.id})">Fiche</button></div>`).join('')}</div>`:'<p class="muted">Aucune poulinière. Achètes-en une à la Vente d\'Élevage, ou mets une pouliche à la reproduction.</p>'}
  ${(()=>{const c=S.horses.filter(h=>h.sex==='F'&&ageAt(h)>=3&&(h.status==='training'||h.status==='repos'));return c.length?`<div class="panel"><span class="lbl" style="color:var(--gold)">Mettre une jument à la reproduction</span>${c.map(h=>`<button class="todo" onclick="toBreed(${h.id})"><span><b>${esc(h.name)}</b><small class="muted"> · ${ageAt(h)} ans · ${h.wins} v. · ${STATUS[h.status]}</small></span><span>›</span></button>`).join('')}</div>`:''})()}
  <span class="lbl">Jeunes · ${young.length}</span>${young.length?`<div class="grid">${young.map(horseCard).join('')}</div>`:'<p class="muted">Aucun jeune cheval.</p>'}
  <span class="lbl">Étalons · ${stal.length}</span>${stal.length?`<div class="grid">${stal.map(horseCard).join('')}</div>`:'<p class="muted">Un mâle gagnant de Groupe peut faire la monte chez toi à la fin de sa carrière.</p>'}
  <details class="panel"><summary class="lbl">Tarifs 2026 des étalons</summary>${ROSTER.map(r=>`<p class="rowp"><span>${r[0]}<small class="muted"> · ${r[3]}</small></span><b>${r[2]}</b></p>`).join('')}</details>`;
}
function openStallions(mid){
  const m=H(mid);const own=S.horses.filter(h=>h.status==='stallion');
  const now_=inSeason()&&!m.preg,pay=x=>now_?canPay(x):true;
  openSheet(`${tag(now_?'Saison de monte':'Réservation de saillie')}<h2>Un étalon pour ${esc(m.name)}</h2><p class="muted">${esc(m.name)}, ${ageAt(m)} ans, par ${esc(m.sire)}. Tarifs 2026 publiés par les haras.${now_?'':m.preg?' Elle est pleine : la saillie réservée sera faite après la naissance, pendant la saison de monte, et payée à ce moment-là.':' La saillie sera faite et payée à l\'ouverture de la monte, le 10 février.'}</p>
  ${own.length?`<span class="lbl">Tes étalons (gratuit)</span>${own.map(s=>`<button class="todo" onclick="doCover(${mid},'${esc(s.name).replace(/'/g,"\\'")}')">${esc(s.name)}<span>0 €</span></button>`).join('')}`:''}
  <span class="lbl">Plat</span>${ROSTER.filter(r=>!r[3].includes('obstacle')).map(r=>`<button class="todo" onclick="doCover(${mid},'${r[0].replace(/'/g,"\\'")}')" ${pay(r[1])?'':'disabled'}><span>${r[0]}<small class="muted"> · ${r[3]} · ${distLabel(sireD(r[0])).split(' (')[0]}</small></span><b>${r[2]}</b></button>`).join('')}
  <span class="lbl">Obstacle</span>${ROSTER.filter(r=>r[3].includes('obstacle')).map(r=>`<button class="todo" onclick="doCover(${mid},'${r[0].replace(/'/g,"\\'")}')" ${pay(r[1])?'':'disabled'}><span>${r[0]}<small class="muted"> · ${r[3]}</small></span><b>${r[2]}</b></button>`).join('')}`);
}
function doCover(mid,sire){const m=H(mid);if(!(inSeason()&&!m.preg)){confirmBox(`Inscrire <b>${esc(m.name)}</b> chez <b>${esc(sire)}</b> ? La saillie sera faite et payée à l'ouverture de la monte.`,'Réserver la saillie',()=>{bookCover(m,sire);save();closeSheet();renderMain()});return}
  confirmBox(`Faire saillir <b>${esc(m.name)}</b> par <b>${esc(sire)}</b> ?`,'Réserver la saillie',()=>{cover(m,sire);save();closeSheet();renderMain()})}
function resaLine(h){if(!h.resa)return '';const own=S.horses.some(x=>x.status==='stallion'&&x.name===h.resa.sire);
  return `<p class="small">Saillie réservée : <b>${esc(h.resa.sire)}</b> · ${own?'gratuit':eur(feeOf(h.resa.sire))}, à payer le jour de la saillie</p><button class="link" onclick="openStallions(${h.id})">Changer d'étalon</button> <button class="link" onclick="cancelResa(${h.id})">Annuler</button>`}
function cancelResa(id){const h=H(id);if(!h||!h.resa)return;const s=h.resa.sire;h.resa=null;news(`Réservation de ${s} pour ${h.name} annulée.`,'info');save();renderMain();if(typeof closeSheet==='function')try{closeSheet(true)}catch(e){}}

/* ---------- Finances ---------- */
function viewMoney(){
  const worth=S.horses.reduce((s,h)=>s+mkt(h),0);
  const cats=[['gains','Allocations et primes'],['ventes','Ventes'],['achats','Achats'],['pension','Pensions'],['courses','Engagements et montes'],['elevage','Élevage (saillies)'],['frais','Frais vétérinaires']];
  const land=typeof farmValue==='function'?farmValue():0;const pat=S.cash+worth+land;
  return `${tag('Finances')}<h2>${keur(S.cash)}</h2><p class="small muted" style="margin-top:-6px">Argent disponible sur ton compte</p>
  ${debtInfo()}<p class="small muted">Tu peux être à découvert jusqu'à −${eur(DEBT_MAX)}, mais pas plus de 6 mois d'affilée : sinon le haras est liquidé.</p>
  <div class="kpis"><div><span>Capital de départ</span><b>${keur(S.cap0)}</b></div><div><span>Valeur des chevaux</span><b>${keur(worth)}</b></div>${land?`<div><span>Valeur du haras</span><b>${keur(land)}</b></div>`:''}<div><span>Patrimoine</span><b>${keur(pat)}</b></div><div><span>Résultat</span><b class="${pat-S.cap0>=0?'pos':'neg'}">${keur(pat-S.cap0)}</b></div></div>
  <p class="small muted">Patrimoine = argent disponible + valeur estimée de tes chevaux${land?' + valeur de ton haras':''}.</p>
  <div class="panel"><span class="lbl">Depuis le début</span>${cats.map(([k,n])=>`<p class="rowp"><span>${n}</span><b class="${(S.tot[k]||0)>=0?'pos':'neg'}">${keur(S.tot[k]||0)}</b></p>`).join('')}</div>
  <div class="panel"><span class="lbl">Dernières opérations</span>${S.log.slice(0,40).map(x=>`<p class="rowp"><span>${esc(x.l)}<small class="muted"> · ${fd(x.d,{day:'numeric',month:'short'})}</small></span><b class="${x.a>=0?'pos':'neg'}">${keur(x.a)}</b></p>`).join('')||'<p class="muted">Aucune opération.</p>'}</div>
  <p class="muted small">Pensions estimées : entraîneurs 1 800 à 2 800 € par mois, haras 750 € par mois, étalon 3 000 € par mois.</p>`;
}

/* ---------- Semaine & résultats ---------- */
function nextWeek(force){
  if(!rtCanAdvance()){alertMsg('Mode temps réel : la semaine se termine dimanche. La suivante s\'ouvre lundi, et tes courses se courent à leur vraie heure.');return}
  if(!force){const pend=REAL_KEYS.filter(k=>thisWeekSale(k)&&(S.wish||[]).some(w=>w.startsWith(k+'#')));
    if(pend.length){confirmBox(`Tu as encore des lots dans ta liste pour la ${saleInfo(pend[0]).s.n}. Pense à me dire lesquels tu achètes : ils arriveront dans ton écurie dès que je les note, même si tu avances. Continuer ?`,'Semaine suivante',()=>nextWeek(true));return}}
  const res=advanceWeek();save();
  const ev=(S.events||[]).splice(0);if(ev.length)save();const births=ev.filter(e=>e.type==='birth').map(e=>S.horses.find(h=>h.id===e.id)).filter(Boolean);
  if(births.length)setTimeout(()=>{let k=0;const nx=()=>{if(k<births.length)cineBirth(births[k++],nx)};nx()},300);
  if(res.length||S.news.some(n=>n.d===addDays(now(),-7).getTime())){U.screen='results';go(render)}else go(renderMain);
}
function renderResults(){
  const prev=addDays(now(),-7).getTime();const rtR=RT_ON()&&S.results.length&&S.results.every(x=>x.r&&x.r.real);const wn=rtR?[]:S.news.filter(n=>n.d===prev);
  const days=[...new Set(S.results.map(x=>x.r.date))];
  app.innerHTML=`${hud()}<main class="screen">${tag(rtR?(S.results.length>1?'Tes résultats':'Ton résultat'):'Bilan de la semaine')}<h2>${rtR?(days.length===1?fd(days[0],{weekday:'long',day:'numeric',month:'long'}).replace(/^./,c=>c.toUpperCase()):'Tes dernières courses'):'Semaine du '+fd(prev)}</h2>
  ${S.results.map((res,i)=>{const r=res.r;const mine=res.lanes.filter(f=>f.hid);return `<div class="card rescard"><div>${pill(r)} <b>${esc(r.n)}</b><br><span class="muted">${rtR&&days.length>1?fd(r.date,{weekday:'short',day:'numeric',month:'short'})+' · ':''}${r.t} · ${discLab[r.disc]} ${r.d} m · ${r.going}</span>${mine.map(f=>`<p class="${f.pos===1?'pos':f.fell?'neg':''}"><b>${esc(f.name)}</b> : ${f.fell?'tombé':f.pos===1?'gagne !':f.pos+'e sur '+res.lanes.length}${f.prize?' · +'+eur(f.prize*.775):''}</p>${f.comment?`<p class="small quote">${esc(f.comment)}</p>`:''}<button class="link" onclick="showPerf(${i},${f.no})">Voir sa performance ›</button>`).join('')}</div><button class="btn ghost" onclick="watch(${i})">Regarder</button></div>`}).join('')}
  ${rtR?'':`<div class="panel"><span class="lbl">Nouvelles</span>${wn.map(n=>`<p class="news ${n.k}">${esc(n.t)}</p>`).join('')||'<p class="muted">Semaine calme.</p>'}</div>`}
  <button class="btn big wide" onclick="U.screen='main';U.tab='home';go(render)">Continuer</button></main>`;
}

/* ---------- Course animée ---------- */
let skipAnim=false;
function watch(i){
  const res=S.results[i],r=res.r;skipAnim=false;
  if(!U.cineSeen)U.cineSeen={};if(!U.cineSeen[r.id+'-'+S.wk]){U.cineSeen[r.id+'-'+S.wk]=1;return cineRaceIntro(res,()=>watch(i))}
  openSheet(`${tag(`${r.t} · ${discLab[r.disc]} ${r.d} m`)}<h2>${esc(r.n)}</h2><p class="muted">${pill(r)} ${eur(r.tot)} · ${r.going}</p>
  <div class="cast"><canvas id="cv"></canvas><div class="ov"><div class="tick" id="tick"></div><div class="dist" id="dist">${r.d} m</div></div><div class="lower" id="comm">Les partants sont sous les ordres…</div></div>
  <div id="after"><button class="link" onclick="skipAnim=true">Passer la course</button></div>`,true);
  requestAnimationFrame(()=>raceAnim(res));
}
function drawHedge(c,x,y,s,kind){
  c.save();c.translate(x,y);c.scale(s,s);
  if(kind==='H'){c.fillStyle='#7a5a2e';c.fillRect(-1,-14,2,16);c.fillStyle='#3e7a2e';c.beginPath();c.moveTo(-6,2);c.lineTo(4,-16);c.lineTo(8,-14);c.lineTo(-2,2);c.fill()}
  else{c.fillStyle='#2f5e24';c.beginPath();c.moveTo(-8,4);c.lineTo(-6,-14);c.quadraticCurveTo(0,-22,6,-14);c.lineTo(8,4);c.fill();c.fillStyle='#e9e3d0';c.fillRect(-10,2,20,3)}
  c.restore();
}
const PHIMG={};function phImage(k){if(!PHIMG[k]&&typeof PH!=='undefined'&&PH[k]){const im=new Image();im.src=PH[k];PHIMG[k]=im}return PHIMG[k]}
['hero','auteuil'].forEach(k=>{try{phImage(k)}catch(e){}});
/* Bandeau de tribunes en vraie photo (Chantilly pour le plat, Auteuil pour l'obstacle), en miroir pour défiler sans couture */
function standsTile(h,r){const J_=r&&r.disc&&r.disc!=='P';const k=(r&&r.t==='Auteuil')||J_?'auteuil':'hero';const im=phImage(k);
  if(im&&im.complete&&im.naturalWidth){const crop=k==='hero'?[.30,.80]:[.33,.74];const sy=im.naturalHeight*crop[0],sh=im.naturalHeight*(crop[1]-crop[0]);const tw=Math.round(im.naturalWidth*h/sh);
    const cv=document.createElement('canvas');cv.width=tw*2;cv.height=h;const c=cv.getContext('2d');
    c.drawImage(im,0,sy,im.naturalWidth,sh,0,0,tw,h);c.save();c.translate(tw*2,0);c.scale(-1,1);c.drawImage(im,0,sy,im.naturalWidth,sh,0,0,tw,h);c.restore();
    const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(0,0,0,.15)');g.addColorStop(.7,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.25)');c.fillStyle=g;c.fillRect(0,0,tw*2,h);
    c.fillStyle='#f4f1e8';c.fillRect(0,h-4,tw*2,4);return cv}
  return standsTileDrawn(h,r)}
function grassTile(going,sand){const cv=document.createElement('canvas');cv.width=cv.height=256;const c=cv.getContext('2d');let s=11;const rr=()=>(s=(s*16807)%2147483647)/2147483647;
  if(sand){c.fillStyle=sand==='dirt'?'#8a5f3c':'#9c8463';c.fillRect(0,0,256,256);for(let i=0;i<5200;i++){c.fillStyle=rr()<.5?`rgba(255,240,210,${.06+rr()*.1})`:`rgba(40,25,10,${.06+rr()*.12})`;c.fillRect(rr()*256,rr()*256,1+rr()*1.5,1+rr()*1.5)}for(let i=0;i<40;i++){c.strokeStyle=`rgba(60,40,20,${.05+rr()*.06})`;c.lineWidth=1;c.beginPath();const y=rr()*256;c.moveTo(0,y);c.lineTo(256,y+(rr()-.5)*6);c.stroke()}return cv}
  const soft=/Souple|Collant|Lourd|Très/.test(going||'');
  for(let i=0;i<2600;i++){const x=rr()*256,y=rr()*256,l=2+rr()*5;c.strokeStyle=rr()<.5?`rgba(190,230,140,${.05+rr()*.08})`:`rgba(0,30,0,${.06+rr()*.1})`;c.lineWidth=.8;c.beginPath();c.moveTo(x,y);c.lineTo(x+(rr()-.5)*2,y-l);c.stroke()}
  if(soft)for(let i=0;i<70;i++){c.fillStyle=`rgba(70,50,25,${.05+rr()*.08})`;c.beginPath();c.ellipse(rr()*256,rr()*256,2+rr()*5,1+rr()*2,0,0,7);c.fill()}
  return cv}
function standsTileDrawn(h,r){const cv=document.createElement('canvas');cv.width=640;cv.height=h;const c=cv.getContext('2d');
  const auteuil=r.t==='Auteuil';const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#6fa6d6');sky.addColorStop(1,'#d8ead9');c.fillStyle=sky;c.fillRect(0,0,640,h);
  c.fillStyle='#4d7a46';for(let i=0;i<40;i++){c.beginPath();c.ellipse(i*17,h*.42,14,h*.22,0,0,7);c.fill()}
  const sy=h*.18,sh=h*.7;c.fillStyle='#efe8db';c.fillRect(20,sy,600,sh);c.fillStyle=auteuil?'#1f4d3a':'#8a2c27';c.fillRect(10,sy-6,620,9);
  for(let i=0;i<30;i++){c.beginPath();c.arc(14+i*21,sy+3,10.5,0,Math.PI);c.fill()}
  const C=['#e8d9c4','#2b3a55','#b23a32','#f2c94c','#1f6b4a','#ffffff','#6b4a8a','#d98b5f','#3a3a3a'];
  for(let y=sy+14;y<sy+sh-4;y+=5)for(let x=24;x<616;x+=4.2){c.fillStyle=C[(x*7+y*13|0)%C.length];c.fillRect(x+(y%2),y,3,3.4)}
  for(let i=0;i<13;i++){c.fillStyle='#d9d0be';c.fillRect(24+i*49,sy+4,3,sh-4)}
  c.fillStyle='#e9e3d6';c.fillRect(0,h-4,640,4);return cv}
function raceAnim(res){
  const r=res.r,d=r.d,cv=$('#cv');if(!cv)return;const dpr=devicePixelRatio||1,W=cv.clientWidth,Hh=Math.round(clamp(W*.85,300,420));
  cv.width=W*dpr;cv.height=Hh*dpr;cv.style.height=Hh+'px';const c=cv.getContext('2d');c.scale(dpr,dpr);
  const n=res.lanes.length,top=104,bottom=Hh-70,k=W/55;const J_=isJ(r);const bgc=standsTile(top-16,r);const dust=[];let flashT=0;const grass=c.createPattern(grassTile(r.going,r.dirt?'dirt':r.surf==='PSF'?'psf':''),'repeat');
  const obs=[];if(J_){const step=r.disc==='H'?420:r.disc==='S'?360:400;for(let m=300;m<d-150;m+=step)obs.push(m)}
  const runners=res.lanes.map((f,i)=>({f,img:silkImg(f.hid?S.silk:f.silk),y:top+(bottom-top)*(i/(n-1||1)),s:.6+.42*(i/(n-1||1)),ph:rand(0,6)}));
  const dur=reduce?1500:(J_?12000:9500),maxT=Math.max(...res.lanes.map(f=>f.fell?0:f.T));
  const tick=$('#tick'),dist=$('#dist'),comm=$('#comm');
  let t0=null,prev=0,last=0,said='';const say=s=>{if(s!==said){comm.textContent=s;said=s}};
  const wx=(f,t)=>{let p=t/f.T;if(f.fell)p=Math.min(p,f.fallAt);return d*(p+(p<1?f.a*Math.sin(Math.PI*p):0))};
  function frame(ts){
    if(!$('#cv'))return;
    if(!t0){t0=ts;prev=ts}const dt=Math.min(.05,(ts-prev)/1000);prev=ts;
    let t=Math.min((ts-t0)/dur*maxT,maxT+.06);if(skipAnim)t=maxT+.06;
    const pos=runners.map(R=>({R,x:Math.max(0,wx(R.f,t)),down:R.f.fell&&t/R.f.T>=R.f.fallAt})).sort((a,b)=>(a.down?1:0)-(b.down?1:0)||b.x-a.x);
    const lead=pos[0].x;const cam=lead-W*.62/k;const X=m=>(m-cam)*k;
    {const ox=((cam*k*.3)%bgc.width+bgc.width)%bgc.width;for(let x=-ox;x<W;x+=bgc.width)c.drawImage(bgc,x,0,bgc.width,top-14)}
    for(let m=Math.floor(cam/20)*20;m<cam+W/k+20;m+=20){c.fillStyle=(Math.round(m/20)%2)?'#2f7d45':'#286f3c';c.fillRect(X(m),top-14,20*k+1,Hh)}
    c.save();c.translate(-((cam*k)%256),0);c.fillStyle=grass;c.fillRect(0,top-14,W+256,Hh);c.restore();
    {const g=c.createLinearGradient(0,top-14,0,Hh);g.addColorStop(0,'rgba(0,0,0,.25)');g.addColorStop(.25,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.25)');c.fillStyle=g;c.fillRect(0,top-14,W,Hh)}
    c.fillStyle='#f4f1e8';c.fillRect(0,top-16,W,3);c.fillRect(0,Hh-20,W,3);
    for(let m=Math.floor(cam/5)*5;m<cam+W/k+5;m+=5){c.fillRect(X(m),top-22,2,9);c.fillRect(X(m),Hh-26,2,9)}
    [600,400,200].forEach(o=>{const x=X(d-o);if(x>-30&&x<W+30){c.fillStyle='#d0302a';c.fillRect(x-1,top-40,3,26);c.fillStyle='#fff';c.fillRect(x-14,top-44,28,14);c.fillStyle='#d0302a';c.font='800 10px "Saira Condensed",sans-serif';c.textAlign='center';c.fillText(o,x,top-33)}});
    obs.forEach(m=>{const x=X(m);if(x>-40&&x<W+40)for(let yy=top-6;yy<bottom+40;yy+=26)drawHedge(c,x,yy+14,1.25,r.disc==='H'?'H':'S')});
    const fx=X(d);if(fx>-40&&fx<W+40){c.fillStyle='#ffffff55';c.fillRect(fx-1,top-14,3,Hh);c.fillStyle='#fff';c.fillRect(fx-2,top-46,4,34);c.fillStyle='#d0302a';c.beginPath();c.arc(fx,top-46,7,0,7);c.fill()}
    runners.forEach(R=>{const x=Math.max(0,wx(R.f,t));const down=R.f.fell&&t/R.f.T>=R.f.fallAt;let lift=0;
      if(!down&&J_)obs.forEach(m=>{const dx=x-m;if(dx>-5&&dx<5)lift=Math.sin(Math.PI*(dx+5)/10)*16*R.s});
      if(!reduce&&!down){R.ph+=dt*15;if(t<maxT&&Math.random()<.5)dust.push({x:x-1.2,y:R.y+20*R.s,a:.5,s:2+Math.random()*3*R.s})}drawHorse(c,X(x),R.y-lift,R.s,R.ph,R.f.ci,R.img,down)});
    for(let i=dust.length-1;i>=0;i--){const p=dust[i];p.a-=dt*.9;p.s+=dt*6;p.y-=dt*4;if(p.a<=0){dust.splice(i,1);continue}c.fillStyle=`rgba(214,196,160,${p.a*.35})`;c.beginPath();c.arc(X(p.x),p.y,p.s,0,7);c.fill()}
    if(flashT>0){flashT-=dt;c.fillStyle=`rgba(255,255,255,${Math.max(0,flashT)*1.6})`;c.fillRect(0,0,W,Hh)}
    if(ts-last>140||t>=maxT){last=ts;
      const show=pos.slice(0,4),mine=pos.filter(p=>p.R.f.hid&&!show.includes(p));
      tick.innerHTML=[...show,...mine].map(p=>`<div class="${p.R.f.hid?'me':''}">${silkSVG(p.R.f.hid?S.silk:p.R.f.silk,18)}${p.down?'T':pos.indexOf(p)+1}</div>`).join('');
      const rem=d-lead;dist.textContent=rem>0?Math.ceil(rem/50)*50+' m':'Arrivée';
      const L=pos[0].R.f.name,myTop=pos.slice(0,3).find(p=>p.R.f.hid&&p!==pos[0]);const fallen=pos.find(p=>p.down&&!p.R.said);
      if(fallen){fallen.R.said=true;say(`Chute de ${fallen.R.f.name} !`)}
      else if(t<.07)say('Ils sont partis !');else if(t<.45)say(`${L} prend la tête.`);else if(t<.75)say(`À mi-course, ${L} mène devant ${pos[1].R.f.name}.`);else if(t<.99)say(myTop?`${myTop.R.f.name} attaque !`:`${L} résiste dans la ligne droite !`);
    }
    if(t<maxT+.06)raf=requestAnimationFrame(frame);else{const o=res.order.map(no=>res.lanes.find(f=>f.no===no));const close=o[1]&&!o[1].fell&&(o[0].perf-o[1].perf)<.7;if(close&&!skipAnim&&!res.flashed){res.flashed=true;flashT=.6;$('#cv').parentNode.insertAdjacentHTML('beforeend','<div class="pf">PHOTO-FINISH</div>');raf=requestAnimationFrame(frame);return}finishAnim(res)}
  }
  raf=requestAnimationFrame(frame);
}
function finishAnim(res){
  const order=res.order.map(no=>res.lanes.find(f=>f.no===no));const w=order[0];const mine=res.lanes.filter(f=>f.hid);
  if(w.hid&&!res.cined){res.cined=true;setTimeout(()=>{if(!sheet.hidden)cineVictory(res,w)},skipAnim?300:1600)}
  $('#comm').textContent=w.hid?`Victoire de ${w.name} ! Tes couleurs gagnent !`:`${w.name} l'emporte.`+(mine.length?' '+mine.map(f=>`${f.name} ${f.fell?'tombé':f.pos+'e'}`).join(', ')+'.':'');
  const pod=(f,p)=>f?`<div class="pod p${p} ${f.hid?'me':''}">${silkSVG(f.hid?S.silk:f.silk,p===1?60:46)}<span class="nm">${esc(f.name)}</span><div class="blk">${p}</div></div>`:'<div></div>';
  $('#after').innerHTML=`<div class="panel">${tag('Arrivée officielle')}<div class="podium">${pod(order[1],2)}${pod(order[0],1)}${pod(order[2],3)}</div>
  <div class="tbl"><table>${order.map(f=>(f.pos&&f.pos<=6)||f.hid||f.fell?`<tr class="${f.hid?'me':''}"><td class="n">${f.fell?'T':f.pos+(f.pos===1?'er':'e')}</td><td>${silkSVG(f.hid?S.silk:f.silk,22)}</td><td>${esc(f.name)}${f.real?' <span class="pill l">réel</span>':''}<br><small class="muted">${f.real?esc([f.real.t,f.real.note].filter(Boolean).join(' · ')):'par '+esc(f.sire)}${f.jk?' · '+esc(f.jk):''}</small></td><td class="r">${f.hid&&f.prize?'+'+eur(f.prize*.775):f.gap}${f.cote?`<br><small>${f.cote}</small>`:''}</td></tr>`:'').join('')}</table></div>
  </div>${mine.map(f=>perfCard(res,f)).join('')}<button class="btn" onclick="closeSheet()">Fermer</button>`;
}

/* ---------- Bilan de course de ton cheval ---------- */
const KNOWN_LAB={blink:'réagit aux œillères',fresh:'aime courir frais, après une coupure',fav:'aime cet hippodrome',style:'son style de course est connu'};
function perfCard(res,f){const r=res.r;const h=H(f.hid);const n=res.lanes.length;const order=res.order.map(no=>res.lanes.find(x=>x.no===no));
  const w=order[0];const toW=f.pos>1&&!f.fell?margin(w.perf-f.perf):'';
  const lvl=r.lvl!=null?Math.round(r.lvl):null;const pr=f.pr;
  const verdict=f.fell?'Chute : on vérifie qu\'il n\'a rien.':pr==null?'':lvl!=null&&pr>=lvl+4?'Grosse course, au-dessus du niveau de l\'épreuve.':lvl!=null&&pr>=lvl-2?'Course correcte, au niveau de l\'épreuve.':'En dessous de ce qu\'il faut à ce niveau.';
  const best=pr!=null&&f.bestB>=0&&pr>f.bestB;
  const orTxt=f.orB==null&&f.orA==null?'pas encore de valeur':f.orB==null?`première valeur : ${f.orA}`:f.orA===f.orB?`${f.orA} (inchangée)`:`${f.orB} → <b class="${f.orA>f.orB?'pos':'neg'}">${f.orA} (${f.orA>f.orB?'+':''}${f.orA-f.orB})</b>`;
  const rest=f.fell?'3 à 4 semaines de repos':f.fitA<45?'3 semaines avant de recourir':f.fitA<65?'2 semaines avant de recourir':'peut recourir dans 1 à 2 semaines';
  return `<div class="panel perf">${tag('Ta performance')}<div class="perf-h">${silkSVG(S.silk,44)}<div><b>${esc(f.name)}</b><br><span class="muted">${f.jk?'monté par '+esc(f.jk):''}</span></div>
   <div class="perf-pos ${f.pos===1?'win':''}">${f.fell?'T':f.pos}<small>${f.fell?'tombé':(f.pos===1?'er':'e')+' / '+n}</small></div></div>
  <div class="kpis perf-k"><div><span>Écart</span><b>${f.fell?'—':f.pos===1?(f.gap||order[1]&&margin(f.perf-order[1].perf)||'—')+' d\'avance':toW+'<small class="muted"> du gagnant</small>'}</b></div>
   <div><span>Note de course</span><b>${pr!=null?pr:'—'}${lvl!=null?` <small class="muted">/ niveau ${lvl}</small>`:''}</b></div>
   <div><span>Gain</span><b>${f.prize?'+'+eur(f.prize*.775):'0 €'}</b></div>
   <div><span>Forme</span><b>${Math.round(f.fitPre)} → ${Math.round(h?h.fit:f.fitA)}</b></div></div>
  ${verdict?`<p class="perf-v">${verdict}${best?' <b class="pos">Meilleure course de sa carrière !</b>':''}</p>`:''}
  <p class="small"><b>Valeur handicap :</b> ${orTxt}</p>
  ${f.comment?`<p class="small quote">${esc(f.comment)}</p>`:''}
  ${(f.newKnown||[]).length?`<p class="small"><b>Découvert :</b> ${f.newKnown.map(k=>KNOWN_LAB[k]||k).join(', ')}</p>`:''}
  <p class="small muted">Conseil de l'entraîneur : ${rest}.</p></div>`}
function showPerf(i,no){const res=S.results[i];const f=res.lanes.find(x=>x.no===no);openSheet(`<h2>${esc(res.r.n)}</h2><p class="muted">${esc(res.r.t)} · ${res.r.d} m · ${esc(res.r.going)}</p>${perfCard(res,f)}<button class="btn" onclick="closeSheet()">Fermer</button>`)}

/* ---------- Feuilles & dialogues ---------- */
function openSheet(html,keepAuction){if(!keepAuction&&A&&!A.done){clearInterval(timer);A=null}sheet.innerHTML=`<div class="sh-in"><button class="x close" onclick="closeSheet()" aria-label="Fermer">✕</button>${html}</div>`;sheet.hidden=false;sheet.scrollTop=0;document.body.classList.add('lock')}
function closeSheet(silent){if(A&&!A.done){clearInterval(timer);A=null}else if(A&&A.done)A=null;cancelAnimationFrame(raf);sheet.hidden=true;sheet.innerHTML='';document.body.classList.remove('lock');if(!silent&&U.screen==='main')renderMain()}
function alertMsg(t){const p=document.createElement('div');p.className='toast';p.textContent=t;document.body.appendChild(p);setTimeout(()=>p.remove(),2600)}
let _cb=null;
/* Boîtes de dialogue intégrées (les fenêtres natives prompt/confirm sont bloquées dans certaines applis) */
function askBox(html,def,isP){return new Promise(res=>{const box=document.createElement('div');box.className='confirm';
  box.innerHTML=`<div class="panel"><p>${esc(html)}</p>${isP?`<input type="text" class="askin" style="width:100%;margin:8px 0" value="${esc(def==null?'':String(def))}">`:''}<div class="row"><button class="btn ghost">Annuler</button><button class="btn">OK</button></div></div>`;
  const [no,ok]=box.querySelectorAll('button');const inp=box.querySelector('input');const done=v=>{box.remove();res(v)};
  no.onclick=()=>done(isP?null:false);ok.onclick=()=>done(isP?inp.value:true);if(inp)inp.onkeydown=e=>{if(e.key==='Enter')ok.click()};
  document.body.appendChild(box);if(inp){inp.focus();inp.select()}})}
function askP(t,d){return askBox(t,d,true)}
function askC(t){return askBox(t,null,false)}
function confirmBox(html,ok,fn){_cb=fn;const box=document.createElement('div');box.className='confirm';box.innerHTML=`<div class="panel"><p>${html}</p><div class="row"><button class="btn ghost" onclick="this.closest('.confirm').remove()">Annuler</button><button class="btn" onclick="this.closest('.confirm').remove();_cb&&_cb()">${ok}</button></div></div>`;document.body.appendChild(box)}
/* Transfert de sauvegarde : un code à copier d'un appareil (ou de l'artefact) vers l'appli */
function saveCode(){try{const lots={};Object.keys(S.lots||{}).forEach(k=>{const m=S.lots[k].filter(l=>l.status);if(m.length)lots[k]=m});const kr=[...new Set([...(S.entries||[]).map(e=>e.rid),...(S.claims||[]).map(c=>c.rid)])].map(i=>S.races[i]).filter(Boolean);const s=JSON.stringify(Object.assign({},S,{lots,_slim:1,races:[],_slimR:kr}));return 'CDO1:'+btoa(unescape(encodeURIComponent(s)))}catch(e){return ''}}
function openTransfer(importOnly){openSheet(`<h2>Transférer ma partie</h2>
  ${!importOnly&&S?`<div class="panel"><span class="lbl">1 · Copier ma partie</span><p class="small muted">Copie ce code, puis colle-le dans l'appli Casaque d'Or (ou sur un autre appareil) avec « Importer une partie ».</p>
  <textarea id="sc" readonly rows="4" style="width:100%;font:12px monospace;background:var(--field);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:8px">${saveCode()}</textarea>
  <button class="btn" onclick="const t=$('#sc');t.select();try{navigator.clipboard.writeText(t.value).then(()=>alertMsg('Code copié.'),()=>{document.execCommand('copy');alertMsg('Code copié.')})}catch(e){document.execCommand('copy');alertMsg('Code copié.')}">Copier le code</button></div>`:''}
  <div class="panel"><span class="lbl">${importOnly?'':'2 · '}Importer une partie</span><p class="small muted">Colle ici un code de sauvegarde. La partie en cours sur cet appareil sera remplacée.</p>
  <textarea id="ic" rows="4" placeholder="CDO1:…" style="width:100%;font:12px monospace;background:var(--field);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:8px"></textarea>
  <button class="btn" onclick="importSave($('#ic').value)">Importer</button></div>`)}
function importSave(code){try{code=(code||'').trim();if(!code.startsWith('CDO1:'))throw 0;const s=JSON.parse(decodeURIComponent(escape(atob(code.slice(5)))));if(!s||!s.stable||!s.horses)throw 0;
  S=s;if(S._slim){const kept=S.lots||{};S.lots={};delete S._slim;try{buildRealSales()}catch(e){}
    Object.keys(kept).forEach(k=>{if(S.lots[k]){kept[k].forEach(l=>{const i=S.lots[k].findIndex(x=>x.no===l.no);if(i>=0)S.lots[k][i]=l;else S.lots[k].push(l)})}else S.lots[k]=kept[k]})}if(S._slimR){const kr=S._slimR;delete S._slimR;S.progV=0;S.races=[];kr.forEach(r=>S.races[r.id]=r)}migrateProgram();save();closeSheet(true);U.screen='main';U.tab='home';applyReal();go(render);alertMsg('Partie importée : '+S.stable)}catch(e){alertMsg('Code invalide.')}}
async function renameStable(){const n=((await askP('Nouveau nom de ton écurie (affiché en haut de l\'appli)',S.stable))||'').trim().slice(0,32);if(!n||n===S.stable)return;S.stable=n;save();closeSheet(true);renderMain();alertMsg('Ton écurie s\'appelle maintenant '+n+'.')}
function openMenu(){openSheet(`<h2>Menu</h2><div class="sh-head">${silkSVG(S.silk,60)}<div><b>${esc(S.stable)}</b><p class="muted">Depuis le 16 novembre 2026 · semaine ${S.week} · version ${typeof APPV!=='undefined'?APPV:''}</p></div></div>
  <button class="btn ghost" onclick="renameStable()">Renommer mon écurie</button>
  <button class="btn ghost" onclick="closeSheet(true);renderStudio()">Modifier ma casaque</button>
  <button class="btn ghost" onclick="closeSheet(true);U.screen='title';go(render)">Écran titre</button>
  <button class="btn ghost" onclick="S.rt=!RT_ON();if(S.rt){S.rtInit=0;refreshRealWeek()}else{S.races=buildProgram()}save();closeSheet(true);renderMain()">Courses : ${RT_ON()?'vraies courses en temps réel ✓ (passer en mode rapide)':'mode rapide (passer aux vraies courses en temps réel)'}</button>
  <button class="btn ghost" onclick="shareGame()">Partager le jeu à un ami</button>
  <button class="btn ghost" onclick="openTransfer()">Transférer ma partie</button>
  <button class="link" onclick="openSheet(creditsHTML())">Crédits photos</button>
  <button class="btn ghost" onclick="confirmBox('Effacer cette partie et recommencer ?','Effacer',()=>{try{localStorage.removeItem(SAVE)}catch(e){};S=null;closeSheet(true);U.screen='title';go(render)})">Nouvelle partie</button>
  <div class="panel"><span class="lbl">Sources des données réelles</span><p class="small muted">Catalogues Arqana Autumn Sale et Vente d'Élevage 2026 (arqana.com). Statistiques 2026 des entraîneurs et jockeys (hipika.fr, d'après France Galop). Tarifs 2026 des étalons publiés par Juddmonte, Darley, Coolmore, Aga Khan Studs, Ballylinch et le Haras d'Etreham. Âges, aptitudes, estimations, pensions et frais de monte sont simulés.</p></div>`)}

/* ---------- Démarrage ---------- */
REAL.docs=ACHATS.map(d=>Object.assign({_id:d.id||(d.vente+'-'+d.lot)},d));REAL.ready=true;REAL.state='ok';
render();

function setPreg(id,sire){const h=H(id);sire=(sire||'').trim();h.pregUnknown=false;
  if(sire){const y=yearOf(sunday())+(sunday().getUTCMonth()>=6?1:0);h.preg={sire,due:addDays(mkD(y,1,1),rint(100)).getTime()};news(`${disp(h)} est pleine de ${sire}.`,'breed')}else h.preg=null;
  save();closeSheet(true);openHorse(id);renderMain()}

/* Temps réel : mise à jour du programme, courses dues, semaines écoulées */
function rtTick(first){if(!S)return;let k=0;checkBreaking();
  if(RT_ON()){refreshRealWeek();const d=runDueRealRaces();
    while(rtCanAdvance()&&realToday()>=now().getTime()+7*DAY&&k<8){advanceWeek();k++;refreshRealWeek()}
    save();if(d.length&&!first){U.screen='results';go(render);return}if(d.length||k){U.screen='results';go(render);return}}
  if(first)go(render);else if(U.screen==='main')renderMain()}
setInterval(()=>{try{if(S&&S.wk&&U.screen==='main')rtTick()}catch(e){}},5*60*1000);
