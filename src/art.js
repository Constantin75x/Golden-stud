/* ===================== ILLUSTRATIONS ===================== */
/* Portrait de cheval de profil (tête à droite), robe, marques, couverture aux couleurs de la casaque. */
const COATART={
 0:{b:'#7a4321',h:'#a15d31',d:'#3a1d0c',m:'#1b100a',name:'bai'},
 1:{b:'#b0612a',h:'#d4874a',d:'#6e3412',m:'#8c4a1e',name:'alezan'},
 2:{b:'#b9b8b2',h:'#e2e1dc',d:'#7d7c77',m:'#5f5e5a',name:'gris'},
 3:{b:'#4a2a17',h:'#6d4129',d:'#1f110a',m:'#120a06',name:'bai brun'},
 4:{b:'#262220',h:'#4a4442',d:'#0e0c0b',m:'#0b0a09',name:'noir'},
};
let artId=0;
function horseArt(o){
  o=Object.assign({ci:0,mark:0,socks:0,rug:null,w:240,foal:false,pose:'stand',bg:false},o);
  const c=COATART[o.ci]||COATART[0],id='ha'+(artId++);
  const legs=o.foal?1.18:1;
  /* jambes : (x hanche, y départ, sens) ; dessinées en chemins séparés */
  const leg=(x,top,hock,col,sock)=>{
    const L=(v)=>top+(v-top)*legs;
    const path=hock
      ?`M${x-12},${top} C${x-16},${L(top+30)} ${x-20},${L(212)} ${x-15},${L(222)} L${x-10},${L(262)} L${x-8},${L(272)} L${x+6},${L(272)} L${x+4},${L(262)} L${x+2},${L(222)} C${x+6},${L(205)} ${x+10},${L(190)} ${x+14},${top}Z`
      :`M${x-10},${top} C${x-12},${L(195)} ${x-11},${L(210)} ${x-9},${L(222)} L${x-8},${L(262)} L${x-7},${L(272)} L${x+7},${L(272)} L${x+6},${L(262)} L${x+5},${L(222)} C${x+7},${L(210)} ${x+9},${L(190)} ${x+11},${top}Z`;
    const hoofY=L(272);
    return `<path d="${path}" fill="${col}"/>${sock?`<path d="M${x-9},${L(250)} L${x+7},${L(250)} L${x+7},${hoofY-2} L${x-8},${hoofY-2}Z" fill="#f2efe8"/>`:''}<path d="M${x-9},${hoofY-3} L${x+8},${hoofY-3} L${x+9},${hoofY+5} L${x-10},${hoofY+5}Z" fill="#2a221d"/>`;
  };
  const s=o.socks;
  const far=leg(126,170,true,c.d,s&4)+leg(240,170,false,c.d,s&8);
  const near=leg(108,165,true,`url(#${id}b)`,s&1)+leg(256,168,false,`url(#${id}b)`,s&2);
  const body=`M100,118 C96,104 112,94 130,94 C150,94 168,102 190,101 C208,100 220,90 236,86 C250,74 266,52 280,40 C284,34 289,28 292,26 C294,30 293,35 292,38 C300,40 310,48 318,60 C326,72 336,86 340,96 C342,102 338,108 330,108 C322,108 314,104 306,100 C300,106 294,116 286,126 C278,136 272,150 266,162 C262,172 258,178 252,182 C240,186 220,186 200,186 C180,186 160,186 146,182 C132,178 116,170 106,156 C98,144 98,130 100,118Z`;
  const mane=`M236,86 C250,74 266,52 280,40 C286,34 290,30 292,26 C286,40 280,52 270,64 C260,78 250,90 240,96Z`;
  const tail=`M102,112 C86,118 76,140 74,168 C72,196 78,220 84,236 C90,222 94,200 96,178 C98,158 104,138 110,124Z`;
  const markP=o.mark===1?`<path d="M309,58 l4,-3 l3,4 l-4,3z" fill="#f2efe8"/>`:o.mark===2?`<path d="M307,56 C312,54 315,58 316,62 C322,74 330,86 334,98 C330,100 326,100 324,96 C318,84 312,72 307,56Z" fill="#f2efe8"/>`:o.mark===3?`<path d="M306,54 C314,52 318,58 320,64 C328,78 336,90 338,100 C332,104 324,102 320,96 C314,84 308,70 306,54Z" fill="#f2efe8"/>`:'';
  const rug=o.rug?`<g clip-path="url(#${id}c)"><path d="M128,98 C160,104 200,104 236,88 L254,180 C220,188 170,188 136,180Z" fill="${o.rug.b}"/><path d="M128,98 C160,104 200,104 236,88 L240,104 C204,118 160,118 130,112Z" fill="${o.rug.pc}" opacity=".95"/><path d="M136,172 C170,180 220,180 252,172 L254,182 C220,190 170,190 136,182Z" fill="${o.rug.pc}"/></g>`:'';
  const W=o.w,Hh=Math.round(o.w*300/400);
  return `<svg class="horse-art" xmlns="http://www.w3.org/2000/svg" viewBox="${o.foal?'60 -10 300 310':'50 0 320 300'}" width="${W}" height="${Hh}" aria-hidden="true"><defs>
   <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.h}"/><stop offset=".55" stop-color="${c.b}"/><stop offset="1" stop-color="${c.d}"/></linearGradient>
   <radialGradient id="${id}s" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
   <radialGradient id="${id}m" cx=".4" cy=".35" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
   <filter id="${id}g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
   <clipPath id="${id}c"><path d="${body}"/></clipPath></defs>
   <ellipse cx="190" cy="${276+(legs-1)*130}" rx="120" ry="10" fill="url(#${id}s)"/>
   <path d="${tail}" fill="${c.m}"/>${far}
   <path d="${body}" fill="url(#${id}b)"/>
   <g clip-path="url(#${id}c)">
     <ellipse cx="238" cy="128" rx="34" ry="40" fill="url(#${id}m)"/><ellipse cx="138" cy="122" rx="40" ry="38" fill="url(#${id}m)"/>
     <path d="M100,170 C150,196 220,196 270,170 L270,200 L100,200Z" fill="${c.d}" opacity=".55"/>
     <path d="M110,104 C150,98 200,104 236,90 C258,70 276,46 292,30" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="5" filter="url(#${id}g)"/>
     <path d="M226,112 C232,134 236,152 232,176" fill="none" stroke="${c.d}" stroke-opacity=".35" stroke-width="3" filter="url(#${id}g)"/>
     <path d="M160,112 C150,132 150,150 160,172" fill="none" stroke="${c.d}" stroke-opacity=".25" stroke-width="3" filter="url(#${id}g)"/>
   </g>
   ${rug}${near}
   <path d="${mane}" fill="${c.m}"/><path d="M290,30 C298,34 302,40 300,48 C296,42 292,38 288,36Z" fill="${c.m}"/>
   ${markP}
   <ellipse cx="303" cy="62" rx="4" ry="3.4" fill="#120c08"/><path d="M298,59 q5,-4 10,0" stroke="#120c08" stroke-width="1.2" fill="none"/><circle cx="304.5" cy="60.8" r="1.2" fill="#fff" opacity=".9"/>
   <path d="M322,92 C326,96 330,100 336,100" stroke="#000" stroke-opacity=".25" stroke-width="2" fill="none"/>
   <path d="M331,96 q4,1 5,5" stroke="#120c08" stroke-width="2" fill="none"/>
   <path d="M290,28 L284,12 L296,24Z" fill="${c.b}"/>
  </svg>`;
}
const horseLook=h=>({ci:h.ci||0,mark:(h.id*7)%4,socks:((h.id*13)%16)&((h.id%3)?5:0),st:h.bmare||h.preg||h.pregUnknown?'broodmare':h.status,age:(typeof curY==='function'?curY():2026)-(h.born||2020)});
/* Scènes d'en-tête (SVG plein largeur) */
function scene(kind){
  const id='sc'+(artId++);
  const sky={home:['#8fc4e8','#d9ecf5'],stable:['#f2c38b','#f7e3c4'],sales:['#2b3446','#566079'],stud:['#9fd0ea','#e5f3e9'],races:['#86b9e0','#d6e9f3'],money:['#c9d6c2','#eef2e6']}[kind]||['#8fc4e8','#d9ecf5'];
  const grass='#4f8a3c',grass2='#3f7431';
  let fg='';
  if(kind==='home'||kind==='races'){
    fg=`<rect x="0" y="118" width="800" height="12" fill="#5a7fa0" opacity=".55"/>
    <g transform="translate(470,64)"><path d="M0,60 L0,20 L20,4 L300,4 L320,20 L320,60Z" fill="#efe9dc"/><path d="M-6,22 L326,22 L320,12 L0,12Z" fill="#7a2f2a"/>${[...Array(10)].map((_,i)=>`<rect x="${14+i*30}" y="28" width="18" height="26" fill="#3a4a5a" opacity=".55"/>`).join('')}<rect x="0" y="54" width="320" height="6" fill="#d8d0bf"/></g>
    <path d="M0,132 C200,124 600,124 800,132 L800,200 L0,200Z" fill="${grass}"/>
    <path d="M0,150 C220,142 580,142 800,150 L800,200 L0,200Z" fill="${grass2}"/>
    <g stroke="#fbfaf6" stroke-width="3">${[...Array(41)].map((_,i)=>`<line x1="${i*20}" y1="138" x2="${i*20}" y2="152"/>`).join('')}<line x1="0" y1="140" x2="800" y2="140"/></g>
    <g transform="translate(150,186) scale(.32)">${horseSil('#2c1a10')}</g><g transform="translate(230,190) scale(.3)">${horseSil('#5a2d14')}</g>`;
  }else if(kind==='stable'){
    fg=`<path d="M0,140 L800,140 L800,200 L0,200Z" fill="#a9a08a"/>
    <g transform="translate(120,40)"><path d="M0,40 L260,40 L260,110 L0,110Z" fill="#f3ead8"/><path d="M-14,44 L130,-6 L274,44Z" fill="#6b4a33"/>
    ${[0,1,2,3].map(i=>`<g transform="translate(${16+i*62},52)"><rect width="44" height="58" fill="#5b3a26"/><rect y="0" width="44" height="26" fill="#2a1a10"/><path d="M4,34 L40,34 M4,46 L40,46" stroke="#7a5236" stroke-width="3"/></g>`).join('')}
    ${[0,1,2,3,4].map(i=>`<line x1="${i*65}" y1="40" x2="${i*65}" y2="110" stroke="#4a3020" stroke-width="5"/>`).join('')}<line x1="0" y1="40" x2="260" y2="40" stroke="#4a3020" stroke-width="5"/>
    <g transform="translate(150,-6)"><rect x="-10" y="-20" width="20" height="22" fill="#6b4a33"/><circle cx="0" cy="-10" r="6" fill="#f3ead8"/></g></g>
    <g transform="translate(560,30)"><path d="M0,30 C40,-10 120,-10 160,30 C170,60 150,90 120,100 L40,100 C10,90 -10,60 0,30Z" fill="#4f7d3a"/><rect x="74" y="90" width="12" height="20" fill="#5b3a26"/>${[[30,40],[70,24],[110,44],[60,64],[120,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#d63a2f"/>`).join('')}</g>`;
  }else if(kind==='sales'){
    fg=`<g transform="translate(140,30)"><path d="M0,60 L520,60 L520,150 L0,150Z" fill="#e9e2d2"/><path d="M-20,64 L260,0 L540,64Z" fill="#3d3f4a"/>
    ${[...Array(7)].map((_,i)=>`<path d="M${30+i*70},150 L${30+i*70},100 A25,25 0 0 1 ${80+i*70},100 L${80+i*70},150Z" fill="#f5c542" opacity=".85"/>`).join('')}
    <text x="260" y="88" text-anchor="middle" font-family="Saira Condensed, sans-serif" font-weight="800" font-size="22" letter-spacing="6" fill="#3d3f4a">VENTES · DEAUVILLE</text></g>
    <rect x="0" y="180" width="800" height="20" fill="#2c2620"/><ellipse cx="400" cy="196" rx="260" ry="14" fill="#8a7a5e"/>`;
  }else if(kind==='stud'){
    fg=`<path d="M0,110 C150,90 300,96 420,112 C560,128 680,104 800,98 L800,200 L0,200Z" fill="#6ea152"/>
    <path d="M0,140 C200,128 600,128 800,140 L800,200 L0,200Z" fill="${grass}"/>
    <g stroke="#fbfaf6" stroke-width="4">${[...Array(21)].map((_,i)=>`<line x1="${i*40}" y1="132" x2="${i*40}" y2="160"/>`).join('')}<line x1="0" y1="138" x2="800" y2="138"/><line x1="0" y1="150" x2="800" y2="150"/></g>
    <g transform="translate(560,60)"><path d="M0,40 L120,40 L120,90 L0,90Z" fill="#f3ead8"/><path d="M-8,42 L60,6 L128,42Z" fill="#7a3a2a"/>${[0,1,2].map(i=>`<line x1="${i*60}" y1="40" x2="${i*60}" y2="90" stroke="#4a3020" stroke-width="4"/>`).join('')}<path d="M0,40 L120,90 M120,40 L0,90" stroke="#4a3020" stroke-width="3"/></g>
    <g transform="translate(250,118) scale(.36)">${horseSil('#5a2d14')}</g><g transform="translate(330,138) scale(.22)">${horseSil('#7a4321')}</g>`;
  }else{
    fg=`<path d="M0,140 C200,128 600,128 800,140 L800,200 L0,200Z" fill="${grass}"/>`;
  }
  return `<svg class="scene" viewBox="0 0 800 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
  <rect width="800" height="200" fill="url(#${id})"/>${kind!=='sales'?`<circle cx="690" cy="40" r="22" fill="#fff6d8" opacity=".9"/><g fill="#fff" opacity=".8"><ellipse cx="160" cy="40" rx="50" ry="12"/><ellipse cx="200" cy="34" rx="34" ry="12"/><ellipse cx="420" cy="56" rx="40" ry="9"/></g>`:''}${fg}
  <rect width="800" height="200" fill="url(#${id}f)" opacity="0"/></svg>`;
}
/* petite silhouette de cheval au galop pour les décors (origine en bas à gauche) */
function horseSil(col){return `<path transform="translate(0,-160)" d="M20,80 C40,60 80,58 120,62 C150,48 170,30 190,20 L200,10 L204,22 C214,26 226,40 232,52 C222,56 212,54 204,50 C198,60 190,72 186,84 C190,100 210,118 236,128 L232,138 C208,130 186,118 172,104 C160,110 140,112 120,110 C110,124 92,140 70,156 L62,148 C78,134 92,120 100,104 C80,104 60,110 40,126 C30,140 20,152 6,160 L0,152 C12,140 20,124 30,110 C20,104 14,92 20,80Z" fill="${col}"/>`}

/* Portrait façon photo de catalogue : fond flouté (bokeh), sol, lumière, grain */
function horsePhoto(look,o){
  o=o||{};const id='hp'+(artId++);const seed=(look.mark*31+look.socks*7+look.ci*13+(o.seed||0))%97;
  const pal=o.night?['#1b2a3a','#34465a','#c9a24a']:o.winter?['#9fb2bf','#d7dde0','#ffffff']:['#9cc7a0','#e4efd2','#fff6c9'];
  const dots=[...Array(14)].map((_,i)=>{const x=(seed*37+i*61)%400,y=20+((seed*17+i*43)%120),r=10+((i*7+seed)%22);return `<circle cx="${x}" cy="${y}" r="${r}" fill="${i%3?pal[2]:'#ffffff'}" opacity="${.12+((i*5)%7)/40}"/>`}).join('');
  return `<div class="photo ${o.cls||''}"><svg class="photo-bg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
   <linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pal[0]}"/><stop offset=".62" stop-color="${pal[1]}"/><stop offset=".62" stop-color="#6c9a4c"/><stop offset="1" stop-color="#2f5a26"/></linearGradient>
   <filter id="${id}b"><feGaussianBlur stdDeviation="9"/></filter>
   <radialGradient id="${id}v" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
   <filter id="${id}n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .08 0"/></filter></defs>
   <rect width="400" height="300" fill="url(#${id}a)"/>
   <g filter="url(#${id}b)"><path d="M0,150 C60,120 120,140 180,118 C240,96 300,130 400,112 L400,190 L0,190Z" fill="#3f6b3a" opacity=".85"/><path d="M0,170 L400,170 L400,186 L0,186Z" fill="#f4f1e8" opacity=".7"/>${dots}</g>
   <rect width="400" height="300" fill="url(#${id}v)"/><rect width="400" height="300" filter="url(#${id}n)"/>
  </svg>${horseArt(Object.assign({},look,{w:o.w||340}))}<div class="photo-glare"></div></div>`;
}

/* ===================== DÉCORS DÉTAILLÉS ===================== */
function rnd(seed){let s=seed;return()=>{s=(s*9301+49297)%233280;return s/233280}}
function crowd(x,y,w,rows,seed){const r=rnd(seed),C=['#e8d9c4','#2b3a55','#b23a32','#f2c94c','#1f6b4a','#ffffff','#6b4a8a','#d98b5f'];let o='';
  for(let j=0;j<rows;j++)for(let i=0;i<w/5;i++){const px=x+i*5+r()*2,py=y+j*6+r()*1.5;o+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="1.8" fill="${C[Math.floor(r()*C.length)]}"/>`}return o}
