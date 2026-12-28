// Uygulama cihazdaki kopyadan hemen açılır. Arkada depodaki dosyalarla karşılaştırılır,
// değişen varsa hepsi birlikte alınır ve açık sayfaya haber verilir. Sürüm numarası değiştirmek gerekmez.
const C='kd-6',SHELL=['./','style.css','app.js','games.js','pet.js','talk.js','web.js','su.js','kilavuz.js','words.js','tr.js','es.js','manifest.json','icon-192.png','icon-512.png'].map(u=>new URL(u,self.registration.scope).href);
const FONT='https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap';
const fonts=async()=>{const c=await caches.open(C);if(await c.match(FONT,{ignoreVary:true}))return;const r=await fetch(FONT);if(!r.ok)return;const t=await r.clone().text();
  await Promise.all([...new Set(t.match(/https:\/\/fonts\.gstatic\.com[^)'"]+/g)||[])].map(async u=>{const f=await fetch(u);if(f.ok)await c.put(u,f)}));await c.put(FONT,r)};
let run=null,at=0;
const refresh=()=>run??=(async()=>{const c=await caches.open(C),had=!!await c.match(SHELL[0]);
  const l=await Promise.all(SHELL.map(async u=>{const r=await fetch(u,{cache:'no-cache'});if(!r.ok||r.redirected)throw 0;return [u,r,new Uint8Array(await r.clone().arrayBuffer())]}));
  let ch=[];for(const [u,r,b] of l){const o=await c.match(u),a=o&&new Uint8Array(await o.arrayBuffer());if(!a||a.length!=b.length||a.some((x,i)=>x!=b[i]))ch.push([u,r])}
  for(const [u,r] of ch)await c.put(u,r);at=Date.now();fonts().catch(()=>{});
  if(had&&ch.length)for(const w of await self.clients.matchAll({type:'window',includeUncontrolled:true}))w.postMessage('kd-new')})().finally(()=>{run=null});
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(refresh())});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('kd-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data=='kd-check')e.waitUntil(refresh().catch(()=>{}))});
self.addEventListener('periodicsync',e=>{if(e.tag=='kd-check')e.waitUntil(refresh().catch(()=>{}))});
const own=async e=>{const c=await caches.open(C),u=new URL(e.request.url);u.search='';u.hash='';if(u.pathname.endsWith('/index.html'))u.pathname=u.pathname.slice(0,-10);
  if(e.request.mode=='navigate'&&Date.now()-at>5000)e.waitUntil(new Promise(f=>setTimeout(f,4000)).then(refresh).catch(()=>{}));
  return await c.match(u.href)||fetch(e.request)};
const font=async e=>{const c=await caches.open(C),o=await c.match(e.request.url,{ignoreVary:true});if(o)return o;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r};
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.href.startsWith(self.registration.scope))e.respondWith(own(e));else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(font(e))});
