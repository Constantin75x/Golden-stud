/* ===================== PROGRAMME COMPLET : FRANCE, ROYAUME-UNI, IRLANDE =====================
   Chaque jour : les réunions de galop françaises (réunion premium + province), britanniques et irlandaises,
   sur les vrais hippodromes, selon leur saison réelle. Grandes courses réelles à leurs dates habituelles. */
const CTY={FR:{n:'France',f:'FR'},GB:{n:'Royaume-Uni',f:'GB'},IE:{n:'Irlande',f:'IRL'},DE:{n:'Allemagne',f:'DE'},US:{n:'États-Unis',f:'USA'},JP:{n:'Japon',f:'JPN'},HK:{n:'Hong Kong',f:'HK'}};
const TRAVEL={FR:0,GB:2500,IE:3500,DE:1800,US:18000,JP:30000,HK:30000};
const dowOnOrAfter=(Y,m,d,dow)=>{const x=mkD(Y,m,d);return addDays(x,(dow-x.getUTCDay()+7)%7)};
function easter(Y){const a=Y%19,b=Math.floor(Y/100),c=Y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return mkD(Y,mo-1,da)}
const cheltFri=Y=>dowOnOrAfter(Y,2,13,5);
const ascotTue=Y=>dowOnOrAfter(Y,5,14,2);
const kgDay=Y=>nthDow(Y,6,6,-1);
const punchTue=Y=>dowOnOrAfter(Y,3,27,2);
const gnSat=Y=>dowOnOrAfter(Y,3,5,6);
const icsSat=Y=>nthDow(Y,8,6,2);
const champDay=Y=>nthDow(Y,9,6,3);
const fixD=(m,d)=>Y=>mkD(Y,m,d);
/* Baden-Baden : meeting de printemps, Grosse Woche (fin août) et Sales & Racing Festival (octobre) */
const bbSpring=Y=>dowOnOrAfter(Y,4,22,6),bbGW=Y=>dowOnOrAfter(Y,7,22,6),bbOct=Y=>dowOnOrAfter(Y,9,15,5);
function bbOn(day){const Y=yearOf(day),t=day.getTime(),dow=day.getUTCDay();const inW=(a,n)=>t>=a.getTime()&&t<=addDays(a,n).getTime();return (inW(bbSpring(Y),8)||inW(bbGW(Y),8))&&dow!==1&&dow!==2||inW(bbOct(Y),2)}
const bcSat=Y=>dowOnOrAfter(Y,9,29,6);const bcT=Y=>Y===2026?'Keeneland':'Del Mar';
const G=1.15; // livre → euro
FEATS.push(...[
 // ---- Obstacle, Royaume-Uni ----
 {n:'Paddy Power Gold Cup',t:'Cheltenham',disc:'S',d:4200,c:'G3',age:'4+',band:[96,118],tot:200000*G,lvl:108,dt:Y=>dowOnOrAfter(Y,10,13,6)},
 {n:'Betfair Chase',t:'Haydock',disc:'S',d:5000,c:'G1',age:'5+',tot:200000*G,lvl:120,dt:Y=>dowOnOrAfter(Y,10,19,6)},
 {n:'Coral Gold Cup',t:'Newbury',disc:'S',d:5200,c:'G3',age:'4+',band:[96,118],tot:250000*G,lvl:108,dt:Y=>dowOnOrAfter(Y,10,26,6)},
 {n:'Fighting Fifth Hurdle',t:'Newcastle',disc:'H',d:3200,c:'G1',age:'4+',tot:200000*G,lvl:117,dt:Y=>dowOnOrAfter(Y,10,26,6)},
 {n:'Tingle Creek Chase',t:'Sandown',disc:'S',d:3200,c:'G1',age:'4+',tot:250000*G,lvl:119,dt:Y=>dowOnOrAfter(Y,11,3,6)},
 {n:'Long Walk Hurdle',t:'Ascot',disc:'H',d:5000,c:'G1',age:'4+',tot:150000*G,lvl:116,dt:Y=>dowOnOrAfter(Y,11,17,6)},
 {n:'King George VI Chase',t:'Kempton',disc:'S',d:4800,c:'G1',age:'4+',tot:250000*G,lvl:121,dt:fixD(11,26)},
 {n:'Christmas Hurdle',t:'Kempton',disc:'H',d:3200,c:'G1',age:'4+',tot:150000*G,lvl:116,dt:fixD(11,26)},
 {n:'Welsh Grand National',t:'Chepstow',disc:'S',d:6000,c:'G3',age:'4+',band:[94,116],tot:150000*G,lvl:106,dt:fixD(11,27)},
 {n:'Clarence House Chase',t:'Ascot',disc:'S',d:3400,c:'G1',age:'5+',tot:150000*G,lvl:118,dt:Y=>nthDow(Y,0,6,3)},
 {n:"Supreme Novices' Hurdle",t:'Cheltenham',disc:'H',d:3200,c:'G1',age:'4+',tot:150000*G,lvl:112,dt:Y=>addDays(cheltFri(Y),-3)},
 {n:'Arkle Challenge Trophy',t:'Cheltenham',disc:'S',d:3200,c:'G1',age:'5+',tot:175000*G,lvl:114,dt:Y=>addDays(cheltFri(Y),-3)},
 {n:'Champion Hurdle',t:'Cheltenham',disc:'H',d:3300,c:'G1',age:'4+',tot:450000*G,lvl:121,dt:Y=>addDays(cheltFri(Y),-3)},
 {n:'Queen Mother Champion Chase',t:'Cheltenham',disc:'S',d:3200,c:'G1',age:'5+',tot:450000*G,lvl:121,dt:Y=>addDays(cheltFri(Y),-2)},
 {n:'Ryanair Chase',t:'Cheltenham',disc:'S',d:4200,c:'G1',age:'5+',tot:400000*G,lvl:119,dt:Y=>addDays(cheltFri(Y),-1)},
 {n:"Stayers' Hurdle",t:'Cheltenham',disc:'H',d:4800,c:'G1',age:'4+',tot:350000*G,lvl:118,dt:Y=>addDays(cheltFri(Y),-1)},
 {n:'Triumph Hurdle',t:'Cheltenham',disc:'H',d:3300,c:'G1',age:'4',tot:125000*G,lvl:108,dt:cheltFri},
 {n:'Cheltenham Gold Cup',t:'Cheltenham',disc:'S',d:5300,c:'G1',age:'5+',tot:625000*G,lvl:125,dt:cheltFri},
 {n:'Aintree Bowl',t:'Aintree',disc:'S',d:5000,c:'G1',age:'5+',tot:200000*G,lvl:118,dt:Y=>addDays(gnSat(Y),-2)},
 {n:'Aintree Hurdle',t:'Aintree',disc:'H',d:4000,c:'G1',age:'4+',tot:250000*G,lvl:118,dt:gnSat},
 {n:'Grand National',t:'Aintree',disc:'S',d:6900,c:'G3',age:'5+',band:[98,124],tot:1000000*G,lvl:112,dt:gnSat},
 {n:'Scottish Grand National',t:'Ayr',disc:'S',d:6500,c:'G3',age:'5+',band:[92,114],tot:200000*G,lvl:106,dt:Y=>addDays(gnSat(Y),7)},
 // ---- Obstacle, Irlande ----
 {n:'Champion Chase (Down Royal)',t:'Down Royal',cty:'IE',disc:'S',d:4800,c:'G1',age:'5+',tot:200000,lvl:118,dt:Y=>dowOnOrAfter(Y,10,1,6)},
 {n:'Morgiana Hurdle',t:'Punchestown',cty:'IE',disc:'H',d:3200,c:'G1',age:'4+',tot:130000,lvl:115,dt:Y=>dowOnOrAfter(Y,10,14,0)},
 {n:"Hatton's Grace Hurdle",t:'Fairyhouse',cty:'IE',disc:'H',d:4000,c:'G1',age:'4+',tot:150000,lvl:116,dt:Y=>dowOnOrAfter(Y,10,28,0)},
 {n:'Drinmore Novice Chase',t:'Fairyhouse',cty:'IE',disc:'S',d:4000,c:'G1',age:'5+',tot:100000,lvl:112,dt:Y=>dowOnOrAfter(Y,10,28,0)},
 {n:'Royal Bond Novice Hurdle',t:'Fairyhouse',cty:'IE',disc:'H',d:3200,c:'G1',age:'4+',tot:100000,lvl:110,dt:Y=>dowOnOrAfter(Y,10,28,0)},
 {n:'John Durkan Memorial Chase',t:'Punchestown',cty:'IE',disc:'S',d:4000,c:'G1',age:'5+',tot:150000,lvl:118,dt:Y=>dowOnOrAfter(Y,11,5,0)},
 {n:'Savills Chase',t:'Leopardstown',cty:'IE',disc:'S',d:4800,c:'G1',age:'5+',tot:250000,lvl:120,dt:fixD(11,28)},
 {n:'Christmas Hurdle (Leopardstown)',t:'Leopardstown',cty:'IE',disc:'H',d:4800,c:'G1',age:'4+',tot:130000,lvl:116,dt:fixD(11,29)},
 {n:'Irish Champion Hurdle',t:'Leopardstown',cty:'IE',disc:'H',d:3200,c:'G1',age:'4+',tot:250000,lvl:119,dt:Y=>addDays(dowOnOrAfter(Y,1,1,0),-1)},
 {n:'Dublin Chase',t:'Leopardstown',cty:'IE',disc:'S',d:3400,c:'G1',age:'5+',tot:200000,lvl:118,dt:Y=>addDays(dowOnOrAfter(Y,1,1,0),-1)},
 {n:'Irish Gold Cup',t:'Leopardstown',cty:'IE',disc:'S',d:5000,c:'G1',age:'5+',tot:250000,lvl:121,dt:Y=>dowOnOrAfter(Y,1,1,0)},
 {n:'Irish Grand National',t:'Fairyhouse',cty:'IE',disc:'S',d:5800,c:'G3',age:'5+',band:[92,114],tot:500000,lvl:108,dt:Y=>addDays(easter(Y),1)},
 {n:'Champion Chase (Punchestown)',t:'Punchestown',cty:'IE',disc:'S',d:3200,c:'G1',age:'5+',tot:300000,lvl:119,dt:punchTue},
 {n:'Punchestown Gold Cup',t:'Punchestown',cty:'IE',disc:'S',d:5000,c:'G1',age:'5+',tot:500000,lvl:122,dt:Y=>addDays(punchTue(Y),1)},
 {n:"Champion Stayers' Hurdle",t:'Punchestown',cty:'IE',disc:'H',d:4800,c:'G1',age:'4+',tot:300000,lvl:118,dt:Y=>addDays(punchTue(Y),2)},
 {n:'Punchestown Champion Hurdle',t:'Punchestown',cty:'IE',disc:'H',d:3200,c:'G1',age:'4+',tot:400000,lvl:120,dt:Y=>addDays(punchTue(Y),3)},
 // ---- Plat, Royaume-Uni ----
 {n:'Lockinge Stakes',t:'Newbury',disc:'P',d:1600,c:'G1',age:'4+',tot:400000*G,lvl:116,dt:Y=>nthDow(Y,4,6,3)},
 {n:'2000 Guineas',t:'Newmarket',disc:'P',d:1600,c:'G1',age:'3',sex:'M',tot:500000*G,lvl:113,dt:Y=>nthDow(Y,4,6,1)},
 {n:'1000 Guineas',t:'Newmarket',disc:'P',d:1600,c:'G1',age:'3',sex:'F',tot:500000*G,lvl:110,dt:Y=>addDays(nthDow(Y,4,6,1),1)},
 {n:'Coronation Cup',t:'Epsom',disc:'P',d:2400,c:'G1',age:'4+',tot:500000*G,lvl:116,dt:Y=>addDays(nthDow(Y,5,6,1),-1)},
 {n:'Oaks',t:'Epsom',disc:'P',d:2400,c:'G1',age:'3',sex:'F',tot:500000*G,lvl:111,dt:Y=>addDays(nthDow(Y,5,6,1),-1)},
 {n:'Derby',t:'Epsom',disc:'P',d:2400,c:'G1',age:'3',tot:1500000*G,lvl:115,dt:Y=>nthDow(Y,5,6,1)},
 {n:'Queen Anne Stakes',t:'Ascot',disc:'P',d:1600,c:'G1',age:'4+',tot:1000000*G,lvl:117,dt:ascotTue},
 {n:"St James's Palace Stakes",t:'Ascot',disc:'P',d:1600,c:'G1',age:'3',sex:'M',tot:650000*G,lvl:114,dt:ascotTue},
 {n:'King Charles III Stakes',t:'Ascot',disc:'P',d:1000,c:'G1',age:'3+',tot:650000*G,lvl:114,dt:ascotTue},
 {n:'Coventry Stakes',t:'Ascot',disc:'P',d:1200,c:'G2',age:'2',tot:200000*G,lvl:100,dt:ascotTue},
 {n:"Prince of Wales's Stakes",t:'Ascot',disc:'P',d:2000,c:'G1',age:'4+',tot:1250000*G,lvl:120,dt:Y=>addDays(ascotTue(Y),1)},
 {n:'Gold Cup',t:'Ascot',disc:'P',d:4000,c:'G1',age:'4+',tot:600000*G,lvl:114,dt:Y=>addDays(ascotTue(Y),2)},
 {n:'Coronation Stakes',t:'Ascot',disc:'P',d:1600,c:'G1',age:'3',sex:'F',tot:650000*G,lvl:111,dt:Y=>addDays(ascotTue(Y),3)},
 {n:'Commonwealth Cup',t:'Ascot',disc:'P',d:1200,c:'G1',age:'3',tot:650000*G,lvl:113,dt:Y=>addDays(ascotTue(Y),3)},
 {n:'Queen Elizabeth II Jubilee Stakes',t:'Ascot',disc:'P',d:1200,c:'G1',age:'4+',tot:1000000*G,lvl:115,dt:Y=>addDays(ascotTue(Y),4)},
 {n:'Eclipse Stakes',t:'Sandown',disc:'P',d:2000,c:'G1',age:'3+',tot:750000*G,lvl:120,dt:Y=>nthDow(Y,6,6,1)},
 {n:'July Cup',t:'Newmarket',disc:'P',d:1200,c:'G1',age:'3+',tot:600000*G,lvl:115,dt:Y=>nthDow(Y,6,6,2)},
 {n:'King George VI and Queen Elizabeth Stakes',t:'Ascot',disc:'P',d:2400,c:'G1',age:'3+',tot:1250000*G,lvl:121,dt:kgDay},
 {n:'Sussex Stakes',t:'Goodwood',disc:'P',d:1600,c:'G1',age:'3+',tot:1000000*G,lvl:118,dt:Y=>addDays(kgDay(Y),4)},
 {n:'Nassau Stakes',t:'Goodwood',disc:'P',d:2000,c:'G1',age:'3+',sex:'F',tot:600000*G,lvl:112,dt:Y=>addDays(kgDay(Y),7)},
 {n:'Juddmonte International',t:'York',disc:'P',d:2050,c:'G1',age:'3+',tot:1250000*G,lvl:121,dt:Y=>nthDow(Y,7,3,3)},
 {n:'Yorkshire Oaks',t:'York',disc:'P',d:2400,c:'G1',age:'3+',sex:'F',tot:600000*G,lvl:112,dt:Y=>addDays(nthDow(Y,7,3,3),1)},
 {n:'Nunthorpe Stakes',t:'York',disc:'P',d:1000,c:'G1',age:'2+',tot:600000*G,lvl:113,dt:Y=>addDays(nthDow(Y,7,3,3),2)},
 {n:'Sprint Cup',t:'Haydock',disc:'P',d:1200,c:'G1',age:'3+',tot:500000*G,lvl:114,dt:Y=>nthDow(Y,8,6,1)},
 {n:'St Leger',t:'Doncaster',disc:'P',d:2900,c:'G1',age:'3',tot:1000000*G,lvl:112,dt:Y=>nthDow(Y,8,6,2)},
 {n:'Middle Park Stakes',t:'Newmarket',disc:'P',d:1200,c:'G1',age:'2',sex:'M',tot:350000*G,lvl:104,dt:Y=>nthDow(Y,8,6,-1)},
 {n:'Cheveley Park Stakes',t:'Newmarket',disc:'P',d:1200,c:'G1',age:'2',sex:'F',tot:350000*G,lvl:102,dt:Y=>nthDow(Y,8,6,-1)},
 {n:'Sun Chariot Stakes',t:'Newmarket',disc:'P',d:1600,c:'G1',age:'3+',sex:'F',tot:400000*G,lvl:111,dt:Y=>nthDow(Y,9,6,1)},
 {n:"Fillies' Mile",t:'Newmarket',disc:'P',d:1600,c:'G1',age:'2',sex:'F',tot:400000*G,lvl:103,dt:Y=>addDays(nthDow(Y,9,6,2),-1)},
 {n:'Dewhurst Stakes',t:'Newmarket',disc:'P',d:1400,c:'G1',age:'2',tot:500000*G,lvl:106,dt:Y=>nthDow(Y,9,6,2)},
 {n:'Champion Stakes',t:'Ascot',disc:'P',d:2000,c:'G1',age:'3+',tot:1300000*G,lvl:121,dt:champDay},
 {n:'Queen Elizabeth II Stakes',t:'Ascot',disc:'P',d:1600,c:'G1',age:'3+',tot:1100000*G,lvl:118,dt:champDay},
 {n:'British Champions Sprint',t:'Ascot',disc:'P',d:1200,c:'G1',age:'3+',tot:700000*G,lvl:115,dt:champDay},
 {n:'British Champions Fillies & Mares',t:'Ascot',disc:'P',d:2400,c:'G1',age:'3+',sex:'F',tot:700000*G,lvl:112,dt:champDay},
 {n:'Long Distance Cup',t:'Ascot',disc:'P',d:3200,c:'G2',age:'3+',tot:500000*G,lvl:110,dt:champDay},
 {n:'Futurity Trophy',t:'Doncaster',disc:'P',d:1600,c:'G1',age:'2',tot:250000*G,lvl:103,dt:Y=>nthDow(Y,9,6,-1)},
 // ---- Plat, Irlande ----
 {n:'Irish 2000 Guineas',t:'Curragh',cty:'IE',disc:'P',d:1600,c:'G1',age:'3',sex:'M',tot:500000,lvl:111,dt:Y=>nthDow(Y,4,6,4)},
 {n:'Irish 1000 Guineas',t:'Curragh',cty:'IE',disc:'P',d:1600,c:'G1',age:'3',sex:'F',tot:500000,lvl:108,dt:Y=>addDays(nthDow(Y,4,6,4),1)},
 {n:'Tattersalls Gold Cup',t:'Curragh',cty:'IE',disc:'P',d:2100,c:'G1',age:'4+',tot:500000,lvl:115,dt:Y=>addDays(nthDow(Y,4,6,4),1)},
 {n:'Irish Derby',t:'Curragh',cty:'IE',disc:'P',d:2400,c:'G1',age:'3',tot:1500000,lvl:114,dt:Y=>nthDow(Y,5,6,-1)},
 {n:'Pretty Polly Stakes',t:'Curragh',cty:'IE',disc:'P',d:2000,c:'G1',age:'3+',sex:'F',tot:350000,lvl:111,dt:Y=>addDays(nthDow(Y,5,6,-1),1)},
 {n:'Irish Oaks',t:'Curragh',cty:'IE',disc:'P',d:2400,c:'G1',age:'3',sex:'F',tot:500000,lvl:109,dt:Y=>nthDow(Y,6,6,3)},
 {n:'Phoenix Stakes',t:'Curragh',cty:'IE',disc:'P',d:1200,c:'G1',age:'2',tot:300000,lvl:102,dt:Y=>nthDow(Y,7,0,2)},
 {n:'Irish Champion Stakes',t:'Leopardstown',cty:'IE',disc:'P',d:2000,c:'G1',age:'3+',tot:1500000,lvl:121,dt:icsSat},
 {n:'Matron Stakes',t:'Leopardstown',cty:'IE',disc:'P',d:1600,c:'G1',age:'3+',sex:'F',tot:400000,lvl:111,dt:icsSat},
 {n:'Irish St Leger',t:'Curragh',cty:'IE',disc:'P',d:2800,c:'G1',age:'3+',tot:500000,lvl:112,dt:Y=>addDays(icsSat(Y),1)},
 {n:'Moyglare Stud Stakes',t:'Curragh',cty:'IE',disc:'P',d:1400,c:'G1',age:'2',sex:'F',tot:500000,lvl:103,dt:Y=>addDays(icsSat(Y),1)},
 {n:'National Stakes',t:'Curragh',cty:'IE',disc:'P',d:1400,c:'G1',age:'2',tot:400000,lvl:105,dt:Y=>addDays(icsSat(Y),1)},


 // ---- Japon (seulement les très grands Groupe 1) ----
 {n:'Japan Cup',t:'Tokyo',cty:'JP',disc:'P',d:2400,c:'G1',age:'3+',tot:960400000*0.0058,lvl:118,dt:Y=>nthDow(Y,10,0,-1)},
 {n:'Arima Kinen',t:'Nakayama',cty:'JP',disc:'P',d:2500,c:'G1',age:'3+',tot:1000000000*0.0058,lvl:117,dt:Y=>nthDow(Y,11,0,4)},
 {n:'Tenno Sho (automne)',t:'Tokyo',cty:'JP',disc:'P',d:2000,c:'G1',age:'3+',tot:580000000*0.0058,lvl:116,dt:Y=>nthDow(Y,9,0,-1)},
 {n:'Tenno Sho (printemps)',t:'Kyoto',cty:'JP',disc:'P',d:3200,c:'G1',age:'4+',tot:580000000*0.0058,lvl:113,dt:Y=>dowOnOrAfter(Y,3,27,0)},
 {n:'Takarazuka Kinen',t:'Hanshin',cty:'JP',disc:'P',d:2200,c:'G1',age:'3+',tot:560000000*0.0058,lvl:115,dt:Y=>nthDow(Y,5,0,3)},
 {n:'Tokyo Yushun (Derby japonais)',t:'Tokyo',cty:'JP',disc:'P',d:2400,c:'G1',age:'3',tot:560000000*0.0058,lvl:111,dt:Y=>nthDow(Y,4,0,-1)},
 // ---- Hong Kong (Sha Tin) ----
 {n:'Hong Kong Vase',t:'Sha Tin',cty:'HK',disc:'P',d:2400,c:'G1',age:'3+',tot:26000000*0.11,lvl:114,dt:Y=>nthDow(Y,11,0,2)},
 {n:'Hong Kong Sprint',t:'Sha Tin',cty:'HK',disc:'P',d:1200,c:'G1',age:'3+',tot:30000000*0.11,lvl:116,dt:Y=>nthDow(Y,11,0,2)},
 {n:'Hong Kong Mile',t:'Sha Tin',cty:'HK',disc:'P',d:1600,c:'G1',age:'3+',tot:36000000*0.11,lvl:117,dt:Y=>nthDow(Y,11,0,2)},
 {n:'Hong Kong Cup',t:'Sha Tin',cty:'HK',disc:'P',d:2000,c:'G1',age:'3+',tot:40000000*0.11,lvl:118,dt:Y=>nthDow(Y,11,0,2)},
 {n:'Queen Elizabeth II Cup',t:'Sha Tin',cty:'HK',disc:'P',d:2000,c:'G1',age:'3+',tot:30000000*0.11,lvl:115,dt:Y=>nthDow(Y,3,0,-1)},
 // ---- Allemagne : Baden-Baden ----
 {n:'Grosser Preis der Badischen Wirtschaft',t:'Baden-Baden',cty:'DE',disc:'P',d:2200,c:'G2',age:'4+',tot:70000,lvl:108,dt:Y=>addDays(bbSpring(Y),1)},
 {n:'Zukunfts-Rennen',t:'Baden-Baden',cty:'DE',disc:'P',d:1400,c:'G3',age:'2',tot:52000,lvl:98,dt:Y=>addDays(bbGW(Y),1)},
 {n:'Goldene Peitsche',t:'Baden-Baden',cty:'DE',disc:'P',d:1200,c:'G2',age:'3+',tot:75000,lvl:106,dt:Y=>addDays(bbGW(Y),7)},
 {n:'Grosser Preis von Baden',t:'Baden-Baden',cty:'DE',disc:'P',d:2400,c:'G1',age:'3+',tot:250000,lvl:116,dt:Y=>addDays(bbGW(Y),8)},
 // ---- États-Unis ----
 {n:'Pegasus World Cup',t:'Gulfstream Park',cty:'US',dirt:1,disc:'P',d:1800,c:'G1',age:'4+',tot:3000000*0.87,lvl:118,dt:Y=>nthDow(Y,0,6,-1)},
 {n:'Florida Derby',t:'Gulfstream Park',cty:'US',dirt:1,disc:'P',d:1800,c:'G1',age:'3',tot:1000000*0.87,lvl:108,dt:Y=>nthDow(Y,2,6,-1)},
 {n:'Santa Anita Derby',t:'Santa Anita',cty:'US',dirt:1,disc:'P',d:1800,c:'G1',age:'3',tot:1000000*0.87,lvl:108,dt:Y=>nthDow(Y,3,6,1)},
 {n:'Kentucky Oaks',t:'Churchill Downs',cty:'US',dirt:1,disc:'P',d:1800,c:'G1',age:'3',sex:'F',tot:1500000*0.87,lvl:108,dt:Y=>addDays(nthDow(Y,4,6,1),-1)},
 {n:'Kentucky Derby',t:'Churchill Downs',cty:'US',dirt:1,disc:'P',d:2000,c:'G1',age:'3',tot:5000000*0.87,lvl:113,dt:Y=>nthDow(Y,4,6,1)},
 {n:'Preakness Stakes',t:'Laurel Park',tf:Y=>Y===2026?'Laurel Park':'Pimlico',cty:'US',dirt:1,disc:'P',d:1900,c:'G1',age:'3',tot:2000000*0.87,lvl:110,dt:Y=>nthDow(Y,4,6,3)},
 {n:'Belmont Stakes',t:'Saratoga',tf:Y=>Y<=2026?'Saratoga':'Belmont Park',cty:'US',dirt:1,disc:'P',d:2000,c:'G1',age:'3',tot:2000000*0.87,lvl:111,dt:Y=>nthDow(Y,5,6,1)},
 {n:'Whitney Stakes',t:'Saratoga',cty:'US',dirt:1,disc:'P',d:1800,c:'G1',age:'3+',tot:1000000*0.87,lvl:115,dt:Y=>nthDow(Y,7,6,1)},
 {n:'Travers Stakes',t:'Saratoga',cty:'US',dirt:1,disc:'P',d:2000,c:'G1',age:'3',tot:1250000*0.87,lvl:110,dt:Y=>nthDow(Y,7,6,-1)},
 {n:"Breeders' Cup Juvenile",t:'Keeneland',tf:bcT,cty:'US',dirt:1,disc:'P',d:1700,c:'G1',age:'2',tot:2000000*0.87,lvl:104,dt:Y=>addDays(bcSat(Y),-1)},
 {n:"Breeders' Cup Juvenile Turf",t:'Keeneland',tf:bcT,cty:'US',disc:'P',d:1600,c:'G1',age:'2',tot:1000000*0.87,lvl:102,dt:Y=>addDays(bcSat(Y),-1)},
 {n:"Breeders' Cup Juvenile Fillies Turf",t:'Keeneland',tf:bcT,cty:'US',disc:'P',d:1600,c:'G1',age:'2',sex:'F',tot:1000000*0.87,lvl:100,dt:Y=>addDays(bcSat(Y),-1)},
 {n:"Breeders' Cup Sprint",t:'Keeneland',tf:bcT,cty:'US',dirt:1,disc:'P',d:1200,c:'G1',age:'3+',tot:2000000*0.87,lvl:115,dt:bcSat},
 {n:"Breeders' Cup Distaff",t:'Keeneland',tf:bcT,cty:'US',dirt:1,disc:'P',d:1800,c:'G1',age:'3+',sex:'F',tot:2000000*0.87,lvl:113,dt:bcSat},
 {n:"Breeders' Cup Filly & Mare Turf",t:'Keeneland',tf:bcT,cty:'US',disc:'P',d:2200,c:'G1',age:'3+',sex:'F',tot:2000000*0.87,lvl:112,dt:bcSat},
 {n:"Breeders' Cup Mile",t:'Keeneland',tf:bcT,cty:'US',disc:'P',d:1600,c:'G1',age:'3+',tot:2000000*0.87,lvl:116,dt:bcSat},
 {n:"Breeders' Cup Turf",t:'Keeneland',tf:bcT,cty:'US',disc:'P',d:2400,c:'G1',age:'3+',tot:5000000*0.87,lvl:118,dt:bcSat},
 {n:"Breeders' Cup Classic",t:'Keeneland',tf:bcT,cty:'US',dirt:1,disc:'P',d:2000,c:'G1',age:'3+',tot:7000000*0.87,lvl:122,dt:bcSat},
].map(f=>Object.assign({cty:'GB'},f,{tot:Math.round(f.tot/1000)*1000})));
FEATS.forEach(f=>{if(!f.cty)f.cty='FR'});

