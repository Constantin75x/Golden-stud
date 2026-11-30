/* ===================== VRAIES PHOTOS (Wikimedia Commons, licences libres) =====================
   PH (données des images) est injecté par build.py. Ces fonctions remplacent les décors dessinés. */
const PHOTOS={
 s32:{t:'Danedream gagne le Prix de l\'Arc de Triomphe 2011, Longchamp',a:'Charles Roffey',l:'CC BY-SA 2.0',pos:'40% 55%'},
 s14:{t:'La Garde républicaine au Qatar Prix de l\'Arc de Triomphe 2014',a:'Copyleft',l:'CC BY-SA 4.0',pos:'50% 55%'},
 s18:{t:'Remise du trophée, Qatar Prix de l\'Arc de Triomphe 2014',a:'Copyleft',l:'CC BY-SA 4.0',pos:'50% 45%'},
 s21:{t:'Arrivée du Grand Prix de l\'Arc de Triomphe, années 1920',a:'Agence Meurisse (Gallica)',l:'Domaine public',pos:'40% 50%'},
 s26:{t:'Ksar, gagnant de l\'Arc de Triomphe 1921',a:'Agence Rol (Gallica)',l:'Domaine public',pos:'45% 45%'},
 s61:{t:'Le public du Grand Steeple-Chase, Auteuil 1923',a:'Agence Rol (Gallica)',l:'Domaine public',pos:'50% 50%'},
 s48:{t:'Grand Steeple-Chase de Paris 2025, Auteuil et la tour Eiffel',a:'Mel22',l:'CC BY-SA 4.0',pos:'33% 55%'},
 s50:{t:'Le saut du Grand Steeple-Chase de Paris 2025',a:'Mel22',l:'CC BY-SA 4.0',pos:'55% 60%'},
 s40:{t:'Un gris au rond, Grand Steeple-Chase de Paris 2025',a:'Mel22',l:'CC BY-SA 4.0',pos:'55% 50%'},
 s87:{t:'L\'entrée d\'Arqana, Deauville',a:'toitoinebzh',l:'CC BY-SA 4.0',pos:'50% 60%'},
 hero:{t:'Prix de Diane 2013, Chantilly',a:'Diliff',l:'CC BY-SA 3.0',pos:'50% 50%'},
 auteuil:{t:'Les tribunes d\'Auteuil, Paris',a:'Guilhem Vellut',l:'CC BY 2.0',pos:'50% 55%'},
 b62:{t:'Chevaux dans les stalles de départ, Iffezheim',a:'Gerd Eichmann',l:'CC BY-SA 4.0',pos:'40% 55%'},
 b70:{t:'Pur-sang gris avant la course, Iffezheim',a:'Gerd Eichmann',l:'CC BY-SA 4.0',pos:'50% 50%'},
 h_ribot:{t:'Ribot, double vainqueur de l’Arc (1955, 1956)',a:'auteur inconnu',l:'Domaine public',pos:'18% 45%'},
 h_seastars:{t:'Sea The Stars, vainqueur de l’Arc 2009, à York',a:'S Parrott',l:'CC BY-SA 3.0',pos:'28% 40%'},
 h_goldenhorn:{t:'Golden Horn, vainqueur de l’Arc 2015',a:'Sjp22',l:'CC BY-SA 4.0',pos:'50% 40%'},
 h_tasso:{t:'Torquator Tasso au rond de Longchamp, Arc 2021',a:'Pabloleboss',l:'CC BY-SA 4.0',pos:'45% 55%'},
 h_bluestocking:{t:'Bluestocking, vainqueur de l’Arc 2024',a:'France Sire',l:'CC BY 3.0',pos:'30% 45%'},
 u10:{t:'Jockey au galop sous le ciel',a:'Unsplash',l:'Licence Unsplash',pos:'55% 50%'},
 u20:{t:'Course devant la banderole de l’Arc de Triomphe',a:'Unsplash',l:'Licence Unsplash',pos:'45% 55%'},
 u2:{t:'Le peloton de face',a:'Unsplash',l:'Licence Unsplash',pos:'50% 50%'},
 u1:{t:'Galop en noir et blanc',a:'Unsplash',l:'Licence Unsplash',pos:'55% 45%'},
 u4:{t:'Pur-sang en pleine course',a:'Unsplash',l:'Licence Unsplash',pos:'50% 40%'},
 u6:{t:'Alezan au galop',a:'Unsplash',l:'Licence Unsplash',pos:'45% 55%'},
 u17:{t:'La ligne d’arrivée en noir et blanc',a:'Unsplash',l:'Licence Unsplash',pos:'50% 50%'},
 u19:{t:'Le peloton dans le tournant',a:'Unsplash',l:'Licence Unsplash',pos:'50% 50%'},
 u23:{t:'Deux chevaux à la lutte',a:'Unsplash',l:'Licence Unsplash',pos:'50% 50%'},
 u25:{t:'Portrait d’un alezan',a:'Unsplash',l:'Licence Unsplash',pos:'40% 50%'},
 u38:{t:'Pur-sang bai au pré',a:'Unsplash',l:'Licence Unsplash',pos:'50% 40%'},
 u40:{t:'Portrait d’un bai',a:'Unsplash',l:'Licence Unsplash',pos:'40% 40%'},
 u41:{t:'Alezan au pré',a:'Unsplash',l:'Licence Unsplash',pos:'40% 45%'},
 u42:{t:'Poulain alezan',a:'Unsplash',l:'Licence Unsplash',pos:'55% 55%'},
 u45:{t:'Poulain au pré',a:'Unsplash',l:'Licence Unsplash',pos:'45% 40%'},
 u48:{t:'Jument et son poulain',a:'Unsplash',l:'Licence Unsplash',pos:'45% 55%'},
 u50:{t:'Poulain qui broute',a:'Unsplash',l:'Licence Unsplash',pos:'50% 55%'},
 u52:{t:'Jument et son poulain',a:'Unsplash',l:'Licence Unsplash',pos:'40% 55%'},
 u63:{t:'Chevaux au lever du soleil',a:'Unsplash',l:'Licence Unsplash',pos:'65% 55%'},
 u64:{t:'Chevaux au galop dans la lumière',a:'Unsplash',l:'Licence Unsplash',pos:'40% 50%'},
 u72:{t:'Chevaux au coucher du soleil',a:'Unsplash',l:'Licence Unsplash',pos:'50% 60%'},
 u73:{t:'Troupeau à l’heure dorée',a:'Unsplash',l:'Licence Unsplash',pos:'50% 60%'},
 u75:{t:'Pré dans la poussière dorée',a:'Unsplash',l:'Licence Unsplash',pos:'50% 55%'},
 u82:{t:'L’allée des boxes',a:'Unsplash',l:'Licence Unsplash',pos:'50% 55%'},
 u83:{t:'Un cheval à la porte de son box',a:'Unsplash',l:'Licence Unsplash',pos:'40% 45%'},
 u87:{t:'Alezan à la fenêtre de son box',a:'Unsplash',l:'Licence Unsplash',pos:'40% 40%'},
 u88:{t:'Bai dans son box',a:'Unsplash',l:'Licence Unsplash',pos:'45% 45%'},
 u98:{t:'Un cheval et son lad',a:'Unsplash',l:'Licence Unsplash',pos:'60% 50%'},
 u111:{t:'Un hippodrome vu du ciel',a:'Unsplash',l:'Licence Unsplash',pos:'50% 50%'},
 u112:{t:'Steeple-chase, peinture ancienne',a:'Unsplash',l:'Licence Unsplash',pos:'45% 50%'},
 u113:{t:'Steeple-chase, le saut',a:'Unsplash',l:'Licence Unsplash',pos:'40% 50%'},
 u116:{t:'Steeple-chase d’autrefois',a:'Unsplash',l:'Licence Unsplash',pos:'50% 55%'},
};
const VIDEOS={
 muybridge:{t:'The Horse in Motion (1878), animé',a:'Eadweard Muybridge',l:'Domaine public'},
 derby1896:{t:'The Derby, Epsom 1896',a:'Robert W. Paul',l:'Domaine public'},
};
const SCENE_PH={train:'u64',home:'u20',races:'u2',stable:'u82',sales:'s87',stud:'u73',money:'u111',jumps:'u113',setup:'u63',title:'s14'};
function phImg(k,o){o=o||{};const m=PHOTOS[k];if(!m||!PH[k])return '';
  return `<img src="${PH[k]}" alt="${esc(m.t)}" loading="lazy" style="object-position:${o.pos||m.pos};${o.filter?'filter:'+o.filter+';':''}${o.zoom?'transform:scale('+o.zoom+');transform-origin:'+(o.origin||'50% 50%')+';':''}">`}
