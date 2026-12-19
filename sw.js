const cacheName='yayu-v2-1'
const assets=['./','./index.html','./app.js?v=2','./practice.js?v=2','./lessons.js','./icon.png','./app.webmanifest','./packs.json']
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return
 const key=r.mode==='navigate'?new URL('./',self.registration.scope).href:r.url
 if(!assets.some(p=>new URL(p,self.registration.scope).href===key))return
 e.respondWith((async()=>{
 const c=await caches.open(cacheName)
 try{const res=await fetch(r);if(res.ok){await c.put(key,res.clone()).catch(()=>{});return res}return (await c.match(key))||res}
 catch(err){return (await c.match(key))||Response.error()}
 })())
})
