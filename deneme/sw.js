// Deneme bitti: eski kopyayı temizler ve açık sayfayı asıl uygulamaya götürür
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('kdt-'))await caches.delete(k);await self.clients.claim();
  for(const c of await self.clients.matchAll({type:'window'}))await c.navigate(new URL('../',self.registration.scope).href).catch(()=>{});await self.registration.unregister()})()));
