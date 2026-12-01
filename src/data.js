/* ===================== DONNÉES ===================== */
/* Étalons : [rang de prestige 1-6, distance de prédilection de la production (m), aptitude obstacle 0-1 ou null = déduite] */
const SIRE={
'Frankel':[6,1900],'Dubawi':[6,1800],'Galileo':[6,2400],'Sea The Stars':[6,2200],'Wootton Bassett':[6,1800],
'Siyouni':[5,1600],'Kingman':[5,1600],'Lope de Vega':[5,1800],'Night of Thunder':[5,1600],'Justify':[5,1800],'Dansili':[5,2000],'Shamardal':[5,1800],
'Blue Point':[4,1200],'Too Darn Hot':[4,1600],'No Nay Never':[4,1300],'Zarak':[4,2100],'Camelot':[4,2400],'City of Troy':[4,2000],'Starspangledbanner':[4,1200],
'Dark Angel':[4,1200],'Oasis Dream':[4,1300],"St Mark's Basilica":[4,2000],'Lord Kanaloa':[4,1400],'War Front':[4,1600],"Medaglia d'Oro":[4,1800],'Pivotal':[4,1400],
'Iffraaj':[3,1400],'Showcasing':[4,1200],'Sioux Nation':[4,1200],'Havana Grey':[4,1200],'Kodiac':[3,1200],'Saxon Warrior':[3,2000],'Churchill':[3,1600],
'Ace Impact':[4,2100],'Baaeed':[4,1800],'Charyn':[3,1600],'Delacroix':[4,2000],'Auguste Rodin':[4,2400],'Not This Time':[3,1400],
'Almanzor':[3,2100],'Sottsass':[3,2400],'Persian King':[3,1600],'Hello Youmzain':[3,1400],'Ghaiyyath':[3,2400],'Palace Pier':[3,1600],'Golden Horde':[3,1200],
'Mehmas':[3,1200],'Ardad':[3,1200],'Holy Roman Emperor':[3,1600],'Gleneagles':[3,1600],'Le Havre':[3,2000],'Intello':[3,2100],'New Bay':[3,2100],
'Sea The Moon':[3,2400],'Soldier Hollow':[3,2400],'Adlerflug':[3,2400],'Waldgeist':[3,2400],'Australia':[3,2400],'Pinatubo':[3,1400],'Modern Games':[3,1600],
'Rosallion':[3,1600],'Camille Pissarro':[3,2000],'Henri Matisse':[3,1600],'Vadeni':[3,2100],'Cracksman':[3,2400],'Expert Eye':[3,1400],'Earthlight':[3,1200],
'Lead Artist':[3,1600],'Chaldean':[3,1600],'Space Blues':[3,1400],'Ribchester':[3,1600],'Belardo':[3,1600],'Toronado':[3,1600],'Dabirsim':[3,1400],
'Shalaa':[3,1200],'Kendargent':[3,1400],'Victor Ludorum':[3,1600],'Zelzal':[3,1600],'Goken':[3,1400],'City Light':[3,1200],'Metropolitan':[3,1600],
'Romanised':[2,1600],'Magna Grecia':[2,1600],'Lawman':[2,2000],'Mastercraftsman':[3,2000],'New Approach':[3,2200],'Nathaniel':[3,2400],'Dalakhani':[3,2400],
"Redoute's Choice":[3,1600],'Muhaarar':[3,1200],'Golden Horn':[2,2400],'Territories':[2,1400],'Thunder Moon':[2,1600],'Zoustar':[3,1200],'Bated Breath':[2,1200],
'Makfi':[2,1600],'Tamayuz':[2,1600],'Elarqam':[2,1800],'Kameko':[2,1600],'Rajsaman':[2,1600],'Galiway':[3,2000,.6],'Planteur':[2,2400,.75],'Cloth of Stars':[2,2400],
'Olympic Glory':[2,1600],'The Grey Gatsby':[2,2000,.55],"Poet's Word":[2,2400,.55],'Flintshire':[2,2400,.55],'Reliable Man':[2,2000],'Dschingis Secret':[2,2400,.5],
'Millowitsch':[2,1600],'Alson':[2,2000],'Areion':[2,1600],'Lord of England':[2,1800],'Tai Chi':[2,2000],'Best Solution':[2,2400],'Big Rock':[2,1600],'Birchwood':[2,1600],
'Diego Velazquez':[2,1600],'Whistlejacket':[2,1200],'Starman':[2,1200],'Study of Man':[2,2100],'Little Big Bear':[2,1200],'Good Guess':[2,1600],'Gold Away':[1,1600],
'In Swoop':[2,2400,.65],'Jet le Havre':[1,2000],'Bella Armor':[1,1600],'Chachnak':[1,1600],'Midshipman':[1,1600],'Puchkine':[1,2400,.7],'Maranoa Charlie':[1,1600],
'Van Beethoven':[1,1400],'Vandeek':[2,1200],'Ulysses':[2,2000],'Ivanhowe':[2,2400,.8],'Telecaster':[2,2000,.7],'Ectot':[2,2000,.65],'Paradiso':[2,2400,.85],
'Prince Gibraltar':[2,2400,.8],'Castle du Berlais':[3,2400,.95],'Nirvana du Berlais':[2,2400,.9],'Beaumec de Houelle':[3,2400,.95],'Goliath du Berlais':[4,2400,.95],
'No Risk At All':[4,2400,.95],'Masked Marvel':[4,2400,.9],'Latrobe':[2,2400,.85],'Zarakem':[2,2400,.85],'Wonderful Moon':[1,2400,.85],
'Erevann':[2,1800],'Onesto':[2,2200],'Beauvatier':[1,1400],'Tribalist':[1,1400],'Shadow of Light':[3,1200],'Inisherin':[2,1200],'Henry Longfellow':[2,1600],
"Doctor Dino":[3, 2400, 0.9],"Saint des Saints":[4, 2600, 0.95],"Kapgarde":[4, 2600, 0.95],"Martaline":[3, 2600, 0.9],"Coastal Path":[3, 2600, 0.9],"Cokoriko":[2, 2400, 0.85],"Jigme":[2, 2400, 0.85],"Magic Dream":[2, 2400, 0.85],"Bathyrhon":[2, 2400, 0.9],"Moises Has":[2, 2400, 0.9],"Spanish Moon":[2, 2400, 0.85],"Choeur du Nord":[2, 2400, 0.85],"Karaktar":[3, 2400, 0.9],"Leon du Berlais":[2, 2400, 0.9],"Great Pretender":[3, 2600, 0.9],"Sealiway":[2, 2200, 0.8],"Poliglote":[3, 2600, 0.9],"Authorized":[3, 2400, 0.7],"Sholokhov":[2, 2600, 0.9],"Gris de Gris":[2, 2400, 0.85],"Vision d'Etat":[2, 2400, 0.8],"Born To Sea":[2, 2000, 0.6],"Tunis":[2, 2400, 0.85],"Waldpfad":[2, 1600],"Time Test":[2, 1600],"Anodin":[2, 1600],"Wooded":[3, 1200],"Motivator":[2, 2400, 0.7],"Silverwave":[2, 2400, 0.85],"Pretty Tiger":[1, 2400, 0.85],"Nietzsche Has":[1, 2400, 0.85],"It's Gino":[2, 2400, 0.8],"Angel Bleu":[2, 1400],"Belbek":[2, 1400],"Recoletos":[2, 1800],"Mendocino":[2, 2000],"Al Wukair":[2, 1600],"Good Magic":[3, 1800],"Mare Australis":[2, 2400, 0.8],"Chanducoq":[2, 2400, 0.85],"Bay Bridge":[2, 2000],"Joshua Tree":[1, 2400, 0.8],"Doha Dream":[2, 2400, 0.7],"Seabhac":[2, 2400, 0.8],"David du Berlais":[2, 2400, 0.9],"Gary du Chenet":[1, 2400, 0.85],"Feed The Flame":[2, 2400, 0.8],"Pastorius":[2, 2400, 0.7],"Na Has":[1, 2400, 0.85],"King Edward":[1, 2400, 0.8],
};
const sireT=n=>(SIRE[n]||[2,1800])[0];
const sireD=n=>(SIRE[n]||[2,1800])[1];
const sireJ=n=>{const s=SIRE[n]||[2,1800];return s[2]!=null?s[2]:Math.max(.08,Math.min(.5,(s[1]-1300)/2200))};

