/* ===================== ACHATS RÉELS (notés par Claude) =====================
   Chaque achat que tu annonces dans la conversation est ajouté ici par Claude,
   au prix d'adjudication réel + 1 000 €. Le jeu l'applique une seule fois.
   Champs : id, vente ('autumn-2026' | 'elevage-2026'), lot, type (F foal, J jument, P pouliche,
   T cheval à l'entraînement, O obstacle, Y yearling), nom, sexe (M, F, H), pere, mere,
   pleineDe, age, vendeur, prixReel, acheteurReel, entraineur (id facultatif). */
const ACHATS=[
];

/* ===================== ÂGES CORRIGÉS =====================
   Le catalogue enregistré ne donne pas l'année de naissance des juments : corrections connues. */
const AGES=[
 {lot:'autumn-2026-714',born:2021}, // Molly de Burge, 5 ans
];

/* ===================== GESTATIONS CONNUES (d'après la fiche Arqana) ===================== */
const PLEINES=[
 {lot:'autumn-2026-714',sire:'Masked Marvel'}, // Molly de Burge
];

/* ===================== VALEURS RÉELLES (fixées par Claude) =====================
   Pour un cheval acheté dont on connaît mieux la vraie valeur : { lot:'autumn-2026-495', valeur:45000, pot:95, pourquoi:'…' } */
const VALEURS=[
 {lot:'autumn-2026-495',valeur:50000,pot:95,pourquoi:"Fils de Doctor Dino, l'un des meilleurs étalons d'obstacle (père de State Man, Sceau Royal, Docteur de Ballon) : à 15 000 €, c'est une bonne affaire."},
 {lot:'autumn-2026-565',valeur:65000,pot:98,pourquoi:"Propre frère de Sundays Child (gagnante du Prix La Périchole, Gr.3, en 2026) par Doctor Dino. Famille d'obstacle de premier plan : Ches Demonmirail (Grande Steeple-Chase d'Europa, Gr.1), Victrix du Mesnil (2e du Ferdinand Dufaure, Gr.1), Ladyville, Happy Monarch, Dream Wish. Modèle bai, long, bien équilibré, bonne arrière-main."},
 {lot:'autumn-2026-714',valeur:85000,pot:95,pourquoi:"Gagnante en obstacle, pleine de Masked Marvel. Sa mère a donné Mombasa (Listed) ; sa 2e mère Monika (Listed) a produit Moises Has (Prix Renaud du Vivier, Gr.1) et Mocalacato Has (Listed, placé de Gr.2) : une très bonne famille d'AQPS d'obstacle pour l'élevage."},
 {lot:'elevage-2026-77',valeur:230000,pot:104,pourquoi:"Fils de Zarak (père de Metropolitan, lauréat classique) d'Adlon Rose, demi-sœur d'Ace Impact (Prix de l'Arc de Triomphe et Jockey Club, Gr.1) et d'Arrow Eagle (Prix Royal-Oak, Gr.1). Famille d'Ibn Bey et de Roseate Tern (Gr.1). Foal tardif (30 avril) encore petit, mais il marche bien droit et souple."},
 {lot:'elevage-2026-102',valeur:350000,pot:101,pourquoi:"Pouliche de 3 ans notée 95 (valeur 43), gagnante et 2e du Prix Monade. Demi-sœur d'Asmarani (Prix de Barbeville, Gr.3, 2026) ; famille Aga Khan d'Azamour (5 Gr.1), d'Arazan et d'Astarabad (Prix Ganay). Grande, dans le cadre, très belle action au pas : future poulinière de premier plan, et elle peut encore courir."},
];

/* ===================== SUIVI EN VRAI (noté par Claude) =====================
   Vraies nouvelles des chevaux achetés : { lot:'autumn-2026-116' ou cheval:'Nom', date:'2026-11-20', texte:'…', lien:'https://…' } */
const SUIVI=[
];

/* ===================== VRAIS CRACKS (adversaires) =====================
   Chevaux réels de 2026 (sources : France Galop, Racing Post, Irish Examiner, Equidia).
   Le niveau (v) est une estimation du jeu, pas une valeur officielle.
   d = discipline (P plat, H haies, S steeple), born = année de naissance (âge estimé quand la source ne le donne pas). */
