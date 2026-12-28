// Uygulama cihazdaki kopyadan hemen açılır. Arkada depodaki dosyalarla karşılaştırılır,
// değişen varsa hepsi birlikte alınır ve açık sayfaya haber verilir. Sürüm numarası değiştirmek gerekmez.
const C='kd-6',SHELL=['./','style.css','app.js','games.js','pet.js','talk.js','web.js','su.js','kilavuz.js','words.js','tr.js','es.js','manifest.json','icon-192.png','badge.png','icon-512.png'].map(u=>new URL(u,self.registration.scope).href);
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
// Hatırlatma: metin telefondaki bilgiye göre burada seçilir
const ymd=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const text=(k,m)=>{const n=m.name||'Lili',s=+m.s||0,r=l=>l[new Date().getDate()%l.length];
  if(k=='hi')return ['Hi, it\'s '+n+'! 🩷','I will write to you here when I miss you.'];
  if(m.last==ymd())return [n+' is happy today 🩷','See you tomorrow!'];
  if(m.last==ymd(-1)&&s>1)return r([['Your '+s+' day streak ends tonight ⚡','Five words are enough to keep it.'],[n+' is waiting by the bowl 🍽️','Five new words and dinner is ready.'],['Day '+(s+1)+' is waiting for you ⚡',n+' is ready when you are.']]);
  if(m.last&&m.last<ymd(-2))return r([[n+' misses you 🩷','Come and say hello. It takes two minutes.'],['The tank is a bit quiet 🫧',n+' saved a place for you.']]);
  return r([[n+' is hungry 🍽️','Five new words will do.'],['Time for fresh water 🫧',n+' would love a quick review.'],[n+' has something to tell you 💬','Come and have a short talk.']])};
self.addEventListener('push',e=>e.waitUntil((async()=>{let k='day',m={};try{k=e.data.json().k}catch{}try{m=await (await (await caches.open('lv-me')).match(new URL('me',self.registration.scope).href)).json()}catch{}
  const [t,b]=text(k,m),u=f=>new URL(f,self.registration.scope).href;await self.registration.showNotification(t,{body:b,icon:u('icon-192.png'),badge:u('badge.png'),tag:'lili',lang:'en'})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{for(const w of await self.clients.matchAll({type:'window',includeUncontrolled:true}))if(w.url.startsWith(self.registration.scope)&&'focus' in w)return w.focus();return self.clients.openWindow(self.registration.scope)})())});
const own=async e=>{const c=await caches.open(C),u=new URL(e.request.url);u.search='';u.hash='';if(u.pathname.endsWith('/index.html'))u.pathname=u.pathname.slice(0,-10);
  if(e.request.mode=='navigate'&&Date.now()-at>5000)e.waitUntil(new Promise(f=>setTimeout(f,4000)).then(refresh).catch(()=>{}));
  return await c.match(u.href)||fetch(e.request)};
const font=async e=>{const c=await caches.open(C),o=await c.match(e.request.url,{ignoreVary:true});if(o)return o;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r};
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.href.startsWith(self.registration.scope))e.respondWith(own(e));else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(font(e))});