/* Tarifs de saillie 2026 publiés (€; £ convertis à 1,15) */
const GBP=1.15;
const ROSTER=[
 ['Frankel',350000*GBP,'350 000 £','Juddmonte'],['Dubawi',350000*GBP,'350 000 £','Darley'],['Sea The Stars',300000,'300 000 €','Aga Khan Studs'],
 ['Night of Thunder',200000,'200 000 €','Darley'],['Lope de Vega',200000,'200 000 €','Ballylinch'],['Siyouni',150000,'150 000 €','Aga Khan Studs'],
 ['Too Darn Hot',100000*GBP,'100 000 £','Darley'],['Blue Point',100000,'100 000 €','Darley'],['No Nay Never',100000,'100 000 €','Coolmore'],
 ['Zarak',80000,'80 000 €','Aga Khan Studs'],['Camelot',60000,'60 000 €','Coolmore'],['City of Troy',60000,'60 000 €','Coolmore'],
 ['Starspangledbanner',60000,'60 000 €','Coolmore'],['Delacroix',40000,'40 000 €','Coolmore'],["St Mark's Basilica",40000,'40 000 €','Coolmore'],
 ['Rosallion',40000*GBP,'40 000 £','Darley'],['Sioux Nation',37500,'37 500 €','Coolmore'],['Palace Pier',32000*GBP,'32 000 £','Darley'],
 ['Camille Pissarro',30000,'30 000 €','Coolmore'],['Auguste Rodin',27500,'27 500 €','Coolmore'],['Hello Youmzain',25000,'25 000 €','Haras d\'Etreham'],
 ['Ghaiyyath',20000,'20 000 €','Darley'],['Henri Matisse',20000,'20 000 €','Coolmore'],['Shadow of Light',17500,'17 500 €','Darley'],
 ['Persian King',15000,'15 000 €','Haras d\'Etreham'],['Vadeni',15000,'15 000 €','Aga Khan Studs'],['Australia',15000,'15 000 €','Coolmore'],
 ['Space Blues',15000,'15 000 €','Darley'],['Henry Longfellow',12500,'12 500 €','Coolmore'],['Inisherin',12500*GBP,'12 500 £','Darley'],
 ['Metropolitan',12000,'12 000 €','Haras d\'Etreham'],['City Light',10000,'10 000 €','Haras d\'Etreham'],['Victor Ludorum',10000,'10 000 €','Haras d\'Etreham'],
 ['Onesto',10000,'10 000 €','Haras d\'Etreham'],['Erevann',8000,'8 000 €','Aga Khan Studs'],['Beauvatier',7000,'7 000 €','Haras d\'Etreham'],
 ['Tribalist',6000,'6 000 €','Darley'],
 ['Goliath du Berlais',20000,'20 000 €','Haras d\'Etreham · obstacle'],['Masked Marvel',12500,'12 500 €','Haras d\'Etreham · obstacle'],
 ['Paradiso',5000,'5 000 €','Haras d\'Etreham · obstacle'],['Latrobe',4000,'4 000 €','Haras d\'Etreham · obstacle'],['Zarakem',4000,'4 000 €','Haras d\'Etreham · obstacle'],
 ['Wonderful Moon',2500,'2 500 €','Haras d\'Etreham · obstacle'],
];
const TIERFEE=[0,5000,10000,22000,45000,110000,300000];
const feeOf=n=>{const r=ROSTER.find(x=>x[0]===n);return r?r[1]:TIERFEE[sireT(n)]};

