const CACHE='pxlap-v5';
const FILES=['./','index.html','manifest.webmanifest','app.js','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png',
'fonts/pixelify-sans-latin-400-normal.woff2','fonts/pixelify-sans-latin-600-normal.woff2','fonts/pixelify-sans-latin-700-normal.woff2',
'fonts/inter-latin-400-normal.woff2','fonts/inter-latin-600-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')))});
