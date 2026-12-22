// Offline play (installed from the browser's "Add to Home screen"). Pages are network-first, so a new
// build shows up as soon as there is signal; everything else (hashed bundles, textures, icons) is
// cache-first, kept from the first visit. Bump VERSION to drop old caches.
const VERSION='dachshund-park-5'
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png'])).catch(()=>{}));self.skipWaiting()})
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return
 const page=req.mode==='navigate'||req.destination==='document'
 const save=res=>{if(res.ok){const copy=res.clone();caches.open(VERSION).then(c=>c.put(req,copy))}return res}
 e.respondWith(page
  ?fetch(req).then(save).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('./index.html')))
  :caches.match(req).then(r=>r||fetch(req).then(save)))
})