function credit(k){const m=PHOTOS[k];return m?`<span class="cred">Photo ${esc(m.a)} · ${esc(m.l)}</span>`:''}
function scene(kind){const k=SCENE_PH[kind]||'hero';return `<div class="scene ph ph-${kind}">${phImg(k)}${credit(k)}</div>`}
/* Couleur de robe : on garde la photo, on l'étalonne selon la robe (bai, alezan, gris, bai brun, noir) */
/* Photo choisie selon la robe et l'âge : bai, alezan, gris, bai brun, noir */
const COAT_PH=[['u40','u38','u88','u4'],['u25','u41','u87','u6'],['s40','b70'],['u83','u88'],['u83']];
function horsePhoto(look,o){o=o||{};look=look||{};let k,opt={};
  const s=Math.abs((look.mark||0)*31+(look.socks||0)*7+(o.seed||0));const age=look.age;
  if(look.foal||age===0){k=['u42','u45','u50'][s%3]}
  else if(look.st==='broodmare'||o.w===170){k=['u48','u52'][s%2]}
  else if(age===1)k=['u50','u42'][s%2];
  else if(o.night)k='s87';
  else{const pool=COAT_PH[look.ci||0]||COAT_PH[0];k=pool[s%pool.length]}
  if(look.ci===4)opt.filter='brightness(.75) contrast(1.1)';
  return `<div class="photo real ${o.cls||''}">${phImg(k,opt)}<div class="photo-glare"></div></div>`;
}
function foalBadge(){return `<div class="foal-badge">${phImg('u45',{pos:'45% 35%'})}</div>`}
function creditsHTML(){return `<span class="lbl">Crédits photos et vidéos</span><div class="card credits">${Object.keys(VIDEOS).map(k=>`<p class="small"><b>Vidéo · ${esc(VIDEOS[k].t)}</b><br><span class="muted">${esc(VIDEOS[k].a)} · ${esc(VIDEOS[k].l)} · Wikimedia Commons</span></p>`).join('')}${Object.keys(PHOTOS).map(k=>`<p class="small"><b>${esc(PHOTOS[k].t)}</b><br><span class="muted">${esc(PHOTOS[k].a)} · ${esc(PHOTOS[k].l)}${PHOTOS[k].a==='Unsplash'?'':' · Wikimedia Commons'}</span></p>`).join('')}<p class="muted small">Photos libres de droits redimensionnées. Les chevaux du jeu sont illustrés par des photos d'autres chevaux.</p></div>`}
