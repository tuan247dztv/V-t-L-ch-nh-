
const CACHE='tt-edu-5';
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./hoso/','./mark.svg','./portal.css','./models.js','./portal.js','./manifest.json','./daily.js','./toan/fonts.css','./toan/vl-math.js','./switch.js'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(ids=>Promise.all(ids.filter(id=>id.startsWith('tt-edu-')&&id!==CACHE).map(id=>caches.delete(id)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==self.location.origin||u.pathname.startsWith('/admin')||!(/^\/(?:(?:vatly|toan|hoso|arena)\/(?:index.html)?)?$/.test(u.pathname)||/\.(?:woff2|js|css|svg|png|webmanifest)$/.test(u.pathname)))return;
 const k=req.mode==='navigate'?u.pathname:req;
 event.respondWith((async()=>{
 const cache=await caches.open(CACHE);
 if(u.pathname.endsWith('.woff2')){const hit=await cache.match(k);if(hit)return hit}
 try{const res=await fetch(req);if(res.ok&&!res.redirected)await cache.put(k,res.clone()).catch(()=>{});return res}
 catch{ return (await cache.match(k))||Response.error() }
 })())
});