/* Hippodromes : [nom, pays, type (P plat gazon, A sable fibré, O obstacle, M mixte), mois actifs, fréquence, premium] */
const TRK=[
 // France
 ['ParisLongchamp','FR','P','4-10',3,1],['Saint-Cloud','FR','P','3-11',3,1],['Chantilly','FR','P','3-10',3,1],['Chantilly','FR','A','11-2',3,1],
 ['Deauville','FR','P','6-8',4,1],['Deauville','FR','P','10-10',1,1],['Deauville','FR','A','11-3',3,1],['Auteuil','FR','O','3-6',3,1],['Auteuil','FR','O','9-12',3,1],
 ['Enghien','FR','O','2-6',2,1],['Enghien','FR','O','9-12',2,1],['Compiègne','FR','M','3-11',2,1],['Fontainebleau','FR','M','3-11',2,1],
 ['Lyon-Parilly','FR','P','3-11',2,1],['Marseille-Borély','FR','P','3-11',1.5,0],['Toulouse','FR','M','3-12',1.5,0],['Bordeaux-Le Bouscat','FR','P','3-12',1.5,0],
 ['Pau','FR','M','12-3',3,1],['Cagnes-sur-Mer','FR','M','12-3',3,1],['Cagnes-sur-Mer','FR','A','12-3',1,0],['Vichy','FR','P','6-9',2,1],
 ['Clairefontaine','FR','M','6-8',2,1],['La Teste-de-Buch','FR','P','6-8',1.5,0],['Dieppe','FR','M','6-9',1,0],['Strasbourg','FR','M','3-11',1,0],
 ['Angers','FR','M','3-11',1,0],['Nantes','FR','M','3-11',1,0],["Le Lion-d'Angers",'FR','M','3-10',.7,0],['Saint-Malo','FR','M','4-10',.6,0],
 ['Moulins','FR','M','3-11',.8,0],['Mont-de-Marsan','FR','M','3-11',.8,0],['Dax','FR','M','3-11',.8,0],['Craon','FR','M','9-9',.6,0],['Durtal','FR','M','3-10',.6,0],
 ['Châteaubriant','FR','P','3-10',.6,0],['Nancy','FR','M','4-10',.5,0],['Lyon-La Soie','FR','A','1-12',1,0],['Marseille-Pont-de-Vivaux','FR','A','1-12',.8,0],
 ['Pornichet-La Baule','FR','A','3-11',.8,0],['Senonnes-Pouancé','FR','O','4-10',.5,0],['Le Pin-au-Haras','FR','O','8-8',.4,0],['Argentan','FR','M','3-10',.6,0],
 ["Les Sables-d'Olonne",'FR','P','7-8',.4,0],['Royan-La Palmyre','FR','P','7-8',.3,0],['Lignières','FR','M','4-10',.4,0],['Vittel','FR','M','6-9',.4,0],
 ['Cholet','FR','M','4-10',.4,0],['Pompadour','FR','O','5-9',.5,0],['Tarbes','FR','M','3-11',.6,0],['Oloron-Sainte-Marie','FR','O','5-9',.3,0],['Saumur-Verrie','FR','O','3-10',.5,0],
 ['Segré','FR','O','4-9',.4,0],['Sablé-sur-Sarthe','FR','M','4-10',.4,0],['Fontenay-le-Comte','FR','M','4-10',.4,0],['Machecoul','FR','M','3-10',.4,0],['Nort-sur-Erdre','FR','O','4-10',.3,0],
 ['Corlay','FR','O','4-10',.3,0],['Amiens','FR','M','4-10',.4,0],['Avignon','FR','M','3-11',.5,0],['Nîmes','FR','M','10-5',.5,0],['Dinard','FR','M','6-9',.4,0],['Bénesse-Maremne','FR','M','4-10',.3,0],
 ['Lisieux','FR','M','5-9',.3,0],['Évreux','FR','M','4-10',.3,0],['Le Mans','FR','M','4-10',.3,0],['Vire','FR','M','5-9',.2,0],['Agen-La Garenne','FR','M','3-10',.3,0],['Beaumont-de-Lomagne','FR','M','4-10',.2,0],
 ['Lyon-Parilly','FR','O','10-3',.6,0],['Pau','FR','O','12-3',1,0],['Compiègne','FR','O','3-11',.6,0],['Fontainebleau','FR','O','3-11',.5,0],['Craon','FR','O','9-9',.4,0],['Salon-de-Provence','FR','M','3-11',.4,0],['Aix-les-Bains','FR','M','5-9',.4,0],['Hyères','FR','O','2-4',.3,0],
 // Royaume-Uni
 ['Ascot','GB','P','5-10',.8],['Newmarket','GB','P','4-10',1.5],['York','GB','P','5-10',.7],['Epsom','GB','P','4-9',.4],['Goodwood','GB','P','5-10',.8],
 ['Doncaster','GB','P','3-11',1],['Haydock','GB','P','4-10',1],['Sandown','GB','P','4-9',.8],['Newbury','GB','P','4-10',.8],['Chester','GB','P','5-9',.6],
 ['Salisbury','GB','P','5-10',.7],['Windsor','GB','P','4-10',1.2],['Leicester','GB','P','4-10',.8],['Nottingham','GB','P','4-11',.9],['Beverley','GB','P','4-9',.8],
 ['Redcar','GB','P','4-11',.8],['Thirsk','GB','P','4-9',.7],['Ripon','GB','P','4-9',.7],['Pontefract','GB','P','4-10',.6],['Catterick','GB','P','4-10',.6],
 ['Carlisle','GB','P','5-9',.5],['Hamilton','GB','P','5-9',.7],['Musselburgh','GB','P','4-10',.5],['Ayr','GB','P','5-10',.6],['Brighton','GB','P','4-10',.7],
 ['Bath','GB','P','4-10',.8],['Chepstow','GB','P','5-9',.5],['Ffos Las','GB','P','6-8',.4],['Yarmouth','GB','P','4-10',.8],['Lingfield','GB','P','5-9',.5],
 ['Lingfield','GB','A','1-12',2],['Kempton','GB','A','1-12',2],['Wolverhampton','GB','A','1-12',2.5],['Southwell','GB','A','1-12',2],['Newcastle','GB','A','1-12',1.8],['Chelmsford City','GB','A','1-12',1.6],
 ['Cheltenham','GB','O','10-4',.6],['Aintree','GB','O','10-12',.3],['Aintree','GB','O','4-4',.3],['Ascot','GB','O','11-4',.5],['Sandown','GB','O','11-4',.5],
 ['Kempton','GB','O','10-4',.6],['Newbury','GB','O','11-3',.6],['Haydock','GB','O','11-3',.5],['Exeter','GB','O','10-4',1],['Wincanton','GB','O','10-4',.9],
 ['Taunton','GB','O','11-4',.9],['Chepstow','GB','O','10-4',.8],['Ffos Las','GB','O','10-4',.6],['Fontwell','GB','O','1-12',1],['Plumpton','GB','O','9-5',.9],
 ['Huntingdon','GB','O','10-5',.9],['Warwick','GB','O','11-5',.8],['Ludlow','GB','O','10-4',.8],['Hereford','GB','O','10-4',.6],['Bangor-on-Dee','GB','O','10-5',.7],
 ['Market Rasen','GB','O','1-12',.8],['Uttoxeter','GB','O','1-12',.9],['Worcester','GB','O','5-10',.9],['Newton Abbot','GB','O','4-10',.8],['Stratford','GB','O','4-10',.6],
 ['Southwell','GB','O','1-12',.6],['Wetherby','GB','O','10-4',.8],['Doncaster','GB','O','12-3',.6],['Leicester','GB','O','12-3',.5],['Catterick','GB','O','12-3',.5],
 ['Carlisle','GB','O','10-4',.7],['Kelso','GB','O','10-5',.7],['Hexham','GB','O','10-6',.6],['Sedgefield','GB','O','9-5',.8],['Musselburgh','GB','O','11-3',.5],
 ['Ayr','GB','O','10-4',.6],['Newcastle','GB','O','11-3',.5],['Perth','GB','O','4-9',.7],['Cartmel','GB','O','5-8',.4],['Fakenham','GB','O','10-5',.5],
 // Irlande
 ['Curragh','IE','P','3-10',1],['Leopardstown','IE','P','3-10',.9],['Naas','IE','P','3-10',.8],['Navan','IE','P','3-10',.6],['Cork','IE','P','3-10',.6],
 ['Gowran Park','IE','P','4-10',.5],['Limerick','IE','P','4-10',.4],['Tipperary','IE','P','4-10',.5],['Fairyhouse','IE','P','4-9',.4],['Galway','IE','P','7-10',.5],
 ['Killarney','IE','P','5-8',.5],['Listowel','IE','P','6-9',.3],['Roscommon','IE','P','4-10',.5],['Sligo','IE','P','4-9',.4],['Ballinrobe','IE','P','5-9',.4],
 ['Bellewstown','IE','P','6-8',.2],['Down Royal','IE','P','5-9',.3],['Wexford','IE','P','5-10',.3],['Tramore','IE','P','6-8',.3],['Laytown','IE','P','9-9',.1],
 ['Punchestown','IE','P','4-10',.3],['Dundalk','IE','A','1-12',2],
 ['Leopardstown','IE','O','11-2',.6],['Punchestown','IE','O','10-5',.8],['Fairyhouse','IE','O','10-4',.8],['Navan','IE','O','10-4',.8],['Naas','IE','O','10-3',.7],
 ['Thurles','IE','O','10-3',.9],['Clonmel','IE','O','10-4',.7],['Cork','IE','O','10-4',.6],['Limerick','IE','O','10-4',.6],['Gowran Park','IE','O','10-4',.6],
 ['Down Royal','IE','O','10-3',.5],['Downpatrick','IE','O','10-4',.4],['Tramore','IE','O','10-4',.4],['Wexford','IE','O','10-4',.5],['Galway','IE','O','7-10',.5],
 ['Kilbeggan','IE','O','5-9',.5],['Ballinrobe','IE','O','5-9',.3],['Listowel','IE','O','9-9',.3],['Tipperary','IE','O','7-10',.4],['Bellewstown','IE','O','6-8',.3],
 ['Killarney','IE','O','5-8',.3],['Roscommon','IE','O','5-9',.3],['Sligo','IE','O','5-9',.3],
 // États-Unis (terre et gazon sur la même réunion)
 ['Saratoga','US','U','7-9',1.4],['Aqueduct','US','U','11-4',1],['Belmont Park','US','U','5-6',1],['Belmont Park','US','U','9-10',1],['Churchill Downs','US','U','4-6',1],['Churchill Downs','US','U','9-11',.9],
 ['Keeneland','US','U','4-4',1.2],['Keeneland','US','U','10-10',1.2],['Santa Anita','US','U','12-6',1.2],['Santa Anita','US','U','9-11',.8],['Del Mar','US','U','7-9',1.2],['Del Mar','US','U','11-11',.6],
 ['Gulfstream Park','US','U','1-12',1.5],['Laurel Park','US','U','1-12',.8],['Oaklawn Park','US','U','1-5',1],['Fair Grounds','US','U','12-3',1],['Monmouth Park','US','U','5-9',.8],['Kentucky Downs','US','U','9-9',.4],
].map(([n,c,k,mo,w,p])=>{const [a,b]=mo.split('-').map(Number);return {n,c,k,a,b,w,p:!!p}});
const trkOn=(t,m1)=>t.a<=t.b?m1>=t.a&&m1<=t.b:m1>=t.a||m1<=t.b;
const BIG_X=['Baden-Baden','Hamburg','Köln','München','Hoppegarten','Saratoga','Belmont Park','Churchill Downs','Keeneland','Santa Anita','Del Mar','Gulfstream Park','Ascot','York','Newmarket','Goodwood','Epsom','Doncaster','Sandown','Haydock','Newbury','Cheltenham','Aintree','Kempton','Curragh','Leopardstown','Punchestown','Fairyhouse'];