/* Entraîneurs : stats 2026 (hipika.fr / France Galop, novembre 2026). skill dérivé du taux de réussite ou du nombre de victoires. Pension mensuelle = estimation. */
const TRAINERS=[
 {id:'graffard',n:'F.-H. Graffard',d:'P',w:169,r:28.8,fee:2700,g:1},
 {id:'head',n:'Chr. Head',d:'P',w:35,r:21.5,fee:2700,g:1},
 {id:'brandt',n:'P. & J. Brandt',d:'P',w:32,r:19.5,fee:2500},
 {id:'reynier',n:'J. Reynier',d:'P',w:64,r:18.2,fee:2200},
 {id:'rouget',n:'J.-C. Rouget',d:'P',w:37,r:17.9,fee:2600,g:1},
 {id:'ferland',n:'C. Ferland',d:'P',w:46,r:17.4,fee:2600,g:1},
 {id:'cottier',n:'P. Cottier',d:'P',w:68,r:16.8,fee:2100},
 {id:'fabre',n:'A. & L. Fabre',d:'P',w:42,r:16.7,fee:2800,g:1},
 {id:'thomas',n:'X. Thomas-Demeaulte',d:'P',w:29,r:16.6,fee:2300},
 {id:'barberot',n:'Y. Barberot',d:'P',w:53,r:13.8,fee:2200},
 {id:'murphy',n:'A. Murphy',d:'P',w:39,r:12.5,fee:2100},
 {id:'baratti',n:'M. Baratti',d:'P',w:32,r:12,fee:2000},
 {id:'pitart',n:'M. Pitart',d:'PO',w:65,r:11.5,fee:1900},
 {id:'brasme',n:'M. Brasme',d:'P',w:31,r:11.4,fee:2000},
 {id:'pantall',n:'H.-A. Pantall',d:'P',w:72,r:11.3,fee:2000},
 {id:'escuder',n:'C. Escuder',d:'P',w:100,r:11.1,fee:1900},
 {id:'monfort',n:'Ed. Monfort',d:'P',w:29,r:10.7,fee:1900},
 {id:'wattel',n:'S. Wattel',d:'P',w:31,r:10.5,fee:2100},
 {id:'perret',n:'N. Perret',d:'P',w:40,r:10.5,fee:1900},
 {id:'caullery',n:'N. Caullery',d:'P',w:33,r:9.7,fee:1800},
 {id:'seror',n:'M. Seror',d:'O',w:89,fee:2100},
 {id:'george',n:'N. George & A. Zetterholm',d:'O',w:79,fee:2200},
 {id:'nicolle',n:'F. Nicolle',d:'O',w:57,fee:2100,g:1},
 {id:'chaille',n:'Chaillé-Chaillé & Pamart',d:'O',w:56,fee:2000},
 {id:'macaire',n:'Lageneste & Macaire',d:'O',w:52,fee:2200,g:1},
 {id:'leenders',n:'G. Leenders',d:'O',w:46,fee:1900},
 {id:'bressou',n:'D. Bressou',d:'O',w:36,fee:1800},
 {id:'clayeux',n:'E. Clayeux',d:'O',w:34,fee:1900},
 {id:'mele',n:'D. Mele',d:'O',w:30,fee:1800},
 {id:'dandigne',n:"E. d'Andigné",d:'O',w:27,fee:1800},
 {id:'merienne',n:'H. Mérienne',d:'O',w:27,fee:1800},
 {id:'delaunay',n:'J. Delaunay',d:'O',w:27,fee:1800},
 {id:'peltier',n:'P. & C. Peltier',d:'O',w:24,fee:1800},
 {id:'cottin',n:'D. Cottin',d:'O',w:21,fee:2000},
];
TRAINERS.forEach(t=>{t.skill=t.d.includes('O')&&!t.r?Math.min(1,.25+.75*t.w/89):Math.max(.12,Math.min(1,(t.r-7)/21.8));if(t.id==='pitart')t.skill=.4});

