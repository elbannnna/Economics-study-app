/* The app moved to https://elbannnna.github.io/MBA-Hub/ : this worker clears the old offline copy and removes itself. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^mgrecon-/.test(x)).map(x=>caches.delete(x)))).then(()=>self.registration.unregister()).then(()=>self.clients.matchAll()).then(cs=>cs.forEach(c=>c.navigate&&c.navigate('https://elbannnna.github.io/MBA-Hub/'))))});