/* Noms de courses */
const FRT=['Touques','Villers','Bénerville','Tourgéville','Lisieux','Honfleur','Cabourg','Houlgate','Dives','Beuvron','Cambremer','Livarot','Falaise','Bayeux','Trouville','Blonville','Saint-Gatien','Canapville','Gouvieux','Lamorlaye','Coye','Vineuil','Senlis','Saint-Germain','Rueil','Marly','Bagatelle','Biarritz','Provence','Bretagne','Picardie','Normandie','Touraine','Gascogne','Lorraine','Chambord','Cheverny','Chenonceau','Amboise','Blois','Saumur','Chinon','Vendôme','Beaugency','Pithiviers','Rambouillet','Versailles','Meudon','Sèvres','Garches','Vaucresson','Marnes','Bougival','Croissy','Chatou','Montesson','Le Vésinet','Poissy','Conflans','Pontoise','Beaumont','Luzarches','Mortefontaine','Ermenonville','Chaalis','Pontarmé','Orry','Apremont','Avilly','Barbizon','Moret','Samois','Nemours','Milly','Thomery','Avon','Bois-le-Roi','Melun','Provins','Meaux','Crécy','Coulommiers','Compiègne','Pierrefonds','Vieux-Moulin','Choisy','Rethondes','Noyon','Soissons','Laon','Reims','Épernay','Ay','Bouzy','Cramant','Chablis','Beaune','Pommard','Meursault','Volnay','Nuits','Gevrey','Mâcon','Cluny','Tournus','Vienne','Condrieu','Tain','Valence','Montélimar','Orange','Avignon','Arles','Nîmes','Uzès','Sète','Agde','Béziers','Narbonne','Carcassonne','Albi','Castres','Montauban','Moissac','Agen','Nérac','Condom','Auch','Tarbes','Lourdes','Oloron','Orthez','Salies','Bayonne','Hossegor','Capbreton','Arcachon','Cap Ferret','Pauillac','Margaux','Saint-Émilion','Pomerol','Libourne','Cognac','Jarnac','Saintes','Rochefort','Niort','Fontenay','Luçon','Challans','Clisson','Ancenis','Segré','Château-Gontier','Laval','Mayenne','Alençon','Mortagne','Bellême','Nogent','Chartres','Dreux','Évreux','Vernon','Giverny','Les Andelys','Gisors','Lyons','Forges','Neufchâtel','Eu','Le Tréport','Fécamp','Étretat','Yvetot','Caudebec','Jumièges','Pont-Audemer','Beuzeville','Pont-l\'Évêque','Deauville','Orbec','Vimoutiers','Gacé','Le Merlerault','Sées','Argentan','Écouché','Carrouges','Domfront','Flers','Vire','Saint-Lô','Coutances','Granville','Avranches','Pontorson','Dinard','Dinan','Cancale','Combourg','Fougères','Vitré','Redon','Vannes','Auray','Carnac','Quiberon','Lorient','Quimperlé','Concarneau','Quimper','Douarnenez','Morlaix','Lannion','Paimpol','Guingamp','Lamballe','Loudéac','Pontivy','Josselin','Ploërmel','Malestroit'];
const FRX=['du Haras du Pin','de la Société d\'Encouragement','des Pouliches','des Poulains','des Gentlemen-Riders','des Cavalières','des Apprentis','de l\'Élevage','des Jeunes Jockeys','du Jockey-Club','des Éleveurs','des Courses de Province','de la Forêt','des Sablons','des Écuries','du Grand Canal','des Lilas','des Tilleuls','des Peupliers','des Marronniers'];
const prixDe=t=>/^(Le |Les )/.test(t)?'Prix d'+(t[1]==='e'&&t[2]===' '?'u '+t.slice(3):'es '+t.slice(4)):/^[AEIOUÉÈÂÎ]/.test(t)?"Prix d'"+t:'Prix de '+t;
const GBN=['Abbey','Beacon','Castle','Downs','Fairlawne','Kingsclere','Lambourn','Manton','Oakley','Priory','Rowley','Severn','Thames','Upavon','Weald','Cotswold','Malvern','Mendip','Chiltern','Pennine','Wessex','Avon','Exmoor','Dartmoor','Sherwood','Kielder','Eden','Tweed','Cheviot','Tamar','Wye','Usk','Brecon','Thetford','Breckland','Fenland','Trent','Humber','Tyne','Wear','Tees','Lune','Ribble','Mersey','Dee','Clarence','Wolsey','Tudor','Stuart','Windsor Forest','Bramley','Ashdown','Kennet','Berkshire','Hampshire','Dorset','Wiltshire','Somerset','Devon','Cornwall','Suffolk','Norfolk','Essex','Kent','Sussex','Surrey','Oxford','Cambridge','Yorkshire','Durham','Northumberland','Cumbria','Lancashire','Cheshire','Shropshire','Herefordshire','Worcestershire','Gloucestershire','Warwickshire','Leicestershire','Rutland','Lincolnshire','Derbyshire','Staffordshire','Clydesdale','Lothian','Highland','Borders','Glamorgan','Pembroke','Gower','Snowdonia','Silver Ring','Paddock','Grandstand','Owners\' Club','Racing Welfare','Injured Jockeys Fund','Stable Staff','Apprentice','Amateur Riders\'','Conditional Jockeys\'','Mares\'','Juvenile','Veterans\''];
const IEN=['Liffey','Shannon','Boyne','Barrow','Suir','Nore','Slaney','Lee','Blackwater','Corrib','Kildare','Wicklow','Galtee','Comeragh','Knockmealdown','Slieve Bloom','Mourne','Burren','Connemara','Dingle','Killarney','Tipperary','Golden Vale','Rossmore','Glencairn','Moyvalley','Athgarvan','Brownstown','Kilcullen','Maynooth','Clane','Carbury','Rathangan','Monasterevin','Portlaoise','Mountrath','Fethard','Cashel','Kilkenny','Carlow','Wexford','Waterford','Cork','Kerry','Clare','Limerick','Offaly','Meath','Westmeath','Louth','Dublin','Mayo','Sligo','Leitrim','Donegal','Galway','Roscommon','Longford','Cavan','Monaghan','Laois','Irish Stallion Farms EBF','Racing Post','Irish Injured Jockeys','Mares\'','Rated','Apprentice','Amateur Riders\'','Ladies\''];
const DEN=['Rhein','Main','Neckar','Elbe','Isar','Mosel','Schwarzwald','Taunus','Eifel','Harz','Spessart','Odenwald','Allgäu','Bodensee','Kurpark','Lichtentaler Allee','Merkur','Iffezheim','Oos','Alster','Elbchaussee','Domstadt','Rheinland','Westfalen','Bayern','Franken','Schwaben','Sachsen','Thüringen','Brandenburg','Havel','Spree','Grunewald','Tiergarten','Marienburg','Weidenpesch','Grafenberg','Riem','Hoppegarten','Ruhr','Emscher','Weser','Leine','Herrenhausen','Wiesbaden','Kaiserpfalz','Hansestadt'];
const USN=['Bluegrass','Hudson','Spa','Adirondack','Catskill','Long Island','Jamaica Bay','Ozone Park','Elmont','Lexington','Bourbon','Louisville','Twin Spires','Ohio River','Arcadia','San Gabriel','Pasadena','Malibu','Sunset','Solana Beach','Pacific','Hallandale','Biscayne','Palm Beach','Hot Springs','Razorback','Bayou','Mardi Gras','Chesapeake','Old Line','Oceanport','Garden State','Franklin','Saratoga Springs','Gotham','Empire','Lone Star','Golden Gate','Silver State','Magnolia'];
const EN1=['Golden','Silver','Royal','Night','Storm','River','Wild','Silent','Lucky','Noble','Dancing','Highland','Celtic','Midnight','Northern','Western','Brave','Bold','Iron','Velvet','Copper','Scarlet','Crimson','Emerald','Shadow','Summer','Winter','Morning','Thunder','Desert','Ballyhale','Kilmore','Glen','Lough','Clonee','Cashel','Tara','Captain','Mister','Lady','King\'s','Queen\'s','Sir','Dark','Bright','Flying','Secret','Hidden','Lost','Free'];
const EN2=['Arrow','Legend','Spirit','Dancer','Warrior','Prince','Lady','Echo','Falcon','Harbour','Glory','Quest','Rebel','Comet','Crown','Valley','Ranger','Whisper','Tempest','Mist','Sovereign','Kestrel','Fortune','Jet','Pioneer','Voyager','Charm','Rhapsody','Story','Banner','Lad','Boy','Girl','Star','Moon','Flame','Breeze','Rover','Hero','Rogue','Native','Venture','Gambler','Sky','Road','Bay','Hill','Lane','Gold','Dream'];
const oppNameX=()=>pick(EN1)+' '+pick(EN2);
function raceNameX(c,disc,cls,two,used){let b,k=0;if(c==='DE'){do{b=pick(DEN);k++}while(used.has(b)&&k<40);used.add(b);return (cls==='HA'?'Ausgleich · ':cls==='MA'?'Maidenrennen · ':cls==='RE'?'Verkaufsrennen · ':'')+b+'-Preis'}
  if(c==='US'){do{b=pick(USN);k++}while(used.has(b)&&k<40);used.add(b);return ({MA:two?'Maiden Special Weight (2 ans)':'Maiden Special Weight',RE:'Claiming',HA:'Starter Handicap',C2:'Allowance',C1:'Allowance Optional Claiming',L:b+' Stakes',G3:b+' Stakes',G2:b+' Stakes'})[cls]}
  do{b=pick(c==='IE'?IEN:GBN);k++}while(used.has(b)&&k<40);used.add(b);
  if(disc==='P'){const t={MA:two?'Novice Stakes':c==='IE'?'Maiden':'Maiden Stakes',RE:c==='IE'?'Claiming Race':'Claiming Stakes',HA:'Handicap',C2:'Conditions Stakes',C1:'Stakes',L:'Stakes (Listed)',G3:'Stakes',G2:'Stakes'}[cls];return b+' '+t}
  if(disc==='H')return b+' '+({MA:c==='IE'?'Maiden Hurdle':"Novices' Hurdle",RE:'Selling Hurdle',HA:'Handicap Hurdle',C2:'Intermediate Hurdle',L:'Hurdle (Listed)',G3:'Hurdle',G2:'Hurdle'}[cls]);
  if(disc==='C')return b+' Cross Country Chase';
  return b+' '+({MA:c==='IE'?"Beginners' Chase":"Novices' Chase",RE:'Handicap Chase',HA:'Handicap Chase',C2:'Chase',L:'Chase (Listed)',G3:'Chase',G2:'Chase'}[cls]);
}
function raceNameFR(used){let n,k=0;do{n=Math.random()<.9?prixDe(pick(FRT)):'Prix '+pick(FRX);k++}while(used.has(n)&&k<60);used.add(n);return n}

