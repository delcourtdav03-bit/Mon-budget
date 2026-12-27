// Passer les anciens raccourcis à l’application principale.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const prefix='mb-simple-static-'+self.registration.scope+'-';
    const old=(await caches.keys()).filter(key=>key.startsWith(prefix));
    await Promise.all(old.map(key=>caches.delete(key)));
    await self.registration.unregister();
  })());
});
