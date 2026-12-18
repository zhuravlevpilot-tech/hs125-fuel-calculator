const PREFIX = 'hs125-fuel-' + self.registration.scope + '-';
const CACHE = PREFIX + 'v3.25-hawker-icon1-zfw1-ui1-label1-reserves1-taxi1-altlabel1-note1-approach1-wind1'+'-feedback-3.26'+'-reply-3.27'+'-report-3.28'+'-format-3.29'+'-feedback-ui-3.30';
const base = self.registration.scope;
const urls = ['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'].map(p=>new URL(p,base).href);
self.addEventListener('install', event => {
  event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(urls.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting();})());
});
self.addEventListener('activate', event=>{
  event.waitUntil((async()=>{for(const key of await caches.keys()) if(key.startsWith(PREFIX)&&key!==CACHE) await caches.delete(key);await self.clients.claim();})());
});
self.addEventListener('fetch', event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(base)) return;
  if(req.mode==='navigate'){
    // Serve the same version as the active worker, avoiding mixed releases.
    event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(new URL('./index.html',base).href))||fetch(req);})());
    return;
  }
  if(urls.includes(req.url)) event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req);})());
});
