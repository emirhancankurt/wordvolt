// Uygulamayı internetsiz de açar. Önce sunucuya sorulur, 4 saniyede gelmezse cihazdaki sürüm açılır.
const C='kd-4',SHELL=['./','style.css','app.js','web.js','su.js','kilavuz.js','words.js','tr.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'no-cache'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('kd-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const own=async e=>{const c=await caches.open(C),u=new URL(e.request.url);u.search='';u.hash='';
 const net=fetch(u.href,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(u.href,r.clone());return r});e.waitUntil(net.catch(()=>{}));
 const r=await Promise.race([net.catch(()=>null),new Promise(f=>setTimeout(f,4000))]);return r?.ok?r:await c.match(u.href)||r||net};
const font=async e=>{const c=await caches.open(C),o=await c.match(e.request);if(o)return o;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r};
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.href.startsWith(self.registration.scope))e.respondWith(own(e));else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(font(e))});
