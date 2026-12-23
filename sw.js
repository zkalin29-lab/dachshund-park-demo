// Offline play (installed from the browser's "Add to Home screen"). Pages are network-first, so a new
// build shows up as soon as there is signal; everything else is cache-first, kept from the first visit.
// Every address names one exact version of a file: bundles carry a hash in their name, and the models,
// textures and skies a stamp of their contents (?v=, tools/asset-stamps.mjs). So a release only downloads
// what it changed, and VERSION stays as it is from one release to the next (it used to be raised each
// time, which threw away and fetched again all 20 MB). Raise it only when this file's own rules change.
const VERSION='dachshund-park-files-1',PATIENCE=4000
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png'])).catch(()=>{}));self.skipWaiting()})
// Only this game's old caches: other games on the same address keep theirs.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('dachshund-park')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
// Saving a file, and once the saving has been quiet for a while, dropping the older versions of stamped files
// (keys come in the order they were saved, so the last one of a path is the current one).
let tidy=0
async function keep(req,res){
 const c=await caches.open(VERSION);await c.put(req,res)
 if(!new URL(req.url).searchParams.has('v'))return
 const mine=++tidy;await new Promise(r=>setTimeout(r,5000));if(mine!==tidy)return
 const last=new Map(),keys=(await c.keys()).filter(k=>new URL(k.url).searchParams.has('v'))
 for(const k of keys)last.set(new URL(k.url).pathname,k.url)
 for(const k of keys)if(last.get(new URL(k.url).pathname)!==k.url)await c.delete(k)
}
// A page that differs from the saved one belongs to a new release: the old release's bundles go.
async function keepPage(req,res){
 const c=await caches.open(VERSION),old=await c.match(req),text=await res.clone().text()
 if(old&&await old.text()!==text)for(const k of await c.keys())if(/-[\w-]{8}\.(js|css)$/.test(new URL(k.url).pathname))await c.delete(k)
 await c.put(req,res)
}
// The network's page, or the saved one when there is no signal or no answer within PATIENCE.
async function page(e){
 const req=e.request,saved=await caches.match(req,{ignoreSearch:true})||await caches.match('./index.html')
 let late=false
 const fresh=fetch(req).then(async res=>{if(res.ok&&!late)await keepPage(req,res.clone()).catch(()=>{});return res})
 if(!saved)return fresh
 return Promise.race([fresh,new Promise(r=>setTimeout(()=>{late=true;r(saved)},PATIENCE))]).catch(()=>saved)
}
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return
 if(req.mode==='navigate'||req.destination==='document'){e.respondWith(page(e));return}
 e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{
  if(res.status===200){const copy=res.clone();e.waitUntil(keep(req,copy).catch(()=>{}))}
  return res
 })))
})
