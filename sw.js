const V="fitmap-v27",D="fitmap-data-v1",FILES=["./","index.html","manifest.webmanifest"],STATIC=["muscles-v1.bin","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(Promise.all([caches.open(V).then(c=>c.addAll(FILES)),caches.open(D).then(async c=>{for(const u of STATIC)if(!(await c.match(u)))await c.add(u)})]).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==D).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  const p=new URL(e.request.url).pathname;
  if(/\.(bin|png)$/.test(p)){/* büyük/değişmeyen dosyalar: önce önbellek (muscles-v1.bin adı değişmedikçe yeniden inmez) */
    e.respondWith(caches.open(D).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n}))));return}
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put(e.request,c))}return n}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))))});
