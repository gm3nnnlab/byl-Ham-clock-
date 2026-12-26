// Мережа спершу, щоб оновлення приходили; без мережі віддаємо збережену копію.
const C='hamdash-1',F=['./','index.html','manifest.json','catalog.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hamdash-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const saved=()=>caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?c.match('./'):undefined)));
e.respondWith(fetch(r).then(x=>{if(!x.ok)return saved().then(m=>m||x);const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)));return x},()=>saved().then(m=>m||Response.error())))});
