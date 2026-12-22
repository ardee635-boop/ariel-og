/* keeps the arena's heavy files on the phone: versioned model files and three.js */
const C='niflheim-assets';
const keep=u=>(u.origin===location.origin&&u.pathname.startsWith('/models/')&&u.search)||u.href.includes('/three.js/r128/');
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!keep(u))return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(u.href);if(hit)return hit;
  const r=await fetch(e.request);if(r.ok){for(const k of await c.keys())if(new URL(k.url).pathname===u.pathname)await c.delete(k);c.put(u.href,r.clone()).catch(()=>{})}return r}))});