/* Jockeys : victoires 2026 (hipika.fr, mise à jour 4/11/2026). Frais de monte = estimation. */
const JOCKEYS=[
 ['barzalona','Mickaël Barzalona','P',177],['demuro','Cristian Demuro','P',175],['grandin','Marvin Grandin','P',137],['guyon','Maxime Guyon','P',136],
 ['orani','Antonio Orani','P',116],['pouchin','Alexis Pouchin','P',85],['soumillon','Christophe Soumillon','P',80],['boudot','Pierre-Charles Boudot','P',80],
 ['besnier','Hugo Besnier','P',72],['piccone','Tony Piccone','P',71],['lemaitre','Aurélien Lemaitre','P',69],['lecoeuvre','Clément Lecoeuvre','P',66],
 ['madamet','Augustin Madamet','P',66],['guedj','Guillaume Guedj-Gay','P',61],['bachelot','Théo Bachelot','P',59],['pasquier','Stéphane Pasquier','P',53],
 ['lefebvre','Clément Lefebvre','O',66],['azuliani','Angelo Zuliani','O',61],['reveley','James Reveley','O',58],['philipperon','Ludovic Philipperon','O',42],
 ['phelippe','Joël Phelippe','O',38],['brechet','Léo-Paul Brechet','O',38],['degiles','Félix de Giles','O',38],['chevillard','Théo Chevillard','O',36],
 ['beaurain','Thomas Beaurain','O',33],['lzuliani','Lucas Zuliani','O',31],['nabet','Kevin Nabet','O',24],['masure','Gaëtan Masure','O',17],
].map(([id,n,d,w])=>{const top=d==='P'?177:66;const skill=.2+.8*w/top;return {id,n,d,w,skill,fee:Math.round((150+250*skill)/10)*10}});

/* Hippodromes réels par saison */
const TRACKS={
 P:{w:['Deauville','Chantilly','Cagnes-sur-Mer','Pau'],sp:['ParisLongchamp','Saint-Cloud','Chantilly','Compiègne','Fontainebleau','Lyon-Parilly','Toulouse','Marseille-Borély','Bordeaux-Le Bouscat'],
    su:['Deauville','Deauville','Clairefontaine','Vichy','La Teste-de-Buch','Chantilly'],au:['ParisLongchamp','Chantilly','Saint-Cloud','Deauville','Lyon-Parilly','Toulouse','Marseille-Borély','Fontainebleau','Compiègne']},
 O:{w:['Pau','Pau','Cagnes-sur-Mer'],sp:['Auteuil','Auteuil','Compiègne','Enghien','Fontainebleau'],su:['Clairefontaine','Dieppe'],au:['Auteuil','Auteuil','Compiègne','Enghien','Fontainebleau']},
};
const PSF_WINTER=['Deauville','Chantilly'];
const BIG_FLAT=['ParisLongchamp','Chantilly','Saint-Cloud','Deauville'];

