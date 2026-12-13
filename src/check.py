"""Contrôle du jeu : nouvelle partie, achats, haras, W semaines simulées, rendu de tous les onglets et fiches.
Usage : python3 src/check.py [semaines]  → code 0 si tout va bien."""
from playwright.sync_api import sync_playwright
import pathlib,json,sys
ROOT=pathlib.Path(__file__).resolve().parent.parent
W=int(sys.argv[1]) if len(sys.argv)>1 else 40
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append('console:'+m.text))
    pg.goto('file://'+str(ROOT/'index.html'));pg.wait_for_timeout(800)
    pg.click('text=Nouvelle partie');pg.click('text=Choisir ma casaque');pg.click('text=Commencer');pg.wait_for_timeout(800)
    pg.evaluate('''async()=>{try{closeSheet(true)}catch(e){};window.askP=(t,d)=>Promise.resolve(d);window.askC=()=>Promise.resolve(true);const F=farmAds()[0];S.cash+=F.price;await buyFarm(F.id);try{closeSheet(true)}catch(e){}}''')
    out=pg.evaluate('''(W)=>{const issues=new Set();const log=[];S.rt=false;try{closeSheet(true)}catch(e){}
      const TR=TRAINERS.map(t=>t.id);
      // achats : un lot simulé de chaque vente
      try{const L=ensureLots('autumn-2026')||[];const T2=L.filter(l=>l.status!=='mine').slice(0,4);T2.forEach(l=>{l.price=l.price||20000;buyLot(l)})}catch(e){issues.add('buyLot '+e.message)}
      const chk=(w)=>{if(!isFinite(S.cash))issues.add('cash NaN w'+w);
        S.horses.forEach(h=>{['cur','fit'].forEach(k=>{if(h[k]!=null&&!isFinite(h[k]))issues.add(`${h.name||h.id}.${k}=${h[k]} w${w}`)});
          try{const v=mkt(h);if(!isFinite(v))issues.add('mkt NaN '+(h.name||h.id))}catch(e){issues.add('mkt '+e.message)}
          if(!STATUS[h.status])issues.add('statut inconnu '+h.status)})};
      for(let w=0;w<W;w++){
        S.horses.forEach(h=>{const a=ageAt(h);
          if(!h.name&&a>=1)h.name='Maison '+h.id;
          if((h.status==='repos'||h.status==='haras')&&a>=2&&a<8&&h.sex!=='S'){try{if(h.broken===false)toBreaking(h,TR[h.id%TR.length]);else{h.trainer=TR[h.id%TR.length];h.status='training'}}catch(e){issues.add('toTrain '+e.message)}}
          if(h.status==='broodmare'&&inSeason()&&!h.preg&&!h.cover){try{cover(h,pick(['Zarak','Siyouni','Doctor Dino','Night of Thunder']))}catch(e){issues.add('cover '+e.message)}}
        });
        S.horses.filter(h=>h.status==='training'&&!h.inj&&h.broken!==false).forEach(h=>{if(S.entries.some(e=>e.hid===h.id))return;
          const r=S.races.filter(r=>!eligible(h,r)).sort((a,b)=>Math.abs(a.lvl-h.cur)-Math.abs(b.lvl-h.cur))[0];
          if(r&&h.fit>75){const jk=bestJk(r);if(jk){S.entries.push({rid:r.id,hid:h.id,jk:jk.id,tac:'auto'});addLog('Engagement',-r.fee,'courses')}}});
        try{advanceWeek()}catch(e){issues.add('advanceWeek: '+e.message+' '+(e.stack||'').split('\\n').slice(1,3).join('|'));break}
        chk(w);
        if(w%6===0){for(const t of TABS.map(x=>x[0])){try{U.screen='main';U.tab=t;renderMain();if(/NaN|undefined/.test(document.querySelector('main').innerText))issues.add('texte NaN/undefined onglet '+t+': '+(document.querySelector('main').innerText.match(/.{0,40}(NaN|undefined).{0,20}/)||[''])[0])}catch(e){issues.add('render '+t+': '+e.message)}}
          for(const st of ['mine','training','suivi','team']){try{U.st=st;U.stab=st;renderMain()}catch(e){issues.add('stable '+st+': '+e.message)}}
          for(const h of S.horses){try{openHorse(h.id);const tx=document.querySelector('#sheet')?.innerText||'';if(/NaN|undefined/.test(tx))issues.add('fiche '+(h.name||h.id)+': '+(tx.match(/.{0,40}(NaN|undefined).{0,20}/)||[''])[0]);closeSheet(true)}catch(e){issues.add('openHorse '+(h.name||h.id)+': '+e.message)}}
          try{U.screen='results';render()}catch(e){issues.add('results '+e.message)}U.screen='main'}
        if(w%13===0)log.push([fd(now(),{year:'numeric'}),Math.round(S.cash),S.horses.length,S.horses.map(h=>`${h.name||'?'}(${h.status},${ageAt(h)},${h.runs||0}c/${h.wins||0}v)`).join(' ')]);
      }
      return {issues:[...issues],log,cash:S.cash,news:S.news.slice(0,10).map(n=>n.t),size:JSON.stringify(S).length}}''',W)
    errs=[e for e in errs if 'net::' not in e and 'fonts.g' not in e and 'Failed to load resource' not in e]
    ok=not out['issues'] and not errs
    print(json.dumps({'ok':ok,'issues':out['issues'],'errors':errs[:10],'cash':out['cash']},ensure_ascii=False,indent=1));b.close();sys.exit(0 if ok else 1)
