// Offline play (installed from the browser's "Add to Home screen").
// Pages: the newest one from the network, always. A slow line gets a waiting page of its own after WAIT; the saved page is
// for no connection at all, or no answer within LAST. (Until 24 Dec 2026 it came after 4 s, so a slow phone saw an old game.)
// Everything else is cache-first, kept from the first visit. Every address names one exact version of a file: bundles
// carry a hash in their name, and the models, textures and skies a stamp of their contents (?v=, tools/asset-stamps.mjs).
// So a release only downloads what it changed, and VERSION stays as it is from one release to the next.
// An old page never meets new files: a tab that was given the saved page gets saved files only, as if it were offline (the
// server would answer an old stamp with the new file), and a release takes over the saved copy as a whole (settle).
const GAME='dachshund-park',VERSION=GAME+'-files-1',WAIT=2500,LAST=20000
const HOME=new URL('./',location.href).pathname,PAGE=HOME+'index.html',NEXT=HOME+'next-page',TAB=HOME+'saved-tab/'
const isPage=url=>{const p=new URL(url).pathname;return p===HOME||p===PAGE}
const BUNDLE=/[\w.-]+-[\w-]{8}\.(?:js|css)/g,name=url=>new URL(url).pathname.split('/').pop()
const html=text=>new Response(text,{headers:{'Content-Type':'text/html; charset=utf-8'}})
const store=()=>caches.open(VERSION)
const saved=async()=>(await(await store()).match(PAGE))?.text()
// The newest page's text; asks the server even when the browser has a copy of its own. Fails without a connection.
async function newest(url=PAGE){
 const res=await fetch(url,{cache:'no-cache'})
 if(res.status>=500)throw Error('server '+res.status)
 return {ok:res.ok,res:res.clone(),text:await res.text()}
}
self.addEventListener('install',e=>{
 self.skipWaiting()
 e.waitUntil((async()=>{const c=await store();if(!(await c.keys()).some(k=>isPage(k.url)))await c.put(PAGE,html((await newest()).text));await c.addAll(['./manifest.webmanifest','./icon-192.png'])})().catch(()=>{}))
})
// Only this game's old caches: other games on the same address keep theirs.
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(GAME)&&k!==VERSION)await caches.delete(k)
 const c=await store(),keys=(await c.keys()).filter(k=>isPage(k.url)),texts=[]
 for(const k of keys)texts.push(await(await c.match(k)).text())
 // The worker before this one saved a page per address (?xmas, ?season=…). The last one saved stays.
 if(texts.length)await c.put(PAGE,html(texts.at(-1)))
 for(const k of keys)if(k.url!==new URL(PAGE,location.href).href)await c.delete(k)
 await self.clients.claim()
 // It may just have opened an old one. That visit goes on as it is: nobody can tell from here whether the walk already
 // plays, and a page must never start again under someone's eyes. The next visit gets the newest.
})()))
// The saved copy moves on to a new release only when that release is here: its page waits as NEXT until its bundles are
// saved and the saving has been quiet for a while. Then the old bundles and the older versions of stamped files go.
let quiet=0
async function settle(){
 const mine=++quiet;await new Promise(r=>setTimeout(r,5000));if(mine!==quiet)return
 const c=await store(),next=await(await c.match(NEXT))?.text();if(!next)return
 const keys=await c.keys(),have=new Map(keys.filter(k=>name(k.url).match(BUNDLE)).map(k=>[name(k.url),k])),used=new Set(),todo=[...new Set(next.match(BUNDLE)||[])]
 if(todo.some(n=>!have.has(n)))return
 while(todo.length){const n=todo.pop();if(used.has(n)||!have.has(n))continue;used.add(n);todo.push(...(await(await c.match(have.get(n))).text()).match(BUNDLE)||[])}
 await c.put(PAGE,html(next));await c.delete(NEXT)
 for(const [n,k] of have)if(!used.has(n))await c.delete(k)
 const last=new Map(),stamped=keys.filter(k=>new URL(k.url).searchParams.has('v')) // in the order they were saved
 for(const k of stamped)last.set(new URL(k.url).pathname,k.url)
 for(const k of stamped)if(last.get(new URL(k.url).pathname)!==k.url)await c.delete(k)
 for(const k of keys)if(new URL(k.url).pathname.startsWith(TAB)&&!await self.clients.get(name(k.url)))await c.delete(k)
}
async function keepPage(text){
 const c=await store()
 if(text===await saved()){await c.delete(NEXT);return}
 await c.put(NEXT,html(text));await settle()
}
async function keep(req,res){await(await store()).put(req,res);await settle()}

const WAITING=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Loading…</title>
<style>html,body{height:100%;margin:0;background:#15141a;color:#fff9df;font:600 16px system-ui}body{display:grid;place-items:center;text-align:center}small{display:block;margin-top:10px;font-weight:500;opacity:.75}i{display:inline-block;width:9px;height:9px;margin:0 4px 18px;border-radius:9px;background:#f0b545;animation:b 1.2s infinite}i+i{animation-delay:.2s}i+i+i{animation-delay:.4s}@keyframes b{50%{opacity:.2}}</style></head>
<body><div id="waiting"><i></i><i></i><i></i><br>Loading… · Betöltés…<small>The connection is slow. Just a moment.<br>Lassú a kapcsolat. Egy pillanat.</small></div>
<script>fetch(location.pathname,{headers:{'x-waiting':'1'}}).catch(function(){}).then(function(){location.reload()})</script></body></html>`
// One question to the server at a time, shared by the waiting page and the load that follows it.
let asking=null
function ask(url){
 const q={done:false,at:0,answer:null};let t
 const net=newest(url).then(a=>({...a,fresh:true}))
 q.answer=saved().then(old=>old==null?net:Promise.race([net.catch(()=>({text:old})),new Promise(r=>{t=setTimeout(()=>r({text:old}),LAST)})])).finally(()=>{clearTimeout(t);q.done=true;q.at=Date.now()})
 q.answer.catch(()=>{})
 return q
}
async function page(e){
 const q=!asking||asking.done&&Date.now()-asking.at>15000?asking=ask(PAGE):asking
 let a;try{a=await Promise.race([q.answer,new Promise(r=>setTimeout(()=>r(null),WAIT))])}finally{if(a!==null&&asking===q)asking=null} // answered or failed: the next load asks anew
 if(!a)return html(WAITING)
 if(a.fresh){if(!a.ok)return a.res;e.waitUntil(keepPage(a.text).catch(()=>{}));return html(a.text)}
 await(await store()).put(TAB+e.resultingClientId,new Response('')).catch(()=>{})
 return html(a.text.replace('<head>','<head><script>SAVED=1</script>')) // no early downloads by a thread the line above does not know (tools/start-screen.js)
}
async function file(e){
 const req=e.request,c=await store(),hit=await c.match(req);if(hit)return hit
 if(e.clientId&&await c.match(TAB+e.clientId))return Response.error()
 let res=await fetch(req)
 if(res.status===404)res=await fetch(req.url,{cache:'reload'}) // the browser may remember that a file was not there yet
 if(res.status===200)e.waitUntil(keep(req,res.clone()).catch(()=>{}))
 return res
}
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return
 if(req.headers.has('x-waiting')){e.respondWith((asking?.answer??Promise.resolve()).catch(()=>{}).then(()=>new Response('')));return}
 if(req.mode==='navigate'||req.destination==='document'){if(isPage(req.url))e.respondWith(page(e));return}
 e.respondWith(file(e))
})