function trees(y,n,seed,col,h){const r=rnd(seed);let o='';for(let i=0;i<n;i++){const x=i*(800/n)+r()*20-10,s=h*(.7+r()*.6);o+=`<ellipse cx="${x.toFixed(0)}" cy="${(y-s*.6).toFixed(0)}" rx="${(s*.55).toFixed(0)}" ry="${(s*.7).toFixed(0)}" fill="${col}"/>`}return o}
function scene(kind){
  const id='sc'+(artId++);
  const P={
    home:{sky:['#5e9fd6','#cfe6f2','#f8e9c8'],sun:[650,58,'#fff3cf'],hill:'#7fa88f'},
    races:{sky:['#4f8fcb','#bfdcee','#eef1df'],sun:[150,50,'#fff7dc'],hill:'#7c9f8a'},
    stable:{sky:['#d9874a','#f2c48c','#fae6c6'],sun:[620,92,'#fff0c2'],hill:'#9a8f63'},
    sales:{sky:['#0e1426','#26314f','#4b4063'],sun:null,hill:'#1d2638'},
    stud:{sky:['#78b4de','#cfe8f0','#f1f4dc'],sun:[120,46,'#fffbe6'],hill:'#8db58a'},
    money:{sky:['#20160f','#3a2717','#4d3420'],sun:null,hill:'#2a1d13'},
  }[kind]||{sky:['#5e9fd6','#cfe6f2','#f8e9c8'],sun:[650,58,'#fff3cf'],hill:'#7fa88f'};
  const defs=`<linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.sky[0]}"/><stop offset=".6" stop-color="${P.sky[1]}"/><stop offset="1" stop-color="${P.sky[2]}"/></linearGradient>
   <radialGradient id="${id}g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${P.sun?P.sun[2]:'#fff'}" stop-opacity=".95"/><stop offset=".25" stop-color="${P.sun?P.sun[2]:'#fff'}" stop-opacity=".45"/><stop offset="1" stop-color="${P.sun?P.sun[2]:'#fff'}" stop-opacity="0"/></radialGradient>
   <linearGradient id="${id}gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa154"/><stop offset="1" stop-color="#2e5a28"/></linearGradient>
   <filter id="${id}b2"><feGaussianBlur stdDeviation="2"/></filter><filter id="${id}b5"><feGaussianBlur stdDeviation="5"/></filter>
   <radialGradient id="${id}v" cx=".5" cy=".4" r=".8"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
   <linearGradient id="${id}fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#07130e" stop-opacity="0"/><stop offset="1" stop-color="#07130e" stop-opacity=".9"/></linearGradient>`;
  let bg=`<rect width="800" height="260" fill="url(#${id}s)"/>`;
  if(P.sun)bg+=`<circle cx="${P.sun[0]}" cy="${P.sun[1]}" r="120" fill="url(#${id}g)"/><circle cx="${P.sun[0]}" cy="${P.sun[1]}" r="16" fill="#fffdf2"/>
    <g filter="url(#${id}b5)" fill="#fff" opacity=".75"><ellipse cx="180" cy="46" rx="80" ry="14"/><ellipse cx="230" cy="38" rx="50" ry="14"/><ellipse cx="470" cy="70" rx="70" ry="10"/><ellipse cx="760" cy="30" rx="60" ry="10"/></g>
    <g opacity=".14" fill="#fff"><path d="M${P.sun[0]},${P.sun[1]} L${P.sun[0]-260},260 L${P.sun[0]-180},260Z"/><path d="M${P.sun[0]},${P.sun[1]} L${P.sun[0]-60},260 L${P.sun[0]+20},260Z"/></g>`;
  else bg+=[...Array(40)].map((_,i)=>{const r=rnd(i+7);return `<circle cx="${(r()*800).toFixed(0)}" cy="${(r()*90).toFixed(0)}" r="${(r()*1.3+.3).toFixed(1)}" fill="#fff" opacity="${(r()*.7+.2).toFixed(2)}"/>`}).join('');
  bg+=`<g filter="url(#${id}b2)"><path d="M0,150 C120,118 220,132 330,120 C450,106 560,128 680,114 C740,108 780,112 800,116 L800,190 L0,190Z" fill="${P.hill}" opacity=".75"/></g>`;
  let fg='';
  if(kind==='home'||kind==='races'){
    fg+=`<rect x="0" y="146" width="800" height="6" fill="#7aa6c6" opacity=".6"/>
    <g filter="url(#${id}b2)">${trees(158,22,3,'#4a7343',30)}</g>
    <g transform="translate(${kind==='home'?380:40},78)">
      <path d="M0,92 L0,30 L380,30 L380,92Z" fill="#f2ece0"/>
      <path d="M-12,32 C60,8 320,8 392,32 L392,40 L-12,40Z" fill="#8a2c27"/>
      ${[...Array(19)].map((_,i)=>`<path d="M${-12+i*21.5},40 q10.7,8 21.5,0" fill="#8a2c27"/>`).join('')}
      <rect x="0" y="46" width="380" height="40" fill="#3b3a3a" opacity=".35"/>${crowd(4,50,372,6,kind==='home'?11:23)}
      ${[...Array(9)].map((_,i)=>`<rect x="${6+i*46}" y="40" width="4" height="52" fill="#e9e1d1"/>`).join('')}
      ${[40,190,340].map((x,i)=>`<line x1="${x}" y1="10" x2="${x}" y2="-26" stroke="#ddd" stroke-width="2"/><path d="M${x},-26 l22,6 l-22,6Z" fill="${['#1f4fbf','#f4f4f0','#d0302a'][i]}"/>`).join('')}
    </g>
    <path d="M0,176 C200,166 600,166 800,176 L800,260 L0,260Z" fill="url(#${id}gr)"/>
    ${[...Array(9)].map((_,i)=>`<path d="M${i*100-40},260 L${i*100+20},176 L${i*100+60},176 L${i*100+10},260Z" fill="#fff" opacity=".04"/>`).join('')}
    <g stroke="#fbfaf6" stroke-width="3"><path d="M0,190 C200,182 600,182 800,190" fill="none"/>${[...Array(41)].map((_,i)=>`<line x1="${i*20}" y1="${190-Math.sin(i/40*Math.PI)*8}" x2="${i*20}" y2="${206-Math.sin(i/40*Math.PI)*8}"/>`).join('')}</g>
    ${kind==='races'?`<g transform="translate(470,170)"><rect width="260" height="44" fill="#2b6b3f"/>${[...Array(10)].map((_,i)=>`<rect x="${4+i*25.5}" y="6" width="20" height="38" fill="#163d24"/><text x="${14+i*25.5}" y="20" text-anchor="middle" font-size="9" font-weight="800" fill="#f5c542" font-family="Saira Condensed,sans-serif">${i+1}</text>`).join('')}<rect y="-6" width="260" height="8" fill="#e9e1d1"/></g>`:''}
    <g transform="translate(${kind==='home'?90:180},244) scale(.42)">${horseSil('#24150c')}</g><g transform="translate(${kind==='home'?170:250},250) scale(.4)">${horseSil('#5a2d14')}</g><g transform="translate(${kind==='home'?40:120},252) scale(.38)">${horseSil('#8a8a86')}</g>`;
  }else if(kind==='stable'){
    fg+=`<g filter="url(#${id}b2)">${trees(150,16,5,'#6e7a44',34)}</g>
    <path d="M0,180 L800,180 L800,260 L0,260Z" fill="#b9ab8c"/>
    ${[...Array(30)].map((_,i)=>{const r=rnd(i+40);return `<ellipse cx="${(r()*800).toFixed(0)}" cy="${(190+r()*66).toFixed(0)}" rx="${(8+r()*10).toFixed(0)}" ry="3" fill="#9d8f70" opacity=".6"/>`}).join('')}
    <g transform="translate(70,58)">
      <path d="M0,50 L520,50 L520,124 L0,124Z" fill="#f4ead6"/><path d="M-20,54 L260,-22 L540,54Z" fill="#5a3b28"/><path d="M-20,54 L260,-22 L540,54" fill="none" stroke="#3c2618" stroke-width="5"/>
      ${[...Array(9)].map((_,i)=>`<line x1="${i*65}" y1="50" x2="${i*65}" y2="124" stroke="#3c2618" stroke-width="6"/>`).join('')}
      ${[...Array(8)].map((_,i)=>`<path d="M${i*65},50 L${i*65+65},84 M${i*65+65},50 L${i*65},84" stroke="#3c2618" stroke-width="4"/>`).join('')}
      <line x1="0" y1="84" x2="520" y2="84" stroke="#3c2618" stroke-width="5"/>
      ${[...Array(8)].map((_,i)=>`<g transform="translate(${i*65+10},86)"><rect width="45" height="38" fill="#6b4630"/><rect width="45" height="16" fill="#1a110b"/>${i%2?`<path d="M14,16 C14,4 22,-2 30,0 C38,2 40,10 36,16Z" fill="${['#6b3a1e','#a0521f','#a4a39d','#3d2315'][i%4]}"/><circle cx="31" cy="5" r="1.3" fill="#000"/>`:''}<rect y="16" width="45" height="3" fill="#8a5c3e"/></g>`).join('')}
      <g transform="translate(260,-22)"><rect x="-16" y="-36" width="32" height="38" fill="#5a3b28"/><path d="M-22,-36 L0,-60 L22,-36Z" fill="#3c2618"/><circle cy="-18" r="10" fill="#f4ead6" stroke="#3c2618" stroke-width="2"/><path d="M0,-18 L0,-25 M0,-18 L5,-16" stroke="#3c2618" stroke-width="1.6"/></g>
    </g>
    ${[120,330,560].map(x=>`<g transform="translate(${x},176)"><path d="M-14,0 L14,0 L10,14 L-10,14Z" fill="#8b4a2b"/><g fill="#d63a5f">${[-8,0,8,-4,4].map((dx,k)=>`<circle cx="${dx}" cy="${-4-(k>2?6:0)}" r="4"/>`).join('')}</g></g>`).join('')}`;
  }else if(kind==='sales'){
    fg+=`<g transform="translate(110,40)">
      <path d="M0,70 L580,70 L580,180 L0,180Z" fill="#2a2a33"/><path d="M-30,74 L290,-6 L610,74Z" fill="#16161d"/>
      ${[...Array(8)].map((_,i)=>`<path d="M${24+i*70},180 L${24+i*70},118 A26,26 0 0 1 ${76+i*70},118 L${76+i*70},180Z" fill="#ffcf6a"/><path d="M${24+i*70},180 L${24+i*70},118 A26,26 0 0 1 ${76+i*70},118 L${76+i*70},180Z" fill="url(#${id}g)" opacity=".6"/>`).join('')}
      <text x="290" y="100" text-anchor="middle" font-family="Saira Condensed,sans-serif" font-weight="800" font-size="20" letter-spacing="10" fill="#f5c542">VENTES · DEAUVILLE</text>
      <path d="M-20,66 Q290,40 600,66" fill="none" stroke="#f5c542" stroke-opacity=".5" stroke-width="1"/>${[...Array(24)].map((_,i)=>{const t=i/23,x=-20+620*t,y=66-26*4*t*(1-t);return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="2.6" fill="#ffe7a3"/>`}).join('')}
    </g>
    <path d="M0,220 L800,220 L800,260 L0,260Z" fill="#0f0d0b"/><ellipse cx="400" cy="240" rx="300" ry="20" fill="#8a7553"/>
    <path d="M400,0 L300,240 L500,240Z" fill="#fff6d0" opacity=".08"/>
    ${[...Array(26)].map((_,i)=>{const r=rnd(i+90);const x=r()*800;return `<g transform="translate(${x.toFixed(0)},${(214+r()*10).toFixed(0)})"><circle cy="-14" r="5" fill="#0a0a0d"/><path d="M-7,0 Q0,-12 7,0Z" fill="#0a0a0d"/></g>`}).join('')}`;
  }else if(kind==='stud'){
    fg+=`<g filter="url(#${id}b2)">${trees(140,14,9,'#5e8c4e',36)}</g>
    <path d="M0,150 C160,132 320,140 460,152 C600,164 700,146 800,140 L800,260 L0,260Z" fill="#79a85a"/>
    <path d="M0,186 C200,174 600,174 800,186 L800,260 L0,260Z" fill="url(#${id}gr)"/>
    <g transform="translate(560,92)"><path d="M0,40 L150,40 L150,96 L0,96Z" fill="#f4ead6"/><path d="M-10,44 L75,2 L160,44Z" fill="#7a3a2a"/>${[0,1,2,3].map(i=>`<line x1="${i*50}" y1="40" x2="${i*50}" y2="96" stroke="#3c2618" stroke-width="4"/>`).join('')}<path d="M0,40 L50,96 M50,40 L0,96 M100,40 L150,96 M150,40 L100,96" stroke="#3c2618" stroke-width="3"/><rect x="62" y="64" width="26" height="32" fill="#5a3b28"/></g>
    ${[60,200,420].map((x,k)=>`<g transform="translate(${x},${150+k*4})"><rect x="-3" y="0" width="7" height="26" fill="#5a3b28"/><ellipse cy="-6" rx="${26+k*4}" ry="${20+k*3}" fill="#4f7d3a"/>${[[-10,-10],[8,-4],[0,-18],[14,-14]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3.2" fill="#d63a2f"/>`).join('')}</g>`).join('')}
    <g stroke="#fbfaf6" stroke-width="4" stroke-linecap="round">${[...Array(21)].map((_,i)=>`<line x1="${i*40}" y1="${200-i*.6}" x2="${i*40}" y2="${232-i*.6}"/>`).join('')}<line x1="0" y1="206" x2="800" y2="194"/><line x1="0" y1="220" x2="800" y2="208"/></g>
    <g transform="translate(300,186) scale(.5)">${mareSil('#6b3a1e')}</g><g transform="translate(380,192) scale(.32)">${mareSil('#8a4a26')}</g>`;
  }else{
    fg+=`<rect x="0" y="0" width="800" height="260" fill="#2a1c12"/>${[...Array(10)].map((_,i)=>`<rect x="${i*80}" y="0" width="78" height="260" fill="${i%2?'#2f2015':'#33231a'}"/>`).join('')}
    <rect x="0" y="170" width="800" height="16" fill="#4a3220"/><rect x="0" y="186" width="800" height="74" fill="#1a110b"/>
    ${[130,300,480,650].map((x,i)=>`<g transform="translate(${x},170)"><path d="M0,0 L120,-260 L-120,-260Z" fill="#fff3c4" opacity=".07"/><path d="M-22,-70 C-22,-40 22,-40 22,-70 Z M-26,-70 L26,-70 L26,-74 L-26,-74Z M-6,-42 L6,-42 L8,-14 L-8,-14Z M-16,-14 L16,-14 L16,0 L-16,0Z" fill="url(#${id}gold)"/><path d="M-22,-66 C-36,-66 -36,-50 -18,-50 M22,-66 C36,-66 36,-50 18,-50" fill="none" stroke="#d9a93b" stroke-width="3"/></g>`).join('')}`;
  }
  return `<svg class="scene" viewBox="0 0 800 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}<linearGradient id="${id}gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#e2b23e"/><stop offset="1" stop-color="#9b6d12"/></linearGradient></defs>${bg}${fg}<rect width="800" height="260" fill="url(#${id}v)"/><rect width="800" height="260" fill="url(#${id}fade)"/></svg>`;
}
function mareSil(col){return `<path transform="translate(0,-170)" d="M30,60 C50,52 90,54 130,56 C150,44 166,24 182,10 L188,0 L190,12 C198,16 210,30 214,40 C206,44 198,42 192,40 C186,52 180,64 176,78 C178,90 176,104 172,116 L170,166 L160,166 L158,118 C140,124 110,124 80,120 L74,166 L64,166 L62,118 C52,110 44,98 42,84 C30,90 22,100 20,116 L14,114 C16,96 22,80 30,60Z" fill="${col}"/>`}