/* Grandes courses réelles (allocations indicatives) */
const ARC=Y=>nthDow(Y,9,0,1);
const FEATS=[
 // plat
 {n:'Prix Ganay',t:'ParisLongchamp',disc:'P',d:2100,c:'G1',age:'4+',tot:400000,lvl:115,dt:Y=>nthDow(Y,3,0,-1)},
 {n:"Poule d'Essai des Poulains",t:'ParisLongchamp',disc:'P',d:1600,c:'G1',age:'3',sex:'M',tot:600000,lvl:111,dt:Y=>nthDow(Y,4,0,2)},
 {n:"Poule d'Essai des Pouliches",t:'ParisLongchamp',disc:'P',d:1600,c:'G1',age:'3',sex:'F',tot:600000,lvl:109,dt:Y=>nthDow(Y,4,0,2)},
 {n:'Prix Saint-Alary',t:'ParisLongchamp',disc:'P',d:2000,c:'G1',age:'3',sex:'F',tot:400000,lvl:107,dt:Y=>nthDow(Y,4,0,4)},
 {n:"Prix d'Ispahan",t:'ParisLongchamp',disc:'P',d:1850,c:'G1',age:'4+',tot:400000,lvl:115,dt:Y=>nthDow(Y,4,0,-1)},
 {n:'Prix du Jockey Club',t:'Chantilly',disc:'P',d:2100,c:'G1',age:'3',tot:1500000,lvl:114,dt:Y=>nthDow(Y,5,0,1)},
 {n:'Prix de Diane',t:'Chantilly',disc:'P',d:2100,c:'G1',age:'3',sex:'F',tot:1000000,lvl:110,dt:Y=>nthDow(Y,5,0,3)},
 {n:'Grand Prix de Saint-Cloud',t:'Saint-Cloud',disc:'P',d:2400,c:'G1',age:'4+',tot:500000,lvl:116,dt:Y=>nthDow(Y,6,0,1)},
 {n:'Grand Prix de Paris',t:'ParisLongchamp',disc:'P',d:2400,c:'G1',age:'3',tot:600000,lvl:113,dt:Y=>mkD(Y,6,14)},
 {n:'Prix Rothschild',t:'Deauville',disc:'P',d:1600,c:'G1',age:'3+',sex:'F',tot:500000,lvl:110,dt:Y=>nthDow(Y,6,0,-1)},
 {n:'Prix Maurice de Gheest',t:'Deauville',disc:'P',d:1300,c:'G1',age:'3+',tot:400000,lvl:113,dt:Y=>nthDow(Y,7,0,1)},
 {n:'Prix Jacques Le Marois',t:'Deauville',disc:'P',d:1600,c:'G1',age:'3+',tot:1000000,lvl:117,dt:Y=>nthDow(Y,7,0,2)},
 {n:'Prix Morny',t:'Deauville',disc:'P',d:1200,c:'G1',age:'2',tot:500000,lvl:105,dt:Y=>nthDow(Y,7,0,-1)},
 {n:'Prix Jean Romanet',t:'Deauville',disc:'P',d:2000,c:'G1',age:'4+',sex:'F',tot:400000,lvl:110,dt:Y=>nthDow(Y,7,0,-1)},
 {n:'Prix du Moulin de Longchamp',t:'ParisLongchamp',disc:'P',d:1600,c:'G1',age:'3+',tot:500000,lvl:116,dt:Y=>nthDow(Y,8,0,1)},
 {n:'Prix Vermeille',t:'ParisLongchamp',disc:'P',d:2400,c:'G1',age:'3+',sex:'F',tot:600000,lvl:112,dt:Y=>nthDow(Y,8,0,2)},
 {n:'Prix du Cadran',t:'ParisLongchamp',disc:'P',d:4000,c:'G1',age:'4+',tot:300000,lvl:110,dt:Y=>addDays(ARC(Y),-1)},
 {n:"Prix de l'Arc de Triomphe",t:'ParisLongchamp',disc:'P',d:2400,c:'G1',age:'3+',tot:5000000,lvl:124,dt:ARC,hold:'Daryz (2025, 2026)'},
 {n:"Prix de l'Abbaye de Longchamp",t:'ParisLongchamp',disc:'P',d:1000,c:'G1',age:'2+',tot:400000,lvl:112,dt:ARC},
 {n:'Prix Marcel Boussac',t:'ParisLongchamp',disc:'P',d:1600,c:'G1',age:'2',sex:'F',tot:500000,lvl:103,dt:ARC},
 {n:'Prix Jean-Luc Lagardère',t:'ParisLongchamp',disc:'P',d:1400,c:'G1',age:'2',tot:400000,lvl:105,dt:ARC},
 {n:"Prix de l'Opéra",t:'ParisLongchamp',disc:'P',d:2000,c:'G1',age:'3+',sex:'F',tot:600000,lvl:110,dt:ARC},
 {n:'Prix de la Forêt',t:'ParisLongchamp',disc:'P',d:1400,c:'G1',age:'3+',tot:400000,lvl:113,dt:ARC},
 {n:'Prix Royal-Oak',t:'ParisLongchamp',disc:'P',d:3100,c:'G1',age:'3+',tot:300000,lvl:110,dt:Y=>nthDow(Y,9,0,-1)},
 {n:'Critérium de Saint-Cloud',t:'Saint-Cloud',disc:'P',d:2000,c:'G1',age:'2',tot:250000,lvl:102,dt:Y=>nthDow(Y,9,6,-1)},
 // obstacle (Auteuil)
 {n:'Prix Ferdinand Dufaure',t:'Auteuil',disc:'S',d:4400,c:'G1',age:'4',tot:350000,lvl:114,dt:Y=>nthDow(Y,4,0,3)},
 {n:'Grand Steeple-Chase de Paris',t:'Auteuil',disc:'S',d:5800,c:'G1',age:'5+',tot:1000000,lvl:124,dt:Y=>nthDow(Y,4,0,3),hold:'Sel Jem (2026)'},
 {n:'Prix Alain du Breil',t:'Auteuil',disc:'H',d:3900,c:'G1',age:'4',tot:350000,lvl:114,dt:Y=>nthDow(Y,4,0,3)},
 {n:"Grande Course de Haies d'Auteuil",t:'Auteuil',disc:'H',d:5100,c:'G1',age:'5+',tot:800000,lvl:122,dt:Y=>addDays(nthDow(Y,4,0,3),-1)},
 {n:'Prix Maurice Gillois',t:'Auteuil',disc:'S',d:4400,c:'G1',age:'4',tot:330000,lvl:114,dt:Y=>nthDow(Y,10,0,3)},
 {n:'Prix La Haye Jousselin',t:'Auteuil',disc:'S',d:5500,c:'G1',age:'5+',tot:540000,lvl:120,dt:Y=>nthDow(Y,10,0,3)},
 {n:'Prix Cambacérès',t:'Auteuil',disc:'H',d:3600,c:'G1',age:'3',tot:258000,lvl:108,dt:Y=>nthDow(Y,10,0,3)},
 {n:"Grand Prix d'Automne",t:'Auteuil',disc:'H',d:4800,c:'G1',age:'5+',tot:350000,lvl:118,dt:Y=>addDays(nthDow(Y,10,0,3),-1)},
 {n:'Prix Renaud du Vivier',t:'Auteuil',disc:'H',d:3900,c:'G1',age:'4',tot:260000,lvl:112,dt:Y=>nthDow(Y,10,0,3)},
 {n:'Prix Fondeur',t:'Auteuil',disc:'S',d:4400,c:'G3',age:'5',tot:130000,lvl:103,dt:Y=>nthDow(Y,10,0,3)},
 {n:'Prix Robert de Clermont-Tonnerre',t:'Auteuil',disc:'S',d:4400,c:'G3',age:'5+',tot:145000,lvl:104,dt:Y=>nthDow(Y,1,6,2)},
 {n:"Prix d'Indy",t:'Auteuil',disc:'H',d:3600,c:'G3',age:'4',tot:125000,lvl:100,dt:Y=>nthDow(Y,2,0,1)},
];

