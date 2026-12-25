const CACHE_VERSION = 'v22.2';
const CACHE_NAME = `vatly-11-6-12-pwa-${CACHE_VERSION}`;

const APP_SHELL = [
  "./",
  "./app.js?v=22.2",
  "./apple-touch-icon.png",
  "./config.js?v=22.2",
  "./data-extra-6-12.js?v=22.2",
  "./data-grade11.js?v=22.2",
  "./data-handbook.js?v=22.2",
  "./exam-764.js?v=22.2",
  "./experiments.js?v=22.2",
  "./fonts/be-vietnam-pro-latin-400-normal.woff2",
  "./fonts/be-vietnam-pro-latin-500-normal.woff2",
  "./fonts/be-vietnam-pro-latin-600-normal.woff2",
  "./fonts/be-vietnam-pro-latin-700-normal.woff2",
  "./fonts/be-vietnam-pro-latin-800-normal.woff2",
  "./fonts/be-vietnam-pro-latin-ext-400-normal.woff2",
  "./fonts/be-vietnam-pro-latin-ext-500-normal.woff2",
  "./fonts/be-vietnam-pro-latin-ext-600-normal.woff2",
  "./fonts/be-vietnam-pro-latin-ext-700-normal.woff2",
  "./fonts/be-vietnam-pro-latin-ext-800-normal.woff2",
  "./fonts/be-vietnam-pro-vietnamese-400-normal.woff2",
  "./fonts/be-vietnam-pro-vietnamese-500-normal.woff2",
  "./fonts/be-vietnam-pro-vietnamese-600-normal.woff2",
  "./fonts/be-vietnam-pro-vietnamese-700-normal.woff2",
  "./fonts/be-vietnam-pro-vietnamese-800-normal.woff2",
  "./fonts/caveat-latin-ext-wght-normal.woff2",
  "./fonts/caveat-latin-wght-normal.woff2",
  "./fonts/jetbrains-mono-latin-ext-wght-normal.woff2",
  "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  "./fonts/jetbrains-mono-vietnamese-wght-normal.woff2",
  "./fonts/nunito-latin-ext-wght-normal.woff2",
  "./fonts/nunito-latin-wght-normal.woff2",
  "./fonts/nunito-vietnamese-wght-normal.woff2",
  "./fonts.css?v=22.2",
  "./icon-192.png",
  "./icon-512.png",
  "./index.html",
  "./interface.js?v=22.2",
  "./logo.svg",
  "./manifest.json",
  "./seasonal-fx.js?v=22.2",
  "./stage-3d.js?v=22.2",
  "./styles.css?v=22.2",
  "./utilities.css?v=22.2"
];

const paths=new Set(APP_SHELL.map(path=>new URL(path,self.registration.scope).pathname));


// A failed installation must leave the previous offline shell intact.
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME)
    .then(cache => cache.addAll(APP_SHELL))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('vatly-11-6-12-pwa-') && key!==CACHE_NAME)
        .map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

// Keep remote assignments, submissions and account requests out of the cache.
self.addEventListener('fetch',event=>{
  const req=event.request;
  const url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin||!paths.has(url.pathname))return;
  event.respondWith(serve(req));
});
async function serve(req){
  const cache=await caches.open(CACHE_NAME).catch(()=>null);
  if(!cache)return fetch(req);
  // Keep the installed HTML together with its own script versions for offline use.
  if(req.mode==='navigate'){
    try {
      const res=await fetch(req);
      if(res.status<500)return res;
    } catch (_) {}
    return await cache.match('./index.html') || Response.error();
  }
  const saved=await cache.match(req).catch(()=>null);
  if(saved)return saved;
  // An updated online page may request assets for the next release.
  try {
    return await fetch(req);
  } catch (_) {
    return (await caches.match(req)) || Response.error();
  }
}
self.addEventListener('message',event=>{
  if(event.data?.type==='SKIP_WAITING')event.waitUntil(self.skipWaiting());
});
