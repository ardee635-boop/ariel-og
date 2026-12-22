/* fetch the arena's files ahead of time. Bump the ?v= here together with arena.html. */
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
addEventListener('load',()=>setTimeout(async()=>{try{
 if(!window.caches||(navigator.connection&&navigator.connection.saveData))return;
 const c=await caches.open('niflheim-assets');
 for(const u of['/models/hero.glb?v=16','/models/weapons.json?v=15','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js']){
  const url=new URL(u,location.href).href;if(!await c.match(url))await c.add(url).catch(()=>{})}
}catch(_){}},1500));
