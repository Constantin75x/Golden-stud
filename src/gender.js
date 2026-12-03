/* ===================== ACCORDS AU FÉMININ =====================
   Les commentaires des entraîneurs et des jockeys parlent d'une pouliche ou d'une jument au féminin. */
const FEM_ADJ=[['prêt','prête'],['fatigué','fatiguée'],['caché','cachée'],['soigné','soignée'],['affûté','affûtée'],['concentré','concentrée'],['énervé','énervée'],['exposé','exposée'],['retenu','retenue'],['meilleur','meilleure'],['laborieux','laborieuse'],['bien frais','bien fraîche'],['un vrai champion','une vraie championne'],['le rescoler','la rescoler'],['Quel cheval','Quelle jument']];
function fem(s,h){if(!s||!h||h.sex!=='F')return s;s=String(s);
  s=s.replace(/\b([Ii])l\b(?!\s+(?:faut|lui faut|ne vaut|vaut|y a|fallait))/g,(m,i)=>i==='I'?'Elle':'elle');
  FEM_ADJ.forEach(([a,b])=>{s=s.replace(new RegExp('(^|[^\\wÀ-ÿ])'+a+'(?![\\wÀ-ÿ])','g'),(m,p)=>p+b)});return s}
(()=>{const w=n=>{const f=window[n];if(typeof f!=='function')return;window[n]=function(h,...a){return fem(f.call(this,h,...a),h)}};['trainerReport','jockeyComment','trialGallop'].forEach(w)})();