/* Calendrier des ventes Arqana (dates 2026 réelles, années suivantes calquées) */
const SALES=[
 {k:'feb',n:'February Mixed Sale',t:'Deauville',dt:Y=>nthDow(Y,1,2,3),kinds:['T','O','J','P'],sell:['T','O','J','P']},
 {k:'breeze',n:'Breeze Up',t:'Deauville',dt:Y=>nthDow(Y,4,6,2),kinds:['B'],sell:['B']},
 {k:'steeple',n:'The Grand Steeple Sale',t:'Auteuil',dt:Y=>addDays(nthDow(Y,4,0,3),-1),kinds:['O'],sell:['O']},
 {k:'summer',n:'Summer Sale',t:'Deauville',dt:Y=>nthDow(Y,5,2,-1),kinds:['T','Y'],sell:['T','Y','O']},
 {k:'august',n:'The August Sale',t:'Deauville',dt:Y=>mkD(Y,7,15),kinds:['YE'],sell:['Y']},
 {k:'arc',n:'The Arc Sale',t:'Saint-Cloud',dt:Y=>addDays(ARC(Y),-1),kinds:['TE'],sell:['T']},
 {k:'october',n:'October Yearling Sale',t:'Deauville',dt:Y=>nthDow(Y,9,2,3),kinds:['Y'],sell:['Y']},
 {k:'autumn',n:'Autumn Sale',t:'Deauville',dt:Y=>nthDow(Y,10,1,3),kinds:['T','T','O','Y','F','J'],sell:['T','O','Y']},
 {k:'elevage',n:"Vente d'Élevage",t:'Deauville',dt:Y=>nthDow(Y,11,6,1),kinds:['F','J','P'],sell:['F','J','P']},
 // Tattersalls (Newmarket) : dates habituelles, approximatives
 {k:'tatfeb',h:'Tattersalls',n:'February Sale',t:'Newmarket',dt:Y=>nthDow(Y,1,4,1),kinds:['T','J','P','O'],sell:['T','J','P']},
 {k:'tatcraven',h:'Tattersalls',n:'Craven Breeze-Up',t:'Newmarket',dt:Y=>nthDow(Y,3,3,3),kinds:['B'],sell:['B']},
 {k:'tatguineas',h:'Tattersalls',n:'Guineas Breeze-Up & Horses in Training',t:'Newmarket',dt:Y=>addDays(nthDow(Y,4,6,1),-4),kinds:['B','T'],sell:['B','T']},
 {k:'tatjuly',h:'Tattersalls',n:'July Sale',t:'Newmarket',dt:Y=>nthDow(Y,6,2,2),kinds:['T','J','P','Y'],sell:['T','J','P']},
 {k:'tatbook1',h:'Tattersalls',n:'October Yearling Sale · Book 1',t:'Newmarket',dt:Y=>nthDow(Y,9,2,1),kinds:['YE'],sell:['Y']},
 {k:'tatbook2',h:'Tattersalls',n:'October Yearling Sale · Book 2',t:'Newmarket',dt:Y=>addDays(nthDow(Y,9,2,1),6),kinds:['Y','YE'],sell:['Y']},
 {k:'tatbook3',h:'Tattersalls',n:'October Yearling Sale · Book 3',t:'Newmarket',dt:Y=>addDays(nthDow(Y,9,2,1),9),kinds:['Y'],sell:['Y']},
 {k:'tathit',h:'Tattersalls',n:'Autumn Horses in Training Sale',t:'Newmarket',dt:Y=>nthDow(Y,9,1,-1),kinds:['T','T','TE','O'],sell:['T','O']},
 {k:'tatfoal',h:'Tattersalls',n:'December Foal Sale',t:'Newmarket',dt:Y=>dowOnOrAfter(Y,10,23,2),kinds:['F'],sell:['F']},
 {k:'tatmares',h:'Tattersalls',n:'December Mares Sale',t:'Newmarket',dt:Y=>addDays(dowOnOrAfter(Y,10,23,2),6),kinds:['J','J','P'],sell:['J','P']},
 // Goffs (Kill, Irlande)
 {k:'goffeb',h:'Goffs',n:'February Sale',t:'Kill',dt:Y=>nthDow(Y,1,2,1),kinds:['J','T','P'],sell:['J','T','P']},
 {k:'gofflondon',h:'Goffs',n:'London Sale',t:'Londres',dt:Y=>addDays(dowOnOrAfter(Y,5,14,2),-1),kinds:['TE'],sell:['T']},
 {k:'goffland',h:'Goffs',n:'Land Rover Sale (sauteurs)',t:'Kill',dt:Y=>nthDow(Y,5,1,-1),kinds:['O'],sell:['O']},
 {k:'gofforby',h:'Goffs',n:'Orby Sale',t:'Kill',dt:Y=>dowOnOrAfter(Y,8,28,2),kinds:['YE','Y'],sell:['Y']},
 {k:'goffsport',h:'Goffs',n:"Sportsman's Sale",t:'Kill',dt:Y=>addDays(dowOnOrAfter(Y,8,28,2),2),kinds:['Y'],sell:['Y']},
 {k:'goffnov',h:'Goffs',n:'November Foal & Breeding Stock Sale',t:'Kill',dt:Y=>dowOnOrAfter(Y,10,15,1),kinds:['F','F','J'],sell:['F','J']},
 {k:'goffdec',h:'Goffs',n:'December NH Sale',t:'Kill',dt:Y=>dowOnOrAfter(Y,11,1,2),kinds:['O','J'],sell:['O','J']},
 // Grandes ventes internationales (dates habituelles)
 {k:'tatire',h:'Tattersalls Ireland',n:'Cheltenham Festival Sale (sauteurs)',t:'Cheltenham',dt:Y=>addDays(nthDow(Y,2,5,3),-1),kinds:['O'],sell:['O']},
 {k:'tatderby',h:'Tattersalls Ireland',n:'Derby Sale (stores)',t:'Fairyhouse',dt:Y=>nthDow(Y,5,2,-1),kinds:['O'],sell:['O']},
 {k:'keejan',h:'Keeneland',n:'January Horses of All Ages Sale',t:'Lexington',dt:Y=>nthDow(Y,0,1,2),kinds:['J','T','P'],sell:['J','T','P']},
 {k:'keesep',h:'Keeneland',n:'September Yearling Sale',t:'Lexington',dt:Y=>nthDow(Y,8,1,2),kinds:['YE','Y','Y'],sell:['Y']},
 {k:'keenov',h:'Keeneland',n:'November Breeding Stock Sale',t:'Lexington',dt:Y=>nthDow(Y,10,1,1),kinds:['J','J','F','P'],sell:['J','F','P']},
 {k:'fasigsar',h:'Fasig-Tipton',n:'Saratoga Select Yearling Sale',t:'Saratoga',dt:Y=>nthDow(Y,7,1,1),kinds:['YE'],sell:['Y']},
 {k:'fasignov',h:'Fasig-Tipton',n:'The November Sale',t:'Lexington',dt:Y=>addDays(nthDow(Y,10,1,1),-1),kinds:['J','P'],sell:['J','P']},
 {k:'mmgold',h:'Magic Millions',n:'Gold Coast Yearling Sale',t:'Gold Coast',dt:Y=>nthDow(Y,0,2,2),kinds:['YE','Y'],sell:['Y']},
 {k:'inglis',h:'Inglis',n:'Easter Yearling Sale',t:'Sydney',dt:Y=>nthDow(Y,3,1,1),kinds:['YE'],sell:['Y']},
].map(s=>Object.assign({h:'Arqana'},s));
const HOUSES={Arqana:{url:'https://www.arqana.com/catalogues_resultats.html',lab:'Deauville · Saint-Cloud · Auteuil'},Tattersalls:{url:'https://www.tattersalls.com',lab:'Newmarket'},'Tattersalls Ireland':{url:'https://www.tattersalls.ie',lab:'Fairyhouse'},Keeneland:{url:'https://www.keeneland.com/sales',lab:'Lexington (USA)'},'Fasig-Tipton':{url:'https://www.fasigtipton.com',lab:'Saratoga · Lexington (USA)'},'Magic Millions':{url:'https://magicmillions.com.au',lab:'Gold Coast (Australie)'},Inglis:{url:'https://inglis.com.au',lab:'Sydney (Australie)'},Goffs:{url:'https://www.goffs.com',lab:'Kill · Irlande'}};

