/* ===================== CINÉMATIQUES =====================
   Plans photo plein écran en format cinéma : bandes noires, mouvement de caméra lent (Ken Burns),
   fondus, grain, titres qui apparaissent. Touche l'écran pour passer au plan suivant. */
let CINE=null;
function cine(shots,done){
  if(CINE)CINE.end(true);
  const red=typeof reduce!=='undefined'&&reduce;
  const el=document.createElement('div');el.className='cine';el.setAttribute('role','dialog');el.setAttribute('aria-label','Cinématique');
  el.innerHTML=`<div class="cine-stage"></div><div class="cine-grain"></div><div class="cine-bar top"></div><div class="cine-bar bot"></div>
    <button class="cine-skip" type="button">Passer ▸▸</button><div class="cine-dots">${shots.map(()=>'<i></i>').join('')}</div>`;
  document.body.appendChild(el);document.body.classList.add('lock');
  const stage=el.querySelector('.cine-stage');let i=-1,tm=null,ended=false;
  const C={end(silent){if(ended)return;ended=true;clearTimeout(tm);el.classList.add('out');setTimeout(()=>{el.remove();if(!document.querySelector('.cine')&&sheet.hidden)document.body.classList.remove('lock')},red?0:600);CINE=null;if(!silent&&done)done()}};
  CINE=C;
  function next(){
    i++;if(i>=shots.length)return C.end();
    const s=shots[i];const m=PHOTOS[s.img]||{};const dur=red?Math.min(2600,s.dur||5200):(s.dur||5200);
    const from=s.from||[1.04,0,0],to=s.to||[1.16,-2,-1.5];
    const sh=document.createElement('div');sh.className='cine-shot'+(s.tone?' '+s.tone:'');
    const vm=s.vid?VIDEOS[s.vid]:null;const kb=red?'':`--f:scale(${from[0]}) translate(${from[1]}%,${from[2]}%);--t:scale(${to[0]}) translate(${to[1]}%,${to[2]}%);animation-duration:${dur+1400}ms`;
    sh.innerHTML=(s.vid&&PV[s.vid]?`<img class="vbg" src="${PH[s.img]||''}" alt="" style="object-position:${s.pos||m.pos||'50% 50%'}"><video class="${s.vtone||''}" src="${PV[s.vid]}" muted autoplay loop playsinline style="object-position:${s.vpos||'50% 50%'};${kb}"></video>`:`<img src="${PH[s.img]||''}" alt="" style="object-position:${s.pos||m.pos||'50% 50%'};${kb}">`)+`
      <div class="cine-txt ${s.align||'bl'}">${s.logo?`<img class="cine-logo" src="${LOGO}" alt="">`:''}${s.kicker?`<span class="ck">${s.kicker}</span>`:''}${s.title?`<h3 class="ct">${s.title}</h3>`:''}${s.sub?`<p class="cs">${s.sub}</p>`:''}${s.extra||''}</div>
      ${vm?`<span class="cine-cred">Film ${esc(vm.a)} · ${esc(vm.l)}</span>`:m.a?`<span class="cine-cred">Photo ${esc(m.a)} · ${esc(m.l)}</span>`:''}`;
    stage.appendChild(sh);const vv=sh.querySelector('video');if(vv){vv.onerror=()=>vv.remove();const pr=vv.play&&vv.play();if(pr&&pr.catch)pr.catch(()=>{})}
    requestAnimationFrame(()=>requestAnimationFrame(()=>sh.classList.add('in')));
    const old=[...stage.children].slice(0,-1);old.forEach(o=>{o.classList.add('leave');setTimeout(()=>o.remove(),1300)});
    el.querySelectorAll('.cine-dots i').forEach((d,k)=>d.classList.toggle('on',k<=i));
    if(s.fx==='flash')flashFx(el);if(s.fx==='gold')goldFx(el);
    clearTimeout(tm);tm=setTimeout(next,dur);
  }
  el.querySelector('.cine-skip').onclick=e=>{e.stopPropagation();C.end()};
  el.onclick=()=>next();
  el.tabIndex=-1;el.focus();el.onkeydown=e=>{if(e.key==='Escape')C.end();else if(e.key===' '||e.key==='Enter'||e.key==='ArrowRight'){e.preventDefault();next()}};
  next();return C;
}
function flashFx(el){const f=document.createElement('div');f.className='cine-flash';el.appendChild(f);setTimeout(()=>f.remove(),900)}
function goldFx(el){if(typeof reduce!=='undefined'&&reduce)return;const box=document.createElement('div');box.className='cine-confetti';
  for(let k=0;k<70;k++){const p=document.createElement('i');p.style.left=Math.random()*100+'%';p.style.animationDelay=(Math.random()*1.6)+'s';p.style.animationDuration=(2.4+Math.random()*2)+'s';p.style.background=['#f5c542','#ffe08a','#fff6d8','#c9962b'][k%4];p.style.transform=`rotate(${Math.random()*360}deg)`;box.appendChild(p)}
  el.appendChild(box);setTimeout(()=>box.remove(),5200)}