/* Courses ordinaires au Royaume-Uni et en Irlande */
function genFlatX(c,t,m,aw){const big=BIG_X.includes(t)&&!aw;
  const cls=wpick(c==='US'?(big?{MA:2.5,RE:3,HA:.4,C2:2,C1:1.5,L:.6,G3:.35,G2:.15}:{MA:2.5,RE:4.5,HA:.3,C2:1.5,C1:1,L:.25}):aw?{MA:2.5,RE:1,HA:7,C2:.5,C1:.2,L:.15}:big?{MA:2.5,RE:.3,HA:5,C2:.8,C1:.6,L:.9,G3:.6,G2:.3}:{MA:2.5,RE:.8,HA:6.5,C2:.5,C1:.3,L:.2});
  const two=m>=4&&Math.random()<(m>=6?.3:.18);
  let age=two?'2':cls==='HA'?pick(['3','3+','4+','3+']):cls==='MA'?'3':pick(['3','3+','4+']);if(cls==='RE'&&!two)age=pick(['3+','4+']);
  const d=two?pick([1000,1200,1200,1400,1600]):pick([1000,1200,1200,1400,1400,1600,1600,1800,2000,2000,2200,2400,2800,3200]);
  const C=CLF[cls];let lvl=C.lvl,band=null;
  if(cls==='HA'){const b=pick(aw?[[40,58],[46,64],[52,70],[58,76],[64,82]]:[[46,64],[52,70],[58,76],[64,82],[70,88],[80,98]]);band=b;lvl=(b[0]+b[1])/2}
  if(two&&lvl)lvl-=6;
  const base=c==='IE'?{MA:13000,RE:10000,C2:26000,C1:32000,L:55000,G3:75000,G2:115000}:c==='DE'?{MA:8000,RE:6000,C2:12000,C1:15000,L:25000,G3:55000,G2:70000}:c==='US'?{MA:60000,RE:28000,C2:70000,C1:80000,L:110000,G3:170000,G2:250000}:{MA:8500,RE:6500,C2:24000,C1:32000,L:60000,G3:90000,G2:140000};
  let tot=cls==='HA'?(c==='IE'?11000+(lvl-40)*420:c==='DE'?4500+(lvl-40)*120:c==='US'?30000+(lvl-40)*500:5500+(lvl-40)*520):base[cls];tot*=big?(c==='US'?1.3:1.35):aw?.85:1;
  return {disc:'P',d,c:cls,age,band,lvl,tot:nice(tot),claim:cls==='RE'?(c==='US'?pick([14000,20000,28000,35000,45000,70000]):c==='IE'?pick([8000,10000,12000]):pick([5000,6000,8000,10000])):0,two};
}
function genJumpX(c,t,m){const big=BIG_X.includes(t);
  const disc=(t==='Cheltenham'||t==='Punchestown')&&Math.random()<.06?'C':Math.random()<.56?'H':'S';
  const cls=disc==='C'?'HA':wpick(big?{MA:2.5,HA:4.5,C2:.8,L:.8,G3:.6,G2:.4}:{MA:3,RE:c==='GB'?.4:0,HA:5.5,C2:.6,L:.15});
  let age=disc==='H'?(m>=8||m<=3)&&Math.random()<.18?'4':pick(['4+','4+','5+']):pick(['5+','5+','4+']);
  const d=disc==='H'?pick([3200,3200,3600,4000,4000,4400,4800]):disc==='S'?pick([3200,3600,4000,4000,4400,4800,4800,5200,5600]):pick([5800,6000]);
  const C=CLO[cls==='RE'&&!CLO.RE?'HA':cls];let lvl=C.lvl,band=null;
  if(cls==='HA'){const b=pick([[60,78],[66,84],[72,90],[80,98],[88,106]]);band=b;lvl=(b[0]+b[1])/2}
  const base=c==='IE'?{MA:10500,RE:9000,C2:22000,L:42000,G3:62000,G2:95000}:{MA:8500,RE:6000,C2:22000,L:45000,G3:75000,G2:115000};
  let tot=cls==='HA'?(c==='IE'?12000+(lvl-60)*450:6500+(lvl-60)*520):base[cls];tot*=big?1.35:1;
  return {disc,d,c:cls,age,band,lvl,tot:nice(tot),claim:cls==='RE'?pick([5000,6000,8000]):0};
}

