"""Construit index.html à la racine du dépôt à partir des sources de src/.
Usage (depuis la racine du dépôt) : python3 src/build.py
Les données vivantes chevaux.js et courses.js sont lues à la racine (mises à jour par la tâche quotidienne)."""
import pathlib,base64,re
d=pathlib.Path(__file__).resolve().parent;root=d.parent
ph='const PH={'+','.join(f"{p.stem}:'data:image/jpeg;base64,{base64.b64encode(p.read_bytes()).decode()}'" for p in sorted((d/'img').glob('*.jpg')))+'};'
pv='const PV={'+','.join(f"{p.stem}:'data:video/webm;base64,{base64.b64encode(p.read_bytes()).decode()}'" for p in sorted((d/'vid').glob('*.webm')))+'};'
logo="const LOGO='data:image/png;base64,"+base64.b64encode((d/'logo.png').read_bytes()).decode()+"';"
t=lambda f:(d/f).read_text()
js='\n'.join([t('lots.js'),t('real.js'),t('data.js'),(root/'chevaux.js').read_text(),(root/'courses.js').read_text(),t('engine.js'),t('program.js'),t('pool.js'),t('realtime.js'),t('art.js'),ph,logo,pv,t('photos.js'),t('cine.js'),t('ui.js'),t('team.js'),t('suivi.js'),t('farm.js'),t('debourrage.js'),t('travail.js'),t('amiable.js'),t('ventes.js'),t('gender.js'),t('dette.js'),t('fiche.js'),t('stockage.js'),t('croissance.js')])
head='''<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#07130e"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="logo-192.png?v=16"><link rel="apple-touch-icon" href="logo-180.png?v=16"><link rel="apple-touch-icon" sizes="180x180" href="logo-180.png?v=16">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Casaque d'Or">
<title>Casaque d'Or</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Saira+Condensed:wght@600;700;800&family=Saira:wght@400;500;600&display=swap">
'''
sw0=(root/'sw.js').read_text();nv=int(re.search(r'casaque-dor-v(\d+)',sw0).group(1))+1
doc=head+'<style>\n'+t('style.css')+'</style>\n</head><body>\n<div id="app"></div>\n<div id="sheet" hidden role="dialog" aria-modal="true"></div>\n<script>\nconst APPV='+str(nv)+';\n'+js+'''
</script>
<script>/* Mise à jour automatique : quand l'appli revient au premier plan, elle vérifie s'il existe une version plus récente */
(function(){if(location.protocol!=='https:')return;let busy=false;const chk=()=>{if(busy)return;busy=true;fetch('sw.js?t='+Date.now(),{cache:'no-store'}).then(r=>r.text()).then(t=>{const m=t.match(/casaque-dor-v(\\d+)/);if(m&&+m[1]>APPV){try{window.save&&window.S&&save()}catch(e){}const go=()=>location.reload();if(navigator.serviceWorker)navigator.serviceWorker.getRegistration().then(r=>r?r.update().then(go,go):go(),go);else go()}}).catch(()=>{}).finally(()=>{busy=false})};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')chk()});setTimeout(chk,3000);setInterval(chk,5*60000)})();</script>
<script src="chevaux.js" async></script>
<script src="courses.js" async onload="try{if(window.S&&S.wk&&typeof rtTick==='function')rtTick()}catch(e){}"></script>
<script>if('serviceWorker' in navigator&&location.protocol==='https:'){const had=!!navigator.serviceWorker.controller;let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!rl){rl=true;location.reload()}});navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')r.update()})}).catch(()=>{})}</script>
</body></html>'''
(root/'index.html').write_text(doc)
sw=(root/'sw.js').read_text();m=re.search(r'casaque-dor-v(\d+)',sw)
(root/'sw.js').write_text(sw.replace(m.group(0),'casaque-dor-v'+str(int(m.group(1))+1)))
print('index.html',len(doc),'· cache v'+str(int(m.group(1))+1))