const silkBig=(silk,s)=>`<div class="cine-silk">${silkSVG(silk,s||84)}</div>`;

/* ---------- Les cinématiques du jeu ---------- */
/* Ouverture : l'histoire des courses, des premiers films jusqu'à l'Arc 2025, puis ta casaque. */
function cineIntro(done){
  const pend=U.pendingBuy;U.pendingBuy=null;done=done||(()=>{if(pend&&pend.length)cinePurchase(pend)});
  const D=4300;
  cine([
    {vid:'muybridge',img:'u1',vtone:'sepia',kicker:'1878',title:'Le premier galop<br>jamais filmé.',sub:'Depuis, on n’a jamais cessé de regarder courir les chevaux.',dur:5400,tone:'dark'},
    {img:'u112',kicker:'XIXe siècle',title:'Les premiers<br>steeple-chases.',dur:D,tone:'warm',from:[1.03,0,0],to:[1.14,-2,-1]},
    {vid:'derby1896',img:'u17',vtone:'sepia',kicker:'1896',title:'La foule, la poussière,<br>la ligne d’arrivée.',dur:5000},
    {img:'s26',kicker:'Longchamp · 1921',title:'Ksar gagne<br>l’Arc de Triomphe.',dur:D,tone:'sepia',from:[1.02,0,0],to:[1.14,-2,-1]},
    {img:'s61',kicker:'Auteuil · 1923',title:'Tout Paris au<br>Grand Steeple-Chase.',dur:D,tone:'sepia',from:[1.12,2,0],to:[1.02,-2,0]},
    {img:'h_ribot',kicker:'1955 · 1956',title:'Ribot,<br>deux Arcs, invaincu.',dur:D,tone:'sepia',from:[1.03,0,0],to:[1.12,0,-1]},
    {img:'u116',kicker:'Les années passent',title:'Les haies, les rivières,<br>les champions.',dur:D,tone:'warm',from:[1.04,-2,0],to:[1.14,2,0]},
    {img:'h_seastars',kicker:'2009',title:'Sea The Stars<br>écrase l’Arc.',dur:D,from:[1.1,0,0],to:[1.02,0,0]},
    {img:'s32',kicker:'2011',title:'Danedream<br>pour l’Allemagne.',dur:D,fx:'flash',from:[1.04,-2,0],to:[1.16,2,-1]},
    {img:'s14',kicker:'2014',title:'Trêve gagne l’Arc<br>pour la deuxième fois.',dur:D,from:[1.14,2,0],to:[1.03,-2,0]},
    {img:'h_goldenhorn',kicker:'2015',title:'Golden Horn.',dur:3600,from:[1.03,0,0],to:[1.13,0,-1]},
    {img:'h_tasso',kicker:'2021',title:'Torquator Tasso,<br>la surprise allemande.',dur:D,from:[1.12,0,0],to:[1.02,0,0]},
    {img:'h_bluestocking',kicker:'2024',title:'Bluestocking.',dur:3800,from:[1.03,0,0],to:[1.13,-1,-1]},
    {img:'u20',kicker:'Qatar Prix de l’Arc de Triomphe · 2025',title:'Daryz.',sub:'Le dernier nom gravé sur le trophée. Le prochain, ce sera peut-être le tien.',dur:6000,fx:'flash',from:[1.18,0,0],to:[1.04,0,0]},
    {img:'u63',kicker:'Novembre 2026 · ta casaque',title:esc(S.stable),sub:'Achète, entraîne, fais courir, fais naître. Le reste, c’est la piste qui le dira.',extra:silkBig(S.silk,96),dur:6400,align:'center',tone:'dark'},
  ],done);
}
function raceVenueImg(r){if(r.disc&&r.disc!=='P')return r.t==='Auteuil'?'s48':['u113','s50','s48'][r.d%3];if(/Arc/.test(r.n))return 'u20';if(r.c==='G1')return r.t==='ParisLongchamp'?'u20':'s32';return ['u2','u19','u6','u23'][r.d%4]}
function paddockImg(f){const h=S.horses.find(x=>x.id===f.hid);const ci=h?h.ci:0;const pool=COAT_PH[ci||0]||COAT_PH[0];return pool[(h?h.id:0)%pool.length]}
function cineRaceIntro(res,done){
  const r=res.r;const mine=res.lanes.filter(f=>f.hid);const g=r.c[0]==='G';const big=g||r.c==='L';
  const shots=[{img:raceVenueImg(r),kicker:`${esc(r.t)} · ${r.disc==='P'?'plat':r.disc==='H'?'haies':'steeple-chase'} · ${r.d} m`,title:esc(r.n),sub:`${g?'Groupe '+r.c[1]+' · ':''}${eur(r.tot)} · terrain ${esc(r.going.toLowerCase())}`,dur:4200,from:[1.04,0,0],to:[1.14,-2,-1]}];
  if(mine.length)shots.push({img:paddockImg(mine[0]),kicker:'Au rond de présentation',title:mine.map(f=>esc(f.name)).join(' · '),sub:mine.map(f=>f.jk?`monté par ${esc(f.jk)}`:'').filter(Boolean).join(' · '),extra:silkBig(S.silk,64),dur:big?4200:3200,from:[1.1,0,-1],to:[1.02,0,1]});
  if(big)shots.push({img:r.disc==='P'?'u111':'s61',kicker:'Les tribunes retiennent leur souffle',title:`${res.lanes.length} partants`,dur:3000,from:[1.04,0,0],to:[1.12,0,0]});
  shots.push({img:r.disc==='P'?'b62':'u116',kicker:r.disc==='P'?'Ils entrent dans les stalles':'Les élastiques se lèvent',title:'Partis !',dur:2600,fx:'flash',from:[1.04,0,0],to:[1.14,0,0]});
  cine(shots,done);
}
function cineVictory(res,f){
  const r=res.r;const g1=r.c==='G1';const J_=r.disc!=='P';
  const shots=[];
  shots.push({img:J_?'u113':'u4',kicker:r.c[0]==='G'?`Groupe ${r.c[1]} · ${esc(r.t)}`:esc(r.t),title:'Victoire !',sub:`${esc(f.name)} gagne le ${esc(r.n)}`,dur:3800,fx:'flash',from:[1.18,2,0],to:[1.06,-2,0]});
  shots.push({img:g1?'h_bluestocking':'u10',kicker:'Au rond des vainqueurs',title:esc(f.name),sub:`${f.jk?'Avec '+esc(f.jk)+' · ':''}+${eur(f.prize*.85)} pour l’écurie`,extra:silkBig(S.silk,80),dur:5200,fx:'gold',align:'center',tone:'dark',from:[1.04,0,0],to:[1.14,0,-2]});
  if(g1)shots.push({img:'s18',kicker:'La remise du trophée',title:`${esc(S.stable)}<br>gagnante de Groupe 1`,dur:4800,fx:'gold',align:'center',from:[1.03,0,0],to:[1.12,0,-1]});
  cine(shots);
}
function cinePurchase(list,done){
  const shots=[{img:'s87',kicker:(list[0]&&list[0].house)||'Arqana · Deauville',title:'Adjugé !',sub:list.length>1?`${list.length} lots pour ${esc(S.stable)}`:'',dur:3400,fx:'flash',from:[1.1,0,0],to:[1.02,0,0]}];
  list.slice(0,4).forEach((x,i)=>shots.push({img:x.kind==='F'?'u42':x.kind==='J'?'u48':x.kind==='Y'||x.kind==='YO'?'u50':x.kind==='ST'||x.kind==='O'?'u113':['u40','u38','u25'][i%3],kicker:`Lot ${lot3(x.no)} · ${esc(x.sale)}`,title:esc(x.name),sub:`${esc(x.sub)} · ${eur(x.price)}`,extra:silkBig(S.silk,64),dur:3800,from:[1.03,0,0],to:[1.13,-2,0]}));
  shots.push({img:'u98',kicker:'Direction l’écurie',title:'Bienvenue<br>à la maison.',dur:3600,from:[1.02,0,0],to:[1.1,0,-1]});
  cine(shots,done);
}
function cineBirth(f,done){
  const m=S.horses.find(h=>h.id===f.mare);
  cine([
    {img:'u72',kicker:fd(now(),{day:'numeric',month:'long',year:'numeric'}),title:'Cette nuit,<br>au haras…',dur:4000,tone:'warm',from:[1.02,0,0],to:[1.12,-1,-2]},
    {img:'u52',kicker:'Une naissance',title:`${f.sex==='F'?'Une pouliche':'Un poulain'} ${coatTxt(f)}`,sub:`par ${esc(f.sire)} et ${esc(m?m.name:f.dam)}${f.marks?marksTxt(f):''}`,dur:5200,fx:'gold',from:[1.12,2,0],to:[1.02,-1,0]},
    {img:'u64',kicker:'Dans deux ans',title:'Peut-être<br>un champion.',dur:4600,tone:'warm'},
  ],done);
}