/* Combien de réunions par jour (0 = dimanche) */
const MEETS={FR:[8,5,4,5,5,5,6],GB:[3,4,4,5,5,6,7],IE:[2,1,1,1,2,2,3],DE:[2,0,0,1,0,1,2],US:[4,1,0,3,4,4,5]};
function planDay(c,day,mm,dow,fx,used){
  if(c==='JP'||c==='HK')return fx.length?[{t:fx[0].f.t,c,k:'P',prem:false,big:true,fx:fx.map(x=>x.f)}]:[];
  if(c==='DE')return bbOn(day)||fx.length?[{t:'Baden-Baden',c,k:'P',prem:false,big:true,fx:fx.map(x=>x.f)}]:[];
  const m1=mm+1;const out=[];const today=new Set();
  const byT={};fx.forEach(x=>{(byT[x.f.t]=byT[x.f.t]||[]).push(x.f)});
  Object.keys(byT).forEach(t=>{const fs=byT[t];const k=fs[0].disc==='P'?'P':'O';const spec=TRK.find(x=>x.n===t&&x.c===c&&x.k===k)||{n:t,c,k,p:1};
    out.push({t,c,k,prem:c==='FR',big:true,fx:fs});today.add(t);used[t+k]=(used[t+k]||0)+1});
  let n=MEETS[c][dow]+(Math.random()<.35?1:0)-(Math.random()<.2?1:0);if(c==='FR'&&mm>=3&&mm<=9)n+=dow===0?3:1;if(c==='DE'&&(mm<3||mm>10))n=Math.min(n,1);if(c==='IE'&&mm>=4&&mm<=8&&dow>=3)n++;
  const cand=()=>TRK.filter(x=>x.c===c&&trkOn(x,m1)&&!today.has(x.n)&&(used[x.n+x.k]||0)<(x.k==='A'?3:c==='IE'||x.p?2:1));
  if(c==='FR'&&!out.some(o=>o.prem)){const p=cand().filter(x=>x.p);if(p.length){const w={};p.forEach((x,i)=>w[i]=x.w);const x=p[+wpick(w)];out.push({t:x.n,c,k:x.k,prem:true,fx:[]});today.add(x.n);used[x.n+x.k]=(used[x.n+x.k]||0)+1}}
  while(out.length<n){const L=cand();if(!L.length)break;const w={};L.forEach((x,i)=>w[i]=x.w*(c!=='FR'&&x.k==='A'&&(mm>=10||mm<=2)?1.6:1));const x=L[+wpick(w)];out.push({t:x.n,c,k:x.k,prem:false,fx:[]});today.add(x.n);used[x.n+x.k]=(used[x.n+x.k]||0)+1}
  return out;
}
function cardFor(mt,day,mm,idx){
  const se=seasonOf(mm),c=mt.c;const n=c==='FR'?(mt.prem?8:6+rint(3)):c==='GB'?6+rint(3):c==='US'?9+rint(2):c==='DE'?8+rint(3):7+rint(2);
  const gen=c==='JP'||c==='HK'?0:Math.max(mt.fx.length?3:0,n-mt.fx.length);const used=new Set(),R=[];
  const surf=mt.k==='A'?'PSF':'Gazon';const gg=goingFor(mm,surf);const DG=pick(['Dirt rapide','Dirt rapide','Dirt rapide','Dirt bon','Dirt boueux','Dirt détrempé']);const turfOK=mt.k==='U'&&mm>=3&&mm<=10||['Gulfstream Park','Santa Anita','Fair Grounds'].includes(mt.t);
  for(let i=0;i<gen;i++){let r;
    const jump=mt.k==='O'||(mt.k==='M'&&i>=Math.floor(gen/2));
    if(c==='FR'){r=jump?genJump(mt.t,mm,se):genFlat(mt.t,mm,mt.k==='A'?'w':se);if(!r)continue;if(!mt.prem)r.tot=nice(r.tot*.62);r.n=raceNameFR(used)}
    else if(c==='US'){const dirt=!turfOK||Math.random()<.68;r=genFlatX(c,mt.t,mm,dirt);if(dirt){r.surf='PSF';r.dirt=1;r.going=DG;r.gv=-.4;r.d=pick([1000,1100,1200,1200,1400,1600,1700,1800,1800,2000])}else{r.surf='Gazon';r.going=gg[0];r.gv=gg[1];r.d=pick([1000,1100,1600,1700,1800,1800,2000,2200,2400])}r.n=raceNameX(c,'P',r.c,r.two,used);delete r.two}
    else{r=jump&&c!=='DE'?genJumpX(c,mt.t,mm):genFlatX(c,mt.t,mm,mt.k==='A');r.n=raceNameX(c,r.disc,r.c,r.two,used);delete r.two}
    R.push(r)}
  mt.fx.forEach((f,i)=>{const r={...f,lvl:f.lvl-3,feat:true};delete r.dt;delete r.tf;if(r.dirt){r.surf='PSF';r.going=DG;r.gv=-.4}else if(c==='US'){r.surf='Gazon';r.going=gg[0];r.gv=gg[1]}R.splice(Math.min(R.length,3+i),0,r)});
  // horaires (heure française)
  let st=c==='FR'?(mt.prem?(day.getUTCDay()===0?13*60+50:13*60+35):pick([11*60+45,12*60,12*60+15,16*60])):c==='GB'?(mt.k==='A'&&idx%2===1?pick([16*60+30,17*60,17*60+30]):(mm>=4&&mm<=7&&mt.k==='P'&&Math.random()<.35?18*60+30:13*60+15+rint(10)*10)):(mt.k==='A'?17*60+30:13*60+20+rint(6)*10);
  if(c==='DE')st=13*60+rint(4)*15;if(c==='JP')st=7*60+40-mt.fx.length*35;if(c==='HK')st=8*60+40-mt.fx.length*35;if(c==='US')st=['Santa Anita','Del Mar'].includes(mt.t)?21*60+30:18*60+rint(3)*30;
  const gap=c==='FR'?30:c==='US'?32:35;
  return R.map((r,i)=>Object.assign(r,{date:day.getTime(),surf:r.surf||surf,going:r.going||gg[0],gv:r.gv!=null&&c==='US'?r.gv:gg[1],t:mt.t,cty:c,tm:st+i*gap,rn:i+1,reu:c==='FR'?idx+1:0,prem:!!mt.prem}));
}
function buildProgram(){
  const mon=now(),sun=sunday();const races=[];const used={};const feats=[];
  [yearOf(mon),yearOf(sun)].filter((v,i,a)=>a.indexOf(v)===i).forEach(y=>FEATS.forEach(f=>{const d=f.dt(y);if(d>=mon&&d<=sun)feats.push({f:f.tf?Object.assign({},f,{t:f.tf(y)}):f,d})}));
  for(let i=0;i<7;i++){const day=addDays(mon,i),dow=day.getUTCDay(),mm=day.getUTCMonth();
    const dayF=feats.filter(x=>x.d.getTime()===day.getTime());
    ['FR','GB','IE','DE','US','JP','HK'].forEach(c=>planDay(c,day,mm,dow,dayF.filter(x=>x.f.cty===c),used).forEach((mt,k)=>cardFor(mt,day,mm,k).forEach(r=>{r.fee=Math.max(150,Math.round(r.tot*(r.c==='G1'?.02:.012)/10)*10)+TRAVEL[c];races.push(r)})));
  }
  return sortRaces(races);
}
const CORD={FR:0,GB:1,IE:2,DE:3,US:4,JP:5,HK:6};
function sortRaces(L){L.sort((a,b)=>a.date-b.date||CORD[a.cty||'FR']-CORD[b.cty||'FR']||(a.reu||9)-(b.reu||9)||(a.t<b.t?-1:a.t>b.t?1:0)||(a.tm||0)-(b.tm||0));L.forEach((r,i)=>r.id=i);return L}

