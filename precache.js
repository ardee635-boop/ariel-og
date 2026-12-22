/* fetch the arena's files ahead of time. Bump the ?v= here together with arena.html. */
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
addEventListener('load',()=>setTimeout(async()=>{try{
 if(!window.caches||location.pathname.includes('arena'))return;
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
 const c=await caches.open('niflheim-assets');
 for(const u of[typeof DecompressionStream==='function'?'/models/hero.glb.gz?v=16':'/models/hero.glb?v=17','/models/weapons.json.gz?v=15','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js']){
  const url=new URL(u,location.href).href;if(!await c.match(url))await c.add(url).catch(()=>{})}
}catch(_){}},0));