const CRACKS=[
 {n:'Constitution River',d:'P',born:2023,sex:'M',v:118,dist:2100,t:'A. O\'Brien (IRL)',j:'Ryan Moore',note:'Prix du Jockey Club 2026'},
 {n:'Diamond Necklace',d:'P',born:2023,sex:'F',v:113,dist:2100,t:'A. O\'Brien (IRL)',j:'Ryan Moore',note:'Prix de Diane 2026'},
 {n:'Varandir',d:'P',born:2023,sex:'M',v:117,dist:2400,t:'F.-H. Graffard',j:'Mickaël Barzalona',note:'Prix Niel 2026, record de l\'épreuve'},
 {n:'Erdenali',d:'P',born:2023,sex:'M',v:117,dist:1600,t:'F.-H. Graffard',j:'Mickaël Barzalona',note:'Prix du Moulin 2026'},
 {n:'Pink Panthera',d:'P',born:2023,sex:'F',v:109,dist:2000,t:'P. Cottier',j:'Tony Piccone',note:'2e du Prix de Diane 2026'},
 {n:'Inis Mor',d:'P',born:2023,sex:'F',v:108,dist:2000,t:'D. Menuisier (GB)',j:'Oisin Murphy',note:'3e du Prix de Diane 2026'},
 {n:'Habibi',d:'P',born:2023,sex:'F',v:106,dist:2000,t:'',j:'Cristian Demuro',note:'4e du Prix de Diane 2026'},
 {n:'Evita',d:'P',born:2023,sex:'F',v:104,dist:1900,t:'C. Lerner',j:'',note:'5e du Prix de Diane 2026'},
 {n:'Blue Bolt',d:'P',born:2022,sex:'F',v:111,dist:1600,t:'',j:'',note:'Prix Rothschild 2026'},
 {n:'Bay City Roller',d:'P',born:2022,sex:'M',v:117,dist:2400,t:'G. Scott (GB)',j:'Oisin Murphy',note:'Coronation Cup 2026, 2e du Prix Foy'},
 {n:'Chestnut Rocket',d:'P',born:2022,sex:'M',v:113,dist:2400,t:'A. Karkosa',j:'Marvin Grandin',note:'2e d\'un Groupe 2 à Deauville en 2026'},
 {n:'Saddadd',d:'P',born:2022,sex:'M',v:115,dist:2000,t:'R. Varian (GB)',j:'Ray Dawson',note:'Groupe 1 en Allemagne en 2026'},
 {n:'Arrow Eagle',d:'P',born:2021,sex:'M',v:113,dist:2400,t:'J.-C. Rouget',j:'Ioritz Mendizabal',note:'6e de l\'Arc 2025'},
 {n:'Showna',d:'P',born:2022,sex:'F',v:108,dist:1400,t:'',j:'Cristian Demuro',note:'Gagnante de Groupe en 2026'},
 {n:'Segall',d:'P',born:2022,sex:'M',v:108,dist:1600,t:'',j:'Cristian Demuro',note:'Gagnant de Groupe en 2026'},
 {n:'Sel Jem',d:'S',born:2018,sex:'H',v:124,dist:5800,t:'',j:'',note:'Grand Steeple-Chase de Paris 2026 (son 2e)'},
 {n:'Losange Bleu',d:'H',born:2019,sex:'H',v:122,dist:5100,t:'',j:'',note:'Grande Course de Haies d\'Auteuil 2026 (sa 2e)'},
 {n:'El Clavel',d:'H',born:2021,sex:'H',v:118,dist:4400,t:'',j:'',note:'Jeune espoir des haies à Auteuil en 2026'},
 {n:'Kivala du Berlais',d:'S',born:2019,sex:'H',v:117,dist:5500,t:'',j:'',note:'Prix Murat 2026'},
 {n:'Secret d\'État',d:'S',born:2019,sex:'H',v:116,dist:5500,t:'',j:'',note:'Prix Troytown 2026'},
];
/* Daryz (double vainqueur de l'Arc, 2025 et 2026) part au haras après l'Arc 2026 : il n'est donc pas parmi les adversaires. */