/* Noms fictifs pour les concurrents */
const NA=['Roi','Prince','Sir','Baron','Lord','Étoile','Ciel','Vent','Reine','Belle','Lady','Miss','Comte','Duc','Petit','Grand'];
const NB=['de Touques','du Bocage',"d'Albâtre",'de Mai','des Planches','du Large','de Lune',"d'Ébène","du Pays d'Auge",'de Minuit','du Matin','des Dunes','de Brume','du Lys','de Chantilly','des Aigles','du Berry','de Fontenay','des Iles','du Perche'];
const NS=['Calvados','Ondée','Tornado','Marée Haute','Sablon','Embrun','Galet','Pommeau','Mascaret','Varech','Grain de Sel','Noroît','Goéland','Clair Obscur','Jusant','Bourrasque','Lamparo','Rocaille','Carillon','Ressac','Fanal','Escale','Boréal','Aquilon','Sirocco','Mistral','Saphir','Opale','Cobalt','Zénith','Nadir','Orion','Altaïr','Véga','Sillage','Horizon','Bastion','Tumulte','Quiproquo','Rodéo','Mirage','Sortilège','Panache','Fougue','Bravoure','Audace','Caprice','Hermine','Brocard','Givre','Gyptis','Oural','Zagreb','Vésuve','Tanagra','Indigo','Topaze','Écume'];
const DAMN=['Belle de Dives',"Reine d'Auge",'Lady Honfleur','Marée Basse','Ondine','Miss Cambremer','Douce Falaise','Perle de Lisieux','Rose des Sables','Brume de Mer','Étoile du Soir','Petite Brise','Câline','Valse Lente','Jolie Houle','Fleur de Pommier','Saison Dorée','Lune Bleue','Mélodie','Sérénade','Arabesque','Pavane','Gavotte','Bourrée','Cantilène','Ballerine','Dame de Coeur','Fée des Bois','Sylphide','Nymphéa'];
const COATS=[['bai','#6b3a1e','#47250f'],['alezan','#a0521f','#6c3412'],['gris','#a4a39d','#6f6e69'],['bai brun','#3d2315','#23130a'],['noir','#201c1a','#0d0b0a']];
const GOING=[['Bon',-.6],['Bon souple',-.2],['Souple',.2],['Très souple',.5],['Collant',.75],['Lourd',1]];
const SHARE=[.5714,.2286,.1143,.0571,.0286];
