/* Iron Log service worker: network-first so updates show up right away; the cache is only the offline fallback.
   Bump CACHE when the file list changes. */
const CACHE="iron-log-v11";
const ASSETS=["./","index.html","styles.css","app.js","manifest.webmanifest","icons/icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png","icons/favicon-32.png"];

self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  const key=r.mode==="navigate"?"index.html":r;
  /* network first (skipping the HTTP cache), fall back to the saved copy when offline */
  e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(key,cp))}
    return res;
  }).catch(()=>caches.match(key).then(hit=>hit||caches.match("index.html"))));
});
