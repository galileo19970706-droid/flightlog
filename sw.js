const C='flightlog-4',F=['./','airports.csv','land-50m.json','land-110m.json','d3-array.min.js','d3-geo.min.js','topojson-client.min.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('flightlog-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// 保存済みを先に返し、つながっていれば裏で更新する
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 if(u.pathname.includes('/ocr/')){e.respondWith(caches.open('ocr-1').then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}));return}
 const net=fetch(e.request).then(async r=>{if(r.ok||r.type==='opaque'){const c=await caches.open(C);await c.put(e.request,r.clone())}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(e.request,{ignoreSearch:u.origin===location.origin}).then(h=>h||net))});
