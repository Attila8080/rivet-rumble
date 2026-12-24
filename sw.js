// Keeps a complete copy of the game on the device, so it opens offline.
// A new version is fetched in the background and used once the player taps Update.
const V='rivet-rumble-1612633cb6',FILES=["./", "fonts/7cHqv4kjgoGqM7E30-8s51ostz0rdg.woff2", "fonts/7cHqv4kjgoGqM7E30-8s6Fostz0rdom9.woff2", "fonts/7cHqv4kjgoGqM7E30-8s6Vostz0rdom9.woff2", "fonts/7cHqv4kjgoGqM7E3_-gs51ostz0rdg.woff2", "fonts/7cHqv4kjgoGqM7E3_-gs6Fostz0rdom9.woff2", "fonts/7cHqv4kjgoGqM7E3_-gs6Vostz0rdom9.woff2", "fonts/7cHqv4kjgoGqM7E3t-4s51ostz0rdg.woff2", "fonts/7cHqv4kjgoGqM7E3t-4s6Fostz0rdom9.woff2", "fonts/7cHqv4kjgoGqM7E3t-4s6Vostz0rdom9.woff2", "fonts/fonts.css", "fonts/taiPGmVuC4y96PFeqp8sqomI_L8zYK8.woff2", "icons/apple-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "lib/three.min.js", "manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rivet-rumble-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='go')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
