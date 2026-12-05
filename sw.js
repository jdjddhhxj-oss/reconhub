'use strict';
const NAME='reconhub-v6-static-6',ASSETS=['./','./index.html','./style.css','./v6.css','./catalog.js','./v6-data.js','./dork-index.js','./app.js','./v6.js','./telegram-search.js','./console.js','./recon-workshop.js','./console.css','./manifest.webmanifest','./icon.svg'];
const urls=new Set(ASSETS.map(x=>new URL(x,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('reconhub-v6-static-')&&k!==NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!urls.has(e.request.url))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(NAME).then(c=>c.put(e.request,copy)))}return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())))});