/* Mise à jour d'une partie en cours : nouveau programme complet, engagements conservés */
function migrateProgram(){
  if(!S||S.progV===2)return;
  const keep=new Set([...(S.entries||[]).map(e=>e.rid),...(S.claims||[]).map(c=>c.rid)]);
  const old=S.races||[];const L=buildProgram();
  keep.forEach(id=>{const r=old[id];if(!r)return;const same=r.feat&&L.find(x=>x.feat&&x.n===r.n&&x.date===r.date);
    if(same){Object.assign(same,{field:r.field,stalls:r.stalls});same._o=id}else{r.cty=r.cty||'FR';r.tm=r.tm||14*60;r._o=id;L.push(r)}});
  sortRaces(L);const map={};L.forEach(r=>{if(r._o!=null){map[r._o]=r.id;delete r._o}});
  (S.entries||[]).forEach(e=>{if(map[e.rid]!=null)e.rid=map[e.rid]});(S.claims||[]).forEach(c=>{if(map[c.rid]!=null)c.rid=map[c.rid]});
  S.races=L;S.progV=2;
}

/* Jockeys britanniques et irlandais (niveau estimé) */
[['omurphy','Oisin Murphy','P','GB',.97],['buick','William Buick','P','GB',.97],['moore','Ryan Moore','P','GB',.98],['jdoyle','James Doyle','P','GB',.93],
 ['marquand','Tom Marquand','P','GB',.92],['hdoyle','Hollie Doyle','P','GB',.9],['rryan','Rossa Ryan','P','GB',.89],['loughnane','Billy Loughnane','P','GB',.89],
 ['dbmcmonagle','Dylan Browne McMonagle','P','GB',.9],['desousa','Silvestre de Sousa','P','GB',.86],['shoemark','Kieran Shoemark','P','GB',.85],['egan','David Egan','P','GB',.85],
 ['kingscote','Richard Kingscote','P','GB',.84],['tudhope','Daniel Tudhope','P','GB',.84],['shepherd','Callum Shepherd','P','GB',.82],['levey','Sean Levey','P','GB',.82],
 ['jwatson','Jason Watson','P','GB',.82],['sosborne','Saffie Osborne','P','GB',.8],['crouch','Hector Crouch','P','GB',.8],['mulrennan','Paul Mulrennan','P','GB',.8],
 ['cobden','Harry Cobden','O','GB',.95],['sbowen','Sean Bowen','O','GB',.95],['deboinville','Nico de Boinville','O','GB',.93],['skelton','Harry Skelton','O','GB',.9],
 ['bhughes','Brian Hughes','O','GB',.9],['twiston','Sam Twiston-Davies','O','GB',.88],['sheehan','Gavin Sheehan','O','GB',.87],['oneilljr','Jonjo O\'Neill Jr','O','GB',.87],
 ['jbowen','James Bowen','O','GB',.84],['deutsch','Charlie Deutsch','O','GB',.82],['cannon','Tom Cannon','O','GB',.82],['bjones','Ben Jones','O','GB',.82],
 ['keane','Colin Keane','P','IE',.96],['lordan','Wayne Lordan','P','IE',.9],['sfoley','Shane Foley','P','IE',.88],['chayes','Chris Hayes','P','IE',.87],
 ['heffernan','Seamie Heffernan','P','IE',.86],['mcdonogh','Declan McDonogh','P','IE',.86],['blee','Billy Lee','P','IE',.85],['gryan','Gavin Ryan','P','IE',.84],
 ['rwhelan','Ronan Whelan','P','IE',.83],['scrosse','Shane Crosse','P','IE',.8],
 ['townend','Paul Townend','O','IE',.97],['jkennedy','Jack Kennedy','O','IE',.95],['mwalsh','Mark Walsh','O','IE',.92],['dmullins','Danny Mullins','O','IE',.9],
 ['ewing','Sam Ewing','O','IE',.87],['dokeeffe','Darragh O\'Keeffe','O','IE',.87],['mosullivan','Michael O\'Sullivan','O','IE',.87],['slevin','J.J. Slevin','O','IE',.86],
 ['bhayes','Brian Hayes','O','IE',.86],
 ['murzabayev','Bauyrzhan Murzabayev','P','DE',.9],['piechulek','René Piechulek','P','DE',.86],['devries','Adrie de Vries','P','DE',.86],['hammerhansen','Thore Hammer-Hansen','P','DE',.84],
 ['seidl','Martin Seidl','P','DE',.82],['svogt','Sibylle Vogt','P','DE',.82],['pietsch','Alexander Pietsch','P','DE',.8],['lwolff','Leon Wolff','P','DE',.8],['cadeddu','Michael Cadeddu','P','DE',.8],['helfenbein','Andreas Helfenbein','P','DE',.78],['panov','Wladimir Panov','P','DE',.78],
 ['iortiz','Irad Ortiz Jr','P','US',.97],['jortiz','Jose Ortiz','P','US',.93],['fprat','Flavien Prat','P','US',.96],['gaffalione','Tyler Gaffalione','P','US',.92],['rosario','Joel Rosario','P','US',.92],
 ['lsaez','Luis Saez','P','US',.92],['velazquez','John Velazquez','P','US',.9],['rispoli','Umberto Rispoli','P','US',.89],['jalvarado','Junior Alvarado','P','US',.88],['castellano','Javier Castellano','P','US',.88],
 ['mfranco','Manuel Franco','P','US',.86],['jjhernandez','Juan Hernandez','P','US',.9],['geroux','Florent Geroux','P','US',.88],['ddavis','Dylan Davis','P','US',.84],['plopez','Paco Lopez','P','US',.84],
 ['bhernandez','Brian Hernandez Jr','P','US',.85],['carmouche','Kendrick Carmouche','P','US',.83],['zayas','Edgard Zayas','P','US',.84],['fresu','Antonio Fresu','P','US',.84],['berrios','Hector Berrios','P','US',.8],['kdonoghue','Keith Donoghue','O','IE',.85],['sokeeffe','Sean O\'Keeffe','O','IE',.84],['pohanlon','Paddy O\'Hanlon','O','IE',.82],
].forEach(([id,n,d,c,s])=>{const skill=.2+.8*(s-.55)/.45;JOCKEYS.push({id,n,d,c,w:null,skill:clamp(skill,.4,1),fee:Math.round((150+250*clamp(skill,.4,1))/10)*10+200})});
JOCKEYS.forEach(j=>{if(!j.c)j.c='FR'});
const jkZone=c=>c==='GB'||c==='IE'?'UK':c;
const jkPool=r=>{const z=jkZone(r.cty||'FR');return JOCKEYS.filter(j=>(isJ(r)?j.d==='O':j.d==='P')&&jkZone(j.c)===z)};
const jkChoice=r=>{const c=r.cty||'FR';const L=JOCKEYS.filter(j=>isJ(r)?j.d==='O':j.d==='P');return c==='FR'?L.filter(j=>j.c==='FR'):[...L.filter(j=>jkZone(j.c)===jkZone(c)),...L.filter(j=>j.c==='FR'),...L.filter(j=>j.c!=='FR'&&jkZone(j.c)!==jkZone(c))]};
const jkTag=j=>j.c==='FR'?`${j.w} v.`:CTY[j.c].n;

/* Affichage */
const hm=m=>`${Math.floor(m/60)}h${String(m%60).padStart(2,'0')}`;
function imperial(d){const f=Math.round(d/201.168);const mi=Math.floor(f/8),fu=f%8;return (mi?mi+' mile'+(mi>1?'s':''):'')+(mi&&fu?' ':'')+(fu?fu+' f':'')}
const distTxt=r=>`${r.d.toLocaleString('fr-FR')} m${['GB','IE','US'].includes(r.cty)?' ('+imperial(r.d)+')':''}`;
const flag=c=>`<span class="cty cty-${(c||'FR').toLowerCase()}">${CTY[c||'FR'].f}</span>`;
const usd=r=>r.cty==='US'?` (≈ $${(Math.round(r.tot/0.87/1000)*1000).toLocaleString('fr-FR')})`:'';
const gbp=r=>r.cty==='US'?usd(r):r.cty==='GB'?` (≈ £${(Math.round(r.tot/G/100)*100).toLocaleString('fr-FR')})`:'';
