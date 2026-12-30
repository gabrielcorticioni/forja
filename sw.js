/* Cache only the public static Forja app shell; never cache user/account data. */
'use strict';
const SCOPE = self.registration.scope;
const CACHE_PREFIX = 'forja-pages:' + new URL(SCOPE).pathname + ':';
const CACHE = CACHE_PREFIX + 'v3';
const ASSETS = [
  'index.html','optimizer.js','icons.js','pwa.js','manifest.webmanifest',
  'pwa-192.png','pwa-512.png','pwa-maskable.png'
].map(path=>new URL(path,SCOPE).href);
const SHELL=new URL('index.html',SCOPE).href;
const ROOT=new URL('./',SCOPE).href;
const ASSET_SET=new Set(ASSETS);
self.addEventListener('install',event=>{
  event.waitUntil((async ()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload',credentials:'same-origin'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async ()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith(CACHE_PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  const clean=url.origin+url.pathname;
  if(request.mode==='navigate'&&(clean===ROOT||clean===SHELL)){
    event.respondWith((async ()=>{
      const cached=await caches.match(SHELL,{cacheName:CACHE});
      return cached||fetch(request);
    })());
    return;
  }
  if(!ASSET_SET.has(clean))return;
  event.respondWith((async ()=>{
    const cached=await caches.match(clean,{cacheName:CACHE});
    return cached||fetch(request);
  })());
});
