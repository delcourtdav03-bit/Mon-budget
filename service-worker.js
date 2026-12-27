const prefix='mb-simple-static-'+self.registration.scope+'-';
const cacheName=prefix+'03893ed3bc7f';
const files=['./','./index.html','./manifest.json','./mb-192.png','./mb-512.png'];
const href=p=>new URL(p,self.registration.scope).href;
const paths=new Set(files.map(href));
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    await cache.addAll(files.map(path=>new Request(href(path),{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const old=(await caches.keys()).filter(k=>(k.startsWith(prefix)&&k!==cacheName)||k==='mon-budget-v24-7-6-audit-fixes');
    await Promise.all(old.map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  url.search='';
  if(request.mode==='navigate' && [href('./simple'),href('./simple/'),href('./simple/index.html')].includes(url.href)){
    event.respondWith(Response.redirect(href('./'),302));
    return;
  }
  if(!paths.has(url.href))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    const cached=await cache.match(url.href);
    if(request.mode!=='navigate'&&cached)return cached;
    try{
      const response=await fetch(request);
      if(response.ok||!cached||response.status<500)return response;
      return cached;
    }catch(e){if(cached)return cached;throw e}
  })());
});
