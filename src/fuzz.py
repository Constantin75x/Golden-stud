"""Clique automatiquement chaque bouton de chaque écran et de chaque fiche, sur une partie riche.
Après chaque clic la partie est restaurée. Relève les erreurs JS et les textes « NaN » / « undefined ».
Usage : python3 src/fuzz.py"""
import pathlib,json,sys
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parent.parent
SETUP=r'''()=>{try{closeSheet(true)}catch(e){}document.querySelectorAll('.cine').forEach(e=>e.remove());
 window.confirm=()=>true;window.alert=()=>{};window.open=()=>null;
 S.cash=5e6;const TR=TRAINERS.map(t=>t.id);const add=(o,st)=>{const L=ensureLots('elevage-2026');const l=L.find(x=>x.kind===o&&x.status!=='mine');if(!l)return null;l.price=l.price||nice(mkt(l.h)||20000);const h=buyLot(l,'Achat test');l.status='mine';return h};
 const hs=[];['J','J','F','P','P'].forEach(k=>{const h=add(k);if(h)hs.push(h)});
 const A=ensureLots('autumn-2026');A.filter(l=>l.status!=='mine').slice(0,6).forEach(l=>{l.price=l.price||20000;const h=buyLot(l,'Achat test');l.status='mine';hs.push(h)});
 S.horses.forEach((h,i)=>{if(!h.name&&ageAt(h)>=1)h.name='Test '+i});
 const yr=S.horses.filter(h=>ageAt(h)>=2&&h.sex!=='F'||ageAt(h)>=2&&!h.bmare);
 if(yr[0]){yr[0].broken=true;yr[0].trainer=TR[0];yr[0].status='training';yr[0].fit=90}
 if(yr[1]){toBreaking(yr[1],TR[1])}
 if(yr[2]){yr[2].broken=true;yr[2].trainer=TRAINERS.find(t=>t.d.includes('O')).id;yr[2].status='training';yr[2].school=6;yr[2].work='haies';yr[2].fit=95}
 if(yr[3]){yr[3].broken=true;yr[3].status='repos';yr[3].inj=3}
 try{window.askP=(t,d)=>Promise.resolve(d);window.askC=()=>Promise.resolve(true);const F=farmAds()[0];buyFarm(F.id)}catch(e){}
 const r=S.races.find(r=>yr[0]&&!eligible(yr[0],r));if(r){const jk=bestJk(r);S.entries.push({rid:r.id,hid:yr[0].id,jk:jk&&jk.id,tac:'auto'})}
 save();closeSheet(true);return S.horses.map(h=>h.name+':'+h.status).join(', ')}'''
CLICK=r'''([where,i])=>{const box=where==='sheet'?document.querySelector('#sheet'):document.querySelector('#app');
 const els=[...box.querySelectorAll('[onclick],[onchange],select,input[type=checkbox]')].filter(e=>!/localStorage\.removeItem|Effacer cette partie|location\.reload/.test(e.getAttribute('onclick')||''));
 const e=els[i];if(!e)return null;const lab=(e.innerText||e.value||e.getAttribute('onclick')||'').trim().slice(0,50).replace(/\s+/g,' ');
 window.__err=[];try{if(e.tagName==='SELECT'){if(e.options.length>1){e.selectedIndex=e.options.length-1;e.dispatchEvent(new Event('change'))}}else if(e.type==='checkbox'){e.click()}else e.click()}catch(x){window.__err.push(x.message)}
 const txt=(document.querySelector('#app').innerText+' '+(document.querySelector('#sheet').hidden?'':document.querySelector('#sheet').innerText));
 const bad=txt.match(/.{0,40}\b(NaN|undefined|null|\[object Object\])\b.{0,20}/);return {lab,err:window.__err,bad:bad?bad[0]:null}}'''
COUNT=r'''(where)=>{const box=where==='sheet'?document.querySelector('#sheet'):document.querySelector('#app');return [...box.querySelectorAll('[onclick],[onchange],select,input[type=checkbox]')].filter(e=>!/localStorage\.removeItem|Effacer cette partie|location\.reload/.test(e.getAttribute('onclick')||'')).length}'''
def main():
  out=[]
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('dialog',lambda d:d.accept())
    pg.goto('file://'+str(ROOT/'index.html'));pg.wait_for_timeout(800)
    pg.click('text=Nouvelle partie');pg.click('text=Choisir ma casaque');pg.click('text=Commencer');pg.wait_for_timeout(1000)
    print('Partie :',pg.evaluate(SETUP))
    snap=pg.evaluate("JSON.stringify(S)")
    restore="(s)=>{S=JSON.parse(s);window.confirm=()=>true;window.alert=()=>{};window.open=()=>null;closeSheet(true);U.screen='main'}"
    views=[]
    for t in ['home','stable','train','races','sales','stud','money']:
      views.append((t,f"U.tab='{t}';U.sale=null;U.st=null;U.salemode='auction';renderMain()"))
    views+= [('stable-st-'+x,f"U.tab='stable';U.st='{x}';renderMain()") for x in ['train','suivi','team']]
    views+= [('sales-elevage',"U.tab='sales';U.sale='elevage-2026';renderMain()"),('sales-tat',"U.tab='sales';U.sale='tatmares-2026';renderMain()"),('sales-amiable',"U.tab='sales';U.sale=null;U.salemode='amiable';U.amq='ma';renderMain()")]
    hids=pg.evaluate("S.horses.map(h=>h.id)")
    views+= [(f'horse{h}',f"U.tab='stable';renderMain();openHorse({h})") for h in hids]
    rids=pg.evaluate("S.races.filter(r=>r.real).slice(0,3).map(r=>r.id).concat(S.races.filter(r=>!r.real).slice(0,2).map(r=>r.id))")
    views+= [(f'race{r}',f"U.tab='races';renderMain();openRace({r})") for r in rids]
    views+= [('lot180',"U.tab='sales';U.sale='elevage-2026';renderMain();openLot('elevage-2026',180)"),('menu',"openMenu()")]
    for name,js in views:
      pg.evaluate(restore,snap);
      try:pg.evaluate(js)
      except Exception as e: out.append(f'{name}: ouverture {e}');continue
      where='sheet' if pg.evaluate("!document.querySelector('#sheet').hidden") else 'main'
      n=pg.evaluate(COUNT,where)
      for i in range(n):
        pg.evaluate(restore,snap);pg.evaluate(js);errs.clear()
        try:r=pg.evaluate(CLICK,[where,i])
        except Exception as e: out.append(f'{name}#{i}: {str(e)[:200]}');continue
        if r is None:continue
        pg.wait_for_timeout(30)
        if r['err'] or errs or r['bad']:out.append(f"{name} › « {r['lab']} » : {r['err'] or ''} {errs[:2] if errs else ''} {('texte: '+r['bad']) if r['bad'] else ''}")
      print(name,n,'boutons',flush=True)
    b.close()
  print('\n'.join(sorted(set(out))) or 'AUCUN PROBLÈME');sys.exit(1 if out else 0)
main()
