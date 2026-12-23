"""Builds the installable web app from the single-file game: python3 build.py game.html assets_dir out_dir"""
import sys,re,os,shutil,json,hashlib
src,assets,out=sys.argv[1:4]
h=open(src,encoding='utf8').read()
def r(p,b,n=1):
    global h
    h,c=re.subn(p,lambda m:b,h,flags=re.S); assert c==n,(p,c)
r(r'<meta name="claude:search"[^>]*>','''<meta name="description" content="Build a fighting mech, send it into the arena, and spend the winnings on better parts.">
<meta name="theme-color" content="#c5311d">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Rivet Rumble">
<meta property="og:title" content="Rivet Rumble"><meta property="og:description" content="Build a mech. Win the arena."><meta property="og:image" content="icons/icon-512.png">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" type="image/png" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/apple-180.png">
<link rel="stylesheet" href="fonts/fonts.css">''')
r(r'<link rel="preconnect".*?rel="stylesheet">','')
r(r'<script src="https://cdnjs[^>]*></script>','<script src="lib/three.min.js"></script>\n<script>window.RR_WEB=true</script>')
r(r' <claude-share></claude-share>','')
r(r'claude-share\{float:right\}\n','')
assert 'https://' not in re.sub(r"location.*",'',h) or print('external urls:',re.findall(r'https://[^\s"\']+',h))
shutil.rmtree(out,ignore_errors=True); shutil.copytree(assets,out)
open(out+'/index.html','w',encoding='utf8').write(h)
json.dump({"name":"Rivet Rumble","short_name":"Rivet Rumble","description":"Build a mech. Win the arena.","id":"./","start_url":"./","scope":"./","display":"standalone","background_color":"#c5311d","theme_color":"#c5311d","categories":["games"],
 "icons":[{"src":"icons/icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icons/icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icons/maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},open(out+'/manifest.webmanifest','w'),indent=1)
files=sorted(os.path.relpath(os.path.join(d,f),out) for d,_,fs in os.walk(out) for f in fs if f.endswith(('.html','.js','.css','.woff2','.png','.webmanifest')))
v=hashlib.sha256(b''.join(open(os.path.join(out,f),'rb').read() for f in files)).hexdigest()[:10]
open(out+'/sw.js','w').write('''// Keeps a complete copy of the game on the device, so it opens offline.
// A new version is fetched in the background and used once the player taps Update.
const V='rivet-rumble-%s',FILES=%s;
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rivet-rumble-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='go')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
'''%(v,json.dumps(['./']+[f for f in files if f!='index.html'])))
open(out+'/.nojekyll','w').close()
print('version',v,len(files),'files')
